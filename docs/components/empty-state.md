---
title: EmptyState 空状态
group:
  title: 反馈
  order: 5
---

# EmptyState 空状态

无内容时的图标、标题与说明。

## 何时使用

无内容时的图标、标题与说明。

## 示例

### 基本用法

```tsx
import { EmptyState } from "@liusize1993/apple-design-macos";

export default () => (
  <EmptyState title="Title" message="Message" />
);
```

## 属性

### EmptyStateProps

| 属性 | 必填 | 类型 |
|---|---|---|
| variant | 否 | `"largeSymbol" \| "symbolInCircle" \| "titleAndSubtitle"` |
| icon | 否 | `ReactNode` |
| title | 是 | `ReactNode` |
| message | 否 | `ReactNode` |
| actionLabel | 否 | `string` |
| onClick | 否 | `() => void` |
| className | 否 | `string` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-label` | `#000000` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-tint` | `var(--ad-blue)` |
