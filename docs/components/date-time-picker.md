---
title: DateTimePicker 日期时间选择器
group:
  title: 数据录入
  order: 4
---

# DateTimePicker 日期时间选择器

日期与时间滚轮选择。

## 何时使用

日期与时间滚轮选择。

## 示例

### 基本用法

```tsx
import { DateTimePicker } from "@liusize1993/apple-design-macos";

export default () => (
  <DateTimePicker />
);
```

## 属性

### DateTimePickerProps

| 属性 | 必填 | 类型 |
|---|---|---|
| value | 否 | `Date` |
| defaultValue | 否 | `Date` |
| onChange | 否 | `(value: Date) => void` |
| mode | 否 | `"date-time" \| "date" \| "time"` |
| variant | 否 | `"inline" \| "compact"` |
| timeLabel | 否 | `string` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-background` | `#ffffff` |
| `--ad-blue` | `#0088ff` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-label` | `#000000` |
| `--ad-opaque-separator` | `#c6c6c8` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-tint` | `var(--ad-blue)` |
