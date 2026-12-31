---
title: Toggle 开关
group:
  title: 数据录入
  order: 4
---

# Toggle 开关

在开与关两种状态之间切换。

## 何时使用

在开与关两种状态之间切换。

## 示例

### 基本用法

```tsx
import { Toggle } from "@liusize1993/apple-design-macos";

export default () => (
  <Toggle defaultChecked />
);
```

## 属性

### ToggleProps

| 属性 | 必填 | 类型 |
|---|---|---|
| checked | 否 | `boolean` |
| defaultChecked | 否 | `boolean` |
| onChange | 否 | `(checked: boolean) => void` |
| disabled | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-green` | `#34c759` |
| `--ad-mac-toggle-knob-height` | `20px` |
| `--ad-mac-toggle-knob-width` | `32px` |
| `--ad-mac-toggle-track-height` | `24px` |
| `--ad-mac-toggle-track-width` | `54px` |
| `--ad-mac-track-off` | `rgb(0 0 0 / 0.1)` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-tint` | `var(--ad-blue)` |
| `--ad-toggle-travel` | `组件内定义` |
| `--ad-touch-target` | `44px` |
