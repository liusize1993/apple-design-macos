---
title: 弹窗函数式调用
group:
  title: 反馈
  order: 5
---

# 弹窗函数式调用

弹窗默认用函数调用：点击的地方写一行，弹出来，选完把结果还回来。
不用预先把组件埋进页面，不用在根部套 Provider，样式走 CSS `:root`
变量，在哪儿调用都不会丢。组件式写法仍然可用，见本页最后。

```tsx
import { Button, showDialog } from "@liusize1993/apple-design-macos";
export default () => (
  <Button
    onClick={async () => {
      const action = await showDialog({
        title: "Title",
        message: "Message",
        actions: [{ label: "Cancel", role: "cancel" }, { label: "Label", preferred: true }],
      });
      // action 是选中的按钮；点遮罩 / 按 Esc 关闭时为 null
      console.log(action?.label);
    }}
  >
    Play
  </Button>
);
```

## Actions / Sheet / Notification

```tsx
import { Button, notify, showActions, showSheet } from "@liusize1993/apple-design-macos";
export default () => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button
      onClick={async () => {
        const action = await showActions({
          title: "Title",
          actions: [
            { label: "Label" },
            { label: "Label", role: "destructive" },
            { label: "Cancel", role: "cancel" },
          ],
        });
        console.log(action?.label);
      }}
    >
      Play
    </Button>
    <Button
      onClick={() => {
        const sheet = showSheet({ title: "Title", children: <p>Message</p> });
        // sheet.close() 主动关闭；sheet.closed 是关闭完成的 Promise
        void sheet.closed.then(() => console.log("closed"));
      }}
    >
      Play
    </Button>
    <Button onClick={() => notify({ title: "Title", message: "Message" })}>
      Play
    </Button>
  </div>
);
```

## Menu / Popover

`showMenu` / `showPopover` 传锚点元素（或它的矩形），从锚点处弹出。

```tsx
import { Button, showMenu, showPopover } from "@liusize1993/apple-design-macos";
export default () => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button
      onClick={async (e) => {
        const item = await showMenu({
          anchor: e.currentTarget,
          items: [{ label: "Label" }, { label: "Label", role: "destructive" }],
        });
        console.log(item?.label);
      }}
    >
      Play
    </Button>
    <Button
      onClick={(e) =>
        showPopover({ anchor: e.currentTarget, content: <p>Message</p> })
      }
    >
      Play
    </Button>
  </div>
);
```

## 规则

- 函数：`showDialog` / `showActions` / `showMenu` 返回 Promise，
  选中 resolve 选中的项，遮罩 / Esc / 主动 `close()` 关闭 resolve `null`；
  Promise 上带 `close()` 可主动关。
- `showSheet` / `showPopover` / `notify` 返回
  `{ close(), closed }` 句柄。
- 可以叠放：后弹的在上面，Esc 和遮罩只关最上面一个。
- 深色：`data-ad-appearance="dark"` 设在 `<html>` 或任意外层元素上都行，
  函数式弹窗会自动跟随（锚点元素所在的外层优先）。
- 在 React 外面调用也可以（普通事件、定时器、异步代码）。

## 组件式写法（备选）

```tsx
import { useState } from "react";
import { Dialog, Button } from "@liusize1993/apple-design-macos";
export default () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Play</Button>
      <Dialog
        open={open}
        title="Title"
        message="Message"
        actions={[{ label: "Label", preferred: true }]}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
```
