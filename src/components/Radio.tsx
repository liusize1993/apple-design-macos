import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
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
  /** 分组名；同 name 非受控项靠原生 input 互斥，选中一项其余自动退选。 */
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
 * 备注: 内部用原生 radio input 承载分组互斥，外观仍是圆加标签。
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
  const inputRef = useRef<HTMLInputElement>(null);
  const isChecked = checked ?? inner;
  // 备注: 同 name 非受控分组靠原生 input 互斥；兄弟被选中时
  // 原生只取消本项 DOM 勾选，不触发本项 change，故监听 document
  // change 同步内部状态（捕获阶段先于 React 根节点处理，避免
  // 重渲染把兄弟的原生勾选顶回去；同 form 才算同组，无 form 即整页同组，
  // 与原生分组口径一致）。挂载时若多个 defaultChecked，原生只
  // 保留最后一个，本项 DOM 已被取消则同步退选。
  useEffect(() => {
    if (checked !== undefined || !name) return;
    const own = inputRef.current;
    if (own && !own.checked) setInner(false);
    const onSiblingSelect = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.type !== "radio" || target.name !== name || target === own) return;
      if (target.form !== (own?.form ?? null)) return;
      if (target.checked) setInner(false);
    };
    // 备注: React 的 onChange 由 click 触发且会同步重渲染并按
    // 兄弟 checked 属性恢复原生勾选，故必须在 click 捕获阶段
    // 就退选；change 捕获兜底非点击触发的选中。
    document.addEventListener("click", onSiblingSelect, true);
    document.addEventListener("change", onSiblingSelect, true);
    return () => {
      document.removeEventListener("click", onSiblingSelect, true);
      document.removeEventListener("change", onSiblingSelect, true);
    };
  }, [checked, name]);
  return (
    <label
      data-ad-name={name}
      style={style}
      className={["ad-radio", disabled ? "is-disabled" : "", className].filter(Boolean).join(" ")}
    >
      <input
        ref={inputRef}
        className="ad-radio__input"
        type="radio"
        name={name}
        value={value}
        checked={isChecked}
        disabled={disabled}
        onChange={() => { setInner(true); onChange?.(value); }}
      />
      <span className={`ad-radio__circle${isChecked ? " ad-radio__circle--on" : ""}`}>
        {isChecked && <span className="ad-radio__dot" />}
      </span>
      {children != null && <span className="ad-radio__label">{children}</span>}
    </label>
  );
}
