import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Popover } from "../Popover";

describe("Popover", () => {
it("通过 trigger 非受控点击切换气泡显示与隐藏", () => {
// 初始不展示内容，点击 trigger 后显示，再次点击隐藏
render(
<Popover trigger={<button type="button">提示</button>}>
<div>气泡内容</div>
</Popover>
);

expect(screen.queryByText("气泡内容")).toBeNull();
fireEvent.click(screen.getByText("提示"));
expect(screen.getByText("气泡内容")).toBeTruthy();

vi.useFakeTimers();
try {
  fireEvent.click(screen.getByText("提示"));
  // 退出动画中仍保留，300ms 后卸载。
  expect(screen.getByText("气泡内容")).toBeTruthy();
  act(() => {
    vi.advanceTimersByTime(300);
  });
  expect(screen.queryByText("气泡内容")).toBeNull();
} finally {
  vi.useRealTimers();
}

});

it("受控 open 模式下渲染 children 与自定义 className", () => {
// 验证受控打开时内容可见且卡片接收附加类名
const portalRoot = document.createElement("div");
document.body.appendChild(portalRoot);

render(
  <Popover open anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }} container={portalRoot} className="custom-popover">
    <div>受控内容</div>
  </Popover>
);

expect(screen.getByText("受控内容")).toBeTruthy();
expect(portalRoot.querySelector(".custom-popover")).toBeTruthy();

document.body.removeChild(portalRoot);

});

it("按下 Escape 键触发 onClose 回调", () => {
// 验证键盘 Esc 可关闭气泡
const onClose = vi.fn();
render(
<Popover open anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }} onClose={onClose}>
<div>说明卡片</div>
</Popover>
);

fireEvent.keyDown(document, { key: "Escape" });
expect(onClose).toHaveBeenCalled();

});

it("maskClosable 控制点击外部是否触发 onClose", () => {
// 默认 maskClosable=true 时点击外部关闭；设为 false 时不关闭
const onCloseAllow = vi.fn();
const { unmount } = render(
<Popover open anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }} maskClosable onClose={onCloseAllow}>
<div>允许外部关闭</div>
</Popover>
);

fireEvent.click(document.querySelector(".ad-popover-scrim")!);
expect(onCloseAllow).toHaveBeenCalled();
unmount();

const onCloseBlock = vi.fn();
render(
  <Popover open anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }} maskClosable={false} onClose={onCloseBlock}>
    <div>禁止外部关闭</div>
  </Popover>
);

fireEvent.click(document.querySelector(".ad-popover-scrim")!);
expect(onCloseBlock).not.toHaveBeenCalled();

});

it("支持传入自定义 Portal container 与 width", () => {
// 验证气泡挂载到指定容器节点
const portalRoot = document.createElement("div");
document.body.appendChild(portalRoot);

render(
  <Popover open anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }} width={280} container={portalRoot}>
    <span>容器内内容</span>
  </Popover>
);

expect(portalRoot.textContent).toContain("容器内内容");
document.body.removeChild(portalRoot);

});
it("退出动画：受控 open 变 false 后保留关闭态，300ms 后卸载", () => {
  vi.useFakeTimers();
  try {
    const props = {
      anchorRect: { top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 },
      onClose: vi.fn(),
    };
    const { rerender } = render(<Popover open {...props}>动画气泡</Popover>);
    act(() => {
      vi.advanceTimersByTime(50);
    });
    rerender(<Popover open={false} {...props}>动画气泡</Popover>);
    expect(screen.getByText("动画气泡")).toBeTruthy();
    expect(document.querySelector(".ad-popover-closed")).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.queryByText("动画气泡")).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});

});
