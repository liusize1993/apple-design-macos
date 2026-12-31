---
title: Notification 通知横幅
group:
  title: 反馈
  order: 5
---

# Notification 通知横幅

顶部横幅通知，函数式与组件式两种调法。

## 何时使用

顶部横幅通知，函数式与组件式两种调法。

## 示例

### 基本用法

```tsx
import { useState } from "react";
import { Button, Notification, notify } from "@apple-design/macos";

export default () => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {/* 函数式调用 */}
      <Button onClick={() => notify({ title: "Title", message: "Message" })}>Play</Button>
      {/* 组件式调用 */}
      <Button onClick={() => setOpen(true)}>Play</Button>
      <Notification open={open} title="Title" message="Message" onClose={() => setOpen(false)} />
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

### NotificationProps

| 属性 | 必填 | 类型 |
|---|---|---|
| open | 是 | `boolean` |
| title | 是 | `ReactNode` |
| message | 否 | `ReactNode` |
| icon | 否 | `ReactNode` |
| iconBackground | 否 | `string` |
| time | 否 | `string` |
| autoDismiss | 否 | `number` |
| onClose | 否 | `() => void` |
| onClick | 否 | `() => void` |
| className | 否 | `string` |
| container | 否 | `HTMLElement \| null` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-gray5` | `#e5e5ea` |
| `--ad-label` | `#000000` |
| `--ad-mac-notification-height` | `78px` |
| `--ad-mac-notification-radius` | `20px` |
| `--ad-mac-notification-width` | `344px` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-secondary` | `#737373` |
| `--ad-on-tint` | `#ffffff` |
