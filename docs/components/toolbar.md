---
title: Toolbar 工具栏
group:
  title: 导航
  order: 3
---

# Toolbar 工具栏

底部或顶部工具栏，玻璃按钮组。

## 何时使用

底部或顶部工具栏，玻璃按钮组。

## 示例

### 基本用法

```tsx
import { Toolbar } from "@liusize1993/apple-design-macos";

export default () => (
  <Toolbar items={[{ label: "Label" }, { label: "Label" }]} />
);
```

## 属性

### ToolbarProps

| 属性 | 必填 | 类型 |
|---|---|---|
| items | 否 | `ToolbarItem[]` |
| children | 否 | `ReactNode` |
| placement | 否 | `"bottom" \| "top"` |
| size | 否 | `ToolbarSize` |
| inactive | 否 | `boolean` |
| orientation | 否 | `"horizontal" \| "vertical"` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-glass-surface` | `rgb(255 255 255 / 0.75)` |
| `--ad-liquid-glass-label-primary` | `#1a1a1a` |
| `--ad-mac-toolbar-height` | `52px` |
| `--ad-mac-toolbar-padding` | `8px 8px 8px 18px` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-readable-width` | `672px` |
| `--ad-red` | `#ff383c` |
| `--ad-separator` | `#3c3c432e` |
| `--ad-tint` | `var(--ad-blue)` |
| `--ad-toolbar-height` | `54px` |
