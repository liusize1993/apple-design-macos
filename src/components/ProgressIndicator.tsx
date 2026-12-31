import type { CSSProperties } from "react";
import "./ProgressIndicator.css";

export interface ProgressIndicatorProps {
  /** 形态："linear" 线性进度条 / "circular" 菊花转圈。 */
  type: "linear" | "circular";
  /**
   * linear 的进度 0–1；不传为不定态（动画条）。
   * circular 忽略此值（恒为不定态）。
   */
  value?: number;
  /** circular 直径 px；Sketch 档位 14 / 20（默认）/ 35。linear 忽略。 */
  size?: number;
  /** 填充/辐条颜色；linear 默认系统蓝，circular 默认 secondary-label。 */
  tint?: string;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/** 菊花 8 根辐条（kit 读数）：辐条尺寸随档位，透明度绕圈递增。 */
const SPOKE_OPACITY = [0.55, 0.06, 0.13, 0.2, 0.27, 0.34, 0.41, 0.48]; // macOS kit circular 3 Rg alpha ramp

function SpinnerSpokes({ size }: { size: number }) {
  // Spoke w×l per kit tier, as fractions of the spinner size:
  // Small 14: 2×4, Regular 20: 2.67×6.67, Large 35: 5×13.
  const tier =
    size <= 14
      ? { w: 2 / 14, l: 4 / 14 }
      : size >= 35
        ? { w: 5 / 35, l: 13 / 35 }
        : { w: 4 / 32, l: 10 / 32 }; // macOS kit spoke 4x10 at 32
  const w = tier.w * 100;
  const l = tier.l * 100;
  return (
    <>
      {SPOKE_OPACITY.map((opacity, i) => (
        <rect
          key={i}
          x={50 - w / 2}
          y={0}
          width={w}
          height={l}
          rx={w / 2}
          fill="currentColor"
          opacity={opacity}
          transform={`rotate(${i * 45} 50 50)`}
        />
      ))}
    </>
  );
}

/**
 * ProgressIndicator — iOS 27 进度指示（Sketch 读数）。
 * linear：高 4 胶囊轨道 Fills/Primary + tint 填充，value 0–1，
 * 不传 value 为不定态滑动动画条。
 * circular：8 根辐条菊花，steps(8) 步进旋转，
 * size 默认 20（Regular），可传 Sketch 档位 14（Small）或 35（Large）。
 */
export function ProgressIndicator({
  type,
  value,
  size = 32, // macOS kit circular 3 Rg
  tint,
  className,
  style,
  ...rest
}: ProgressIndicatorProps) {
  if (type === "circular") {
    const classes = [
      "ad-progress",
      "ad-progress--circular",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <span
        role="progressbar"
        aria-label={rest["aria-label"]}
        className={classes}
        style={{ width: size, height: size, color: tint, ...style }}
      >
        <svg
          className="ad-progress__spinner"
          viewBox="0 0 100 100"
          width={size}
          height={size}
          aria-hidden="true"
          focusable="false"
        >
          <SpinnerSpokes size={size} />
        </svg>
      </span>
    );
  }

  const indeterminate = value === undefined;
  const clamped = indeterminate ? 0 : Math.min(1, Math.max(0, value));
  const classes = [
    "ad-progress",
    "ad-progress--linear",
    indeterminate ? "ad-progress--indeterminate" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties = {
    ...(tint ? ({ "--ad-progress-tint": tint } as CSSProperties) : null),
    ...style,
  };

  return (
    <div
      role="progressbar"
      aria-label={rest["aria-label"]}
      aria-valuemin={indeterminate ? undefined : 0}
      aria-valuemax={indeterminate ? undefined : 1}
      aria-valuenow={indeterminate ? undefined : clamped}
      className={classes}
      style={mergedStyle}
    >
      <div
        className="ad-progress__fill"
        style={indeterminate ? undefined : { width: `${clamped * 100}%` }}
      />
    </div>
  );
}
