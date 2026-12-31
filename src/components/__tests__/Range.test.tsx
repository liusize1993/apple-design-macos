// 备注: Range 逻辑测试（jsdom 无布局，拖动几何靠真浏览器验收；这里测渲染/状态/禁用）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { Range } from "../Range";

describe("Range", () => {
  it("渲染轨道与滑块", () => {
    const { container } = render(<Range defaultValue={0.5} />);
    expect(container.querySelector(".ad-range__track")).toBeTruthy();
    expect(container.querySelector(".ad-range__thumb")).toBeTruthy();
  });
  it("glyphs 变体渲染两端符号", () => {
    const { container } = render(<Range leadingGlyph={<span>L</span>} trailingGlyph={<span>R</span>} />);
    expect(container.querySelectorAll(".ad-range__glyph")).toHaveLength(2);
  });
  it("disabled 时带禁用类且指针按下不回调", () => {
    const onChange = vi.fn();
    const { container } = render(<Range disabled defaultValue={0} onChange={onChange} />);
    expect(container.querySelector(".ad-range--disabled")).toBeTruthy();
    fireEvent.pointerDown(container.querySelector(".ad-range__control")!, { clientX: 100, pointerId: 1 });
    expect(onChange).not.toHaveBeenCalled();
  });
  it("className 落根节点", () => {
    const { container } = render(<Range className="mine" />);
    expect(container.firstElementChild?.className).toContain("mine");
  });
});
