---
title: Radio 单选框
group:
  title: 数据录入
  order: 4
---

# Radio 单选框

iOS 打勾圈样式的单选框。

## 何时使用

iOS 打勾圈样式的单选框。

## 示例

### 基本用法

```tsx
import { Radio } from "@apple-design/macos";

export default () => (
  <>
    <Radio name="radio-demo" value="a" defaultChecked>Label</Radio>
    <Radio name="radio-demo" value="b">Label</Radio>
  </>
);
```

## 属性

### RadioProps

| 属性 | 必填 | 类型 |
|---|---|---|
| checked | 否 | `boolean` |
| defaultChecked | 否 | `boolean` |
| onChange | 否 | `(value: string) => void` |
| value | 否 | `string` |
| name | 否 | `string` |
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
| `--ad-mac-control-off-fill` | `#0000001a` |
| `--ad-mac-radio-dot` | `4.8px` |
| `--ad-mac-radio-size` | `16px` |
| `--ad-mac-text-body` | `400 13px/16px var(--ad-font)` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-tint` | `var(--ad-blue)` |
