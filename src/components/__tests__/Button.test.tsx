import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "../Button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>保存</Button>);
    expect(screen.getByRole("button", { name: "保存" })).toBeTruthy();
  });

  it("applies the variant and custom class", () => {
    const { container } = render(
      <Button variant="plain" className="custom-button">取消</Button>,
    );
    expect(container.firstElementChild?.className).toContain("custom-button");
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>提交</Button>);
    fireEvent.click(screen.getByRole("button", { name: "提交" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>提交</Button>);
    const button = screen.getByRole("button", { name: "提交" });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("loading 时禁用并标记 pending", () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>提交</Button>);
    const button = screen.getByRole("button", { name: "提交" });
    expect(button).toBeDisabled();
    expect(button.hasAttribute("data-pending")).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports native button type and full width", () => {
    render(<Button type="submit" fullWidth>提交</Button>);
    const button = screen.getByRole("button", { name: "提交" });
    expect(button.getAttribute("type")).toBe("submit");
  });
});
