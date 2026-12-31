import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProgressIndicator } from "../ProgressIndicator";

// 备注：抹平可能由 useId 产生的差异，仅比较结构本身
function normalize(html: string) {
  return html.replace(/id="[^"]*"/g, 'id=""').replace(/url\(#[^)]*\)/g, "url(#)");
}

describe("ProgressIndicator", () => {
  it("linear 不定态与确定态结构不同，且不同进度值渲染不同", () => {
    const indeterminate = render(<ProgressIndicator variant="linear" />);
    const half = render(<ProgressIndicator variant="linear" value={0.5} />);
    expect(indeterminate.container.innerHTML).not.toBe(half.container.innerHTML);

    const empty = render(<ProgressIndicator variant="linear" value={0} />);
    const full = render(<ProgressIndicator variant="linear" value={1} />);
    expect(empty.container.innerHTML).not.toBe(full.container.innerHTML);
  });

  it("circular 支持 label 文案，未传 label 时无文本", () => {
    const plain = render(<ProgressIndicator variant="circular" />);
    expect((plain.container.textContent ?? "").trim()).toBe("");

    const labeled = render(<ProgressIndicator variant="circular" label="Loading..." />);
    expect(labeled.container.textContent).toContain("Loading...");
  });

  it("linear 忽略 label 文案", () => {
    const { container } = render(
      <ProgressIndicator variant="linear" value={0.5} label="Loading..." />,
    );
    expect(container.textContent).not.toContain("Loading...");
  });

  it("circular 忽略 value，始终按不定态渲染", () => {
    const withoutValue = render(<ProgressIndicator variant="circular" />);
    const withValue = render(<ProgressIndicator variant="circular" value={0.3} />);
    expect(normalize(withoutValue.container.innerHTML)).toBe(
      normalize(withValue.container.innerHTML),
    );
  });

  it("tint 颜色应用到渲染结果", () => {
    const { container } = render(
      <ProgressIndicator variant="linear" value={0.4} tint="#ff3b30" />,
    );
    const html = container.innerHTML;
    // 备注：兼容十六进制原始值或 jsdom 归一化后的 rgb 表示
    expect(html.includes("#ff3b30") || html.includes("rgb(255, 59, 48)")).toBe(true);
  });

  it("className 与 style 合并到根节点", () => {
    const { container } = render(
      <ProgressIndicator variant="linear" className="pi-extra" style={{ zIndex: 3 }} />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.classList.contains("pi-extra")).toBe(true);
    expect(root.style.zIndex).toBe("3");
  });
});
