import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Segmented } from "../Segmented";

describe("Segmented", () => {
  const options = [
    { label: "日", value: "day" },
    { label: "周", value: "week" },
    { label: "月", value: "month" },
  ];

  it("renders all options", () => {
    render(<Segmented options={options} />);
    expect(screen.getByText("日")).toBeTruthy();
    expect(screen.getByText("周")).toBeTruthy();
    expect(screen.getByText("月")).toBeTruthy();
  });

  it("supports an uncontrolled initial selection", () => {
    render(<Segmented options={options} defaultValue={1} />);
    expect(screen.getByText("周").closest("button")).toHaveClass("ad-segmented__segment--selected");
  });

  it("calls onChange with the selected index", () => {
    const onChange = vi.fn();
    render(<Segmented options={options} onChange={onChange} />);
    fireEvent.click(screen.getByText("月"));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("does not locally change controlled selection", () => {
    const onChange = vi.fn();
    render(<Segmented options={options} value={0} onChange={onChange} />);
    fireEvent.click(screen.getByText("月"));
    expect(onChange).toHaveBeenCalledWith(2);
    expect(screen.getByText("日").closest("button")).toHaveClass("ad-segmented__segment--selected");
  });

  it("does not change selection when disabled", () => {
    const onChange = vi.fn();
    render(<Segmented options={options} disabled onChange={onChange} />);
    fireEvent.click(screen.getByText("周"));
    expect(onChange).not.toHaveBeenCalled();
  });
});
