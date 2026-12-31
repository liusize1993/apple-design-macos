import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Sheet } from "../Sheet";

describe("Sheet", () => {
  it("renders title, content, and footer when open", () => {
    render(
      <Sheet
        open
        title="Settings"
        footer={<button>Save</button>}
        onClose={vi.fn()}
      >
        Sheet content
      </Sheet>,
    );

    expect(screen.getByText("Settings")).toBeTruthy();
    expect(screen.getByText("Sheet content")).toBeTruthy();
    expect(screen.getByText("Save")).toBeTruthy();
  });

  it("does not render when closed", () => {
    render(
      <Sheet open={false} onClose={vi.fn()}>
        Hidden content
      </Sheet>,
    );

    expect(screen.queryByText("Hidden content")).toBeNull();
  });

  it("renders leading and trailing actions", () => {
    render(
      <Sheet
        open
        actions={{
          leading: <span>Back</span>,
          trailing: <span>Done</span>,
        }}
        onClose={vi.fn()}
      />,
    );

    expect(screen.getByText("Back")).toBeTruthy();
    expect(screen.getByText("Done")).toBeTruthy();
  });

  it("renders content with sheet variant", () => {
    const { container } = render(
      <Sheet open variant="sheet" onClose={vi.fn()}>
        Content
      </Sheet>,
    );

    expect(screen.getByText("Content")).toBeTruthy();
    expect(document.querySelector(".ad-sheet")).toBeTruthy();
  });

  it("退出动画：open 变 false 后保留关闭态，400ms 后卸载", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<Sheet open onClose={vi.fn()}>退出内容</Sheet>);
      rerender(<Sheet open={false} onClose={vi.fn()}>退出内容</Sheet>);
      expect(screen.getByText("退出内容")).toBeTruthy();
      expect(document.querySelector(".ad-sheet-closed")).toBeTruthy();
      act(() => { vi.advanceTimersByTime(400); });
      expect(screen.queryByText("退出内容")).toBeNull();
    } finally { vi.useRealTimers(); }
  });

  it("抓手区内关闭按钮按下不启动拖拽、点击可达", () => {
    const onClose = vi.fn();
    render(<Sheet open onClose={onClose}>内容</Sheet>);
    const btn = document.querySelector(".ad-sheet-action")!;
    // 守卫命中时不调用 setPointerCapture（jsdom 无此 API 也不抛错）。
    fireEvent.pointerDown(btn, { clientY: 20, pointerId: 1 });
    fireEvent.click(btn);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

});
