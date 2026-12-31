import { useRef } from "react";
import type {
  CSSProperties,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
} from "react";
import { useAsyncAction } from "../useAsyncAction";
import { Progressbar } from "./Progressbar";
import "./Button.css";

/** Button 视觉样式，对应 iOS 27 kit 的按钮配置（configuration）。 */
export type ButtonVariant =
  | "prominent" // Bordered Prominent：实心 tint 底、白字（destructive 时降为红字浅红底，见下）
  | "gray" // Bordered：灰底 #767680 12%、tint 字（destructive 时红 14% 底、红字）
  | "plain" // Borderless：纯文字，无底
  | "glass" // Liquid Glass：玻璃底、label 字；destructive 时玻璃底、红字
  | "glassProminent"; // Glass Prominent：tint 玻璃底、白字；destructive 时玻璃底、红字

/** Button 尺寸（kit 母版名）：small 高 28 / medium 高 34 / large 高 50（glass large 高 46；触控区均 ≥44）。kit Glass 行的 Regular 与 medium 同为 34，不另设档。 */
export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps {
  /** 按钮文字内容；只传 icon 不传 children 时为圆形图标按钮。 */
  children?: ReactNode;
  /** 视觉样式，默认 "prominent"。 */
  variant?: ButtonVariant;
  /** 尺寸，默认 "medium"。 */
  size?: ButtonSize;
  /**
   * 语义角色；"destructive" 时一律红字、永不实心红底：prominent/gray
   * 为红 14% 浅底红字，plain 为无底红字，glass/glassProminent 为玻璃底红字。
   */
  role?: "destructive";
  /** 自定义 tint 颜色（任意 CSS 颜色值），默认系统蓝 --ad-blue。 */
  tint?: string;
  /** 左侧图标（任意 ReactNode，如内联 SVG）。 */
  icon?: ReactNode;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 是否加载中：显示转圈、禁用点击，与异步 onClick 的 pending 同一形态。 */
  loading?: boolean;
  /** 点击回调；返回 Promise 时按钮会进入 pending 加载状态并在结束后恢复。 */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void | Promise<void>;
  /** 原生 button type（type 归原生，视觉样式用 variant），默认 "button"。 */
  type?: "button" | "submit" | "reset";
  /** 是否撑满容器宽度。 */
  fullWidth?: boolean;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/** 判断返回值是否为 Promise / thenable，避免同步回调闪烁加载状态。 */
function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  return (
    (typeof value === "object" || typeof value === "function") &&
    value !== null &&
    typeof (value as { then?: unknown }).then === "function"
  );
}

/**
 * Button — iOS 27 胶囊按钮。
 * 全圆角胶囊形，按压时整体 opacity 降到 0.6（不缩放），
 * small / medium 的视觉高度小于 44 时用 ::after 把触控区撑到 44。
 */
export function Button({
  children,
  variant = "prominent",
  size = "medium",
  role,
  tint,
  icon,
  disabled = false,
  loading = false,
  onClick,
  type = "button",
  fullWidth = false,
  className,
  style,
}: ButtonProps) {
  const { pending: asyncPending, run } = useAsyncAction();
  const pending = asyncPending || loading;
  // 同一 tick 内的连续点击可能发生在 React 重渲染之前，用 ref 同步拦截重入。
  const inFlightRef = useRef(false);

  const destructive = role === "destructive";
  // destructive 一律红字、永不实心红底：不喂给 prominent/glassProminent 的 tint 填充槽。
  const effectiveTint = destructive ? undefined : tint;
  const iconOnly = children === undefined || children === null;

  const classes = [
    "ad-button",
    `ad-button--${variant}`,
    `ad-button--${size}`,
    destructive ? "ad-button--destructive" : "",
    variant === "glass" || variant === "glassProminent" ? "ad-glass" : "",
    fullWidth ? "ad-button--full-width" : "",
    iconOnly ? "ad-button--icon-only" : "",
    pending ? "ad-button--pending" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties = {
    ...(effectiveTint
      ? ({ "--ad-button-tint": effectiveTint } as CSSProperties)
      : null),
    ...style,
  };

  const isDisabled = disabled || pending;

  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (!onClick || isDisabled || inFlightRef.current) {
      return;
    }
    const result = onClick(event);
    if (isPromiseLike(result)) {
      inFlightRef.current = true;
      // onClick 内部的错误处理由调用方负责，这里吸收拒绝以避免产生未处理的 Promise rejection。
      void run(async () => {
        try {
          await result;
        } finally {
          inFlightRef.current = false;
        }
      }).catch(() => {});
    }
  };

  // macOS Progressbar size 为像素数：small 14 / 其余 20（iOS regular 档）。
  const spinnerSize = size === "small" ? 14 : 20;
  const renderedIcon = pending ? (
    <Progressbar
      variant="circular"
      size={spinnerSize}
      tint="currentColor"
    />
  ) : (
    icon
  );

  return (
    <button
      type={type}
      className={classes}
      style={mergedStyle}
      disabled={isDisabled}
      data-pending={pending ? "" : undefined}
      onClick={handleClick}
    >
      {renderedIcon !== undefined && renderedIcon !== null ? (
        <span className="ad-button__icon">
          {renderedIcon}
        </span>
      ) : null}
      {iconOnly ? null : <span className="ad-button__label">{children}</span>}
    </button>
  );
}
