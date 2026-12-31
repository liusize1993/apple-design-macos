import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SearchField } from "../SearchField";

describe("SearchField", () => {
it("渲染占位符、默认值与自定义 className", () => {
// 验证搜索框基础渲染及类名合并
const { container } = render(
<SearchField defaultValue="音乐" placeholder="搜索" className="custom-search" />
);

const input = screen.getByPlaceholderText("搜索") as HTMLInputElement;
expect(input.value).toBe("音乐");
expect(container.firstElementChild?.className).toContain("custom-search");

});

it("非受控模式下输入更新本地值并触发 onChange", () => {
// 验证非受控输入时的本地状态同步更新
const onChange = vi.fn();
render(<SearchField placeholder="搜索内容" onChange={onChange} />);

const input = screen.getByPlaceholderText("搜索内容") as HTMLInputElement;
fireEvent.change(input, { target: { value: "苹果" } });

expect(input.value).toBe("苹果");
expect(onChange).toHaveBeenCalledWith("苹果");

});

it("受控模式下展示受控 value 并回调 onChange", () => {
// 验证受控模式下外部值变更生效
const onChange = vi.fn();
const { rerender } = render(
<SearchField value="旧关键词" placeholder="搜索" onChange={onChange} />
);

const input = screen.getByPlaceholderText("搜索") as HTMLInputElement;
expect(input.value).toBe("旧关键词");

fireEvent.change(input, { target: { value: "新关键词" } });
expect(onChange).toHaveBeenCalledWith("新关键词");
expect(input.value).toBe("旧关键词");

rerender(<SearchField value="新关键词" placeholder="搜索" onChange={onChange} />);
expect(input.value).toBe("新关键词");

});

it("按下 Enter 触发 onSubmit 并传入当前文本", () => {
// 验证搜索提交回调接收当前输入文本
const onSubmit = vi.fn();
render(<SearchField defaultValue="天气" placeholder="搜索" onSubmit={onSubmit} />);

const input = screen.getByPlaceholderText("搜索");
fireEvent.submit(input.closest("form")!);
expect(onSubmit).toHaveBeenCalledWith("天气");

});

it("传入 cancel 配置时点击取消按钮清空内容并触发回调", () => {
// 验证取消按钮显示、清空文本以及同时触发 onChange 和 cancel.onClick
const onChange = vi.fn();
const onCancel = vi.fn();
render(
<SearchField
defaultValue="关键词"
placeholder="搜索"
onChange={onChange}
cancel={{ show: true, label: "取消", onClick: onCancel }}
/>
);

const cancelBtn = screen.getByText("取消");
fireEvent.click(cancelBtn);

const input = screen.getByPlaceholderText("搜索") as HTMLInputElement;
expect(input.value).toBe("");
expect(onChange).toHaveBeenCalledWith("");
expect(onCancel).toHaveBeenCalledTimes(1);

});

it("disabled 状态下禁用输入框", () => {
// 验证禁用状态阻止编辑
render(<SearchField placeholder="搜索" disabled />);
const input = screen.getByPlaceholderText("搜索") as HTMLInputElement;
expect(input.disabled).toBe(true);
});
});
