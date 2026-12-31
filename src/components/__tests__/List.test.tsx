import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { List, ListGroup, ListItem } from "../List";

describe("List", () => {
it("渲染 List、ListGroup 与 ListItem 的完整结构", () => {
// 验证分组头部、底部以及行的主副标题、右侧值和尾侧自定义内容渲染
render(
<List>
<ListGroup header="通用设置" footer="底部说明文字">
<ListItem
title="关于本机"
subtitle="查看设备信息"
value="iOS"
trailing={<span>尾侧节点</span>}
/>
</ListGroup>
</List>
);

expect(screen.getByText("通用设置")).toBeTruthy();
expect(screen.getByText("底部说明文字")).toBeTruthy();
expect(screen.getByText("关于本机")).toBeTruthy();
expect(screen.getByText("查看设备信息")).toBeTruthy();
expect(screen.getByText("iOS")).toBeTruthy();
expect(screen.getByText("尾侧节点")).toBeTruthy();

});

it("支持 grouped、insetGrouped 与 plain 三种 variant", () => {
// 不同外观变体应渲染出不同的根节点类名
const { container, rerender } = render(
<List variant="plain">
<ListItem title="条目" />
</List>
);
const plainClass = container.firstElementChild?.className ?? "";

rerender(
  <List variant="grouped">
    <ListItem title="条目" />
  </List>
);
const groupedClass = container.firstElementChild?.className ?? "";

rerender(
  <List variant="insetGrouped">
    <ListItem title="条目" />
  </List>
);
const insetClass = container.firstElementChild?.className ?? "";

expect(groupedClass).not.toBe(plainClass);
expect(insetClass).not.toBe(plainClass);

});

it("ListItem 支持 variant=button、destructive 与 icon 渲染", () => {
// 验证按钮行与破坏性样式区别于常规行，且图标正常渲染
const { rerender } = render(
<List>
<ListItem title="普通行" icon={<span>IC</span>} />
</List>
);
expect(screen.getByText("IC")).toBeTruthy();
const normalRowClass = screen.getByText("普通行").parentElement?.className ?? "";

rerender(
  <List>
    <ListItem title="删除账号" variant="button" destructive />
  </List>
);
const buttonRowClass = screen.getByText("删除账号").parentElement?.className ?? "";
expect(buttonRowClass).not.toBe(normalRowClass);

});

it("点击 ListItem 触发 onClick 回调", () => {
// 验证行点击事件正常响应
const onClick = vi.fn();
render(
<List>
<ListItem title="Wi-Fi" onClick={onClick} />
</List>
);

fireEvent.click(screen.getByText("Wi-Fi"));
expect(onClick).toHaveBeenCalledTimes(1);

});

it("disabled 状态下点击 ListItem 不触发 onClick", () => {
// 验证禁用行阻止点击回调
const onClick = vi.fn();
render(
<List>
<ListItem title="已禁用项" disabled onClick={onClick} />
</List>
);

fireEvent.click(screen.getByText("已禁用项"));
expect(onClick).not.toHaveBeenCalled();

});

it("List、ListGroup 与 ListItem 正确合并自定义 className", () => {
// 验证三层组件均可透传自定义 className
const { container } = render(
<List className="my-list">
<ListGroup header="标题" className="my-section">
<ListItem title="行内容" className="my-row" />
</ListGroup>
</List>
);

expect(container.querySelector(".my-list")).toBeTruthy();
expect(container.querySelector(".my-section")).toBeTruthy();
expect(container.querySelector(".my-row")).toBeTruthy();

});
});
