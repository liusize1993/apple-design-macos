/** macOS 工具栏：底部/顶部玻璃条，条目数组驱动。 */
import type { CSSProperties, ReactNode } from "react";
import "./Toolbar.css";

/** Toolbar 条目角色。 */
export type ToolbarItemRole =
  | "default"
  | "prominent"
  | "destructive"
  | "separator"
  | "spacer";

/** Toolbar 的一个条目。 */
export interface ToolbarItem {
  /** 图标节点（SVG）；纯文字、分隔线、占位条目可不传。 */
  icon?: ReactNode;
  /** 图标旁的文字标签。 */
  label?: string;
  /** 点击回调；分隔线/占位条目不传。 */
  onClick?: () => void;
  /**
   * prominent 为 tint 玻璃底主操作，destructive 红字，
   * separator 为发丝分隔线，spacer 为胶囊内弹性占位。
   */
  role?: ToolbarItemRole;
  /** 分组键：相邻同键共用一个玻璃胶囊，换键另起胶囊。 */
  group?: string | number;
  /** 禁用条目变淡且不可点。 */
  disabled?: boolean;
  /** 选中态：选中填充底。 */
  selected?: boolean;
  /** 着色态：使用 tint 色图标和文字。 */
  tinted?: boolean;
}

/** Toolbar 尺寸（按钮母版高）：34 / 44 / 48。 */
export type ToolbarSize = 34 | 44 | 48;

/** Toolbar 属性。 */
export interface ToolbarProps {
  /** 条目数组，按 group 分进玻璃胶囊。 */
  items?: ToolbarItem[];
  /** 任意内容，渲染进单个玻璃胶囊（与 items 二选一）。 */
  children?: ReactNode;
  /** bottom（默认）贴底安全区上方，top 贴顶安全区下方。 */
  placement?: "bottom" | "top";
  /** 胶囊高；不传时按 placement 使用默认尺寸。 */
  size?: ToolbarSize;
  /** 非激活态：整条变淡且不可点。 */
  inactive?: boolean;
  /** 方向：vertical 时胶囊竖排，默认 horizontal。 */
  orientation?: "horizontal" | "vertical";
  /** 附加 className，落在根元素。 */
  className?: string;
  /** 附加内联样式，落在根元素。 */
  style?: CSSProperties;
}

/** 把条目按相邻相同 group 切成组。 */
function groupItems(items: ToolbarItem[]): ToolbarItem[][] {
  const groups: ToolbarItem[][] = [];

  for (const item of items) {
    const last = groups[groups.length - 1];

    if (last && last[0].group === item.group) {
      last.push(item);
    } else {
      groups.push([item]);
    }
  }

  return groups;
}

/** 渲染一个条目：按钮、分隔线或占位。 */
function ToolbarItemView({
  item,
  inactive,
}: {
  item: ToolbarItem;
  inactive?: boolean;
}): ReactNode {
  if (item.role === "separator") {
    return <span className="ad-toolbar-separator" />;
  }

  if (item.role === "spacer") {
    return <span className="ad-toolbar-spacer" />;
  }

  return (
    <button
      type="button"
      disabled={item.disabled || inactive}
      className={`ad-toolbar-item${
        item.role === "prominent" ? " ad-toolbar-item-prominent" : ""
      }${
        item.role === "destructive" ? " ad-toolbar-item-destructive" : ""
      }${item.selected ? " ad-toolbar-item-selected" : ""}${
        item.tinted ? " ad-toolbar-item-tinted" : ""
      }`}
      onClick={item.onClick}
    >
      {item.icon != null && (
        <span className="ad-toolbar-item-icon">{item.icon}</span>
      )}
      {item.label != null && (
        <span className="ad-toolbar-item-label">{item.label}</span>
      )}
    </button>
  );
}

/** macOS 玻璃工具栏；支持顶部、底部、尺寸及横向或纵向布局。 */
export function Toolbar({
  items,
  children,
  placement = "bottom",
  size,
  inactive = false,
  orientation = "horizontal",
  className,
  style,
}: ToolbarProps): ReactNode {
  return (
    <div
      className={`ad-toolbar ad-toolbar-${placement}${
        size != null ? ` ad-toolbar-size-${size}` : ""
      }${inactive ? " ad-toolbar-inactive" : ""}${
        orientation === "vertical" ? " ad-toolbar-vertical" : ""
      }${className ? ` ${className}` : ""}`}
      style={style}
    >
      {children != null ? (
        <div className="ad-toolbar-capsule ad-glass">{children}</div>
      ) : (
        groupItems(items ?? []).map((group, groupIndex) => (
          <div
            key={groupIndex}
            className="ad-toolbar-capsule ad-glass"
          >
            {group.map((item, itemIndex) => (
              <ToolbarItemView
                key={itemIndex}
                item={item}
                inactive={inactive}
              />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
