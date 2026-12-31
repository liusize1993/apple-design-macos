import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Sidebar, SidebarSection, SidebarItem } from "../Sidebar";

describe("Sidebar", () => {
it("渲染 header、footer、SidebarSection 与 SidebarItem", () => {
// 验证侧边栏插槽、分组标题与条目完整渲染
render(
<Sidebar header={<div>顶部标题</div>} footer={<div>底部信息</div>}>
<SidebarSection title="资料库">
<SidebarItem title="全部照片" icon={<span>IMG</span>} />
</SidebarSection>
</Sidebar>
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
<Sidebar variant="fullscreen">
<SidebarItem title="项目" />
</Sidebar>
);
const fullscreenClass = container.firstElementChild?.className ?? "";

rerender(
  <Sidebar variant="floating">
    <SidebarItem title="项目" />
  </Sidebar>
);
const floatingClass = container.firstElementChild?.className ?? "";

expect(floatingClass).not.toBe(fullscreenClass);

});

it("传入 search 配置时渲染搜索框并响应 onChange", () => {
// 验证搜索输入变化回调正确传出新文本
const onSearchChange = vi.fn();
render(
<Sidebar search={{ placeholder: "搜索侧边栏", onChange: onSearchChange }}>
<SidebarItem title="文档" />
</Sidebar>
);

const input = screen.getByPlaceholderText("搜索侧边栏");
fireEvent.change(input, { target: { value: "设计稿" } });
expect(onSearchChange).toHaveBeenCalledWith("设计稿");

});

it("点击 SidebarItem 触发 onClick 回调", () => {
// 验证侧边栏条目点击响应
const onClick = vi.fn();
render(
<Sidebar>
<SidebarItem title="收件箱" onClick={onClick} />
</Sidebar>
);

fireEvent.click(screen.getByText("收件箱"));
expect(onClick).toHaveBeenCalledTimes(1);

});

it("disabled 状态下点击 SidebarItem 不触发 onClick", () => {
// 验证禁用条目阻止点击回调
const onClick = vi.fn();
render(
<Sidebar>
<SidebarItem title="受限目录" disabled onClick={onClick} />
</Sidebar>
);

fireEvent.click(screen.getByText("受限目录"));
expect(onClick).not.toHaveBeenCalled();

});

it("支持 selected、level、嵌套 children 与自定义 className", () => {
// 验证嵌套子项渲染以及选中态/层级自定义类名透传
const { container } = render(
<Sidebar className="my-sidebar">
<SidebarSection title="分组" className="my-sec">
<SidebarItem title="父节点" selected level={0} className="my-item">
<SidebarItem title="子节点" level={1} />
</SidebarItem>
</SidebarSection>
</Sidebar>
);

expect(screen.getByText("父节点")).toBeTruthy();
expect(screen.getByText("子节点")).toBeTruthy();
expect(container.querySelector(".my-sidebar")).toBeTruthy();
expect(container.querySelector(".my-sec")).toBeTruthy();
expect(container.querySelector(".my-item")).toBeTruthy();

});
});
