---
title: Progressbar 进度指示器
group:
  title: 反馈
  order: 5
---

# Progressbar 进度指示器

线性与环形进度。

## 何时使用

线性与环形进度。

## 示例

### 基本用法

```tsx
import { Progressbar } from "@liusize1993/apple-design-macos";

export default () => (
  <div style={{ display: "grid", gap: 16 }}><Progressbar variant="linear" value={0.5} /><Progressbar variant="circular" /></div>
);
```

## 属性

### ProgressbarProps

| 属性 | 必填 | 类型 |
|---|---|---|
| variant | 是 | `"linear" \| "circular"` |
| value | 否 | `number` |
| size | 否 | `number` |
| tint | 否 | `string` |
| label | 否 | `string` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-mac-progress-border` | `rgb(0 0 0 / 0.07)` |
| `--ad-mac-progress-height` | `10px` |
| `--ad-mac-progress-track` | `rgb(0 0 0 / 0.06)` |
| `--ad-progress-tint` | `组件内定义` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
| `--ad-tint` | `var(--ad-blue)` |
