// 备注: Stepper 逻辑测试（本身不显示数字，与 iOS 一致；测增减回调/边界/禁用）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { Stepper } from "../Stepper";

describe("Stepper", () => {
  it("点击加减回调 onChange(value)", () => {
    const onChange = vi.fn();
    const { container } = render(<Stepper defaultValue={3} onChange={onChange} />);
    fireEvent.click(container.querySelector(".ad-stepper__button--increment")!);
    expect(onChange).toHaveBeenLastCalledWith(4);
    fireEvent.click(container.querySelector(".ad-stepper__button--decrement")!);
    expect(onChange).toHaveBeenLastCalledWith(3);
  });
  it("到达 min/max 对应侧禁用", () => {
    const { container, rerender } = render(<Stepper value={0} min={0} max={2} />);
    expect(container.querySelector(".ad-stepper__button--decrement")).toBeDisabled();
    rerender(<Stepper value={2} min={0} max={2} />);
    expect(container.querySelector(".ad-stepper__button--increment")).toBeDisabled();
  });
  it("disabled 整体不回调", () => {
    const onChange = vi.fn();
    const { container } = render(<Stepper disabled defaultValue={1} onChange={onChange} />);
    fireEvent.click(container.querySelector(".ad-stepper__button--increment")!);
    expect(onChange).not.toHaveBeenCalled();
  });
});
