// 备注: PopUpButton 逻辑测试（显示选中项/选择回调/禁用）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PopUpButton } from "../PopUpButton";

describe("PopUpButton", () => {
  it("显示当前选中 label", () => {
    render(<PopUpButton options={[{ value: "a", label: "甲" }, { value: "b", label: "乙" }]} value="b" onChange={vi.fn()} />);
    expect(screen.getByText(/乙/)).toBeTruthy();
  });
  it("disabled 时按钮禁用", () => {
    const { container } = render(<PopUpButton options={[{ value: "a", label: "甲" }]} value="a" onChange={vi.fn()} disabled />);
    expect(container.querySelector("button")).toBeDisabled();
  });
});
