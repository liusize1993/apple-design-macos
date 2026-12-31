---
title: Panel 侧边栏
group:
  title: 导航
  order: 3
---

# Panel 侧边栏

悬浮侧边栏导航，分组与选中态照套件。

## 何时使用

悬浮侧边栏导航，分组与选中态照套件。

## 示例

### 基本用法

```tsx
import { Panel, PanelSection, PanelItem } from "@liusize1993/apple-design-macos";

export default () => (
  <Panel><PanelSection title="Header"><PanelItem title="Title" selected /><PanelItem title="Title" /></PanelSection></Panel>
);
```

## 属性

### PanelProps

| 属性 | 必填 | 类型 |
|---|---|---|
| variant | 否 | `"fullscreen" \| "floating"` |
| header | 否 | `ReactNode` |
| footer | 否 | `ReactNode` |
| search | 否 | `{ placeholder?: string; onChange?: (value: string) => void }` |
| size | 否 | `"small" \| "medium"` |
| children | 否 | `ReactNode` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

### PanelSectionProps

| 属性 | 必填 | 类型 |
|---|---|---|
| title | 否 | `string` |
| children | 否 | `ReactNode` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

### PanelItemProps

| 属性 | 必填 | 类型 |
|---|---|---|
| title | 是 | `string` |
| icon | 否 | `ReactNode` |
| selected | 否 | `boolean` |
| disabled | 否 | `boolean` |
| level | 否 | `0 \| 1 \| 2` |
| trailing | 否 | `PanelTrailing` |
| onClick | 否 | `() => void` |
| children | 否 | `ReactNode` |
| className | 否 | `string` |
| style | 否 | `CSSProperties` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-green` | `#34c759` |
| `--ad-label` | `#000000` |
| `--ad-mac-bordered-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-font-size` | `13px` |
| `--ad-mac-panel-bg-active` | `rgb(0 0 0 / 0.055)` |
| `--ad-mac-panel-bg-inactive` | `transparent` |
| `--ad-mac-panel-icon-height` | `16px` |
| `--ad-mac-panel-icon-width` | `24px` |
| `--ad-mac-panel-item-height` | `32px` |
| `--ad-mac-panel-item-height-small` | `24px` |
| `--ad-mac-panel-item-radius` | `8px` |
| `--ad-mac-panel-selected` | `组件内定义` |
| `--ad-mac-panel-width-small` | `240px` |
| `--ad-mac-radius` | `6px` |
| `--ad-mac-track-off` | `rgb(0 0 0 / 0.1)` |
| `--ad-mac-vibrant-label-primary` | `#363636` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-panel-width` | `320px` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-tertiary-fill` | `#7676801f` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
| `--ad-tint` | `var(--ad-blue)` |
