// 备注: ComboBox 逻辑测试（输入过滤/选择回调/禁用）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ComboBox } from "../ComboBox";

describe("ComboBox", () => {
  it("输入触发 onChange(value)", () => {
    const onChange = vi.fn();
    render(<ComboBox options={[{ label: "苹果", value: "apple" }, { label: "香蕉", value: "banana" }]} onChange={onChange} placeholder="水果" />);
    fireEvent.change(screen.getByPlaceholderText("水果"), { target: { value: "苹" } });
    expect(onChange).toHaveBeenCalledWith("苹");
  });
  it("disabled 时输入框禁用", () => {
    render(<ComboBox options={[]} disabled placeholder="水果" />);
    expect(screen.getByPlaceholderText("水果")).toBeDisabled();
  });

  it("聚焦/展开显示全部候选，只有打字时才过滤", () => {
    const { container } = render(
      <ComboBox options={[{ label: "苹果", value: "apple" }, { label: "香蕉", value: "banana" }]} placeholder="水果" />,
    );
    const input = screen.getByPlaceholderText("水果");
    fireEvent.focus(input);
    expect(screen.getByText("苹果")).toBeTruthy();
    expect(screen.getByText("香蕉")).toBeTruthy();
    // 备注: 打字后按文本过滤
    fireEvent.change(input, { target: { value: "苹" } });
    expect(screen.getByText("苹果")).toBeTruthy();
    expect(screen.queryByText("香蕉")).toBeNull();
    // 备注: 关掉再点展开钮，恢复全部候选（文本仍在）
    const toggle = container.querySelector(".ad-combo-box__toggle") as HTMLElement;
    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(screen.getByText("苹果")).toBeTruthy();
    expect(screen.getByText("香蕉")).toBeTruthy();
  });
});
