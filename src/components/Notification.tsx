/**
 * Notification — iOS 27 banner notification. Liquid Glass banner
 * (radius 22, 370 wide on iPhone) sliding in from the top: 38.333pt
 * app icon, 15pt semibold
 * title with the time trailing, 15pt message below. Auto-dismisses,
 * and can be flicked up to dismiss, like the system banner.
 */
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./Notification.css";

/** Notification 退出动画时长（ms）：照 Konsta UI（MIT）浮层 duration 口径取 450。 */
export const NOTIFICATION_EXIT_MS = 450;

/** 是否要求减少动态效果（此时退出动画直接跳过）。 */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Props for {@link Notification}. */
export interface NotificationProps {
  /** Whether the banner is shown. */
  open: boolean;
  /** App / sender name, 15 semibold. */
  title: ReactNode;
  /** Body text, 15, up to two lines. */
  message?: ReactNode;
  /** App icon content, centered in the 38pt rounded square. */
  icon?: ReactNode;
  /** Background of the icon square. Default `--ad-gray5`. */
  iconBackground?: string;
  /** Time label at the top right, 15 regular #999999 (e.g. "now"). */
  time?: string;
  /**
   * Auto-dismiss after this many milliseconds; `0` keeps it up.
   * Default 5000.
   */
  autoDismiss?: number;
  /** Called when the banner should dismiss (timeout, flick up, tap). */
  onClose?: () => void;
  /** Called on tap, before the banner dismisses. */
  onClick?: () => void;
  /** Extra class on the banner. */
  className?: string;
  /** Portal 目标，默认 document.body（函数式浮层传入槽位）。 */
  container?: HTMLElement | null;
}

/** Top banner presented in a portal on `document.body`. */
export function Notification({
  open,
  title,
  message,
  icon,
  iconBackground,
  time,
  autoDismiss = 5000,
  onClose,
  onClick,
  className,
  container,
}: NotificationProps) {
  /** Upward drag offset while flicking the banner away. */
  const [dragY, setDragY] = useState(0);
  const drag = useRef<{ startY: number; moved: boolean } | null>(null);
  // 退出保留挂载：open 变 false 后先播 450ms 上滑淡出再卸载；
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
      prefersReducedMotion() ? 0 : NOTIFICATION_EXIT_MS,
    );
    return () => clearTimeout(timer);
    // rendered 只作门闩，不参与依赖重跑。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setDragY(0);
    if (autoDismiss <= 0) return;
    const timer = setTimeout(() => onClose?.(), autoDismiss);
    return () => clearTimeout(timer);
  }, [open, autoDismiss, onClose]);

  if (!rendered) return null;

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!open) return;
    drag.current = { startY: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.startY;
    if (Math.abs(dy) > 4) drag.current.moved = true;
    setDragY(Math.min(0, dy));
  };

  const onPointerUp = () => {
    const wasDrag = drag.current?.moved ?? false;
    drag.current = null;
    if (dragY < -36) {
      onClose?.();
      return;
    }
    setDragY(0);
    if (!wasDrag) {
      onClick?.();
      onClose?.();
    }
  };

  return createPortal(
    <div
      className={`ad-notification ad-glass${exiting ? " ad-notification-closed" : ""}${className ? ` ${className}` : ""}`}
      style={{
        transform: dragY ? `translateY(${dragY}px)` : undefined,
        // 退出时由 keyframes 接管 transform，不再叠 transition。
        transition:
          drag.current || exiting
            ? "none"
            : "transform 0.3s cubic-bezier(0.32, 0.72, 0.35, 1)",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        drag.current = null;
        setDragY(0);
      }}
    >
      {icon != null && (
        <div
          className="ad-notification-icon"
          style={iconBackground ? { background: iconBackground } : undefined}
        >
          {icon}
        </div>
      )}
      <div className="ad-notification-text">
        <div className="ad-notification-head">
          <div className="ad-notification-title">{title}</div>
          {time != null && <div className="ad-notification-time">{time}</div>}
        </div>
        {message != null && (
          <div className="ad-notification-message">{message}</div>
        )}
      </div>
    </div>,
    container ?? document.body,
  );
}
