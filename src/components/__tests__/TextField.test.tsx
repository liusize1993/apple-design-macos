import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TextField } from "../TextField";

describe("TextField", () => {
it("渲染标签、占位符、前置图标与自定义 className", () => {
// 验证基础内容、原生 input 属性组与自定义类名正确渲染
const { container } = render(
<TextField
label="姓名"
placeholder="请输入姓名"
leadingIcon={<span>ICON</span>}
input={{ type: "text", name: "username", maxLength: 20 }}
className="custom-field"
/>
);

expect(screen.getByText("姓名")).toBeTruthy();
expect(screen.getByText("ICON")).toBeTruthy();
const input = screen.getByPlaceholderText("请输入姓名") as HTMLInputElement;
expect(input.type).toBe("text");
expect(input.name).toBe("username");
expect(input.maxLength).toBe(20);
expect(container.firstElementChild?.className).toContain("custom-field");

});

it("支持 plain 与 filled 两种 variant 外观变体", () => {
// 切换 variant 时根节点类名应发生变化
const { container, rerender } = render(<TextField variant="plain" placeholder="输入" />);
const plainClass = container.firstElementChild?.className ?? "";

rerender(<TextField variant="filled" placeholder="输入" />);
const filledClass = container.firstElementChild?.className ?? "";

expect(filledClass).not.toBe(plainClass);

});

it("非受控模式下输入更新本地值并触发 onChange", () => {
// 验证 defaultValue 初始值以及本地状态更新
const onChange = vi.fn();
render(<TextField defaultValue="初始" placeholder="内容" onChange={onChange} />);

const input = screen.getByPlaceholderText("内容") as HTMLInputElement;
expect(input.value).toBe("初始");

fireEvent.change(input, { target: { value: "新内容" } });
expect(input.value).toBe("新内容");
expect(onChange).toHaveBeenCalledWith("新内容");

});

it("受控模式下展示外部 value 并在输入时回调 onChange", () => {
// 验证受控值不会在无外部更新时自行改变
const onChange = vi.fn();
const { rerender } = render(
<TextField value="受控值" placeholder="内容" onChange={onChange} />
);

const input = screen.getByPlaceholderText("内容") as HTMLInputElement;
expect(input.value).toBe("受控值");

fireEvent.change(input, { target: { value: "尝试修改" } });
expect(onChange).toHaveBeenCalledWith("尝试修改");
expect(input.value).toBe("受控值");

rerender(<TextField value="更新后" placeholder="内容" onChange={onChange} />);
expect(input.value).toBe("更新后");

});

it("clearButton 在有文本时显示，点击后清空内容并触发 onChange", () => {
// 验证清除按钮仅在有内容时出现，点击触发清空回调
const onChange = vi.fn();
const { container } = render(
<TextField defaultValue="待清除" clearButton onChange={onChange} />
);

const clearBtn = container.querySelector("button");
expect(clearBtn).toBeTruthy();

fireEvent.click(clearBtn!);
const input = container.querySelector("input") as HTMLInputElement;
expect(input.value).toBe("");
expect(onChange).toHaveBeenCalledWith("");
expect(container.querySelector("button")).toBeNull();

});

it("按下 Enter 触发 onSubmit，disabled 时禁用输入", () => {
// 验证提交回调与禁用态属性
const onSubmit = vi.fn();
const { rerender } = render(
<TextField defaultValue="提交内容" placeholder="回车提交" onSubmit={onSubmit} />
);

const input = screen.getByPlaceholderText("回车提交") as HTMLInputElement;
fireEvent.keyDown(input, { key: "Enter" });
expect(onSubmit).toHaveBeenCalledWith("提交内容");

rerender(<TextField defaultValue="提交内容" placeholder="回车提交" disabled />);
expect((screen.getByPlaceholderText("回车提交") as HTMLInputElement).disabled).toBe(true);

});
});
