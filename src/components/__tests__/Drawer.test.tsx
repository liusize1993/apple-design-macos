import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Drawer, DrawerSection, DrawerItem } from "../Drawer";

describe("Drawer", () => {
it("渲染 header、footer、DrawerSection 与 DrawerItem", () => {
// 验证侧边栏插槽、分组标题与条目完整渲染
render(
<Drawer header={<div>顶部标题</div>} footer={<div>底部信息</div>}>
<DrawerSection title="资料库">
<DrawerItem title="全部照片" icon={<span>IMG</span>} />
</DrawerSection>
</Drawer>
);

expect(screen.getByText("顶部标题")).toBeTruthy();
expect(screen.getByText("底部信息")).toBeTruthy();
expect(screen.getByText("资料库")).toBeTruthy();
expect(screen.getByText("全部照片")).toBeTruthy();
expect(screen.getByText("IMG")).toBeTruthy();

});

it("支持 fullscreen 与 floating 两种 variant 外观切换", () => {
// 切换 variant 时根节点类名应发生变化
const { container, rerender } = render(
<Drawer variant="fullscreen">
<DrawerItem title="项目" />
</Drawer>
);
const fullscreenClass = container.firstElementChild?.className ?? "";

rerender(
  <Drawer variant="floating">
    <DrawerItem title="项目" />
  </Drawer>
);
const floatingClass = container.firstElementChild?.className ?? "";

expect(floatingClass).not.toBe(fullscreenClass);

});

it("传入 search 配置时渲染搜索框并响应 onChange", () => {
// 验证搜索输入变化回调正确传出新文本
const onSearchChange = vi.fn();
render(
<Drawer search={{ placeholder: "搜索侧边栏", onChange: onSearchChange }}>
<DrawerItem title="文档" />
</Drawer>
);

const input = screen.getByPlaceholderText("搜索侧边栏");
fireEvent.change(input, { target: { value: "设计稿" } });
expect(onSearchChange).toHaveBeenCalledWith("设计稿");

});

it("点击 DrawerItem 触发 onClick 回调", () => {
// 验证侧边栏条目点击响应
const onClick = vi.fn();
render(
<Drawer>
<DrawerItem title="收件箱" onClick={onClick} />
</Drawer>
);

fireEvent.click(screen.getByText("收件箱"));
expect(onClick).toHaveBeenCalledTimes(1);

});

it("disabled 状态下点击 DrawerItem 不触发 onClick", () => {
// 验证禁用条目阻止点击回调
const onClick = vi.fn();
render(
<Drawer>
<DrawerItem title="受限目录" disabled onClick={onClick} />
</Drawer>
);

fireEvent.click(screen.getByText("受限目录"));
expect(onClick).not.toHaveBeenCalled();

});

it("支持 selected、level、嵌套 children 与自定义 className", () => {
// 验证嵌套子项渲染以及选中态/层级自定义类名透传
const { container } = render(
<Drawer className="my-panel">
<DrawerSection title="分组" className="my-sec">
<DrawerItem title="父节点" selected level={0} className="my-item">
<DrawerItem title="子节点" level={1} />
</DrawerItem>
</DrawerSection>
</Drawer>
);

expect(screen.getByText("父节点")).toBeTruthy();
expect(screen.getByText("子节点")).toBeTruthy();
expect(container.querySelector(".my-panel")).toBeTruthy();
expect(container.querySelector(".my-sec")).toBeTruthy();
expect(container.querySelector(".my-item")).toBeTruthy();

});

it("弹出模式：open 渲染浮层，遮罩与 Esc 关闭回调 onChange(false)", () => {
  const onChange = vi.fn();
  const { rerender } = render(
    <Drawer open onChange={onChange}><DrawerItem title="弹出项" /></Drawer>,
  );
  expect(screen.getByText("弹出项")).toBeTruthy();
  fireEvent.click(document.querySelector(".ad-drawer__mask")!);
  expect(onChange).toHaveBeenCalledWith(false);
  vi.useFakeTimers();
  rerender(<Drawer open={false} onChange={onChange}><DrawerItem title="弹出项" /></Drawer>);
  // 退出动画中仍挂载，400ms 后才卸载。
  expect(screen.getByText("弹出项")).toBeTruthy();
  expect(document.querySelector(".ad-drawer-overlay--closed")).toBeTruthy();
  act(() => { vi.advanceTimersByTime(400); });
  expect(screen.queryByText("弹出项")).toBeNull();
  vi.useRealTimers();
  rerender(<Drawer open onChange={onChange}><DrawerItem title="弹出项" /></Drawer>);
  fireEvent.keyDown(window, { key: "Escape" });
  expect(onChange).toHaveBeenCalledTimes(2);
});
});
