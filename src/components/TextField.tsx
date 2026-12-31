/**
 * TextField — 单行文本输入，桌面密度见 CSS。
 * 52pt tall, 12pt radius, 17pt text, tint caret, no focus ring (as on iOS).
 */
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import "./TextField.css";

/** TextField 背景形态。 */
export type TextFieldStyle = "filled" | "plain";

/** 原生 input 属性组（合并为一个对象 prop，守 12 prop 上限）。 */
export interface TextFieldInput {
  /** 输入类型，如 "text" / "password" / "email" / "tel" / "number"。 */
  type?: string;
  /** 表单字段名。 */
  name?: string;
  /** 传给 input 的自动完成提示。 */
  autoComplete?: string;
  /** 传给 input 的虚拟键盘提示。 */
  inputMode?: "none" | "text" | "decimal" | "numeric" | "tel" | "search" | "email" | "url";
  /** 最大字符数。 */
  maxLength?: number;
  /** 挂载时自动聚焦。 */
  autoFocus?: boolean;
}

/** TextField 属性。 */
export interface TextFieldProps {
  /** filled 为三级填充底，plain（默认）无底。 */
  variant?: TextFieldStyle;
  /** 字段内前导标签。 */
  label?: ReactNode;
  /** 为空时显示的占位文字。 */
  placeholder?: string;
  /** 受控值；不传走非受控（配 defaultValue）。 */
  value?: string;
  /** 非受控初始值。 */
  defaultValue?: string;
  /** 文字变化回调（含清除），参数为新文本。 */
  onChange?: (value: string) => void;
  /** 禁用变灰且不可编辑。 */
  disabled?: boolean;
  /** 有文字时显示灰色清除按钮。 */
  clearButton?: boolean;
  /** 输入框前的图标节点。 */
  leadingIcon?: ReactNode;
  /** 原生 input 属性组：type/name/autoComplete/inputMode/maxLength/autoFocus。 */
  input?: TextFieldInput;
  /** 按 Enter 时回调。 */
  onSubmit?: (value: string) => void;
  /** 附加 className，落在根元素。 */
  className?: string;
}

/** 文本输入框，受控或非受控。 */
export function TextField({
  variant = "plain",
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  disabled = false,
  clearButton = false,
  leadingIcon,
  input,
  onSubmit,
  className,
}: TextFieldProps) {
  const [innerValue, setInnerValue] = useState(defaultValue ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  /* 键盘避让：visualViewport 缩小后把聚焦输入框滚入可见区（局部更新，不触发整页重渲染）。 */
  const keepAboveKeyboard = () => {
    const vv = window.visualViewport;
    if (!vv) return;
    const onResize = () => {
      inputRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
    vv.addEventListener("resize", onResize, { once: true });
  };
  const text = value ?? innerValue;

  const setText = (next: string) => {
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const classes = [
    "ad-text-field",
    `ad-text-field--${variant}`,
    disabled ? "ad-text-field--disabled" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {label != null && <span className="ad-text-field__label">{label}</span>}
      {leadingIcon != null && (
        <span className="ad-text-field__leading-icon">
          {leadingIcon}
        </span>
      )}
      <input
        ref={inputRef}
        className="ad-text-field__input"
        type={input?.type ?? "text"}
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={input?.autoFocus}
        name={input?.name}
        autoComplete={input?.autoComplete}
        inputMode={input?.inputMode}
        maxLength={input?.maxLength}
        onChange={(event) => setText(event.target.value)}
        onFocus={keepAboveKeyboard}
        onKeyDown={(event) => {
          if (event.key === "Enter") onSubmit?.(text);
        }}
      />
      {clearButton && text.length > 0 && !disabled && (
        <button
          type="button"
          className="ad-text-field__clear"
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
  );
}
