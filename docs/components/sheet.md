---
title: Sheet 半屏面板
group:
  title: 反馈
  order: 5
---

# Sheet 半屏面板

可拖拽断点的底部面板，函数式调用。

## 何时使用

可拖拽断点的底部面板，函数式调用。

## 示例

### 函数式调用

```tsx
import { Button, Sheet, showSheet } from "@liusize1993/apple-design-macos";

export default () => (
  <Button onClick={() => showSheet({ title: "Title", children: <p>Label</p> })}>Play</Button>
);
```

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
