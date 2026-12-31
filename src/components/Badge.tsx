import type { CSSProperties } from "react";
import "./Badge.css";

// Badge 显示模式。
export type BadgeVariant = "count" | "dot";

/** Badge 属性。 */
export interface BadgeProps {
  /** 计数，默认 0。 */
  count?: number;
  /** 形态：count 数字胶囊，dot 圆点。默认 count。 */
  variant?: BadgeVariant;
  /** 计数上限，超过显示 max+。默认 99。 */
  max?: number;
  /** 附加 className，只落在根元素。 */
  className?: string;
  /** 附加内联样式，只落在根元素。 */
  style?: CSSProperties;
}

/** 计数徽标；量值为非 kit 取值，见 Badge.css。 */
export function Badge({
  count = 0,
  variant = "count",
  max = 99,
  className,
  style,
}: BadgeProps) {
  const rootClassName = [
    "ad-badge",
    `ad-badge--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = variant === "dot"
    ? null
    : count > max
      ? `${max}+`
      : String(count);

  return (
    <span className={rootClassName} style={style}>
      {content}
    </span>
  );
}

