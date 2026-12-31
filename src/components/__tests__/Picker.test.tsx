import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Picker } from "../Picker";

describe("Picker", () => {
  it("渲染传入的所有字符串选项文案", () => {
    const { container } = render(
      <Picker value="a" onChange={() => {}} options={[
          { label: "一", value: "a" },
          { label: "二", value: "b" },
          { label: "三", value: "c" },
        ]}
      />,
    );
    // 备注：滚动轮上每个选项文案都应出现
    expect(container.textContent).toContain("一");
    expect(container.textContent).toContain("二");
    expect(container.textContent).toContain("三");
  });

  it("支持数字值的选项", () => {
    const { container } = render(
      <Picker value={1} onChange={() => {}} options={[
          { label: "01", value: 1 },
          { label: "02", value: 2 },
        ]}
      />,
    );
    expect(container.textContent).toContain("01");
    expect(container.textContent).toContain("02");
  });

  it("options 更新后重新渲染新的选项", () => {
    const { rerender } = render(
      <Picker value="old" onChange={() => {}} options={[{ label: "旧选项", value: "old" }]} />,
    );
    expect(screen.getByText("旧选项")).toBeTruthy();

    rerender(<Picker value="new" onChange={() => {}} options={[{ label: "新选项", value: "new" }]} />);
    expect(screen.getByText("新选项")).toBeTruthy();
    expect(screen.queryByText("旧选项")).toBeNull();
  });

  it("含符号与时间的选项文案原样渲染", () => {
    const { container } = render(
      <Picker value="noon" onChange={() => {}} options={[
          { label: "12:00", value: "noon" },
          { label: "1.5x", value: "fast" },
        ]}
      />,
    );
    expect(container.textContent).toContain("12:00");
    expect(container.textContent).toContain("1.5x");
  });

  it("options 为空数组时仍可正常渲染", () => {
    const { container } = render(<Picker value="" onChange={() => {}} options={[]} />);
    // 备注：无选项时不崩溃，根节点保持存在
    expect(container.firstChild).toBeTruthy();
  });

  it("非受控：不传 value/onChange 也能点选切换（文档示例口径）", () => {
    const { container } = render(
      <Picker options={[{ label: "甲", value: "a" }, { label: "乙", value: "b" }]} />,
    );
    fireEvent.click(screen.getByText("乙"));
    expect(container.querySelector(".ad-picker__row--selected")?.textContent).toBe("乙");
  });

  it("非受控 defaultValue 定初始选中，点选回调 onChange", () => {
    const onChange = vi.fn();
    const { container } = render(
      <Picker defaultValue="b" onChange={onChange} options={[{ label: "甲", value: "a" }, { label: "乙", value: "b" }]} />,
    );
    expect(container.querySelector(".ad-picker__row--selected")?.textContent).toBe("乙");
    fireEvent.click(screen.getByText("甲"));
    expect(onChange).toHaveBeenCalledWith("a");
    expect(container.querySelector(".ad-picker__row--selected")?.textContent).toBe("甲");
  });

  it("上下方向键移动选中", () => {
    const onChange = vi.fn();
    const { container } = render(
      <Picker onChange={onChange} options={[{ label: "甲", value: "a" }, { label: "乙", value: "b" }]} />,
    );
    fireEvent.keyDown(container.firstChild as HTMLElement, { key: "ArrowDown" });
    expect(onChange).toHaveBeenCalledWith("b");
  });
});
