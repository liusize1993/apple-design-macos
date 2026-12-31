import { defineConfig } from "dumi";
import path from "node:path";
// 备注: Dumi 自带主题（dumi-theme-mobile）原样使用，不写自定义样式/主题覆盖；
// 预览为普通容器，无手机框。deviceWidth 是右侧预览列宽度（桌面组件取宽些）。
export default defineConfig({
  base: "/apple-design-macos/",
  publicPath: "/apple-design-macos/",
  themeConfig: {
    name: "Apple Design macOS",
    footer: "Apple Design macOS 27.0.0",
    deviceWidth: 393,
  },
  alias: { "@liusize1993/apple-design-macos": path.join(__dirname, "src/index.ts") },
});
