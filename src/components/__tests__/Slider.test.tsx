// 备注: Slider 逻辑测试（jsdom 无布局，拖动几何靠真浏览器验收；这里测渲染/状态/禁用）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { Slider } from "../Slider";

describe("Slider", () => {
  it("渲染轨道与滑块", () => {
    const { container } = render(<Slider defaultValue={0.5} />);
    expect(container.querySelector(".ad-slider__track")).toBeTruthy();
    expect(container.querySelector(".ad-slider__thumb")).toBeTruthy();
  });
  it("glyphs 变体渲染两端符号", () => {
    const { container } = render(<Slider leadingGlyph={<span>L</span>} trailingGlyph={<span>R</span>} />);
    expect(container.querySelectorAll(".ad-slider__glyph")).toHaveLength(2);
  });
  it("disabled 时带禁用类且指针按下不回调", () => {
    const onChange = vi.fn();
    const { container } = render(<Slider disabled defaultValue={0} onChange={onChange} />);
    expect(container.querySelector(".ad-slider--disabled")).toBeTruthy();
    fireEvent.pointerDown(container.querySelector(".ad-slider__control")!, { clientX: 100, pointerId: 1 });
    expect(onChange).not.toHaveBeenCalled();
  });
  it("className 落根节点", () => {
    const { container } = render(<Slider className="mine" />);
    expect(container.firstElementChild?.className).toContain("mine");
  });
});
