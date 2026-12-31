/**
 * Window — macOS / iPadOS window frame.
 *
 * A 20pt-radius, deeply shadowed frame with a 52pt material title bar:
 * red/yellow/green traffic-light buttons (12pt, 8pt apart) on the left,
 * a 13pt semibold title, and the caller's content below. Glyphs appear
 * in the traffic lights while hovering the group, as on macOS; an
 * inactive window grays them out.
 */
import type { CSSProperties, ReactNode } from "react";
import "./Window.css";

/** Props for {@link Window}. */
export interface WindowProps {
  /** Window title, 13pt semibold in the title bar. */
  title: string;
  /** Window content, below the title bar. */
  children?: ReactNode;
  /** 红色关闭按钮点击回调；未传时该按钮禁用。 */
  onClose?: () => void;
  /** 黄色最小化按钮点击回调；未传时该按钮禁用。 */
  onMinimize?: () => void;
  /** 绿色缩放按钮点击回调；未传时该按钮禁用。 */
  onZoom?: () => void;
  /** Fixed width in points, or any CSS width. Defaults to filling its parent. */
  width?: number | string;
  /** Fixed height in points, or any CSS height. */
  height?: number | string;
  /** Title placement: `center` (default, macOS) or `left` after the lights. */
  titleAlign?: "center" | "left";
  /**
   * Whether the window is key/active. Inactive windows gray out the
   * traffic lights and dim the title, as on macOS.
   */
  active?: boolean;
  /** Extra class name merged onto the root element. */
  className?: string;
  /** Extra inline styles merged onto the root element. */
  style?: CSSProperties;
}

/** One traffic-light button: close, minimize or zoom. */
function TrafficLight({
  kind,
  label,
  glyph,
  onClick,
  disabled,
}: {
  /** 哪颗灯，决定颜色。 */
  kind: "close" | "minimize" | "zoom";
  /** 悬停提示文案（中文）。 */
  label: string;
  /** 悬停灯组时显示的符号。 */
  glyph: string;
  /** 点击回调；没有回调时按钮禁用。 */
  onClick?: () => void;
  /** 非激活窗口时整组禁用。 */
  disabled?: boolean;
}): ReactNode {
  return (
    <button
      type="button"
      title={label}
      disabled={disabled || onClick == null}
      className={`ad-window-light ad-window-light-${kind}`}
      onClick={onClick}
    >
      <span className="ad-window-light-glyph">
        {glyph}
      </span>
    </button>
  );
}

/** macOS / iPadOS window frame with traffic lights and a material title bar. */
export function Window({
  title,
  children,
  onClose,
  onMinimize,
  onZoom,
  width,
  height,
  titleAlign = "center",
  active = true,
  className,
  style,
}: WindowProps): ReactNode {
  return (
    <section
      className={`ad-window${active ? "" : " ad-window-inactive"}${
        className ? ` ${className}` : ""
      }`}
      style={{ width, height, ...style }}
    >
      {/* 标题栏不挂 ad-material-regular：其 backdrop-filter 会把窗口外/
          滚动内容糊进标题栏（涂抹感）；标题栏透明、透出窗口实底即可。 */}
      <header className="ad-window-titlebar">
        <div className="ad-window-lights">
          <TrafficLight kind="close" label="关闭" glyph="×" onClick={onClose} disabled={!active} />
          <TrafficLight
            kind="minimize"
            label="最小化"
            glyph="−"
            onClick={onMinimize}
            disabled={!active}
          />
          <TrafficLight kind="zoom" label="缩放" glyph="+" onClick={onZoom} disabled={!active} />
        </div>
        <h2
          className={`ad-window-title${
            titleAlign === "left" ? " ad-window-title-left" : ""
          }`}
        >
          {title}
        </h2>
        {/* 与红绿灯等宽占位，保证居中标题真正居中。 */}
        <div className="ad-window-titlebar-spacer" />
      </header>
      <div className="ad-window-content">{children}</div>
    </section>
  );
}
