import "@testing-library/jest-dom/vitest";
// 备注: 测试环境补齐 jsdom 缺失的浏览器 API（仅逻辑测试用，不冒充真布局）。
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => cleanup());

if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false, media: query, onchange: null,
    addListener: vi.fn(), removeListener: vi.fn(),
    addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
  })) as typeof window.matchMedia;
}
if (!("ResizeObserver" in window)) {
  // @ts-expect-error jsdom 无此 API，测试桩
  window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
}
if (!Element.prototype.scrollIntoView) Element.prototype.scrollIntoView = () => {};
if (!Element.prototype.setPointerCapture) Element.prototype.setPointerCapture = () => {};
if (!Element.prototype.releasePointerCapture) Element.prototype.releasePointerCapture = () => {};

if (!Element.prototype.scrollTo) Element.prototype.scrollTo = () => {};
