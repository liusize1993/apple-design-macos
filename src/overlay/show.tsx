import type { ReactNode } from "react";
import {
  Dialog,
  DIALOG_ANIMATION_MS,
  type DialogProps,
  type DialogAction,
} from "../components/Dialog";
import { Sheet, SHEET_EXIT_MS, type SheetProps } from "../components/Sheet";
import { Menu, MENU_EXIT_MS, type MenuProps, type MenuItem, type MenuAnchorRect } from "../components/Menu";
import {
  Popover,
  POPOVER_EXIT_MS,
  type PopoverProps,
  type PopoverAnchorRect,
} from "../components/Popover";
import { Notification, NOTIFICATION_EXIT_MS, type NotificationProps } from "../components/Notification";
import { Toast, TOAST_EXIT_MS, type ToastProps } from "../components/Toast";
import { mountOverlay, type OverlayHandle } from "./mount";

// 弹出层关闭原因。
export type OverlayCloseReason = "selected" | "mask" | "escape" | "close";

// 弹出层操作结果。
export interface OverlayResult<A> {
  action: A | null;
  reason: OverlayCloseReason;
}

// 支持主动关闭的 Promise。
export type CloseablePromise<T> = Promise<T> & {
  close: (result?: T) => void;
};

// 关闭守卫：返回 false 时阻止一切关闭路径（与 iOS 库一致）。
export type CanDismiss = () => boolean | Promise<boolean>;

// 浮层关闭回调与守卫（will 在真正开始关闭时、did 在卸载后各触发一次）。
export interface OverlayDismissOptions<T = unknown> {
  canDismiss?: CanDismiss;
  onWillDismiss?: (result: T) => void;
  onDidDismiss?: (result: T) => void;
}

// Dialog 配置。
export type ShowDialogOptions = Omit<
  DialogProps,
  "open" | "onClose" | "container"
> &
  OverlayDismissOptions & {
    anchor?: Element | null;
  };

// Sheet 配置。
export type ShowSheetOptions = Omit<
  SheetProps,
  "open" | "onClose" | "container"
> &
  OverlayDismissOptions & {
    anchor?: Element | null;
  };

// Notification 配置。
export type NotifyOptions = Omit<
  NotificationProps,
  "open" | "onClose" | "container"
> &
  OverlayDismissOptions & {
    anchor?: Element | null;
  };

// Toast 配置。
export type ToastOptions = Omit<
  ToastProps,
  "open" | "children" | "onClose" | "container"
> &
  OverlayDismissOptions & {
    anchor?: Element | null;
  };

// 将 DOM 元素或矩形转换为普通矩形对象。
function resolveRect(
  anchor: Element | MenuAnchorRect | PopoverAnchorRect,
): MenuAnchorRect {
  if ("getBoundingClientRect" in anchor) {
    const rect = anchor.getBoundingClientRect();

    return {
      top: rect.top,
      left: rect.left,
      bottom: rect.bottom,
      right: rect.right,
      width: rect.width,
      height: rect.height,
    };
  }

  return {
    top: anchor.top,
    left: anchor.left,
    bottom: anchor.bottom,
    right: anchor.right,
    width: anchor.width,
    height: anchor.height,
  };
}

// 创建可主动关闭的 Promise。
function createCloseablePromise<T>(
  handle: OverlayHandle<T>,
  defaultResult: T,
): CloseablePromise<T> {
  const promise = handle.closed as CloseablePromise<T>;

  promise.close = (result?: T) => {
    handle.close(result === undefined ? defaultResult : result);
  };

  return promise;
}

// 显示 Dialog。
export function showDialog(
  options: ShowDialogOptions,
): CloseablePromise<OverlayResult<DialogAction>> {
  let chosen: DialogAction | null = null;

  const { anchor, canDismiss, onWillDismiss, onDidDismiss, ...rest } = options;
  const handle = mountOverlay<OverlayResult<DialogAction>>(
    (close, container, closing) => {
      const actions = rest.actions.map((action) => ({
        ...action,
        onClick: () => {
          chosen = action;
          action.onClick?.();
        },
      }));

      return (
        <Dialog
          {...rest}
          open={!closing}
          actions={actions}
          container={container}
          onClose={() => {
            close({
              action: chosen,
              reason: chosen ? "selected" : "mask",
            });
          }}
        />
      );
    },
    {
      anchor,
      canDismiss,
      onWillDismiss,
      onDidDismiss,
      escapeClosable: true,
      escapeResult: { action: null, reason: "escape" },
      // 退出动画播完才卸载、resolve（照 Konsta Dialog duration-400）。
      exitDurationMs: DIALOG_ANIMATION_MS,
    },
  );

  return createCloseablePromise(handle, {
    action: null,
    reason: "close",
  });
}

// 显示 Sheet。
export function showSheet(
  options: ShowSheetOptions,
): OverlayHandle<void> {
  const { anchor, canDismiss, onWillDismiss, onDidDismiss, ...rest } = options;
  return mountOverlay<void>(
    (close, container, closing) => (
      <Sheet
        {...rest}
        open={!closing}
        container={container}
        onClose={() => close()}
      />
    ),
    {
      anchor,
      canDismiss,
      onWillDismiss,
      onDidDismiss,
      escapeClosable: true,
      exitDurationMs: SHEET_EXIT_MS,
    },
  );
}

// 显示 Notification。
export function notify(
  options: NotifyOptions,
): OverlayHandle<void> {
  const { anchor, canDismiss, onWillDismiss, onDidDismiss, ...rest } = options;
  return mountOverlay<void>(
    (close, container, closing) => (
      <Notification
        {...rest}
        open={!closing}
        container={container}
        onClose={() => close()}
      />
    ),
    {
      anchor,
      canDismiss,
      onWillDismiss,
      onDidDismiss,
      escapeClosable: false,
      exitDurationMs: NOTIFICATION_EXIT_MS,
    },
  );
}

// Menu 配置。
export type ShowMenuOptions = {
  anchor: Element | MenuAnchorRect;
  items: MenuItem[];
  width?: MenuProps["width"];
  className?: string;
};

// 显示 Menu。
export function showMenu(options: ShowMenuOptions): CloseablePromise<OverlayResult<MenuItem>> {
  let chosen: MenuItem | null = null;
  const anchorRect = resolveRect(options.anchor);

  const items = options.items.map((item) => {
    if (item.label == null) {
      return item;
    }

    return {
      ...item,
      onClick: () => {
        chosen = item;
        item.onClick?.();
      },
    };
  });

  const handle = mountOverlay<OverlayResult<MenuItem>>(
    (close, container, closing) => (
      <Menu
        items={items}
        open={!closing}
        anchorRect={anchorRect}
        width={options.width}
        className={options.className}
        container={container}
        onClose={() => {
          close({
            action: chosen,
            reason: chosen ? "selected" : "mask",
          });
        }}
      />
    ),
    {
      anchor: "getBoundingClientRect" in options.anchor
        ? options.anchor
        : null,
      escapeClosable: true,
      escapeResult: { action: null, reason: "escape" },
      exitDurationMs: MENU_EXIT_MS,
    },
  );

  return createCloseablePromise(handle, {
    action: null,
    reason: "close",
  });
}

// Popover 配置。
export type ShowPopoverOptions = {
  anchor: Element | PopoverAnchorRect;
  content?: ReactNode;
  children?: ReactNode;
  width?: PopoverProps["width"];
  maskClosable?: PopoverProps["maskClosable"];
  className?: string;
} & OverlayDismissOptions<OverlayResult<null>>;

// 显示 Popover。
export function showPopover(options: ShowPopoverOptions): OverlayHandle<void> {
  const anchorRect = resolveRect(options.anchor);
  const content = options.children !== undefined
    ? options.children
    : options.content;

  const anchorElement =
    "getBoundingClientRect" in options.anchor ? options.anchor : null;
  return mountOverlay<void>(
    (close, container, closing) => (
      <Popover
        open={!closing}
        anchorRect={anchorRect}
        anchorElement={anchorElement}
        width={options.width}
        maskClosable={options.maskClosable}
        className={options.className}
        container={container}
        onClose={() => close()}
      >
        {content}
      </Popover>
    ),
    {
      anchor: anchorElement,
      escapeClosable: true,
      canDismiss: options.canDismiss,
      onWillDismiss: options.onWillDismiss
        ? () => options.onWillDismiss?.({ action: null, reason: "mask" })
        : undefined,
      onDidDismiss: options.onDidDismiss
        ? () => options.onDidDismiss?.({ action: null, reason: "mask" })
        : undefined,
      // 退出动画播完才卸载、resolve（Framework7 out 300ms）。
      exitDurationMs: POPOVER_EXIT_MS,
    },
  );
}

// Toast 队列任务。
interface ToastTask {
  message: ReactNode;
  options?: ToastOptions;
  resolve: () => void;
  close: () => void;
  handle: OverlayHandle<void> | null;
}

// FIFO Toast 队列。
const toastQueue: ToastTask[] = [];
let activeToast: ToastTask | null = null;

// 显示队列中的下一个 Toast。
function processToastQueue(): void {
  if (activeToast || toastQueue.length === 0) {
    return;
  }

  const task = toastQueue.shift()!;
  activeToast = task;

  const { anchor: toastAnchor, ...toastRest } = task.options ?? {};
  const handle = mountOverlay<void>(
    (close, container, closing) => (
      <Toast
        {...toastRest}
        open={!closing}
        container={container}
        onClose={() => close()}
      >
        {task.message}
      </Toast>
    ),
    {
      anchor: toastAnchor,
      escapeClosable: false,
      exitDurationMs: TOAST_EXIT_MS,
    },
  );

  task.handle = handle;

  handle.closed.then(() => {
    task.resolve();

    if (activeToast === task) {
      activeToast = null;
    }

    processToastQueue();
  });
}

// 入队显示 Toast。
export function toast(
  message: ReactNode,
  options?: ToastOptions,
): OverlayHandle<void> {
  let resolve!: () => void;

  const closed = new Promise<void>((done) => {
    resolve = done;
  });

  const task: ToastTask = {
    message,
    options,
    resolve,
    handle: null,
    close: () => {
      task.handle?.close();
    },
  };

  toastQueue.push(task);
  processToastQueue();

  return {
    close: () => task.close(),
    closed,
  };
}
