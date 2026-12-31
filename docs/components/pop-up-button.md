---
title: PopUpButton 弹出按钮
group:
  title: 数据录入
  order: 4
---

# PopUpButton 弹出按钮

点击弹出单选菜单的胶囊按钮。

## 何时使用

点击弹出单选菜单的胶囊按钮。

## 示例

### 基本用法

```tsx
import { PopUpButton } from "@apple-design/macos";

export default () => (
  <PopUpButton options={[{ value: "a", label: "Label" }, { value: "b", label: "Label" }]} defaultValue="a" />
);
```

## 属性

### PopUpButtonProps

| 属性 | 必填 | 类型 |
|---|---|---|
| options | 是 | `PopUpButtonOption<T>[]` |
| value | 否 | `T` |
| defaultValue | 否 | `T` |
| onChange | 否 | `(value: T) => void` |
| label | 否 | `string` |
| align | 否 | `"start" \| "end"` |
| disabled | 否 | `boolean` |
| className | 否 | `string` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-glass-shadow` | `0 8px 32px rgb(0 0 0 / 0.14), 0 1px 4px rgb(0 0 0 / 0.08)` |
| `--ad-label` | `#000000` |
| `--ad-mac-bordered-clicked` | `rgb(0 0 0 / 0.16)` |
| `--ad-mac-bordered-disabled` | `rgb(0 0 0 / 0.04)` |
| `--ad-mac-bordered-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-height` | `24px` |
| `--ad-mac-menu-fill` | `#e6e6e68c` |
| `--ad-mac-menu-height` | `24px` |
| `--ad-mac-menu-hover` | `#0069f9` |
| `--ad-mac-popup-inset-left` | `12px` |
| `--ad-mac-popup-width` | `120px` |
| `--ad-mac-radius` | `6px` |
| `--ad-mac-shadow-menu` | `0 4px 24px rgb(0 0 0 / 0.3), 0 0 0.5px rgb(0 0 0 / 0.2)` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-radius-md` | `16px` |
| `--ad-secondary-grouped-background` | `#ffffff` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-tertiary-label` | `#3c3c434d` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
| `--ad-tint` | `var(--ad-blue)` |
| `--ad-touch-target` | `44px` |
