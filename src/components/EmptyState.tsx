/**
 * EmptyState — iOS 27 content-unavailable view
 * (UIContentUnavailableView). Centered 40pt symbol, Bold 22 title,
 * Medium 22 secondary message, optional Glass Prominent 334x52
 * action button.
 */
import type { ReactNode } from "react";
import "./EmptyState.css";

/** Props for {@link EmptyState}. */
export interface EmptyStateProps {
  /** 形态（与 iOS 同口径）：largeSymbol 大符号 / symbolInCircle 圆内符号 / titleAndSubtitle 纯文字。 */
  variant?: "largeSymbol" | "symbolInCircle" | "titleAndSubtitle";
  /** Large symbol above the title, rendered at 40pt. */
  icon?: ReactNode;
  /** Headline, Bold 22/26. */
  title: ReactNode;
  /** Optional explanation, Medium 22 secondary. */
  message?: ReactNode;
  /** Optional action button title (Glass Prominent capsule). */
  actionLabel?: string;
  /** Called when the action button is tapped. */
  onClick?: () => void;
  /** Extra class on the container. */
  className?: string;
}

/** Centered empty-state placeholder; fills its container. */
export function EmptyState({
  variant = "largeSymbol",
  icon,
  title,
  message,
  actionLabel,
  onClick,
  className,
}: EmptyStateProps) {
  return (
    <div className={`ad-emptystate ad-emptystate--${variant}${className ? ` ${className}` : ""}`}>
      {variant !== "titleAndSubtitle" && icon != null && (
        <div className="ad-emptystate-icon">
          {icon}
        </div>
      )}
      <div className="ad-emptystate-title">{title}</div>
      {message != null && (
        <div className="ad-emptystate-message">{message}</div>
      )}
      {actionLabel != null && (
        <button
          type="button"
          className="ad-emptystate-action"
          onClick={onClick}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
