---
title: Stepper 步进器
group:
  title: 数据录入
  order: 4
---

# Stepper 步进器

加减按钮调整数值。

## 何时使用

加减按钮调整数值。

## 示例

### 基本用法

```tsx
import { Stepper } from "@liusize1993/apple-design-macos";

export default () => (
  <Stepper defaultValue={1} />
);
```

## 属性

### StepperProps

| 属性 | 必填 | 类型 |
|---|---|---|
| value | 否 | `number` |
| defaultValue | 否 | `number` |
| min | 否 | `number` |
| max | 否 | `number` |
| step | 否 | `number` |
| onChange | 否 | `(value: number) => void` |
| disabled | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-label` | `#000000` |
| `--ad-mac-bordered-clicked` | `rgb(0 0 0 / 0.16)` |
| `--ad-mac-bordered-disabled` | `rgb(0 0 0 / 0.04)` |
| `--ad-mac-bordered-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-stepper-font-size` | `13px` |
| `--ad-mac-stepper-height` | `24px` |
| `--ad-mac-stepper-radius` | `6px` |
| `--ad-mac-stepper-width` | `20px` |
| `--ad-quaternary-fill` | `#74748014` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-tertiary-label` | `#3c3c434d` |
| `--ad-tint` | `var(--ad-blue)` |
