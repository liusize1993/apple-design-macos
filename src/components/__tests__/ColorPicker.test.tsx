import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ColorPicker } from "../ColorPicker";

// 备注：不依赖 aria 标识，依次点击按钮直到目标回调触发
function clickButtonsUntil(container: HTMLElement, done: () => boolean) {
  for (let i = 0; i < 30 && !done(); i++) {
    const buttons = container.querySelectorAll("button");
    if (buttons.length === 0) break;
    // 备注：每次重新查询按钮，避免内部重渲染后旧引用失效
    fireEvent.click(buttons[Math.min(i, buttons.length - 1)]);
  }
  return done();
}

describe("ColorPicker", () => {
  it("默认标题为颜色，可通过 title 覆盖", () => {
    const def = render(<ColorPicker />);
    expect(def.container.textContent).toContain("颜色");

    const custom = render(<ColorPicker title="自定义" />);
    expect(custom.container.textContent).toContain("自定义");
  });

  it("variant 切换 grid / spectrum / ranges 渲染不同内容", () => {
    const grid = render(<ColorPicker variant="grid" />);
    const spectrum = render(<ColorPicker variant="spectrum" />);
    const ranges = render(<ColorPicker variant="ranges" />);
    // 备注：三种初始页签的 DOM 结构应互不相同
    expect(grid.container.innerHTML).not.toBe(spectrum.container.innerHTML);
    expect(grid.container.innerHTML).not.toBe(ranges.container.innerHTML);
    expect(spectrum.container.innerHTML).not.toBe(ranges.container.innerHTML);
  });

  it("点击色块时 onChange 返回 #rrggbb 颜色值", () => {
    const onChange = vi.fn();
    const { container } = render(<ColorPicker onChange={onChange} />);
    const fired = clickButtonsUntil(container, () => onChange.mock.calls.length > 0);
    expect(fired).toBe(true);
    expect(onChange.mock.calls[0][0]).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("点击关闭按钮触发 onClose", () => {
    const onClose = vi.fn();
    const { container } = render(<ColorPicker onClose={onClose} />);
    const fired = clickButtonsUntil(container, () => onClose.mock.calls.length > 0);
    expect(fired).toBe(true);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("点击取色按钮触发 onEyedropper", () => {
    const onEyedropper = vi.fn();
    const { container } = render(<ColorPicker onEyedropper={onEyedropper} />);
    const fired = clickButtonsUntil(container, () => onEyedropper.mock.calls.length > 0);
    expect(fired).toBe(true);
    expect(onEyedropper).toHaveBeenCalledTimes(1);
  });

  it("className 与 style 合并到根节点", () => {
    const { container } = render(
      <ColorPicker className="cp-extra" style={{ zIndex: 4 }} />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.classList.contains("cp-extra")).toBe(true);
    expect(root.style.zIndex).toBe("4");
  });

  it("无 onEyedropper/onClose 时不渲染死按钮，有回调才出现", () => {
    const none = render(<ColorPicker />);
    expect(none.container.querySelectorAll(".ad-colorpicker__nav-button")).toHaveLength(0);
    const both = render(<ColorPicker onEyedropper={() => {}} onClose={() => {}} />);
    expect(both.container.querySelectorAll(".ad-colorpicker__nav-button")).toHaveLength(2);
  });

  it("点添加色点把当前色追加进色点行", () => {
    const { container } = render(<ColorPicker defaultValue="#112233" />);
    const before = container.querySelectorAll(".ad-colorpicker__swatch:not(.ad-colorpicker__swatch--add)").length;
    fireEvent.click(container.querySelector(".ad-colorpicker__swatch--add") as HTMLElement);
    const swatches = container.querySelectorAll(".ad-colorpicker__swatch:not(.ad-colorpicker__swatch--add)");
    expect(swatches).toHaveLength(before + 1);
    expect((swatches[swatches.length - 1] as HTMLElement).style.background).toContain("rgb(17, 34, 51)");
  });

  it("spectrum 按下时捕获指针", () => {
    const capture = vi.fn();
    const { container } = render(<ColorPicker variant="spectrum" />);
    const spectrum = container.querySelector(".ad-colorpicker__spectrum") as HTMLElement;
    spectrum.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => {} }) as DOMRect;
    spectrum.setPointerCapture = capture;
    fireEvent.pointerDown(spectrum, { pointerId: 7, clientX: 50, clientY: 50 });
    expect(capture).toHaveBeenCalledWith(7);
  });
});
