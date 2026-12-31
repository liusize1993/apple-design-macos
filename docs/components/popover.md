---
title: Popover 气泡卡片
group:
  title: 反馈
  order: 5
---

# Popover 气泡卡片

锚定元素旁的气泡，12 个箭头位，函数式与组件式两种调法。

## 何时使用

锚定元素旁的气泡，12 个箭头位，函数式与组件式两种调法。

## 示例

### 基本用法

```tsx
import { Button, Popover, showPopover } from "@apple-design/macos";

export default () => {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {/* 函数式调用 */}
      <Button onClick={(e) => showPopover({ anchor: e.currentTarget, content: <p>Label</p> })}>Play</Button>
      {/* 组件式调用 */}
      <Popover trigger={<Button>Play</Button>}><p>Label</p></Popover>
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

### PopoverProps

| 属性 | 必填 | 类型 |
|---|---|---|
| children | 否 | `ReactNode` |
| trigger | 否 | `ReactNode` |
| open | 否 | `boolean` |
| onClose | 否 | `() => void` |
| anchorRect | 否 | `PopoverAnchorRect` |
| anchorElement | 否 | `Element \| null` |
| width | 否 | `number` |
| variant | 否 | `PopoverVariant` |
| maskClosable | 否 | `boolean` |
| className | 否 | `string` |
| container | 否 | `HTMLElement \| null` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-label` | `#000000` |
| `--ad-mac-popover-radius` | `20px` |
| `--ad-mac-shadow-menu` | `0 4px 24px rgb(0 0 0 / 0.3), 0 0 0.5px rgb(0 0 0 / 0.2)` |
| `--ad-material-blend` | `normal, plus-lighter` |
| `--ad-material-thick` | `linear-gradient(#ffffffd6, #ffffffd6), linear-gradient(#ffffff57, #ffffff57)` |
| `--ad-material-thick-blur` | `75px` |
| `--ad-material-thick-saturate` | `100.14%` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
