import { useCallback, useRef, useState } from "react";
import type {
  CSSProperties,
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import "./Slider.css";

export interface SliderProps {
  /** 受控值；传了即受控，不传走内部状态。 */
  value?: number;
  /** 非受控初始值，默认 min。 */
  defaultValue?: number;
  /** 最小值，默认 0。 */
  min?: number;
  /** 最大值，默认 1。 */
  max?: number;
  /** 步长；不传为连续值，键盘方向键按 (max-min)/100 步进。 */
  step?: number;
  /** 值变化回调（拖动中与键盘步进时都会触发）。 */
  onChange?: (value: number) => void;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 填充色，默认系统蓝 --ad-blue。 */
  tint?: string;
  /** 左端符号（kit Glyphs 变体）；传了即 Glyphs，不传为 No Glyphs。 */
  leadingGlyph?: ReactNode;
  /** 右端符号（kit Glyphs 变体）。 */
  trailingGlyph?: ReactNode;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/** 把 v 夹到 [min, max] 并按 step 取整（去掉浮点尾巴）。 */
function snap(v: number, min: number, max: number, step?: number): number {
  const clamped = Math.min(max, Math.max(min, v));
  if (!step || step <= 0) return clamped;
  const stepped = min + Math.round((clamped - min) / step) * step;
  const decimals = Math.min(10, Math.max(0, -Math.floor(Math.log10(step))));
  const rounded = Number(stepped.toFixed(decimals));
  return Math.min(max, Math.max(min, rounded));
}

/**
 * Slider — iOS 27 滑杆（UISlider，Sketch Sliders 页读数）。
 * 母版高 52、左右 margin 16；轨道 6 高 r3 Fills/Primary，填充 tint
 * 宽为 ratio×全宽；白色 37×24 胶囊滑块，行程 ratio×(宽-37)，
 * 按下变 57×38 玻璃 knob；轨道下方 9 个 4pt tick，填充覆盖处隐藏。
 * Glyphs 变体在轨道两端各放一个符号（leadingGlyph/trailingGlyph）。
 * 指针拖动（pointer capture）+ 方向键/Home/End/PageUp/PageDown。
 */
export function Slider({
  value,
  defaultValue,
  min = 0,
  max = 1,
  step,
  onChange,
  disabled = false,
  tint,
  leadingGlyph,
  trailingGlyph,
  className,
  style,
}: SliderProps) {
  const [internal, setInternal] = useState(() =>
    snap(defaultValue ?? min, min, max, step),
  );
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const current = snap(value ?? internal, min, max, step);
  const ratio = max > min ? (current - min) / (max - min) : 0;

  const commit = useCallback(
    (next: number) => {
      const snapped = snap(next, min, max, step);
      if (value === undefined) setInternal(snapped);
      if (snapped !== current) onChange?.(snapped);
    },
    [current, max, min, onChange, step, value],
  );

  const valueFromClientX = (clientX: number): number => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return current;
    const r = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return min + r * (max - min);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    commit(valueFromClientX(event.clientX));
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    commit(valueFromClientX(event.clientX));
  };

  const endDrag = () => setDragging(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const unit = step && step > 0 ? step : (max - min) / 100;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        commit(current + unit);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        commit(current - unit);
        break;
      case "PageUp":
        event.preventDefault();
        commit(current + unit * 10);
        break;
      case "PageDown":
        event.preventDefault();
        commit(current - unit * 10);
        break;
      case "Home":
        event.preventDefault();
        commit(min);
        break;
      case "End":
        event.preventDefault();
        commit(max);
        break;
      default:
        break;
    }
  };

  const classes = [
    "ad-slider",
    dragging ? "ad-slider--dragging" : "",
    disabled ? "ad-slider--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties = {
    ...(tint ? ({ "--ad-slider-tint": tint } as CSSProperties) : null),
    ...style,
  };

  const control = (
    <div
      className="ad-slider__control"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="ad-slider__track" ref={trackRef}>
        <div
          className="ad-slider__fill"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      {Array.from({ length: 9 }, (_, i) => {
        const tickRatio = i / 8;
        // kit tick 中心在 370 宽轨道上为 18..352，填充覆盖到的隐藏。
        const center = `calc(18px + (100% - 36px) * ${tickRatio})`;
        const covered = tickRatio < ratio && ratio > 0;
        return (
          <span
            key={i}
            className="ad-slider__tick"
            style={{ left: center, visibility: covered ? "hidden" : undefined }}
          />
        );
      })}
      <div
        className="ad-slider__thumb"
        style={{
          left: `calc((100% - var(--ad-slider-thumb-w, 37px)) * ${ratio})`,
        }}
      />
    </div>
  );

  return (
    <div
      tabIndex={disabled ? -1 : 0}
      className={classes}
      style={mergedStyle}
      onKeyDown={handleKeyDown}
    >
      {leadingGlyph != null && (
        <span className="ad-slider__glyph">{leadingGlyph}</span>
      )}
      {control}
      {trailingGlyph != null && (
        <span className="ad-slider__glyph">{trailingGlyph}</span>
      )}
    </div>
  );
}
