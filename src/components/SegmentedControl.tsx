import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import "./SegmentedControl.css";

/** 单个分段：文字标签，可选左侧图标。 */
export interface Segment {
  /** 分段文字。 */
  label: string;
  /** 分段图标（任意 ReactNode，如内联 SVG），显示在文字左侧。 */
  icon?: ReactNode;
}

export interface SegmentedControlProps {
  /** 分段列表，2–5 段，等宽。 */
  options: Segment[];
  /** 受控选中下标；传了即受控，不传走内部状态。 */
  value?: number;
  /** 非受控初始选中下标，默认 0。 */
  defaultValue?: number;
  /** 选中变化回调，参数为新下标。 */
  onChange?: (index: number) => void;
  /** 尺寸档（macOS 27 kit）：small = 3 Rg 高 24，large = 4 Lg 高 28。默认 small。 */
  size?: "large" | "small";
  /** 是否整体禁用。 */
  disabled?: boolean;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/**
 * SegmentedControl — iOS 27 分段控件（UISegmentedControl）。
 * Sketch 读数：Large 高 48、Small 高 32、pad 2、段间距 4、
 * 底 Fills/Tertiary；选中段白胶囊（Dark 白@0.27）阴影 0 2 20 黑@0.06；
 * 文字 Medium 13.333/18 kern -0.4 Labels/Primary，选中 Semibold。
 * 支持左右方向键切换（roving tabindex）。
 */
export function SegmentedControl({
  options,
  value,
  defaultValue = 0,
  onChange,
  size = "small",
  disabled = false,
  className,
  style,
  ...rest
}: SegmentedControlProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const count = options.length;

  const select = (index: number, focus = false) => {
    if (disabled || index < 0 || index >= count) return;
    if (value === undefined) setInternal(index);
    if (index !== current) onChange?.(index);
    if (focus) buttonRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(Math.min(current + 1, count - 1), true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(Math.max(current - 1, 0), true);
    }
  };

  const classes = [
    "ad-segmented",
    size === "large" ? "ad-segmented--large" : "",
    disabled ? "ad-segmented--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const thumbStyle: CSSProperties = {
    // macOS kit: no track padding, no segment gap; thumb is one
    // full segment (solid tint) flush with the track.
    width: `calc(100% / ${count})`,
    transform: `translateX(${current * 100}%)`,
  };

  return (
    <div
      role="tablist"
      aria-label={rest["aria-label"]}
      className={classes}
      style={style}
    >
      <span className="ad-segmented__thumb" style={thumbStyle} aria-hidden="true" />
      {options.map((segment, index) => {
        const selected = index === current;
        const segmentClasses = [
          "ad-segmented__segment",
          selected ? "ad-segmented__segment--selected" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return (
          <button
            key={`${segment.label}-${index}`}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            disabled={disabled}
            className={segmentClasses}
            onClick={() => select(index)}
            onKeyDown={handleKeyDown}
          >
            {segment.icon !== undefined && segment.icon !== null ? (
              <span className="ad-segmented__icon" aria-hidden="true">
                {segment.icon}
              </span>
            ) : null}
            <span className="ad-segmented__label">{segment.label}</span>
          </button>
        );
      })}
    </div>
  );
}
