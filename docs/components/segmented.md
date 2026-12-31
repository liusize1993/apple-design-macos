---
title: Segmented 分段选择器
group:
  title: 导航
  order: 3
---

# Segmented 分段选择器

在几个互斥选项之间切换。

## 何时使用

在几个互斥选项之间切换。

## 示例

### 基本用法

```tsx
import { Segmented } from "@liusize1993/apple-design-macos";

export default () => (
  <Segmented options={[{ label: "Label" }, { label: "Label" }]} />
);
```

## 属性

### SegmentedProps

| 属性 | 必填 | 类型 |
|---|---|---|
| options | 是 | `Segment[]` |
| value | 否 | `number` |
| defaultValue | 否 | `number` |
| onChange | 否 | `(index: number) => void` |
| size | 否 | `"large" \| "small"` |
| disabled | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-label` | `#000000` |
| `--ad-mac-bordered-clicked` | `rgb(0 0 0 / 0.16)` |
| `--ad-mac-bordered-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-height` | `24px` |
| `--ad-mac-radius` | `6px` |
| `--ad-mac-segmented-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-segmented-height-large` | `28px` |
| `--ad-mac-segmented-margins` | `10px` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-tint` | `var(--ad-blue)` |
