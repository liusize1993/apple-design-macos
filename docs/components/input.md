---
title: Input 文本输入框
group:
  title: 数据录入
  order: 4
---

# Input 文本输入框

单行文本输入，键盘避让与清除按钮。

## 何时使用

单行文本输入，键盘避让与清除按钮。

## 示例

### 基本用法

```tsx
import { Input } from "@liusize1993/apple-design-macos";

export default () => (
  <Input placeholder="Label" />
);
```

## 属性

### InputProps

| 属性 | 必填 | 类型 |
|---|---|---|
| variant | 否 | `InputStyle` |
| label | 否 | `ReactNode` |
| placeholder | 否 | `string` |
| value | 否 | `string` |
| defaultValue | 否 | `string` |
| onChange | 否 | `(value: string) => void` |
| disabled | 否 | `boolean` |
| clearButton | 否 | `boolean` |
| leadingIcon | 否 | `ReactNode` |
| input | 否 | `InputField` |
| onSubmit | 否 | `(value: string) => void` |
| className | 否 | `string` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-label` | `#000000` |
| `--ad-mac-field-bg` | `#ffffff` |
| `--ad-mac-field-border` | `rgb(0 0 0 / 0.05)` |
| `--ad-mac-field-inset` | `6px` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-height` | `24px` |
| `--ad-mac-textfield-radius` | `6px` |
| `--ad-placeholder` | `#3c3c434c` |
| `--ad-row-height` | `52px` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-tertiary-label` | `#3c3c434d` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
| `--ad-tint` | `var(--ad-blue)` |
