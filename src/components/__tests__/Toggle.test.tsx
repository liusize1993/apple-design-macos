// 备注: Toggle 逻辑测试（点击切换/受控/禁用；拖动几何靠真浏览器验收）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { Toggle } from "../Toggle";

describe("Toggle", () => {
  it("非受控点击切换并回调 onChange(value)", () => {
    const onChange = vi.fn();
    const { container } = render(<Toggle onChange={onChange} />);
    fireEvent.click(container.querySelector("button")!);
    expect(onChange).toHaveBeenCalledWith(true);
  });
  it("受控 checked 不因点击自行改变", () => {
    const onChange = vi.fn();
    const { container } = render(<Toggle checked={false} onChange={onChange} />);
    fireEvent.click(container.querySelector("button")!);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(container.querySelector("button")!.className).not.toContain("--on");
  });
  it("disabled 不回调", () => {
    const onChange = vi.fn();
    const { container } = render(<Toggle disabled onChange={onChange} />);
    fireEvent.click(container.querySelector("button")!);
    expect(onChange).not.toHaveBeenCalled();
  });
});
