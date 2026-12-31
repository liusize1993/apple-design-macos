import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// 备注: 标准 test 文件（Vitest + jsdom）。只测逻辑/API 一致性，
// 像素/手势不在此覆盖，仍靠截图与真浏览器运行时验收。
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}", "contract/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.ts"],
  },
});
