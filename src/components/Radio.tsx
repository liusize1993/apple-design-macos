import { useState, type CSSProperties, type ReactNode } from "react";
import "./Radio.css";

/** Props for {@link Radio}. */
export interface RadioProps {
  /** 是否选中；传了即受控，不传走内部状态。 */
  checked?: boolean;
  /** 非受控初始选中，默认 false。 */
  defaultChecked?: boolean;
  /** 点击回调，参数为 value。 */
  onChange?: (value: string) => void;
  /** 本项的值，默认空字符串。 */
  value?: string;
  /** 分组名（标识用；桌面实现选中态由 checked/内部状态管理）。 */
  name?: string;
  /** 右侧文字标签（children，与 iOS 同口径）。 */
  children?: ReactNode;
  /** 是否禁用。 */
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Radio — macOS 解锁读数：本体 16 圆，选中圆点直径 4.8 白。
 */
export function Radio({
  checked,
  defaultChecked = false,
  onChange,
  value = "",
  name,
  children,
  disabled = false,
  className,
  style,
  ...rest
}: RadioProps): ReactNode {
  const [inner, setInner] = useState(defaultChecked);
  const isChecked = checked ?? inner;
  return (
    <button
      type="button"
      data-ad-name={name}
      disabled={disabled}
      onClick={() => { if (disabled) return; setInner(true); onChange?.(value); }}
      style={style}
      className={["ad-radio", className].filter(Boolean).join(" ")}
    >
      <span className={`ad-radio__circle${isChecked ? " ad-radio__circle--on" : ""}`}>
        {isChecked && <span className="ad-radio__dot" />}
      </span>
      {children != null && <span className="ad-radio__label">{children}</span>}
    </button>
  );
}
