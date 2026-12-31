---
title: Popover 气泡卡片
group:
  title: 反馈
  order: 5
---

# Popover 气泡卡片

锚定元素旁的气泡，12 个箭头位。

## 何时使用

锚定元素旁的气泡，12 个箭头位。

## 示例

### 函数式调用

```tsx
import { Button, Popover, showPopover } from "@liusize1993/apple-design-macos";

export default () => (
  <Button onClick={(e) => showPopover({ anchor: e.currentTarget, content: <p>Label</p> })}>Play</Button>
);
```

## 属性

### PopoverProps

| 属性 | 必填 | 类型 |
|---|---|---|
| children | 否 | `ReactNode` |
| trigger | 否 | `ReactNode` |
| open | 否 | `boolean` |
| onClose | 否 | `() => void` |
| anchorRect | 否 | `PopoverAnchorRect` |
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
