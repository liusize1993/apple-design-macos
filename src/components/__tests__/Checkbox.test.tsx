// 备注: macOS Checkbox 逻辑测试（按钮实现；点击切换/受控/禁用/半选）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Checkbox } from "../Checkbox";

describe("Checkbox", () => {
  it("渲染标签，非受控点击回调 onChange(value)", () => {
    const onChange = vi.fn();
    render(<Checkbox onChange={onChange}>同意条款</Checkbox>);
    fireEvent.click(screen.getByText("同意条款"));
    expect(onChange).toHaveBeenCalledWith(true);
  });
  it("受控 checked 点击只回调不自行改变", () => {
    const onChange = vi.fn();
    const { container } = render(<Checkbox checked={false} onChange={onChange}>选项</Checkbox>);
    fireEvent.click(screen.getByText("选项"));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(container.querySelector("button")!.className).not.toContain("checked");
  });
  it("disabled 不回调", () => {
    const onChange = vi.fn();
    render(<Checkbox disabled onChange={onChange}>选项</Checkbox>);
    fireEvent.click(screen.getByText("选项"));
    expect(onChange).not.toHaveBeenCalled();
  });
});
