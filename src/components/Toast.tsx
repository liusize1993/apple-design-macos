/**
 * 苹果套件无此组件，量值为非 kit 取值。
 */

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Toast.css";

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

  if (!open || typeof document === "undefined") {
    return null;
  }

  const target = container ?? document.body;

  const rootClassName = [
    "ad-toast",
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

