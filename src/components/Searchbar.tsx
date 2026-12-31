/**
 * Searchbar — 搜索框（Sketch Toolbars Search-Bottom），桌面密度见 CSS。
 * 玻璃胶囊，放大镜
 * 符号、编辑时清除按钮、可选尾侧取消按钮（量值见 CSS 桌面档）。
 */
import { useRef, useState } from "react";
import { t } from "../i18n";
import "./Searchbar.css";

/** Searchbar 属性。 */
export interface SearchbarProps {
  /** 受控值；不传走非受控（配 defaultValue）。 */
  value?: string;
  /** 非受控初始值。 */
  defaultValue?: string;
  /** 文字变化回调（含清除与取消），参数为新文本。 */
  onChange?: (value: string) => void;
  /** 按 Enter / Search 时回调，参数为当前文本。 */
  onSubmit?: (value: string) => void;
  /** 占位文字；不传用 i18n 的 search。 */
  placeholder?: string;
  /** 挂载时自动聚焦。 */
  autoFocus?: boolean;
  /** 取消按钮组：show 显示、label 文案、onClick 点按回调（先清空并失焦）。不传不显示。 */
  cancel?: { show?: boolean; label?: string; onClick?: () => void };
  /** 禁用变灰且不可编辑。 */
  disabled?: boolean;
  /** 附加 className，落在根元素。 */
  className?: string;
}

/** 搜索框，受控或非受控。 */
export function Searchbar({
  value,
  defaultValue,
  onChange,
  onSubmit,
  placeholder,
  autoFocus = false,
  cancel,
  disabled = false,
  className,
}: SearchbarProps) {
  const [innerValue, setInnerValue] = useState(defaultValue ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  /* 键盘避让：visualViewport 缩小后把聚焦输入框滚入可见区（局部更新）。 */
  const keepAboveKeyboard = () => {
    const vv = window.visualViewport;
    if (!vv) return;
    vv.addEventListener(
      "resize",
      () => inputRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }),
      { once: true },
    );
  };
  const text = value ?? innerValue;

  const setText = (next: string) => {
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const classes = [
    "ad-searchbar",
    disabled ? "ad-searchbar--disabled" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      className={classes}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(text);
      }}
    >
      <div className="ad-searchbar__capsule">
        <svg
          className="ad-searchbar__icon"
          width="20"
          height="20"
          viewBox="0 0 16 16"
          fill="none"
        >
          <circle cx="7" cy="7" r="5.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="m11 11 3.4 3.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
        <input
          ref={inputRef}
          className="ad-searchbar__input"
          type="search"
          value={text}
          placeholder={placeholder ?? t("search")}
          disabled={disabled}
          autoFocus={autoFocus}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          enterKeyHint="search"
          onChange={(event) => setText(event.target.value)}
          onFocus={keepAboveKeyboard}
        />
        {text.length > 0 && !disabled && (
          <button
            type="button"
            className="ad-searchbar__clear"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setText("");
              inputRef.current?.focus();
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="10" fill="currentColor" />
            <path
              d="M7 7l6 6m0-6l-6 6"
              stroke="var(--ad-background)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          </button>
        )}
      </div>
      {cancel?.show && (
        <button
          type="button"
          className="ad-searchbar__cancel"
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setText("");
            inputRef.current?.blur();
            cancel?.onClick?.();
          }}
        >
          {cancel?.label ?? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      )}
    </form>
  );
}
