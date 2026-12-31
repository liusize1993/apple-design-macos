import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { showDialog } from "../show";

// 备注：等待一轮宏任务，确保弹窗关闭后的 React 卸载已提交
function flush() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

describe("showDialog", () => {
  it("点击动作按钮后 resolve 对应的 action 与 reason", async () => {
    const pending = showDialog({
      title: "删除文件",
      message: "确定要删除吗？",
      actions: [{ label: "取消" }, { label: "删除", role: "destructive" }],
    });
    fireEvent.click(await screen.findByText("删除"));
    const result = await pending;
    // 备注：返回结构为 { action, reason }，action 为被点击按钮的文案
    expect(result.reason).toBe("selected"); expect(result.action).toMatchObject({ label: "删除" });
  });

  it("canDismiss 为 false 时 Escape 无法关闭弹窗", async () => {
    let allow = false;
    const pending = showDialog({
      title: "必须选择",
      message: "请选择一个操作",
      actions: [{ label: "我知道了" }],
      canDismiss: () => allow,
    });
    await screen.findByText("必须选择");
    fireEvent.keyDown(document, { key: "Escape" });
    // 备注：canDismiss 守卫应阻止 Escape 关闭
    expect(screen.getByText("必须选择")).toBeTruthy();
    await flush();
    allow = true;
    fireEvent.click(await screen.findByText("我知道了"));
    const result = await pending;
    expect(result.action).toMatchObject({ label: "我知道了" });
    await flush();
    expect(screen.queryByText("必须选择")).toBeNull();
  });

  it("未限制 canDismiss 时 Escape 关闭弹窗并 resolve 空 action", async () => {
    const pending = showDialog({
      title: "可关闭弹窗",
      message: "按 Escape 关闭",
      actions: [{ label: "好" }],
    });
    await screen.findByText("可关闭弹窗");
    fireEvent.keyDown(document, { key: "Escape" });
    const result = await pending;
    expect(result.action).toBeNull();
    expect(typeof result.reason).toBe("string");
    await flush();
    expect(screen.queryByText("可关闭弹窗")).toBeNull();
  });

  it("两个弹窗堆叠时 Escape 只关闭最上层", async () => {
    const first = showDialog({
      title: "弹窗一",
      message: "第一层",
      actions: [{ label: "确定" }],
    });
    const second = showDialog({
      title: "弹窗二",
      message: "第二层",
      actions: [{ label: "确定" }],
    });
    expect(await screen.findByText("弹窗一")).toBeTruthy();
    expect(await screen.findByText("弹窗二")).toBeTruthy();

    fireEvent.keyDown(document, { key: "Escape" });
    const secondResult = await second;
    // 备注：仅顶层弹窗被关闭，底层弹窗保持打开
    expect(secondResult.action).toBeNull();
    await flush();
    expect(screen.queryByText("弹窗二")).toBeNull();
    expect(screen.getByText("弹窗一")).toBeTruthy();

    fireEvent.click(screen.getByText("确定"));
    const firstResult = await first;
    expect(firstResult.action).toMatchObject({ label: "确定" });
    await flush();
    expect(screen.queryByText("弹窗一")).toBeNull();
  });
});
