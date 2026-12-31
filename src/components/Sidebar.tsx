/**
 * Sidebar — macOS 源列表侧边栏（组合式 API，与 iOS 同口径）。
 *
 * 量值走 Sidebar.css 的 macOS 27 kit 读数：容器 256、行高 Medium 32 /
 * Small 24、选中底 black11% 50% 不透明、13px 标签。旧数据式 API
 * （sections/selectedId/onChange）已删除，改 Sidebar + SidebarSection
 * + SidebarItem 组合；嵌套只一层（Item 的 children 为子行）。
 */
import { useState, type CSSProperties, type ReactNode } from "react";
import "./Sidebar.css";

/** Sidebar 属性。 */
export interface SidebarProps {
  /** 形态：kit BG Fullscreen / Floating Window。默认 fullscreen。 */
  variant?: "fullscreen" | "floating";
  /** 顶部固定内容（如标题或搜索）。 */
  header?: ReactNode;
  /** 底部固定内容（如账号行）。 */
  footer?: ReactNode;
  /** 搜索区：占位文字与 onChange(value)；不传不渲染。 */
  search?: { placeholder?: string; onChange?: (value: string) => void };
  /** 行尺寸：macOS Item Small 24 / Medium 32。默认 "medium"（桌面独有）。 */
  size?: "small" | "medium";
  /** SidebarSection 组合内容。 */
  children?: ReactNode;
  /** 附加 className，只落在根元素。 */
  className?: string;
  /** 附加内联样式，只落在根元素。 */
  style?: CSSProperties;
}

/** SidebarSection 属性。 */
export interface SidebarSectionProps {
  /** 分组标题，Bold 11/14 tertiary。 */
  title?: string;
  /** SidebarItem 组合内容。 */
  children?: ReactNode;
  /** 附加 className，只落在根元素。 */
  className?: string;
  /** 附加内联样式，只落在根元素。 */
  style?: CSSProperties;
}

/** SidebarItem 尾侧指示形态。 */
export type SidebarTrailing =
  | "toggle"
  | "symbol"
  | "info"
  | "submenu"
  | "checkmark"
  | "detail";

/** SidebarItem 属性。 */
export interface SidebarItemProps {
  /** 行标题，Regular 13/16。 */
  title: string;
  /** 左侧图标节点（20 宽槽位）。 */
  icon?: ReactNode;
  /** 是否选中（选中底色）。 */
  selected?: boolean;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 缩进层级 0/1/2。 */
  level?: 0 | 1 | 2;
  /** 尾侧指示形态。 */
  trailing?: SidebarTrailing;
  /** 点击回调（有 children 时同时展开/收起子行）。 */
  onClick?: () => void;
  /** 子行（只一层嵌套）。 */
  children?: ReactNode;
  /** 附加 className，只落在根元素。 */
  className?: string;
  /** 附加内联样式，只落在根元素。 */
  style?: CSSProperties;
}

/** macOS 侧边栏容器。 */
export function Sidebar({
  variant = "fullscreen",
  header,
  footer,
  search,
  size = "medium",
  children,
  className,
  style,
}: SidebarProps) {
  const [query, setQuery] = useState("");
  const showSearch = search !== undefined;
  const rootClass = [
    "ad-sidebar",
    `ad-sidebar--${variant}`,
    size === "small" ? "ad-sidebar--small" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <aside className={rootClass} style={style}>
      {header != null && <div className="ad-sidebar-header">{header}</div>}
      {showSearch ? (
        <div className="ad-sidebar-search">
          <input
            className="ad-sidebar-search-input"
            type="search"
            value={query}
            placeholder={search?.placeholder ?? "搜索"}
            onChange={(event) => {
              setQuery(event.target.value);
              search?.onChange?.(event.target.value);
            }}
          />
        </div>
      ) : null}
      <div className="ad-sidebar-scroll">{children}</div>
      {footer != null && <div className="ad-sidebar-footer">{footer}</div>}
    </aside>
  );
}

/** 侧边栏分组。 */
export function SidebarSection({
  title,
  children,
  className,
  style,
}: SidebarSectionProps) {
  const rootClass = ["ad-sidebar-section", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={rootClass} style={style}>
      {title != null && <h2 className="ad-sidebar-section-header">{title}</h2>}
      {children}
    </div>
  );
}

/** 侧边栏行。 */
export function SidebarItem({
  title,
  icon,
  selected = false,
  disabled = false,
  level = 0,
  trailing,
  onClick,
  children,
  className,
  style,
}: SidebarItemProps) {
  const [expanded, setExpanded] = useState(true);
  const [toggleOn, setToggleOn] = useState(false);
  const hasChildren = children != null;
  const rowClass = [
    "ad-sidebar-row",
    `ad-sidebar-row--level-${level}`,
    selected ? "ad-sidebar-row-selected" : "",
    disabled ? "ad-sidebar-row--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const handleClick = () => {
    if (disabled) return;
    if (hasChildren) setExpanded((prev) => !prev);
    onClick?.();
  };
  return (
    <div className={className} style={style}>
      <button
        type="button"
        className={rowClass}
        disabled={disabled}
        onClick={handleClick}
      >
        {icon != null && <span className="ad-sidebar-row-icon">{icon}</span>}
        <span className="ad-sidebar-row-label">{title}</span>
        {trailing === "toggle" ? (
          <span
            className={`ad-sidebar-switch${toggleOn ? " is-on" : ""}`}
            onClick={(event) => {
              event.stopPropagation();
              if (!disabled) setToggleOn((prev) => !prev);
            }}
          >
            <span className="ad-sidebar-switch__track">
              <span className="ad-sidebar-switch__knob" />
            </span>
          </span>
        ) : null}
        {trailing === "symbol" ? (
          <span className="ad-sidebar-row-badge">◆</span>
        ) : null}
        {trailing === "info" ? (
          <span className="ad-sidebar-row-badge">ⓘ</span>
        ) : null}
        {trailing === "checkmark" ? (
          <span className="ad-sidebar-row-badge">✓</span>
        ) : null}
        {trailing === "detail" ? (
          <span className="ad-sidebar-row-badge">›</span>
        ) : null}
        {trailing === "submenu" || hasChildren ? (
          <span
            className={`ad-sidebar-row-badge ad-sidebar-row-chevron${expanded ? " is-open" : ""}`}
          >
            ›
          </span>
        ) : null}
      </button>
      {hasChildren && expanded ? (
        <div className="ad-sidebar-row-sub">{children}</div>
      ) : null}
    </div>
  );
}
