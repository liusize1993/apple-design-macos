/**
 * Menu — iOS 27 menu (UIMenu). Liquid Glass card, radius 32, 250 wide
 * on iPhone (238 on iPad), 42pt rows with the symbol leading and the
 * label after it, 1pt separators, destructive rows in red text,
 * optional checkmarks and section titles. Anchor it with a `trigger`
 * element (self-managed open state) or control it with `open` +
 * `anchorRect`.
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

/** Semantic role of a menu item. */
export type MenuItemRole = "default" | "destructive";

/** One row (or section header / separator) in a {@link Menu}. */
export interface MenuItem {
  /** Row label, leading. Omit with `sectionTitle` for a pure header. */
  label?: ReactNode;
  /** Leading symbol, as in iOS 27 menus (28pt slot at x=10). */
  icon?: ReactNode;
  /** `destructive` renders label and icon red. Default `default`. */
  role?: MenuItemRole;
  /** Shows a leading checkmark when true; reserves the slot when set. */
  checked?: boolean;
  /** Greys the row out and ignores taps. */
  disabled?: boolean;
  /** Renders a hairline below this row (or alone, without a label). */
  separator?: boolean;
  /** Section title above this row (or alone, without a label). */
  sectionTitle?: string;
  /** Called on tap, before the menu closes. */
  onClick?: () => void;
}

/** Viewport rect the menu anchors to (e.g. from `getBoundingClientRect`). */
export interface MenuAnchorRect {
  top: number;
  left: number;
  bottom: number;
  right: number;
  width: number;
  height: number;
}

/** Props for {@link Menu}. */
export interface MenuProps {
  /** Rows, section headers and separators, in order. */
  items: MenuItem[];
  /**
   * Trigger element; tapping it toggles the menu anchored to it.
   * When given, the menu manages its own open state unless `open` is set.
   */
  trigger?: ReactNode;
  /** Controlled open state. Omit to let `trigger` manage it. */
  open?: boolean;
  /** Called when the menu should close (item tap, Esc, outside tap). */
  onClose?: () => void;
  /** Anchor rect for controlled use without a trigger. */
  anchorRect?: MenuAnchorRect;
  /** Card width. Default 250 (iPhone kit), 238 at iPad widths. */
  width?: number;
  /** Extra class on the card. */
  className?: string;
}

interface Placement {
  top: number;
  left: number;
  above: boolean;
}

/** Anchored dropdown menu presented in a portal on `document.body`. */
export function Menu({
  items,
  trigger,
  open: openProp,
  onClose,
  anchorRect,
  width: widthProp,
  className,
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
      items.length * (window.innerWidth >= 768 ? 38 : 42) + 20;
    const above =
      rect.bottom + 8 + estHeight > window.innerHeight &&
      rect.top > estHeight;
    setPlacement({
      top: above ? rect.top - 8 - estHeight : rect.bottom + 8,
      left: Math.max(
        8,
        Math.min(rect.left, window.innerWidth - width - 8),
      ),
      above,
    });
  }, [anchorRect, items.length, width]);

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
      {open &&
        placement &&
        createPortal(
          <div className="ad-menu-scrim" onClick={close}>
            <div
              className={`ad-menu ad-glass${placement.above ? " ad-menu-above" : ""}${className ? ` ${className}` : ""}`}
              role="menu"
              style={{ top: placement.top, left: placement.left, width }}
              onClick={(e) => e.stopPropagation()}
            >
              {items.map((item, i) => (
                <div key={i}>
                  {item.sectionTitle != null && (
                    <div className="ad-menu-section">{item.sectionTitle}</div>
                  )}
                  {item.label != null && (
                    <button
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      className={[
                        "ad-menu-item",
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
                        <span className="ad-menu-check" aria-hidden="true">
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
                        <span className="ad-menu-icon" aria-hidden="true">
                          {item.icon}
                        </span>
                      )}
                      <span className="ad-menu-label">{item.label}</span>
                    </button>
                  )}
                  {item.separator && <div className="ad-menu-separator" />}
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
