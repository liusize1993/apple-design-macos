---
title: Window 窗口
group:
  title: 布局
  order: 2
---

# Window 窗口

macOS 窗口框，红绿灯与标题栏。

## 何时使用

macOS 窗口框，红绿灯与标题栏。

## 示例

### 基本用法

```tsx
import { Window } from "@liusize1993/apple-design-macos";

export default () => (
  <Window title="Title"><p>Label</p></Window>
);
```

## 属性

### WindowProps

| 属性 | 必填 | 类型 |
|---|---|---|
| title | 是 | `string` |
| children | 否 | `ReactNode` |
| onClose | 否 | `() => void` |
| onMinimize | 否 | `() => void` |
| onZoom | 否 | `() => void` |
| width | 否 | `number \| string` |
| height | 否 | `number \| string` |
| titleAlign | 否 | `"center" \| "left"` |
| active | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-background` | `#ffffff` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-gray4` | `#d1d1d6` |
| `--ad-label` | `#000000` |
| `--ad-mac-shadow-window` | `0 36px 100px rgb(0 0 0 / 0.4), 0 0 1px rgb(0 0 0 / 0.8)` |
| `--ad-mac-text-headline` | `700 13px/16px var(--ad-font)` |
| `--ad-mac-titlebar-gap` | `16px` |
| `--ad-mac-titlebar-height` | `33px` |
| `--ad-mac-titlebar-inset-x` | `9px` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-mac-window-radius` | `16px` |
| `--ad-radius-lg` | `20px` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-separator` | `#3c3c432e` |
| `--ad-tint` | `var(--ad-blue)` |
