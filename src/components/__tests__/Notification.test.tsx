import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Notification } from "../Notification";

describe("Notification", () => {
  it("renders title, message, icon, and time", () => {
    render(
      <Notification
        open
        title="Messages"
        message="You received a new message."
        icon={<span>Icon</span>}
        time="now"
        autoDismiss={0}
      />,
    );

    expect(screen.getByText("Messages")).toBeTruthy();
    expect(screen.getByText("You received a new message.")).toBeTruthy();
    expect(screen.getByText("Icon")).toBeTruthy();
    expect(screen.getByText("now")).toBeTruthy();
  });

  it("does not render when closed", () => {
    render(
      <Notification
        open={false}
        title="Hidden notification"
        autoDismiss={0}
      />,
    );

    expect(screen.queryByText("Hidden notification")).toBeNull();
  });

  it("calls onClick and onClose when tapped", () => {
    const onClick = vi.fn();
    const onClose = vi.fn();

    render(
      <Notification
        open
        title="Messages"
        onClick={onClick}
        onClose={onClose}
        autoDismiss={0}
      />,
    );

    const card = document.querySelector(".ad-notification")!;
    fireEvent.pointerDown(card, { clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(card, { clientY: 100, pointerId: 1 });

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders custom className", () => {
    const { container } = render(
      <Notification
        open
        title="Messages"
        className="custom-notification"
        autoDismiss={0}
      />,
    );

    expect(document.querySelector(".custom-notification")).toBeTruthy();
  });

  it("退出动画：open 变 false 后保留关闭态，450ms 后卸载", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<Notification open title="退出通知" autoDismiss={0} />);
      rerender(<Notification open={false} title="退出通知" autoDismiss={0} />);
      expect(screen.getByText("退出通知")).toBeTruthy();
      expect(document.querySelector(".ad-notification-closed")).toBeTruthy();
      act(() => { vi.advanceTimersByTime(450); });
      expect(screen.queryByText("退出通知")).toBeNull();
    } finally { vi.useRealTimers(); }
  });

});
