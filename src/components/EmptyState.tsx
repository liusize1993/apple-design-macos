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
  /** Large symbol above the title, rendered at 40pt. */
  icon?: ReactNode;
  /** Headline, Bold 22/26. */
  title: ReactNode;
  /** Optional explanation, Medium 22 secondary. */
  message?: ReactNode;
  /** Optional action button title (Glass Prominent capsule). */
  actionLabel?: string;
  /** Called when the action button is tapped. */
  onAction?: () => void;
  /** Extra class on the container. */
  className?: string;
}

/** Centered empty-state placeholder; fills its container. */
export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div className={`ad-emptystate${className ? ` ${className}` : ""}`}>
      {icon != null && (
        <div className="ad-emptystate-icon" aria-hidden="true">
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
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
