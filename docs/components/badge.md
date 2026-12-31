---
title: Badge 徽标
group:
  title: 展示
  order: 6
---

# Badge 徽标

出现在图标或文字旁的数字或红点标记。

## 何时使用

出现在图标或文字旁的数字或红点标记。

## 示例

### 基本用法

```tsx
import { Badge } from "@liusize1993/apple-design-macos";

export default () => (
  <div style={{ display: "flex", gap: 16 }}><Badge count={3} /><Badge count={128} /><Badge variant="dot" /></div>
);
```

## 属性

### BadgeProps

| 属性 | 必填 | 类型 |
|---|---|---|
| count | 否 | `number` |
| variant | 否 | `BadgeVariant` |
| max | 否 | `number` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-red` | `#ff383c` |
