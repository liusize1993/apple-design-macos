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
});
