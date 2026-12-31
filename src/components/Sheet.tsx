/** Sheet 底部弹窗：拖拽吸附 detents，下拉关闭，函数式 showSheet 优先。 */
/**
 * Sheet — 底部弹窗（UISheetPresentationController），桌面量值见 CSS。
 * large 停靠：全宽、顶部圆角 38、顶部留 62、白底。
 * medium 停靠：内缩 8、四角圆角 34、Liquid Glass。
 * inspector 停靠：内缩 8、圆角 34、高 460、白 70% 玻璃。
 * 抓手 60x4 在 y=5；70 高顶部工具栏带 44x44 前导
 * 与尾侧圆形动作在 x=16。拖动在停靠高度间吸附；
 * 下拉越过最小停靠则关闭。
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./Sheet.css";

/** Sheet 退出动画时长（ms）：照 Konsta UI（MIT）浮层 duration-400 口径。 */
export const SHEET_EXIT_MS = 400;

/** 是否要求减少动态效果（此时退出动画直接跳过）。 */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Sheet 停靠高度。 */
export type SheetDetent = "inspector" | "medium" | "large";

/** Sheet 属性。 */
export interface SheetProps {
  /** 是否呈现。 */
  open: boolean;
  /** Sheet 应关闭时回调（Esc、点遮罩、下拉）。 */
  onClose: () => void;
  /** 停靠高度组：数组为允许高度，对象形式带 initial 初始高度。默认 `["large"]`。 */
  detents?: SheetDetent[] | { values: SheetDetent[]; initial?: SheetDetent };
  /** 可选居中标题，位于抓手栏。 */
  title?: ReactNode;
  /** 工具栏动作组：leading / trailing 44x44 圆形动作。 */
  actions?: { leading?: ReactNode; trailing?: ReactNode };
  /** Sheet 内容；超过停靠高度时滚动。 */
  children?: ReactNode;
  /** 固定在滚动内容下方的操作区。 */
  footer?: ReactNode;
  /** 点遮罩是否关闭，默认 true。 */
  maskClosable?: boolean;
  /** 外框组：grabber 抓手条、closeButton 默认关闭圆钮，默认都显示。 */
  chrome?: { grabber?: boolean; closeButton?: boolean };
  /** 卡片附加 className。 */
  className?: string;
  /** Portal 目标，默认 document.body（函数式浮层传入槽位）。 */
  container?: HTMLElement | null;
  /** `auto` (default): bottom sheet, centered dialog at >=768px. `sheet`: always bottom sheet. */
  variant?: "auto" | "sheet";
}

/** 当前视口下某停靠高度的像素值。 */
function detentHeight(detent: SheetDetent): number {
  // 用可见高度不用 dvh：内嵌 webview 可能报更高
  // viewport than what is on screen, clipping the sheet bottom.
  const vh = Math.min(
    window.innerHeight,
    document.documentElement.clientHeight || window.innerHeight,
    window.visualViewport?.height ?? window.innerHeight,
  );
  // kit：inspector 460、medium 451/874、large 顶部留 62。
  return detent === "inspector" ? 460 : detent === "medium" ? vh * 0.516 : vh - 62;
}

/** 底部弹窗，经 portal 渲染到 document.body。 */
export function Sheet({
  open,
  onClose,
  detents = ["large"],
  title,
  actions,
  children,
  footer,
  maskClosable = true,
  chrome,
  className,
  container,
  variant = "auto",
}: SheetProps) {
  const leadingAction = actions?.leading;
  const trailingAction = actions?.trailing;
  const showGrabber = chrome?.grabber ?? true;
  const showCloseButton = chrome?.closeButton ?? true;
  const detentValues = Array.isArray(detents) ? detents : detents.values;
  const initialDetent = Array.isArray(detents) ? undefined : detents.initial;
  const order: SheetDetent[] = ["inspector", "medium", "large"];
  const sorted = [...detentValues].sort(
    (a, b) => order.indexOf(a) - order.indexOf(b),
  );
  const start: SheetDetent =
    initialDetent && sorted.includes(initialDetent)
      ? initialDetent
      : sorted[sorted.length - 1];

  const [detent, setDetent] = useState<SheetDetent>(start);
  /** 拖动中的实时高度；停靠时为 null。 */
  const [dragHeight, setDragHeight] = useState<number | null>(null);
  /** 内容已离开顶部：显示工具栏发丝线。 */
  const [scrolled, setScrolled] = useState(false);
  /** 下方还有内容：显示底部发丝线。 */
  const [moreBelow, setMoreBelow] = useState(false);
  const drag = useRef<{ startY: number; startHeight: number } | null>(null);
  /* 键盘避让：visualViewport 底部遮挡高度，局部状态只影响本 Sheet。 */
  const [keyboardInset, setKeyboardInset] = useState(0);
  // 退出保留挂载：open 变 false 后先播 400ms 下滑+遮罩淡出再卸载；
  // 退出中重开取消卸载计时。
  const [rendered, setRendered] = useState(open);
  const exiting = rendered && !open;
  useEffect(() => {
    if (open) {
      setRendered(true);
      return;
    }
    if (!rendered) return;
    const timer = setTimeout(
      () => setRendered(false),
      prefersReducedMotion() ? 0 : SHEET_EXIT_MS,
    );
    return () => clearTimeout(timer);
    // rendered 只作门闩，不参与依赖重跑。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const vv = window.visualViewport;
    if (!vv) return;
    const update = () =>
      setKeyboardInset(Math.max(0, window.innerHeight - vv.height - vv.offsetTop));
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      setKeyboardInset(0);
    };
  }, [open]);

  // 每次呈现时重置到初始停靠高度。
  useEffect(() => {
    if (open) {
      setDetent(start);
      setDragHeight(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const onGrabberDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      // 工具栏按钮/链接/输入框上按下不启动拖拽、不抢指针捕获，
      // 否则捕获到抓手区后按钮 click 可能收不到、点不动。
      if (
        (e.target as Element).closest(
          "button, a, input, select, textarea",
        )
      ) {
        return;
      }
      drag.current = {
        startY: e.clientY,
        startHeight: detentHeight(detent),
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [detent],
  );

  const onGrabberMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.startY;
    const max = detentHeight("large");
    setDragHeight(
      Math.min(max, Math.max(0, drag.current.startHeight - dy)),
    );
  }, []);

  const onGrabberUp = useCallback(() => {
    if (!drag.current || dragHeight == null) {
      drag.current = null;
      return;
    }
    drag.current = null;
    const smallest = detentHeight(sorted[0]);
    // 拖到最小停靠以下足够远：关闭。
    if (dragHeight < smallest - 110) {
      setDragHeight(null);
      onClose();
      return;
    }
    // 否则吸附到最近的停靠高度。
    const nearest = sorted.reduce((best, d) =>
      Math.abs(detentHeight(d) - dragHeight) <
      Math.abs(detentHeight(best) - dragHeight)
        ? d
        : best,
    );
    setDetent(nearest);
    setDragHeight(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragHeight, onClose, sorted.join(",")]);

  if (!rendered) return null;

  // 固定遮罩的百分比即可见区域百分比。
  const height =
    dragHeight != null
      ? `${dragHeight}px`
      : detent === "inspector"
        ? "460px"
        : detent === "medium"
          ? "51.6%"
          : "calc(100% - 62px)";

  return createPortal(
    <div
      className={`ad-sheet-scrim${exiting ? " ad-sheet-scrim-closed" : ""}${container ? " ad-sheet-scrim--contained" : ""}${variant === "sheet" ? " ad-sheet-scrim--sheet" : ""}`}
      style={keyboardInset > 0 ? { paddingBottom: keyboardInset } : undefined}
      onClick={open && maskClosable ? onClose : undefined}
    >
      <div
        className={`ad-sheet${exiting ? " ad-sheet-closed" : ""}${detent === "medium" ? " ad-sheet--medium" : ""}${detent === "inspector" ? " ad-sheet--inspector" : ""}${footer != null ? " ad-sheet--has-footer" : ""}${scrolled ? " ad-sheet--scrolled" : ""}${moreBelow ? " ad-sheet--more-below" : ""}${className ? ` ${className}` : ""}`}
        style={{
          height,
          transition:
            dragHeight != null
              ? "none"
              : "height 0.38s cubic-bezier(0.32, 0.72, 0.35, 1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`ad-sheet-grabber-zone${title != null || leadingAction != null || trailingAction != null || showCloseButton ? " ad-sheet-grabber-zone--toolbar" : ""}`}
          onPointerDown={onGrabberDown}
          onPointerMove={onGrabberMove}
          onPointerUp={onGrabberUp}
          onPointerCancel={onGrabberUp}
        >
          {showGrabber && <div className="ad-sheet-grabber" />}
          {(leadingAction != null || showCloseButton) && (
            <div className="ad-sheet-toolbar-action ad-sheet-toolbar-action--leading" onPointerDown={(e) => e.stopPropagation()}>
              {leadingAction ?? (
                <button
                  type="button"
                  className="ad-sheet-action"
                  onClick={onClose}
                >
                  <svg viewBox="0 0 23 22">
                    <path
                      d="M6.5 5.5l10 11m0-11l-10 11"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}
          {title != null && <div className="ad-sheet-title">{title}</div>}
          {trailingAction != null && (
            <div className="ad-sheet-toolbar-action ad-sheet-toolbar-action--trailing" onPointerDown={(e) => e.stopPropagation()}>
              {trailingAction}
            </div>
          )}
        </div>
        <div
          className="ad-sheet-content"
          onScroll={(e) => {
            const el = e.currentTarget;
            setScrolled(el.scrollTop > 0);
            setMoreBelow(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
          }}
        >
          {children}
        </div>
        {footer != null && <div className="ad-sheet-footer">{footer}</div>}
      </div>
    </div>,
    container ?? document.body,
  );
}
