// 备注: macOS Radio 逻辑测试（按钮实现；选择回调/受控/禁用）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Radio } from "../Radio";

describe("Radio", () => {
  it("点击回调 onChange(value)", () => {
    const onChange = vi.fn();
    render(<Radio value="weekly" onChange={onChange}>每周</Radio>);
    fireEvent.click(screen.getByText("每周"));
    expect(onChange).toHaveBeenCalledWith("weekly");
  });
  it("disabled 不回调", () => {
    const onChange = vi.fn();
    render(<Radio value="daily" disabled onChange={onChange}>每日</Radio>);
    fireEvent.click(screen.getByText("每日"));
    expect(onChange).not.toHaveBeenCalled();
  });
});
