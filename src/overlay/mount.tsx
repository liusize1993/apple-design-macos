/**
 * 函数式浮层挂载核心（与 iOS 库同源同步）。
 *
 * show* 函数（见 ./show）在点击处直接呈现浮层——无根 Provider、
 * 无上下文传递。样式来自随库样式表一次性导入的 CSS :root 变量，
 * 函数式弹窗在任何位置都不会丢样式；此处逐实例写入的只有外观/
 * 对比度属性（保证包装层上的深色模式仍生效）与堆叠 z-index 变量。
 */
import type { ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

/** 函数式浮层调用返回的句柄。 */
export interface OverlayHandle<T> {
  /** 关闭浮层，以 result resolve closed。幂等。 */
  close: (result?: T) => void;
  /** 浮层关闭并卸载后 resolve 一次。 */
  closed: Promise<T>;
}

/** mountOverlay 选项。 */
export interface MountOverlayOptions<T = unknown> {
  /** 调用锚定/起源元素，用于外观检测。 */
  anchor?: Element | null;
  /** 位于栈顶时 Escape 是否关闭。默认 true。 */
  escapeClosable?: boolean;
  /** Escape 关闭时使用的结果。 */
  escapeResult?: unknown;
  /** 关闭守卫：返回 false 或 resolve(false) 时阻止一切关闭路径（mask/Escape/close）。 */
  canDismiss?: () => boolean | Promise<boolean>;
  /** 关闭真正开始时触发一次（canDismiss 通过后、卸载前）。 */
  onWillDismiss?: (result: T) => void;
  /** 卸载且 slot 移除后触发一次（closed resolve 前）。 */
  onDidDismiss?: (result: T) => void;
  /**
   * 退出动画时长（ms）：关闭时先以 closing=true 重渲染、等满时长再卸载，
   * closed 在卸载后 resolve。默认 0（立即卸载）。减少动态效果时自动为 0。
   */
  exitDurationMs?: number;
}

interface StackEntry {
  escapeClosable: boolean;
  closeWithEscape: () => void;
}

const OVERLAY_ROOT_CLASS = "ad-overlay-root";
const BASE_Z_INDEX = 2000;
const Z_INDEX_STEP = 10;
const Z_INDEX_PROPERTY = "--ad-overlay-z";
const INHERITED_ATTRIBUTES = [
  "data-ad-appearance",
  "data-ad-contrast",
] as const;

let sharedContainer: HTMLDivElement | null = null;
let nextZIndex = BASE_Z_INDEX;
let escapeListenerAttached = false;
const overlayStack: StackEntry[] = [];

/**
 * 外观属性的有效值：锚点最近的载体优先，其次焦点元素，最后 <html>
 * 自身。应用把属性设在包装元素而非文档根上时，深色/对比度仍生效
 * ——body 级 portal 否则会丢掉它。
 */
function detectAttribute(
  attribute: (typeof INHERITED_ATTRIBUTES)[number],
  anchor: Element | null | undefined,
): string | null {
  const selector = `[${attribute}]`;

  const anchorMatch = anchor?.closest(selector)?.getAttribute(attribute);
  if (anchorMatch) {
    return anchorMatch;
  }

  const activeMatch = document.activeElement
    ?.closest(selector)
    ?.getAttribute(attribute);
  if (activeMatch) {
    return activeMatch;
  }

  const rootMatch = document.documentElement.getAttribute(attribute);
  return rootMatch || null;
}

function applyAppearanceAttributes(
  slot: HTMLElement,
  anchor: Element | null | undefined,
): void {
  for (const attribute of INHERITED_ATTRIBUTES) {
    const value = detectAttribute(attribute, anchor);
    if (value !== null) {
      slot.setAttribute(attribute, value);
    }
  }
}

function ensureSharedContainer(): HTMLDivElement {
  if (!sharedContainer) {
    sharedContainer = document.createElement("div");
    sharedContainer.className = OVERLAY_ROOT_CLASS;
  }
  if (!sharedContainer.isConnected) {
    document.body.appendChild(sharedContainer);
  }
  return sharedContainer;
}

function cleanupContainerIfEmpty(): void {
  if (overlayStack.length === 0) {
    sharedContainer?.remove();
    sharedContainer = null;
    nextZIndex = BASE_Z_INDEX;
  }
}

/**
 * 捕获阶段 Escape 处理：只关栈顶函数式浮层，事件不传到下层组件
 * 自身的 Escape 监听。栈顶不可关时不拦截事件。
 */
function handleKeyDown(event: KeyboardEvent): void {
  if (event.key !== "Escape") {
    return;
  }

  const topmost = overlayStack[overlayStack.length - 1];
  if (!topmost || !topmost.escapeClosable) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  topmost.closeWithEscape();
}

function syncEscapeListener(): void {
  if (overlayStack.length > 0 && !escapeListenerAttached) {
    document.addEventListener("keydown", handleKeyDown, true);
    escapeListenerAttached = true;
  } else if (overlayStack.length === 0 && escapeListenerAttached) {
    document.removeEventListener("keydown", handleKeyDown, true);
    escapeListenerAttached = false;
  }
}

function removeFromStack(entry: StackEntry): void {
  const index = overlayStack.indexOf(entry);
  if (index !== -1) {
    overlayStack.splice(index, 1);
  }
  syncEscapeListener();
}

function noop(): void {}

/**
 * 把浮层函数式挂载到共享 .ad-overlay-root 容器内的专属槽位，
 * 无 Provider、无 React 上下文。render 收到 close 函数与槽位元素
 * （作为组件 container portal 目标传入），外观属性与
 * --ad-overlay-z 随之继承进 portal 内容。可在 React 外调用；
 * 非 DOM 环境直接 resolve，不抛错。
 */
export function mountOverlay<T>(
  render: (
    close: (result?: T) => void,
    container: HTMLElement,
    closing: boolean,
  ) => ReactNode,
  options?: MountOverlayOptions<T>,
): OverlayHandle<T> {
  if (typeof document === "undefined" || !document.body) {
    // options 里 escapeResult 类型为 unknown；调用方传 T。
    const immediateResult = options?.escapeResult as T;
    return {
      close: noop,
      closed: Promise.resolve(immediateResult),
    };
  }

  const container = ensureSharedContainer();
  const slot = document.createElement("div");

  applyAppearanceAttributes(slot, options?.anchor);

  const zIndex = nextZIndex;
  nextZIndex += Z_INDEX_STEP;
  slot.style.setProperty(Z_INDEX_PROPERTY, String(zIndex));

  container.appendChild(slot);

  let resolveClosed!: (value: T) => void;
  const closed = new Promise<T>((resolve) => {
    resolveClosed = resolve;
  });

  let isClosed = false;
  let root: Root | null = null;

  const entry: StackEntry = {
    escapeClosable: options?.escapeClosable ?? true,
    closeWithEscape: () => {
      // escapeResult is typed unknown in options; callers supply a T.
      close(options?.escapeResult as T);
    },
  };

  const close = (result?: T): void => {
    if (isClosed) {
      return;
    }
    // canDismiss 守卫走所有关闭路径；异步守卫期间防重入。
    if (options?.canDismiss) {
      if (dismissCheckPending) return;
      dismissCheckPending = true;
      Promise.resolve()
        .then(() => options.canDismiss!())
        .then((allowed) => {
          dismissCheckPending = false;
          if (allowed) forceClose(result);
        })
        .catch(() => { dismissCheckPending = false; });
      return;
    }
    forceClose(result);
  };

  let dismissCheckPending = false;

  const forceClose = (result?: T): void => {
    if (isClosed) {
      return;
    }
    isClosed = true;
    try { options?.onWillDismiss?.(result as T); } catch { /* 回调异常不影响关闭 */ }

    // 同步更新栈与 Escape 监听，后续按键立即作用于下层浮层。
    removeFromStack(entry);

    const rootToUnmount = root;
    // 退出动画：先以 closing=true 重渲染播退出，等满时长再卸载；
    // 无退出动画时仍用微任务推迟卸载，避免点击处理中途拆树。
    const exitMs =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : (options?.exitDurationMs ?? 0);
    if (exitMs > 0 && rootToUnmount) {
      rootToUnmount.render(render(close, slot, true));
    }
    const scheduleUnmount =
      exitMs > 0
        ? (fn: () => void) => setTimeout(fn, exitMs)
        : queueMicrotask;
    scheduleUnmount(() => {
      try {
        rootToUnmount?.unmount();
      } finally {
        slot.remove();
        cleanupContainerIfEmpty();
        try { options?.onDidDismiss?.(result as T); } catch { /* 回调异常不影响关闭 */ }
        resolveClosed(result as T);
      }
    });
  };

  overlayStack.push(entry);
  syncEscapeListener();

  try {
    root = createRoot(slot);
    const element = render(close, slot, false);
    if (!isClosed) {
      root.render(element);
    }
  } catch (error) {
    isClosed = true;
    removeFromStack(entry);
    try {
      root?.unmount();
    } finally {
      slot.remove();
      cleanupContainerIfEmpty();
    }
    throw error;
  }

  return { close, closed };
}
