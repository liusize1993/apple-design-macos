---
title: Toast 轻提示
group:
  title: 反馈
  order: 5
---

# Toast 轻提示

操作后短暂浮现、自动消失的轻提示。

## 何时使用

操作后短暂浮现、自动消失的轻提示。

## 示例

### 函数式调用

```tsx
import { Button, Toast, toast } from "@liusize1993/apple-design-macos";

export default () => (
  <Button onClick={() => toast("Label")}>Play</Button>
);
```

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
