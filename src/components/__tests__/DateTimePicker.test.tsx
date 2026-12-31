import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DateTimePicker } from "../DateTimePicker";

describe("DateTimePicker", () => {
  it("默认 inline 形态展示默认时间标签", () => {
    const { container } = render(<DateTimePicker />);
    // 备注：mode 默认 date-time，timeLabel 默认时间
    expect(container.textContent).toContain("时间");
  });

  it("timeLabel 可自定义覆盖默认文案", () => {
    const { container } = render(
      <DateTimePicker timeLabel="时刻" defaultValue={new Date(2026, 3, 1, 8, 0)} />,
    );
    expect(container.textContent).toContain("时刻");
    expect(container.textContent).not.toContain("时间");
  });

  it("mode 控制时间行显示：date 不显示，time 与 date-time 显示", () => {
    const dateOnly = render(<DateTimePicker mode="date" />);
    expect(dateOnly.container.textContent).not.toContain("时间");

    const timeOnly = render(<DateTimePicker mode="time" />);
    expect(timeOnly.container.textContent).toContain("时间");

    const dateTime = render(<DateTimePicker mode="date-time" />);
    expect(dateTime.container.textContent).toContain("时间");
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
    expect(uncontrolled.container.textContent).toContain("时间");
  });

  it("className 与 style 合并到根节点", () => {
    const { container } = render(
      <DateTimePicker className="dtp-extra" style={{ zIndex: 6 }} />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.classList.contains("dtp-extra")).toBe(true);
    expect(root.style.zIndex).toBe("6");
  });

  it("月份标题是标题不是死按钮", () => {
    render(<DateTimePicker defaultValue={new Date(2026, 3, 1, 8, 0)} />);
    const title = screen.getByRole("heading");
    expect(title.tagName).toBe("H2");
    expect(title.closest("button")).toBeNull();
  });

  it("时/分输入可清空改写，合法即提交，失焦回退非法草稿", () => {
    const onChange = vi.fn();
    const { container } = render(
      <DateTimePicker defaultValue={new Date(2026, 3, 1, 8, 5)} onChange={onChange} />,
    );
    const [hour, minute] = container.querySelectorAll(".ad-datetime__time-field input");
    // 备注: 清空小时不提交、草稿保留，失焦恢复当前值
    fireEvent.change(hour, { target: { value: "" } });
    expect((hour as HTMLInputElement).value).toBe("");
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.blur(hour);
    expect((hour as HTMLInputElement).value).toBe("8");
    // 备注: 分钟先输 5 再补成 59，两步都提交且草稿不被补零顶掉
    fireEvent.change(minute, { target: { value: "5" } });
    expect((minute as HTMLInputElement).value).toBe("5");
    fireEvent.change(minute, { target: { value: "59" } });
    expect(onChange.mock.calls.at(-1)?.[0].getMinutes()).toBe(59);
    fireEvent.blur(minute);
    expect((minute as HTMLInputElement).value).toBe("59");
    // 备注: 非法分钟不提交，失焦回退
    onChange.mockClear();
    fireEvent.change(minute, { target: { value: "99" } });
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.blur(minute);
    expect((minute as HTMLInputElement).value).toBe("59");
  });
});
