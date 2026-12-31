import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DateTimePicker } from "../DateTimePicker";

describe("DateTimePicker", () => {
  it("默认 inline 形态展示默认 Time 时间标签", () => {
    const { container } = render(<DateTimePicker />);
    // 备注：mode 默认 date-time，timeLabel 默认 Time
    expect(container.textContent).toContain("Time");
  });

  it("timeLabel 可自定义覆盖默认文案", () => {
    const { container } = render(
      <DateTimePicker timeLabel="时间" defaultValue={new Date(2026, 3, 1, 8, 0)} />,
    );
    expect(container.textContent).toContain("时间");
    expect(container.textContent).not.toContain("Time");
  });

  it("mode 控制时间行显示：date 不显示，time 与 date-time 显示", () => {
    const dateOnly = render(<DateTimePicker mode="date" />);
    expect(dateOnly.container.textContent).not.toContain("Time");

    const timeOnly = render(<DateTimePicker mode="time" />);
    expect(timeOnly.container.textContent).toContain("Time");

    const dateTime = render(<DateTimePicker mode="date-time" />);
    expect(dateTime.container.textContent).toContain("Time");
  });

  it("compact 形态初始收起，点击后展开内容", () => {
    const { container } = render(
      <DateTimePicker variant="compact" defaultValue={new Date(2026, 3, 1, 8, 0)} />,
    );
    const before = container.innerHTML;
    const buttons = container.querySelectorAll("button");
    expect(buttons.length).toBeGreaterThan(0);
    // 备注：compact 先显示日期/时间按钮，点按后展开
    fireEvent.click(buttons[0]);
    expect(container.innerHTML).not.toBe(before);
  });

  it("受控 value 与非受控 defaultValue 决定展示的日期", () => {
    const controlled = render(<DateTimePicker value={new Date(2026, 3, 1, 8, 0)} />);
    const otherDay = render(<DateTimePicker value={new Date(2025, 11, 25, 21, 30)} />);
    // 备注：不同日期应渲染出不同的日历内容
    expect(controlled.container.innerHTML).not.toBe(otherDay.container.innerHTML);

    const uncontrolled = render(
      <DateTimePicker defaultValue={new Date(2026, 3, 1, 8, 0)} />,
    );
    expect(uncontrolled.container.textContent).toContain("Time");
  });

  it("className 与 style 合并到根节点", () => {
    const { container } = render(
      <DateTimePicker className="dtp-extra" style={{ zIndex: 6 }} />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.classList.contains("dtp-extra")).toBe(true);
    expect(root.style.zIndex).toBe("6");
  });
});
