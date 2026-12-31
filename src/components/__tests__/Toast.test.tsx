import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { Toast } from "../Toast";

describe("Toast", () => {
  it("renders its content when open", () => {
    render(
      <Toast open duration={0}>
        Changes saved
      </Toast>,
    );

    expect(screen.getByText("Changes saved")).toBeTruthy();
  });

  it("does not render when closed", () => {
    render(
      <Toast open={false} duration={0}>
        Hidden toast
      </Toast>,
    );

    expect(screen.queryByText("Hidden toast")).toBeNull();
  });

  it("renders an icon and custom class", () => {
    const { container } = render(
      <Toast
        open
        duration={0}
        icon={<span>Success</span>}
        className="custom-toast"
      >
        Saved
      </Toast>,
    );

    expect(screen.getByText("Success")).toBeTruthy();
    expect(document.querySelector(".custom-toast")).toBeTruthy();
  });

  it("applies the destructive variant", () => {
    const { container } = render(
      <Toast open duration={0} variant="destructive">
        Something went wrong
      </Toast>,
    );

    expect(screen.getByText("Something went wrong")).toBeTruthy();
    expect(document.querySelector(".ad-toast--destructive")).toBeTruthy();
  });

  it("退出动画：open 变 false 后保留关闭态，200ms 后卸载", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<Toast open duration={0}>退出提示</Toast>);
      rerender(<Toast open={false} duration={0}>退出提示</Toast>);
      expect(screen.getByText("退出提示")).toBeTruthy();
      expect(document.querySelector(".ad-toast-closed")).toBeTruthy();
      act(() => { vi.advanceTimersByTime(200); });
      expect(screen.queryByText("退出提示")).toBeNull();
    } finally { vi.useRealTimers(); }
  });

});
