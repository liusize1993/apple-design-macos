---
title: Searchbar 搜索框
group:
  title: 数据录入
  order: 4
---

# Searchbar 搜索框

搜索输入，清除保留焦点、取消失焦。

## 何时使用

搜索输入，清除保留焦点、取消失焦。

## 示例

### 基本用法

```tsx
import { Searchbar } from "@liusize1993/apple-design-macos";

export default () => (
  <Searchbar placeholder="Search" />
);
```

## 属性

### SearchbarProps

| 属性 | 必填 | 类型 |
|---|---|---|
| value | 否 | `string` |
| defaultValue | 否 | `string` |
| onChange | 否 | `(value: string) => void` |
| onSubmit | 否 | `(value: string) => void` |
| placeholder | 否 | `string` |
| autoFocus | 否 | `boolean` |
| cancel | 否 | `{ show?: boolean; label?: string; onClick?: () => void }` |
| disabled | 否 | `boolean` |
| className | 否 | `string` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-glass-inset-shadow` | `inset -1px -1px 0 -0.5px rgb(255 255 255 / 1),
    inset 1px 1px 0 -0.5px rgb(255 255 255 / 1),
    inset 3px 3px 10px -3px #dddddd,
    inset -3px -3px 10px -3px #dddddd,
    inset 0 0 5px 1px #ffffff,
    inset 0 0 0 0.5px rgb(0 0 0 / 0.25),
    inset 0 0 24px 0 rgb(0 0 0 / 0.1)` |
| `--ad-glass-regular-small` | `linear-gradient(rgb(248 248 248 / 0.58), rgb(248 248 248 / 0.58)), linear-gradient(#ffffff40, #ffffff40)` |
| `--ad-liquid-glass-label-primary` | `#1a1a1a` |
| `--ad-liquid-glass-label-secondary` | `#727272` |
| `--ad-mac-field-bg` | `#ffffff` |
| `--ad-mac-field-border` | `rgb(0 0 0 / 0.05)` |
| `--ad-mac-field-inset` | `6px` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-height` | `24px` |
| `--ad-mac-searchfield-radius` | `100px` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-secondary` | `#737373` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-tertiary-label` | `#3c3c434d` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
| `--ad-tint` | `var(--ad-blue)` |
