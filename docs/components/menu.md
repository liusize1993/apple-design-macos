---
title: Menu 菜单
group:
  title: 导航
  order: 3
---

# Menu 菜单

长按或点击弹出的上下文菜单，函数式调用。

## 何时使用

长按或点击弹出的上下文菜单，函数式调用。

## 示例

### 函数式调用

```tsx
import { Button, Menu, showMenu } from "@liusize1993/apple-design-macos";

export default () => (
  <Button onClick={(e) => showMenu({ anchor: e.currentTarget, items: [{ label: "Label" }, { label: "Label" }] })}>Play</Button>
);
```

## 属性

### MenuProps

| 属性 | 必填 | 类型 |
|---|---|---|
| items | 是 | `MenuItem[]` |
| trigger | 否 | `ReactNode` |
| open | 否 | `boolean` |
| onClose | 否 | `() => void` |
| anchorRect | 否 | `MenuAnchorRect` |
| width | 否 | `number` |
| className | 否 | `string` |
| container | 否 | `HTMLElement \| null` |
| quickActions | 否 | `MenuQuickAction[]` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-fill` | `#78788033` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-label` | `#000000` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-menu-border` | `#dbdbdb` |
| `--ad-mac-menu-border-width` | `0.5px` |
| `--ad-mac-menu-fill` | `#e6e6e68c` |
| `--ad-mac-menu-height` | `24px` |
| `--ad-mac-menu-hover` | `#0069f9` |
| `--ad-mac-menu-inset-x` | `16px` |
| `--ad-mac-menu-inset-y` | `6px` |
| `--ad-mac-menu-radius` | `12px` |
| `--ad-mac-menu-width` | `244px` |
| `--ad-mac-shadow-menu` | `0 4px 24px rgb(0 0 0 / 0.3), 0 0 0.5px rgb(0 0 0 / 0.2)` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-secondary` | `#737373` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-red` | `#ff383c` |
| `--ad-tertiary-label` | `#3c3c434d` |
| `--ad-vibrant-label-secondary` | `#999999` |
