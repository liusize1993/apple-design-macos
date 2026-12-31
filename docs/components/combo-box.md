---
title: ComboBox 组合框
group:
  title: 数据录入
  order: 4
---

# ComboBox 组合框

可编辑输入加候选菜单。

## 何时使用

可编辑输入加候选菜单。

## 示例

### 基本用法

```tsx
import { ComboBox } from "@liusize1993/apple-design-macos";

export default () => (
  <ComboBox options={[{ value: "a", label: "Label" }, { value: "b", label: "Label" }]} placeholder="Label" />
);
```

## 属性

### ComboBoxProps

| 属性 | 必填 | 类型 |
|---|---|---|
| options | 是 | `ComboBoxOption[]` |
| value | 否 | `string` |
| onChange | 否 | `(value: string) => void` |
| placeholder | 否 | `string` |
| label | 否 | `ReactNode` |
| disabled | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-background` | `#ffffff` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-glass-shadow` | `0 8px 32px rgb(0 0 0 / 0.14), 0 1px 4px rgb(0 0 0 / 0.08)` |
| `--ad-label` | `#000000` |
| `--ad-mac-bordered-clicked` | `rgb(0 0 0 / 0.16)` |
| `--ad-mac-bordered-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-combo-height` | `24px` |
| `--ad-mac-combo-inset` | `6px` |
| `--ad-mac-combo-menu-radius` | `12px` |
| `--ad-mac-combo-radius` | `6px` |
| `--ad-mac-combo-toggle-fill` | `#00000014` |
| `--ad-mac-combo-toggle-height` | `20px` |
| `--ad-mac-combo-toggle-radius` | `4.5px` |
| `--ad-mac-combo-toggle-width` | `24px` |
| `--ad-mac-combo-width` | `120px` |
| `--ad-mac-field-bg` | `#ffffff` |
| `--ad-mac-field-border` | `rgb(0 0 0 / 0.05)` |
| `--ad-mac-menu-border` | `#dbdbdb` |
| `--ad-mac-menu-fill` | `#e6e6e68c` |
| `--ad-mac-menu-height` | `24px` |
| `--ad-mac-menu-hover` | `#0069f9` |
| `--ad-mac-menu-inset-x` | `16px` |
| `--ad-mac-menu-inset-y` | `6px` |
| `--ad-mac-menu-width` | `244px` |
| `--ad-mac-shadow-menu` | `0 4px 24px rgb(0 0 0 / 0.3), 0 0 0.5px rgb(0 0 0 / 0.2)` |
| `--ad-mac-text-body` | `400 13px/16px var(--ad-font)` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-placeholder` | `#3c3c434c` |
| `--ad-radius-md` | `16px` |
| `--ad-secondary-grouped-background` | `#ffffff` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-separator` | `#3c3c432e` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
| `--ad-touch-target` | `44px` |
