/**
 * Drawer — macOS 源列表侧边栏（组合式 API，与 iOS 同口径）。
 *
 * 量值走 Drawer.css 的 macOS 27 kit 读数：容器 256、行高 Medium 32 /
 * Small 24、选中底 black11% 50% 不透明、13px 标签。旧数据式 API
 * （sections/selectedId/onChange）已删除，改 Drawer + DrawerSection
 * + DrawerItem 组合；嵌套只一层（Item 的 children 为子行）。
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Drawer.css";

/** Drawer 退出动画时长（ms）：照 Konsta UI（MIT）浮层 duration-400 口径。 */
export const DRAWER_EXIT_MS = 400;

/** 是否要求减少动态效果（此时退出动画直接跳过）。 */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}


/** Drawer 属性。 */
export interface DrawerProps {
  /** 形态：kit BG Fullscreen / Floating Window。默认 fullscreen。 */
  variant?: "fullscreen" | "floating";
  /** 弹出模式开关：传 open/defaultOpen 才启用浮层滑入，不传为静态侧边栏。 */
  open?: boolean;
  /** 非受控初始开关（弹出模式）。 */
  defaultOpen?: boolean;
  /** 开关变化回调 onChange(open)：遮罩/Esc 关闭时触发。 */
  onChange?: (open: boolean) => void;
  /** 弹出侧：默认 left。 */
  side?: "left" | "right";
  /** 点遮罩是否关闭，默认 true。 */
  maskClosable?: boolean;
  /** 顶部固定内容（如标题或搜索）。 */
  header?: ReactNode;
  /** 底部固定内容（如账号行）。 */
  footer?: ReactNode;
  /** 搜索区：占位文字与 onChange(value)；不传不渲染。 */
  search?: { placeholder?: string; onChange?: (value: string) => void };
  /** 行尺寸：macOS Item Small 24 / Medium 32。默认 "medium"（桌面独有）。 */
  size?: "small" | "medium";
  /** DrawerSection 组合内容。 */
  children?: ReactNode;
  /** 附加 className，只落在根元素。 */
  className?: string;
  /** 附加内联样式，只落在根元素。 */
  style?: CSSProperties;
}

/** DrawerSection 属性。 */
export interface DrawerSectionProps {
  /** 分组标题，Bold 11/14 tertiary。 */
  title?: string;
  /** DrawerItem 组合内容。 */
  children?: ReactNode;
  /** 附加 className，只落在根元素。 */
  className?: string;
  /** 附加内联样式，只落在根元素。 */
  style?: CSSProperties;
}

/** DrawerItem 尾侧指示形态。 */
export type DrawerTrailing =
  | "toggle"
  | "symbol"
  | "info"
  | "submenu"
  | "checkmark"
  | "detail";

/** DrawerItem 属性。 */
export interface DrawerItemProps {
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
  trailing?: DrawerTrailing;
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
export function Drawer({
  variant = "fullscreen",
  open,
  defaultOpen,
  onChange,
  side = "left",
  maskClosable = true,
  header,
  footer,
  search,
  size = "medium",
  children,
  className,
  style,
}: DrawerProps) {
  const [query, setQuery] = useState("");
  // 备注: 弹出模式受控/非受控一对，不传 open/defaultOpen 时静态渲染
  const overlayMode = open !== undefined || defaultOpen !== undefined;
  const [innerOpen, setInnerOpen] = useState(defaultOpen ?? false);
  const isOpen = open ?? innerOpen;
  // 退出保留挂载（仅弹出模式）：关闭后先播 400ms 滑出+遮罩淡出再卸载；
  // 退出中重开取消卸载计时。静态侧边栏不受影响。
  const [rendered, setRendered] = useState(overlayMode && isOpen);
  const exiting = overlayMode && rendered && !isOpen;
  useEffect(() => {
    if (!overlayMode) return;
    if (isOpen) {
      setRendered(true);
      return;
    }
    if (!rendered) return;
    const timer = setTimeout(
      () => setRendered(false),
      prefersReducedMotion() ? 0 : DRAWER_EXIT_MS,
    );
    return () => clearTimeout(timer);
    // rendered 只作门闩，不参与依赖重跑。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overlayMode, isOpen]);
  const close = () => {
    if (!isOpen) return;
    if (open === undefined) setInnerOpen(false);
    onChange?.(false);
  };
  useEffect(() => {
    if (!overlayMode || !isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const showSearch = search !== undefined;
  const rootClass = [
    "ad-drawer",
    `ad-drawer--${variant}`,
    size === "small" ? "ad-drawer--small" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  const inner = (
    <>
      {header != null && <div className="ad-drawer-header">{header}</div>}
      {showSearch ? (
        <div className="ad-drawer-search">
          <input
            className="ad-drawer-search-input"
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
      <div className="ad-drawer-scroll">{children}</div>
      {footer != null && <div className="ad-drawer-footer">{footer}</div>}
    </>
  );
  if (!overlayMode) return <aside className={rootClass} style={style}>{inner}</aside>;
  if (!rendered) return null;
  return createPortal(
    <div className={`ad-drawer-overlay${exiting ? " ad-drawer-overlay--closed" : ""}`}>
      <div className="ad-drawer__mask" onClick={() => maskClosable && close()} />
      <aside className={`${rootClass} ad-drawer--overlay ad-drawer--side-${side}`} style={style}>{inner}</aside>
    </div>,
    document.body,
  );
}

/** 侧边栏分组。 */
export function DrawerSection({
  title,
  children,
  className,
  style,
}: DrawerSectionProps) {
  const rootClass = ["ad-drawer-section", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={rootClass} style={style}>
      {title != null && <h2 className="ad-drawer-section-header">{title}</h2>}
      {children}
    </div>
  );
}

/** 侧边栏行。 */
export function DrawerItem({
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
}: DrawerItemProps) {
  const [expanded, setExpanded] = useState(true);
  const [toggleOn, setToggleOn] = useState(false);
  const hasChildren = children != null;
  const rowClass = [
    "ad-drawer-row",
    `ad-drawer-row--level-${level}`,
    selected ? "ad-drawer-row-selected" : "",
    disabled ? "ad-drawer-row--disabled" : "",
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
        {icon != null && <span className="ad-drawer-row-icon">{icon}</span>}
        <span className="ad-drawer-row-label">{title}</span>
        {trailing === "toggle" ? (
          <span
            className={`ad-drawer-switch${toggleOn ? " is-on" : ""}`}
            onClick={(event) => {
              event.stopPropagation();
              if (!disabled) setToggleOn((prev) => !prev);
            }}
          >
            <span className="ad-drawer-switch__track">
              <span className="ad-drawer-switch__knob" />
            </span>
          </span>
        ) : null}
        {trailing === "symbol" ? (
          <span className="ad-drawer-row-badge">◆</span>
        ) : null}
        {trailing === "info" ? (
          <span className="ad-drawer-row-badge">ⓘ</span>
        ) : null}
        {trailing === "checkmark" ? (
          <span className="ad-drawer-row-badge">✓</span>
        ) : null}
        {trailing === "detail" ? (
          <span className="ad-drawer-row-badge">›</span>
        ) : null}
        {trailing === "submenu" || hasChildren ? (
          <span
            className={`ad-drawer-row-badge ad-drawer-row-chevron${expanded ? " is-open" : ""}`}
          >
            ›
          </span>
        ) : null}
      </button>
      {hasChildren && expanded ? (
        <div className="ad-drawer-row-sub">{children}</div>
      ) : null}
    </div>
  );
}
