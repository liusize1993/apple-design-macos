import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Layout } from "../Layout";

describe("Layout", () => {
  it("渲染 children 内容并保持顺序", () => {
    const { container } = render(
      <Layout>
        <p>段落一</p>
        <p>段落二</p>
      </Layout>,
    );
    const html = container.innerHTML;
    expect(html).toContain("段落一");
    expect(html).toContain("段落二");
    expect(html.indexOf("段落一")).toBeLessThan(html.indexOf("段落二"));
  });

  it("maxWidth 不同取值渲染结果不同", () => {
    const byDefault = render(<Layout><span>内容</span></Layout>);
    const numeric = render(<Layout maxWidth={480}><span>内容</span></Layout>);
    const none = render(<Layout maxWidth="none"><span>内容</span></Layout>);
    // 备注：默认可读宽度、数字自定义宽度与全宽三种结果应互不相同
    expect(byDefault.container.innerHTML).not.toBe(numeric.container.innerHTML);
    expect(byDefault.container.innerHTML).not.toBe(none.container.innerHTML);
    expect(numeric.container.innerHTML).not.toBe(none.container.innerHTML);
  });

  it("fullHeight 关闭后渲染结果与默认不同", () => {
    const full = render(<Layout><span>内容</span></Layout>);
    const auto = render(<Layout fullHeight={false}><span>内容</span></Layout>);
    expect(full.container.innerHTML).not.toBe(auto.container.innerHTML);
  });

  it("字符串 maxWidth 取值与默认渲染结果不同", () => {
    const byDefault = render(<Layout><span>内容</span></Layout>);
    const str = render(<Layout maxWidth="48rem"><span>内容</span></Layout>);
    expect(byDefault.container.innerHTML).not.toBe(str.container.innerHTML);
  });

  it("className 与 style 合并到根节点", () => {
    const { container } = render(
      <Layout className="layout-extra" style={{ zIndex: 5 }}>
        <span>内容</span>
      </Layout>,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.classList.contains("layout-extra")).toBe(true);
    expect(root.style.zIndex).toBe("5");
  });
});
