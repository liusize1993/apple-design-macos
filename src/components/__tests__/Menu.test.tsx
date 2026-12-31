import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Menu } from "../Menu";

describe("Menu", () => {
it("通过 trigger 非受控点击切换菜单展开与收起", () => {
// 初始隐藏菜单，点击触发元素后展示菜单项
render(
<Menu
trigger={<button type="button">打开菜单</button>}
items={[{ label: "编辑" }, { label: "共享" }]}
/>
);

expect(screen.queryByText("编辑")).toBeNull();
fireEvent.click(screen.getByText("打开菜单"));
expect(screen.getByText("编辑")).toBeTruthy();
expect(screen.getByText("共享")).toBeTruthy();

});

it("受控 open 模式下渲染分组标题、副标题、快捷键与可选条目", () => {
// 验证菜单项完整内容字段正常渲染
render(
<Menu
open
anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }}
items={[
{
sectionTitle: "常用操作",
label: "复制",
subtitle: "复制到剪贴板",
shortcut: "⌘C",
checked: true,
},
{ separator: true },
{ label: "删除", role: "destructive", submenu: true },
]}
/>
);

expect(screen.getByText("常用操作")).toBeTruthy();
expect(screen.getByText("复制")).toBeTruthy();
expect(screen.getByText("复制到剪贴板")).toBeTruthy();
expect(screen.getByText("⌘C")).toBeTruthy();
expect(screen.getByText("删除")).toBeTruthy();

});

it("点击菜单项触发 item.onClick 与 onClose", () => {
// 验证点击条目时回调执行顺序与关闭通知
const onItemClick = vi.fn();
const onClose = vi.fn();
render(
<Menu
open
anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }}
onClose={onClose}
items={[{ label: "重命名", onClick: onItemClick }]}
/>
);

fireEvent.click(screen.getByText("重命名"));
expect(onItemClick).toHaveBeenCalledTimes(1);
expect(onClose).toHaveBeenCalledTimes(1);

});

it("disabled 菜单项点击不触发 onClick", () => {
// 验证禁用条目不可点击
const onItemClick = vi.fn();
render(
<Menu
open
anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }}
items={[{ label: "不可用操作", disabled: true, onClick: onItemClick }]}
/>
);

fireEvent.click(screen.getByText("不可用操作"));
expect(onItemClick).not.toHaveBeenCalled();

});

it("渲染 quickActions 快捷操作并支持禁用态判断", () => {
// 验证顶部快捷操作按钮回调及禁用状态
const onCopy = vi.fn();
const onPaste = vi.fn();
render(
<Menu
open
anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }}
quickActions={[
{ label: "拷贝", icon: <span>IC</span>, onClick: onCopy },
{ label: "粘贴", disabled: true, onClick: onPaste },
]}
items={[{ label: "更多" }]}
/>
);

expect(screen.getByText("IC")).toBeTruthy();
fireEvent.click(screen.getByText("拷贝"));
expect(onCopy).toHaveBeenCalledTimes(1);

fireEvent.click(screen.getByText("粘贴"));
expect(onPaste).not.toHaveBeenCalled();

});

it("支持指定 container 挂载节点并响应 Escape 关闭", () => {
// 验证自定义 Portal 容器与键盘 Esc 关闭回调
const portalRoot = document.createElement("div");
document.body.appendChild(portalRoot);
const onClose = vi.fn();

render(
  <Menu
    open
    anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }}
    container={portalRoot}
    className="custom-menu"
    onClose={onClose}
    items={[{ label: "选项一" }]}
  />
);

expect(portalRoot.querySelector(".custom-menu")).toBeTruthy();
fireEvent.keyDown(document, { key: "Escape" });
expect(onClose).toHaveBeenCalled();

document.body.removeChild(portalRoot);

});

  it("退出动画：open 变 false 后保留关闭态，180ms 后卸载", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<Menu open anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }} items={[{ label: "退出项" }]} />);
      rerender(<Menu open={false} anchorRect={{ top: 0, left: 0, bottom: 40, right: 100, width: 100, height: 40 }} items={[{ label: "退出项" }]} />);
      expect(screen.getByText("退出项")).toBeTruthy();
      expect(document.querySelector(".ad-menu-closed")).toBeTruthy();
      act(() => { vi.advanceTimersByTime(180); });
      expect(screen.queryByText("退出项")).toBeNull();
    } finally { vi.useRealTimers(); }
  });

  it("缩放原点对准锚点中心（卡片被视口夹住时夹回卡片内）", () => {
    render(
      <Menu
        open
        anchorRect={{ top: 0, left: 900, bottom: 40, right: 1000, width: 100, height: 40 }}
        items={[{ label: "原点项" }]}
      />,
    );
    const menu = document.querySelector(".ad-menu") as HTMLElement;
    // jsdom 视口宽 1024：left 夹到 1024-宽-8，原点 = 锚点中心 950-left。
    const left = parseFloat(menu.style.left);
    expect(menu.style.transformOrigin).toBe(`${950 - left}px 0px`);
  });

});
