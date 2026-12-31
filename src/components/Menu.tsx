/** Menu 菜单：锚点弹出，条目数组驱动，结果 {action, reason}。 */
/**
 * Menu — iOS 27 菜单（UIMenu）。Liquid Glass 卡片，半径 32，
 * iPhone 宽 250 / iPad 宽 238，行高 42（iPad 38；带副标题 60 / iPad 54），
 * 图标在前、文字在后，1pt 分隔线，destructive 红字，
 * 可选勾选标记、分组标题、副标题、快捷键、子菜单指示与顶部快捷操作行。
 * 用 trigger 锚定（自管开合）或 open + anchorRect 受控。
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./Menu.css";

/** Menu 退出动画时长（ms）：照 Konsta UI（MIT）浮层短时 duration 口径。 */
export const MENU_EXIT_MS = 180;

/** 是否要求减少动态效果（此时退出动画直接跳过）。 */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** 菜单条目语义角色。 */
export type MenuItemRole = "default" | "destructive";

/** Menu 的一行（或分组标题 / 分隔线）。 */
export interface MenuItem {
  /** 行文字；纯分组标题时与 sectionTitle 配合可不传。 */
  label?: ReactNode;
  /** 前导图标（28 宽槽位）。 */
  icon?: ReactNode;
  /** destructive 时文字与图标红字，默认 default。 */
  role?: MenuItemRole;
  /** 可选条目（kit Menu Item - Selectable）：true 显示前导勾，传了即预留槽位。 */
  checked?: boolean;
  /** 禁用行变灰且不可点。 */
  disabled?: boolean;
  /** 在本行下方渲染发丝分隔线（或无 label 时单独一条）。 */
  separator?: boolean;
  /** 本行上方的分组标题（或单独一行）。 */
  sectionTitle?: string;
  /** 点击回调，在菜单关闭前触发。 */
  onClick?: () => void;
  /** 副标题（kit Title + Subtitle）：标题下方第二行，行高 60（iPad 54）。 */
  subtitle?: string;
  /** 右侧快捷键文字（kit Right Accessory / Shortcuts），如 "⌘C"，由调用方给原文。 */
  shortcut?: string;
  /** 子菜单指示（kit Right Accessory / Submenu）：右侧 chevron；嵌套菜单由调用方在 onClick 里打开。 */
  submenu?: boolean;
}

/** Menu 顶部快捷操作（kit Quick Action 68×50 / iPhone Control Group Button 68×57）。 */
export interface MenuQuickAction {
  /** 操作文字。 */
  label: string;
  /** 操作图标，显示在文字上方。 */
  icon?: ReactNode;
  /** destructive 红字，默认 default。 */
  role?: MenuItemRole;
  /** 禁用变灰且不可点。 */
  disabled?: boolean;
  /** 点击回调，在菜单关闭前触发。 */
  onClick?: () => void;
}

/** 菜单锚定的视口矩形（如 getBoundingClientRect 的结果）。 */
export interface MenuAnchorRect {
  top: number;
  left: number;
  bottom: number;
  right: number;
  width: number;
  height: number;
}

/** Menu 属性。 */
export interface MenuProps {
  /** 行、分组标题与分隔线，按顺序排列。 */
  items: MenuItem[];
  /** 触发元素；点击切换锚定于它的菜单。传了且未传 open 时自管开合。 */
  trigger?: ReactNode;
  /** 受控开合；不传由 trigger 自管。 */
  open?: boolean;
  /** 菜单应关闭时回调（点条目、Esc、点外部）。 */
  onClose?: () => void;
  /** 无 trigger 受控时的锚点矩形。 */
  anchorRect?: MenuAnchorRect;
  /** 卡片宽，默认 244（macOS kit Menus Regular）。 */
  width?: number;
  /** 卡片附加 className。 */
  className?: string;
  /** Portal 目标，默认 document.body；命令式 show* 传其挂载槽以继承外观属性与层级。 */
  container?: HTMLElement | null;
  /** 顶部快捷操作行（kit Quick Action / Control Group），横排在条目上方。 */
  quickActions?: MenuQuickAction[];
}

interface Placement {
  top: number;
  left: number;
  above: boolean;
  /** 缩放原点 x（px，相对卡片左缘）：锚点中心夹到卡片范围内。 */
  originX: number;
}

/** 锚点下拉菜单，经 portal 渲染到 document.body。 */
export function Menu({
  items,
  trigger,
  open: openProp,
  onClose,
  anchorRect,
  width: widthProp,
  className,
  container,
  quickActions,
}: MenuProps) {
  const baseWidth =
    widthProp ??
    (typeof window !== "undefined" && window.innerWidth >= 768 ? 238 : 250);
  const width =
    typeof window !== "undefined"
      ? Math.min(baseWidth, window.innerWidth - 16)
      : baseWidth;
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  // 退出保留挂载：open 变 false 后先播 180ms 缩放淡出再卸载；
  // 退出中重开取消卸载计时。初始受控 open 时直接挂载。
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
      prefersReducedMotion() ? 0 : MENU_EXIT_MS,
    );
    return () => clearTimeout(timer);
    // rendered 只作门闩，不参与依赖重跑。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const [placement, setPlacement] = useState<Placement | null>(null);

  const close = useCallback(() => {
    setOpenState(false);
    onClose?.();
  }, [onClose]);

  const measure = useCallback(() => {
    const rect =
      anchorRect ?? triggerRef.current?.getBoundingClientRect() ?? null;
    if (!rect) return;
    const estHeight =
      // 桌面行高 24、副标题行 36、快捷操作行 48（见 Menu.css 桌面档）。
      items.reduce((sum, item) => sum + (item.subtitle ? 36 : 24), 0) +
      (quickActions?.length ? 48 : 0) +
      20;
    const above =
      rect.bottom + 8 + estHeight > window.innerHeight &&
      rect.top > estHeight;
    const left = Math.max(
      8,
      Math.min(rect.left, window.innerWidth - width - 8),
    );
    setPlacement({
      top: above ? rect.top - 8 - estHeight : rect.bottom + 8,
      left,
      above,
      // 原点对准锚点中心；卡片被视口夹住时把原点夹回卡片内。
      originX: Math.max(
        0,
        Math.min(rect.left + rect.width / 2 - left, width),
      ),
    });
  }, [anchorRect, items, quickActions, width]);

  useEffect(() => {
    if (!open) return;
    measure();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, measure, close]);

  const hasCheckSlot = items.some((i) => i.checked !== undefined);
  const hasIconSlot = items.some((i) => i.icon != null);

  return (
    <>
      {trigger != null && (
        <span
          ref={triggerRef}
          className="ad-menu-trigger"
          onClick={() => (open ? close() : setOpenState(true))}
        >
          {trigger}
        </span>
      )}
      {rendered &&
        placement &&
        createPortal(
          <div className={`ad-menu-scrim${exiting ? " ad-menu-scrim-closed" : ""}`} onClick={open ? close : undefined}>
            <div
              className={`ad-menu ad-glass${placement.above ? " ad-menu-above" : ""}${exiting ? " ad-menu-closed" : ""}${className ? ` ${className}` : ""}`}
              style={{
                top: placement.top,
                left: placement.left,
                width,
                // 缩放原点落在锚点一侧：下方弹出贴上缘，上方弹出贴下缘。
                transformOrigin: `${placement.originX}px ${placement.above ? "100%" : "0px"}`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {quickActions != null && quickActions.length > 0 && (
                <div className="ad-menu-quick-actions">
                  {quickActions.map((action, i) => (
                    <button
                      key={i}
                      type="button"
                      disabled={action.disabled}
                      className={`ad-menu-quick-action${
                        action.role === "destructive"
                          ? " ad-menu-item-destructive"
                          : ""
                      }`}
                      onClick={() => {
                        action.onClick?.();
                        close();
                      }}
                    >
                      {action.icon != null && (
                        <span className="ad-menu-quick-action-icon">
                          {action.icon}
                        </span>
                      )}
                      <span className="ad-menu-quick-action-label">
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {items.map((item, i) => (
                <div key={i}>
                  {item.sectionTitle != null && (
                    <div className="ad-menu-section">{item.sectionTitle}</div>
                  )}
                  {item.label != null && (
                    <button
                      type="button"
                      disabled={item.disabled}
                      className={[
                        "ad-menu-item",
                        item.subtitle ? "ad-menu-item-subtitle-row" : "",
                        item.role === "destructive"
                          ? "ad-menu-item-destructive"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => {
                        item.onClick?.();
                        close();
                      }}
                    >
                      {hasCheckSlot && (
                        <span className="ad-menu-check">
                          {item.checked && (
                            <svg
                              viewBox="0 0 16 16"
                              width="14"
                              height="14"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M2.5 8.5 6 12 13.5 4" />
                            </svg>
                          )}
                        </span>
                      )}
                      {hasIconSlot && (
                        <span className="ad-menu-icon">
                          {item.icon}
                        </span>
                      )}
                      <span className="ad-menu-label">
                        <span className="ad-menu-title">{item.label}</span>
                        {item.subtitle != null && (
                          <span className="ad-menu-subtitle">
                            {item.subtitle}
                          </span>
                        )}
                      </span>
                      {item.shortcut != null && (
                        <span className="ad-menu-shortcut">{item.shortcut}</span>
                      )}
                      {item.submenu && (
                        <span className="ad-menu-submenu">
                          <svg
                            viewBox="0 0 8 14"
                            width="8"
                            height="14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m1.5 1.5 5 5.5-5 5.5" />
                          </svg>
                        </span>
                      )}
                    </button>
                  )}
                  {item.separator && <div className="ad-menu-separator" />}
                </div>
              ))}
            </div>
          </div>,
          container ?? document.body,
        )}
    </>
  );
}
