---
title: Checkbox 复选框
group:
  title: 数据录入
  order: 4
---

# Checkbox 复选框

iOS 打勾圈样式的多选框。

## 何时使用

iOS 打勾圈样式的多选框。

## 示例

### 基本用法

```tsx
import { Checkbox } from "@liusize1993/apple-design-macos";

export default () => (
  <Checkbox defaultChecked>Label</Checkbox>
);
```

## 属性

### CheckboxProps

| 属性 | 必填 | 类型 |
|---|---|---|
| checked | 否 | `boolean` |
| defaultChecked | 否 | `boolean` |
| indeterminate | 否 | `boolean` |
| onChange | 否 | `(checked: boolean) => void` |
| children | 否 | `ReactNode` |
| disabled | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-label` | `#000000` |
| `--ad-mac-checkbox-radius` | `5.5px` |
| `--ad-mac-checkbox-size` | `16px` |
| `--ad-mac-control-off-fill` | `#0000001a` |
| `--ad-mac-text-body` | `400 13px/16px var(--ad-font)` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-tint` | `var(--ad-blue)` |
