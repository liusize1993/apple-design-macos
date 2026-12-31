---
title: Menu 菜单
group:
  title: 导航
  order: 3
---

# Menu 菜单

长按或点击弹出的上下文菜单，函数式与组件式两种调法。

## 何时使用

长按或点击弹出的上下文菜单，函数式与组件式两种调法。

## 示例

### 基本用法

```tsx
import { Button, Menu, showMenu } from "@apple-design/macos";

export default () => {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {/* 函数式调用 */}
      <Button onClick={(e) => showMenu({ anchor: e.currentTarget, items: [{ label: "Label" }, { label: "Label" }] })}>Play</Button>
      {/* 组件式调用 */}
      <Menu items={[{ label: "Label" }, { label: "Label" }]} trigger={<Button>Play</Button>} />
    </div>
  );
};
```

## 两种调法

函数式是默认调法，组件式是同一组件的另一种调法，示例里放一起。
不用预先把组件埋进页面，不用在根部套 Provider，样式走 CSS `:root` 变量，在哪儿调用都不会丢；React 外面调用也可以。

- `showDialog` / `showActions` / `showMenu` 返回 Promise：选中 resolve 选中的项，遮罩 / Esc 关闭 resolve `null`；Promise 上带 `close()` 可主动关。
- `showSheet` / `showPopover` / `notify` / `toast` 返回 `{ close(), closed }` 句柄。
- 可以叠放：后弹的在上面，Esc 和遮罩只关最上面一个。
- 深色：`data-ad-appearance="dark"` 设在 `<html>` 或任意外层元素上，两种调法都自动跟随。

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
