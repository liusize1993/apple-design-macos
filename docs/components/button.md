---
title: Button 按钮
group:
  title: 通用
  order: 1
---

# Button 按钮

标记一个操作命令，响应用户点击行为。

## 何时使用

标记一个操作命令，响应用户点击行为。

## 示例

### 基本用法

```tsx
import { Button } from "@liusize1993/apple-design-macos";

export default () => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button>Play</Button>
    <Button variant="gray">Play</Button>
    <Button variant="plain">Play</Button>
  </div>
);
```

### 玻璃样式

```tsx
import { Button } from "@liusize1993/apple-design-macos";

export default () => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", padding: 24, borderRadius: 16, background: "linear-gradient(135deg, #7b61ff, #ff6aa9)" }}>
    <Button variant="glass">Label</Button>
    <Button variant="glassProminent">Label</Button>
  </div>
);
```

### 尺寸与破坏性

```tsx
import { Button } from "@liusize1993/apple-design-macos";

export default () => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
    <Button size="small">Play</Button>
    <Button size="large">Play</Button>
    <Button role="destructive">Label</Button>
  </div>
);
```

## 属性

### ButtonProps

| 属性 | 必填 | 类型 |
|---|---|---|
| children | 否 | `ReactNode` |
| variant | 否 | `ButtonVariant` |
| size | 否 | `ButtonSize` |
| role | 否 | `"destructive"` |
| tint | 否 | `string` |
| icon | 否 | `ReactNode` |
| disabled | 否 | `boolean` |
| onClick | 否 | `(event: MouseEvent<HTMLButtonElement>) => void \| Promise<void>` |
| type | 否 | `"button" \| "submit" \| "reset"` |
| fullWidth | 否 | `boolean` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-button-tint` | `组件内定义` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-glass-inset-shadow` | `inset -1px -1px 0 -0.5px rgb(255 255 255 / 1),
    inset 1px 1px 0 -0.5px rgb(255 255 255 / 1),
    inset 3px 3px 10px -3px #dddddd,
    inset -3px -3px 10px -3px #dddddd,
    inset 0 0 5px 1px #ffffff,
    inset 0 0 0 0.5px rgb(0 0 0 / 0.25),
    inset 0 0 24px 0 rgb(0 0 0 / 0.1)` |
| `--ad-glass-shadow` | `0 8px 32px rgb(0 0 0 / 0.14), 0 1px 4px rgb(0 0 0 / 0.08)` |
| `--ad-glass-surface` | `rgb(255 255 255 / 0.75)` |
| `--ad-label` | `#000000` |
| `--ad-mac-bordered-clicked` | `rgb(0 0 0 / 0.16)` |
| `--ad-mac-bordered-disabled` | `rgb(0 0 0 / 0.04)` |
| `--ad-mac-bordered-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-button-font-size-small` | `11px` |
| `--ad-mac-button-height` | `24px` |
| `--ad-mac-button-height-large` | `28px` |
| `--ad-mac-button-height-small` | `20px` |
| `--ad-mac-button-padding` | `4px 16px` |
| `--ad-mac-button-padding-large` | `6px 16px` |
| `--ad-mac-button-padding-small` | `4px 10px 3px` |
| `--ad-mac-button-radius-small` | `5px` |
| `--ad-mac-destructive-fill` | `rgb(255 56 60 / 0.2)` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-radius` | `6px` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-quaternary-fill` | `#74748014` |
| `--ad-radius-capsule` | `1000px` |
| `--ad-red` | `#ff383c` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-tertiary-label` | `#3c3c434d` |
| `--ad-tint` | `var(--ad-blue)` |
| `--ad-touch-target` | `44px` |
