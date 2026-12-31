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

  it("同 name 非受控分组：选中一项其余自动退选", () => {
    render(
      <>
        <Radio name="freq" value="daily" defaultChecked>每日</Radio>
        <Radio name="freq" value="weekly">每周</Radio>
      </>,
    );
    const [daily, weekly] = screen.getAllByRole("radio");
    expect(daily).toBeChecked();
    fireEvent.click(weekly);
    expect(weekly).toBeChecked();
    expect(daily).not.toBeChecked();
    // 备注: 外观选中态也要跟着退，不能只退原生勾选
    expect(daily.closest(".ad-radio")?.querySelector(".ad-radio__circle--on")).toBeNull();
  });

  it("同 name 多个 defaultChecked 只保留最后一个", () => {
    render(
      <>
        <Radio name="freq2" value="a" defaultChecked>甲</Radio>
        <Radio name="freq2" value="b" defaultChecked>乙</Radio>
      </>,
    );
    const [a, b] = screen.getAllByRole("radio");
    expect(a).not.toBeChecked();
    expect(b).toBeChecked();
  });
});
