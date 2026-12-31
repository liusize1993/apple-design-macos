---
title: Dialog 对话框
group:
  title: 反馈
  order: 5
---

# Dialog 对话框

模态对话框，函数式调用并返回选中结果。

## 何时使用

模态对话框，函数式调用并返回选中结果。

## 示例

### 函数式调用

```tsx
import { Button, Dialog, showDialog } from "@liusize1993/apple-design-macos";

export default () => (
  <Button onClick={() => showDialog({ title: "Title", message: "Message", actions: [{ label: "Label" }] })}>Play</Button>
);
```

## 属性

### DialogProps

| 属性 | 必填 | 类型 |
|---|---|---|
| open | 是 | `boolean` |
| title | 是 | `ReactNode` |
| message | 否 | `ReactNode` |
| actions | 是 | `DialogAction[]` |
| inputs | 否 | `DialogInput[]` |
| onClose | 是 | `() => void` |
| maskClosable | 否 | `boolean` |
| className | 否 | `string` |
| container | 否 | `HTMLElement \| null` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-dialog-width` | `300px` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-glass-large-blend` | `darken, lighten` |
| `--ad-glass-regular-large` | `linear-gradient(#bfbfbf1a, #bfbfbf1a), linear-gradient(#ffffffb2, #ffffffb2)` |
| `--ad-host-bottom-inset` | `组件内定义` |
| `--ad-host-top-inset` | `组件内定义` |
| `--ad-label` | `#000000` |
| `--ad-mac-dialog-button-gap` | `8px` |
| `--ad-mac-dialog-button-height` | `24px` |
| `--ad-mac-dialog-buttons-padding` | `12px 20px 20px` |
| `--ad-mac-dialog-radius` | `26px` |
| `--ad-mac-dialog-top-padding` | `20px 40px 10px` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-radius` | `6px` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-placeholder-label` | `组件内定义` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-red` | `#ff383c` |
| `--ad-scrim` | `rgb(0 0 0 / 0.32)` |
| `--ad-secondary-fill` | `#78788029` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-tint` | `var(--ad-blue)` |
| `--ad-vibrant-label-secondary` | `#999999` |
