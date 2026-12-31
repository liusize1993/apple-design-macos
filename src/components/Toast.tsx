/**
 * 苹果套件无此组件，量值为非 kit 取值。
 */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Toast.css";

/** Toast 退出动画时长（ms）：照 Konsta UI（MIT）浮层 duration 口径。 */
export const TOAST_EXIT_MS = 200;

/** 是否要求减少动态效果（此时退出动画直接跳过）。 */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Toast 属性。 */
export interface ToastProps {
  /** 是否显示。 */
  open: boolean;
  /** 提示内容。 */
  children: ReactNode;
  /** 自动关闭毫秒，0 表示不自动关。默认 2500。 */
  duration?: number;
  /** 左侧图标槽位。 */
  icon?: ReactNode;
  /** 视觉样式：default 玻璃胶囊，destructive 红字浅红底。 */
  variant?: "default" | "destructive";
  /** 关闭回调（到时自动关时触发）。 */
  onClose?: () => void;
  /** Portal 目标，默认 document.body。 */
  container?: HTMLElement | null;
  /** 附加 className，只落在根元素。 */
  className?: string;
  /** 附加内联样式，只落在根元素。 */
  style?: CSSProperties;
}

/** 声明式 Toast；日常优先用函数式 toast()。 */
export function Toast({
  open,
  children,
  duration = 2500,
  icon,
  variant = "default",
  onClose,
  container,
  className,
  style,
}: ToastProps) {
  const onCloseRef = useRef(onClose);
  // 退出保留挂载：open 变 false 后先播退出动画再卸载；重开取消计时。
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
      prefersReducedMotion() ? 0 : TOAST_EXIT_MS,
    );
    return () => clearTimeout(timer);
    // rendered 只作门闩，不参与依赖重跑。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // 更新回调引用，不重置自动关闭计时器。
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || duration <= 0) {
      return;
    }

    // 非 kit 取值：自动关闭时长默认 2500ms。
    const timer = window.setTimeout(() => {
      onCloseRef.current?.();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [open, duration]);

  if (!rendered || typeof document === "undefined") {
    return null;
  }

  const target = container ?? document.body;

  const rootClassName = [
    "ad-toast",
    exiting && "ad-toast-closed",
    variant === "destructive" && "ad-toast--destructive",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <div className={rootClassName} style={style}>
      <div className="ad-toast__pill ad-glass">
        {icon != null && (
          <span className="ad-toast__icon">
            {icon}
          </span>
        )}
        <span className="ad-toast__text">
          {children}
        </span>
      </div>
    </div>,
    target,
  );
}

