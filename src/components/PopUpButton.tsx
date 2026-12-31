/**
 * PopUpButton — iOS 26 pop-up button.
 * Tinted capsule with a chevron.up.chevron.down glyph; tapping opens a
 * menu-style popover listing the options with a checkmark on the selection.
 */
import { useEffect, useRef, useState } from "react";
import "./PopUpButton.css";

/** One selectable entry of a {@link PopUpButton}. */
export interface PopUpButtonOption<T extends string | number = string> {
  /** Text shown on the button and in the menu. */
  label: string;
  /** Value reported through `onChange` when this entry is chosen. */
  value: T;
  /** Grays the entry out; it cannot be chosen. */
  disabled?: boolean;
}

/** Props for {@link PopUpButton}. */
export interface PopUpButtonProps<T extends string | number = string> {
  /** Entries in the pop-up menu, top to bottom. */
  options: PopUpButtonOption<T>[];
  /** Currently selected value (controlled), shown on the button. */
  value?: T;
  /** 非受控初始值，不传取第一项。 */
  defaultValue?: T;
  /** Called with the new value when an entry is chosen. */
  onChange?: (value: T) => void;
  /**
   * Optional prefix shown before the selected label on the button,
   * e.g. `label="Label"` renders “Label McIntosh” (kit Pop-up text).
   */
  label?: string;
  /** Which edge the menu aligns to. Default `"start"`. */
  align?: "start" | "end";
  /** Grays the button out and blocks opening the menu. */
  disabled?: boolean;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/** A tinted capsule button that pops up a single-choice menu. */
export function PopUpButton<T extends string | number = string>({
  options,
  value: valueProp,
  defaultValue,
  onChange,
  label,
  align = "start",
  disabled = false,
  className,
}: PopUpButtonProps<T>) {
  const [open, setOpen] = useState(false);
  // 备注: 受控/非受控一对，不传 value 时内部状态切换
  const [innerValue, setInnerValue] = useState<T | undefined>(defaultValue ?? options[0]?.value);
  const value = valueProp ?? innerValue;
  const select = (next: T) => {
    if (valueProp === undefined) setInnerValue(next);
    onChange?.(next);
  };
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);

  /* Close on outside tap or Escape while the menu is open. */
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const classes = ["ad-pop-up-button", className].filter(Boolean).join(" ");

  return (
    <div ref={rootRef} className={classes}>
      <button
        type="button"
        className="ad-pop-up-button__button"
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
      >
        {label != null && <span className="ad-pop-up-button__label">{label}</span>}
        <span className="ad-pop-up-button__value">{selected?.label ?? ""}</span>
        <svg
          className="ad-pop-up-button__glyph"
          width="11"
          height="14"
          viewBox="0 0 11 14"
          fill="none"
        >
          <path
            d="M2 5.2 5.5 1.8 9 5.2M2 8.8l3.5 3.4L9 8.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div
          className={`ad-pop-up-button__menu ad-pop-up-button__menu--${align}`}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={String(option.value)}
                type="button"
                disabled={option.disabled}
                className={[
                  "ad-pop-up-button__item",
                  isSelected ? "ad-pop-up-button__item--selected" : null,
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => {
                  setOpen(false);
                  if (!isSelected) select(option.value);
                }}
              >
                <span className="ad-pop-up-button__check">
                  {isSelected && (
                    <svg width="15" height="11" viewBox="0 0 17 13" fill="none">
                      <path
                        d="M1.5 7.5 6 12 15.5 1.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="ad-pop-up-button__item-label">{option.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
