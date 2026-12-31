---
title: Layout 布局
group:
  title: 布局
  order: 2
---

# Layout 布局

页面级布局容器，处理安全区与背景。

## 何时使用

页面级布局容器，处理安全区与背景。

## 示例

### 基本用法

```tsx
import { Layout } from "@liusize1993/apple-design-macos";

export default () => (
  <Layout><p>Label</p></Layout>
);
```

## 属性

### LayoutProps

| 属性 | 必填 | 类型 |
|---|---|---|
| children | 否 | `ReactNode` |
| maxWidth | 否 | `number \| string` |
| fullHeight | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-grouped-background` | `#f2f2f7` |
| `--ad-label` | `#000000` |
| `--ad-readable-width` | `672px` |
