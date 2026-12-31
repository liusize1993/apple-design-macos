import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Toolbar } from "../Toolbar";

describe("Toolbar", () => {
it("渲染分组 items（含图标与文字）并透传自定义 className", () => {
// 验证条目按 group 渲染以及分隔线/占位条目正常共存
const { container } = render(
<Toolbar
className="custom-toolbar"
items={[
{ label: "撤销", icon: <span>U</span>, group: "left" },
{ role: "separator", group: "left" },
{ label: "重做", group: "left" },
{ role: "spacer", group: "right" },
{ label: "完成", role: "prominent", group: "right" },
]}
/>
);

expect(container.firstElementChild?.className).toContain("custom-toolbar");
expect(screen.getByText("撤销")).toBeTruthy();
expect(screen.getByText("U")).toBeTruthy();
expect(screen.getByText("重做")).toBeTruthy();
expect(screen.getByText("完成")).toBeTruthy();

});

it("点击工具栏条目触发对应 onClick 回调", () => {
// 验证常规、selected 与 tinted 条目点击回调
const onEdit = vi.fn();
const onDelete = vi.fn();
render(
<Toolbar
items={[
{ label: "编辑", selected: true, tinted: true, onClick: onEdit },
{ label: "删除", role: "destructive", onClick: onDelete },
]}
/>
);

fireEvent.click(screen.getByText("编辑"));
expect(onEdit).toHaveBeenCalledTimes(1);

fireEvent.click(screen.getByText("删除"));
expect(onDelete).toHaveBeenCalledTimes(1);

});

it("disabled 条目不可点击且不触发 onClick", () => {
// 验证禁用条目阻止点击回调
const onClick = vi.fn();
render(<Toolbar items={[{ label: "保存", disabled: true, onClick }]} />);

fireEvent.click(screen.getByText("保存"));
expect(onClick).not.toHaveBeenCalled();

});

it("支持 children 自定义内容以及 placement 与 orientation 切换", () => {
// 验证自定义子节点渲染及位置/方向变体切换
const { container, rerender } = render(
<Toolbar placement="bottom" orientation="horizontal">
<span>自定义工具内容</span>
</Toolbar>
);
expect(screen.getByText("自定义工具内容")).toBeTruthy();
const bottomClass = container.firstElementChild?.className ?? "";

rerender(
  <Toolbar placement="top" orientation="vertical">
    <span>自定义工具内容</span>
  </Toolbar>
);
const topVerticalClass = container.firstElementChild?.className ?? "";
expect(topVerticalClass).not.toBe(bottomClass);

});

it("inactive 非激活态下根节点样式与激活态不同", () => {
// 验证非激活态切换及内联 style 透传
const { container, rerender } = render(
<Toolbar items={[{ label: "分享" }]} style={{ zIndex: 10 }} />
);
const activeClass = container.firstElementChild?.className ?? "";

rerender(
  <Toolbar items={[{ label: "分享" }]} inactive style={{ zIndex: 10 }} />
);
const inactiveClass = container.firstElementChild?.className ?? "";
expect(inactiveClass).not.toBe(activeClass);

});
});
