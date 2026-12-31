// 备注: Window 逻辑测试（标题/内容/红绿灯回调）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Window } from "../Window";

describe("Window", () => {
  it("渲染标题与内容", () => {
    render(<Window title="设置"><div>正文</div></Window>);
    expect(screen.getByText("设置")).toBeTruthy();
    expect(screen.getByText("正文")).toBeTruthy();
  });
  it("红绿灯中文提示，无回调或非激活时禁用", () => {
    const { container, rerender } = render(<Window title="设置" onClose={() => {}} />);
    const buttons = container.querySelectorAll("button");
    expect(buttons[0].title).toBe("关闭");
    expect(buttons[1].title).toBe("最小化");
    expect(buttons[2].title).toBe("缩放");
    expect(buttons[0].disabled).toBe(false);
    expect(buttons[1].disabled).toBe(true);
    expect(buttons[2].disabled).toBe(true);
    rerender(<Window title="设置" active={false} onClose={() => {}} onMinimize={() => {}} onZoom={() => {}} />);
    container.querySelectorAll("button").forEach((b) => expect(b.disabled).toBe(true));
  });
  it("点击关闭按钮触发 onClose", () => {
    const onClose = vi.fn();
    const { container } = render(<Window title="设置" onClose={onClose} />);
    const buttons = container.querySelectorAll("button");
    fireEvent.click(buttons[0]);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
