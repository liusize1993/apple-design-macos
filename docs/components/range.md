---
title: Range 滑动输入条
group:
  title: 数据录入
  order: 4
---

# Range 滑动输入条

拖动选择连续数值。

## 何时使用

拖动选择连续数值。

## 示例

### 基本用法

```tsx
import { Range } from "@liusize1993/apple-design-macos";

export default () => (
  <Range defaultValue={0.5} />
);
```

## 属性

### RangeProps

| 属性 | 必填 | 类型 |
|---|---|---|
| value | 否 | `number` |
| defaultValue | 否 | `number` |
| min | 否 | `number` |
| max | 否 | `number` |
| step | 否 | `number` |
| onChange | 否 | `(value: number) => void` |
| disabled | 否 | `boolean` |
| tint | 否 | `string` |
| leadingGlyph | 否 | `ReactNode` |
| trailingGlyph | 否 | `ReactNode` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-label` | `#000000` |
| `--ad-mac-height` | `24px` |
| `--ad-mac-range-knob-height` | `16px` |
| `--ad-mac-range-knob-pressed-height` | `20px` |
| `--ad-mac-range-knob-pressed-width` | `25px` |
| `--ad-mac-range-knob-width` | `20px` |
| `--ad-mac-range-track-fill` | `#0000001a` |
| `--ad-mac-range-track-height` | `6px` |
| `--ad-mac-range-width` | `140px` |
| `--ad-mac-track-off` | `rgb(0 0 0 / 0.1)` |
| `--ad-quaternary-label` | `#3c3c432e` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-radius-sm` | `10px` |
| `--ad-range-tint` | `组件内定义` |
| `--ad-tint` | `var(--ad-blue)` |
