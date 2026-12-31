---
title: Sheet 半屏面板
group:
  title: 反馈
  order: 5
---

# Sheet 半屏面板

可拖拽断点的底部面板，函数式与组件式两种调法。

## 何时使用

可拖拽断点的底部面板，函数式与组件式两种调法。

## 示例

### 基本用法

```tsx
import { useState } from "react";
import { Button, Sheet, showSheet } from "@apple-design/macos";

export default () => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {/* 函数式调用 */}
      <Button onClick={() => showSheet({ title: "Title", children: <p>Label</p> })}>Play</Button>
      {/* 组件式调用 */}
      <Button onClick={() => setOpen(true)}>Play</Button>
      <Sheet open={open} title="Title" onClose={() => setOpen(false)}><p>Label</p></Sheet>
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

### SheetProps

| 属性 | 必填 | 类型 |
|---|---|---|
| open | 是 | `boolean` |
| onClose | 是 | `() => void` |
| detents | 否 | `SheetDetent[] \| { values: SheetDetent[]; initial?: SheetDetent }` |
| title | 否 | `ReactNode` |
| actions | 否 | `{ leading?: ReactNode; trailing?: ReactNode }` |
| children | 否 | `ReactNode` |
| footer | 否 | `ReactNode` |
| maskClosable | 否 | `boolean` |
| chrome | 否 | `{ grabber?: boolean; closeButton?: boolean }` |
| className | 否 | `string` |
| container | 否 | `HTMLElement \| null` |
| variant | 否 | `"auto" \| "sheet"` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-background` | `#ffffff` |
| `--ad-blue` | `#0088ff` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-glass-blend` | `darken, lighten` |
| `--ad-glass-regular` | `linear-gradient(#bfbfbf1a, #bfbfbf1a), linear-gradient(#ccccccb2, #ccccccb2)` |
| `--ad-host-bottom-inset` | `组件内定义` |
| `--ad-host-top-inset` | `组件内定义` |
| `--ad-label` | `#000000` |
| `--ad-mac-sheet-radius` | `26px` |
| `--ad-scrim` | `rgb(0 0 0 / 0.32)` |
| `--ad-separator` | `#3c3c432e` |
| `--ad-sheet-radius` | `38px` |
| `--ad-sheet-scrim` | `rgb(0 0 0 / 0.2)` |
