---
title: List 列表
group:
  title: 展示
  order: 6
---

# List 列表

分组列表行（macOS 无滑动操作 API，行点击走 onClick）。

## 何时使用

分组列表行（macOS 无滑动操作 API，行点击走 onClick）。

## 示例

### 基本用法

```tsx
import { List, ListGroup, ListItem } from "@apple-design/macos";

export default () => (
  <List>
    <ListGroup header="Header">
      <ListItem title="Title" value="Value" accessory="chevron" />
      <ListItem title="Title" value="Value" />
    </ListGroup>
  </List>
);
```

## 属性

### ListProps

| 属性 | 必填 | 类型 |
|---|---|---|
| variant | 否 | `ListStyle` |
| children | 否 | `ReactNode` |
| className | 否 | `string` |

### ListGroupProps

| 属性 | 必填 | 类型 |
|---|---|---|
| header | 否 | `ReactNode` |
| footer | 否 | `ReactNode` |
| children | 否 | `ReactNode` |
| className | 否 | `string` |

### ListItemProps

| 属性 | 必填 | 类型 |
|---|---|---|
| title | 是 | `ReactNode` |
| subtitle | 否 | `ReactNode` |
| value | 否 | `ReactNode` |
| icon | 否 | `ListItemIcon` |
| accessory | 否 | `ListItemAccessory` |
| trailing | 否 | `ReactNode` |
| variant | 否 | `ListItemVariant` |
| destructive | 否 | `boolean` |
| disabled | 否 | `boolean` |
| onClick | 否 | `() => void` |
| className | 否 | `string` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-background` | `#ffffff` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-gray` | `#8e8e93` |
| `--ad-gray5` | `#e5e5ea` |
| `--ad-grouped-background` | `#f2f2f7` |
| `--ad-label` | `#000000` |
| `--ad-list-margin` | `16px` |
| `--ad-mac-bordered-fill` | `rgb(0 0 0 / 0.08)` |
| `--ad-mac-form-fill` | `rgb(0 0 0 / 0.03)` |
| `--ad-mac-form-separator` | `rgb(0 0 0 / 0.05)` |
| `--ad-mac-vibrant-label-tertiary` | `#b2b2b2` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-readable-width` | `672px` |
| `--ad-red` | `#ff383c` |
| `--ad-row-height` | `52px` |
| `--ad-row-height-tall` | `68px` |
| `--ad-secondary-grouped-background` | `#ffffff` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-tertiary-label` | `#3c3c434d` |
| `--ad-text-body` | `400 17px/22px var(--ad-font)` |
| `--ad-tint` | `var(--ad-blue)` |
