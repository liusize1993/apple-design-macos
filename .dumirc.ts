import { defineConfig } from "dumi";
import path from "node:path";
export default defineConfig({
  base: "/apple-design-macos/",
  publicPath: "/apple-design-macos/",
  themeConfig: { name: "Apple Design macOS", footer: "Apple Design macOS 27.0.0" },
  alias: { "@liusize1993/apple-design-macos": path.join(__dirname, "src/index.ts") },
});
