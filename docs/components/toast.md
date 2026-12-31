---
title: Toast 轻提示
group:
  title: 反馈
  order: 5
---

# Toast 轻提示

操作后短暂浮现、自动消失的轻提示，函数式与组件式两种调法。

## 何时使用

操作后短暂浮现、自动消失的轻提示，函数式与组件式两种调法。

## 示例

### 基本用法

```tsx
import { useState } from "react";
import { Button, Toast, toast } from "@apple-design/macos";

export default () => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {/* 函数式调用 */}
      <Button onClick={() => toast("Label")}>Play</Button>
      {/* 组件式调用 */}
      <Button onClick={() => setOpen(true)}>Play</Button>
      <Toast open={open} onClose={() => setOpen(false)}>Label</Toast>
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

### ToastProps

| 属性 | 必填 | 类型 |
|---|---|---|
| open | 是 | `boolean` |
| children | 是 | `ReactNode` |
| duration | 否 | `number` |
| icon | 否 | `ReactNode` |
| variant | 否 | `"default" \| "destructive"` |
| onClose | 否 | `() => void` |
| container | 否 | `HTMLElement \| null` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-label` | `#000000` |
| `--ad-overlay-z` | `组件内定义` |
| `--ad-red` | `#ff383c` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
