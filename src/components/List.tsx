/**
 * List / ListGroup / ListItem — iOS 26 Settings-style list.
 * Grouped: gray grouped background, white rounded cards inset by 16.
 * Plain: full-width rows on the system background with hairline separators.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import "./List.css";

/** Visual style of a {@link List}. */
export type ListStyle = "grouped" | "insetGrouped" | "plain";

/** Props for {@link List}. */
export interface ListProps {
  /**
   * `"grouped"` (default) and `"insetGrouped"` render white rounded cards on
   * the grouped background; `"plain"` renders full-width rows.
   */
  variant?: ListStyle;
  /** Sections (or bare rows) inside the list. */
  children?: ReactNode;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/**
 * A scrollable iOS list. Compose with {@link ListGroup} and {@link ListItem}.
 *
 * @example
 * ```tsx
 * <List>
 *   <ListGroup header="Section Heading" footer="Subtitle">
 *     <ListItem title="Title" accessory="chevron" onClick={open} />
 *   </ListGroup>
 * </List>
 * ```
 */
export function List({ variant = "grouped", children, className }: ListProps) {
  const classes = ["ad-list", `ad-list--${variant}`, className]
    .filter(Boolean)
    .join(" ");
  return <div className={classes}>{children}</div>;
}

/** Props for {@link ListGroup}. */
export interface ListGroupProps {
  /** Section header, 13pt secondary label above the card. Not uppercased. */
  header?: ReactNode;
  /** Section footer, 13pt secondary label below the card. */
  footer?: ReactNode;
  /** Rows inside the section card. */
  children?: ReactNode;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/** One grouped card with an optional header and footer. */
export function ListGroup({
  header,
  footer,
  children,
  className,
}: ListGroupProps) {
  const classes = ["ad-list-group", className].filter(Boolean).join(" ");
  return (
    <section className={classes}>
      {header != null && <div className="ad-list-group__header">{header}</div>}
      <div className="ad-list-group__card">{children}</div>
      {footer != null && <div className="ad-list-group__footer">{footer}</div>}
    </section>
  );
}

/** Trailing accessory glyph of a {@link ListItem}. */
export type ListItemAccessory = "chevron" | "checkmark" | "detail" | "none";

/** Row layout type of a {@link ListItem}. */
export type ListItemVariant = "value" | "button";

/** 行首图标：节点，或带背景色的配置对象（iconBackground 已删除并入此处，与 iOS 同口径）。 */
export type ListItemIcon =
  | ReactNode
  | { content: ReactNode; background?: string };

/** Props for {@link ListItem}. */
export interface ListItemProps {
  /** Primary label, 17pt. */
  title: ReactNode;
  /** Secondary label under the title, 15pt secondary. Implies tall height. */
  subtitle?: ReactNode;
  /** Right-aligned secondary value text, e.g. the current setting. */
  value?: ReactNode;
  /** 左侧图标（29×29 圆角方块），或 { content, background } 配置对象。 */
  icon?: ListItemIcon;
  /** Trailing glyph: chevron, checkmark, detail (ⓘ) or none. Default `"none"`. */
  accessory?: ListItemAccessory;
  /** Custom trailing node (e.g. a Toggle), rendered before the accessory. */
  trailing?: ReactNode;
  /**
   * `"value"` (default) is a normal row; `"button"` centers tint-colored
   * text like an action row (kit Forms text: "Button").
   */
  variant?: ListItemVariant;
  /** Renders the title in red for destructive actions. */
  destructive?: boolean;
  /** Grays the row out and blocks interaction. */
  disabled?: boolean;
  /** Makes the whole row tappable with a pressed highlight. */
  onClick?: () => void;
  /** Extra class name merged onto the root element. */
  className?: string;
}

function ChevronIcon() {
  return (
    <svg
      className="ad-list-item__accessory-icon"
      width="8"
      height="14"
      viewBox="0 0 8 14"
      fill="none"
    >
      <path
        d="M1.5 1.5 6.5 7l-5 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckmarkIcon() {
  return (
    <svg
      className="ad-list-item__accessory-icon ad-list-item__accessory-icon--check"
      width="17"
      height="13"
      viewBox="0 0 17 13"
      fill="none"
    >
      <path
        d="M1.5 7.5 6 12 15.5 1.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DetailIcon() {
  return (
    <svg
      className="ad-list-item__accessory-icon ad-list-item__accessory-icon--detail"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
    >
      <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="11" cy="6.6" r="1.3" fill="currentColor" />
      <path
        d="M11 10v5.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** One row inside a {@link ListGroup}. */
export function ListItem({
  title,
  subtitle,
  value,
  icon,
  accessory = "none",
  trailing,
  variant = "value",
  destructive = false,
  disabled = false,
  onClick,
  className,
}: ListItemProps) {
  // 行高由副标题决定（height prop 已删除，与 iOS 同口径）。
  const resolvedHeight = subtitle != null ? "tall" : "regular";
  const iconNode =
    icon != null && typeof icon === "object" && "content" in icon
      ? icon.content
      : icon;
  const iconBackground =
    icon != null && typeof icon === "object" && "content" in icon
      ? icon.background
      : undefined;
  const interactive = onClick != null && !disabled;
  const classes = [
    "ad-list-item",
    `ad-list-item--${variant}`,
    `ad-list-item--${resolvedHeight}`,
    icon != null ? "ad-list-item--has-icon" : null,
    destructive ? "ad-list-item--destructive" : null,
    disabled ? "ad-list-item--disabled" : null,
    interactive ? "ad-list-item--interactive" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.();
    }
  };

  const iconStyle: CSSProperties | undefined =
    iconBackground != null ? { background: iconBackground } : undefined;

  return (
    <div
      className={classes}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? onClick : undefined}
      onKeyDown={onClick != null ? handleKeyDown : undefined}
    >
      {variant === "button" ? (
        <span className="ad-list-item__button-title">{title}</span>
      ) : (
        <>
          {icon != null && (
            <span className="ad-list-item__icon" style={iconStyle}>
              {iconNode}
            </span>
          )}
          <span className="ad-list-item__text">
            <span className="ad-list-item__title">{title}</span>
            {subtitle != null && (
              <span className="ad-list-item__subtitle">{subtitle}</span>
            )}
          </span>
          {value != null && <span className="ad-list-item__value">{value}</span>}
          {trailing != null && (
            <span
              className="ad-list-item__trailing"
              onClick={(event) => event.stopPropagation()}
            >
              {trailing}
            </span>
          )}
          {accessory === "chevron" && (
            <span className="ad-list-item__accessory">
              <ChevronIcon />
            </span>
          )}
          {accessory === "checkmark" && (
            <span className="ad-list-item__accessory">
              <CheckmarkIcon />
            </span>
          )}
          {accessory === "detail" && (
            <span className="ad-list-item__accessory">
              <DetailIcon />
            </span>
          )}
        </>
      )}
    </div>
  );
}
