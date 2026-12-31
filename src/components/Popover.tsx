/** Popover 气泡弹窗：锚点定位，函数式 showPopover 优先。 */
/**
 * Popover — 气泡弹窗（UIPopoverPresentationController），桌面量值见 CSS。
 * Material-thick 卡片，锚点处 cartouche 箭头。
 * 用 trigger 锚定（自管开合）或 open + anchorRect 受控。
 * 下方空间不足时翻到锚点上方；variant 指定箭头位置。

 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./Popover.css";

/** Popover 锚定的视口矩形（如 getBoundingClientRect 的结果）。 */
export interface PopoverAnchorRect {
  top: number;
  left: number;
  bottom: number;
  right: number;
  width: number;
  height: number;
}

/** 箭头位置，逐字对应 kit Popovers 12 个母版（Bottom/Top/Leading/Trailing × Leading/Middle/Trailing 或 Top/Middle/Bottom）；auto 按空间翻转。 */
export type PopoverVariant =
  | "auto"
  | "bottomLeading" | "bottomMiddle" | "bottomTrailing"
  | "topLeading" | "topMiddle" | "topTrailing"
  | "leadingTop" | "leadingMiddle" | "leadingBottom"
  | "trailingTop" | "trailingMiddle" | "trailingBottom";

/** Popover 属性。 */
export interface PopoverProps {
  /** Popover 内容。 */
  children?: ReactNode;
  /** 触发元素；点击切换锚定于它的 Popover。传了且未传 open 时自管开合。 */
  trigger?: ReactNode;
  /** 受控开合；不传由 trigger 自管。 */
  open?: boolean;
  /** Popover 应关闭时回调（Esc、点外部）。 */
  onClose?: () => void;
  /** 无 trigger 受控时的锚点矩形。 */
  anchorRect?: PopoverAnchorRect;
  /** 卡片宽，默认 320。 */
  width?: number;
  /** 箭头位置形态，默认 auto。 */
  variant?: PopoverVariant;
  /** 点外部是否关闭，默认 true。 */
  maskClosable?: boolean;
  /** 卡片附加 className。 */
  className?: string;
  /** Portal 目标，默认 document.body（函数式浮层传入槽位）。 */
  container?: HTMLElement | null;
}

interface Placement {
  top: number;
  left: number;
  /** 箭头中心距卡片左边的偏移。 */
  arrowLeft: number;
  /** Arrow center offset from the card's top edge（左右侧箭头用）。 */
  arrowTop: number;
  above: boolean;
  side: "bottom" | "top" | "leading" | "trailing";
}

/** 锚点 Popover，经 portal 渲染到 document.body。 */
export function Popover({
  children,
  trigger,
  open: openProp,
  onClose,
  anchorRect,
  width: widthProp = 320,
  variant = "auto",
  maskClosable = true,
  className,
  container,
}: PopoverProps) {
  const [openState, setOpenState] = useState(false);
  // 响应式：不宽于视口减两侧 8pt 边距。
  const width =
    typeof window !== "undefined"
      ? Math.min(widthProp, Math.max(160, window.innerWidth - 16))
      : widthProp;
  const open = openProp ?? openState;
  const triggerRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [placement, setPlacement] = useState<Placement | null>(null);

  const close = useCallback(() => {
    setOpenState(false);
    onClose?.();
  }, [onClose]);

  const measure = useCallback(() => {
    const rect =
      anchorRect ?? triggerRef.current?.getBoundingClientRect() ?? null;
    if (!rect) return;
    const cardHeight = cardRef.current?.offsetHeight ?? 200;
    const anchorCenterX = rect.left + rect.width / 2;
    const anchorCenterY = rect.top + rect.height / 2;
    const clampX = (x: number) =>
      Math.max(8, Math.min(x, window.innerWidth - width - 8));
    const clampY = (y: number) =>
      Math.max(8, Math.min(y, window.innerHeight - cardHeight - 8));
    if (variant !== "auto") {
      const side = variant.startsWith("bottom")
        ? "bottom"
        : variant.startsWith("top")
          ? "top"
          : variant.startsWith("leading")
            ? "leading"
            : "trailing";
      const align = variant.replace(/^(bottom|top|leading|trailing)/, "").toLowerCase();
      let top = 0;
      let left = 0;
      if (side === "bottom" || side === "top") {
        top = side === "bottom" ? rect.bottom + 14 : rect.top - 14 - cardHeight;
        left = clampX(
          align === "leading"
            ? rect.left
            : align === "trailing"
              ? rect.right - width
              : anchorCenterX - width / 2,
        );
      } else {
        left = side === "leading" ? rect.left - 14 - width : rect.right + 14;
        left = clampX(left);
        top = clampY(
          align === "top"
            ? rect.top
            : align === "bottom"
              ? rect.bottom - cardHeight
              : anchorCenterY - cardHeight / 2,
        );
      }
      setPlacement({
        top: clampY(top),
        left,
        arrowLeft: Math.max(24, Math.min(anchorCenterX - left, width - 24)),
        arrowTop: Math.max(24, Math.min(anchorCenterY - clampY(top), cardHeight - 24)),
        above: side === "top",
        side,
      });
      return;
    }
    const above =
      rect.bottom + 14 + cardHeight > window.innerHeight &&
      rect.top > cardHeight + 14;
    const left = clampX(anchorCenterX - width / 2);
    setPlacement({
      top: above ? rect.top - 14 - cardHeight : rect.bottom + 14,
      left,
      arrowLeft: Math.max(24, Math.min(anchorCenterX - left, width - 24)),
      arrowTop: 0,
      above,
      side: above ? "top" : "bottom",
    });
  }, [anchorRect, width, variant]);

  useEffect(() => {
    if (!open) return;
    measure();
    // 卡片有了真实高度后再量一次（首帧为估算）。
    const raf = requestAnimationFrame(measure);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, measure, close]);

  return (
    <>
      {trigger != null && (
        <span
          ref={triggerRef}
          className="ad-popover-trigger"
          onClick={() => (open ? close() : setOpenState(true))}
        >
          {trigger}
        </span>
      )}
      {open &&
        placement &&
        createPortal(
          <div
            className="ad-popover-scrim"
            onClick={maskClosable ? close : undefined}
          >
            <div
              ref={cardRef}
              className={`ad-popover ad-glass ad-popover--side-${placement.side}${placement.above ? " ad-popover-above" : ""}${className ? ` ${className}` : ""}`}
              style={{ top: placement.top, left: placement.left, width }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="ad-popover-arrow"
                style={placement.side === "leading" || placement.side === "trailing" ? { top: placement.arrowTop } : { left: placement.arrowLeft }}
              />
              <div className="ad-popover-content">{children}</div>
            </div>
          </div>,
          container ?? document.body,
        )}
    </>
  );
}
