---
title: Table 表格
group:
  title: 展示
  order: 6
---

# Table 表格

桌面源列表格，交替行背景与选中态。

## 何时使用

桌面源列表格，交替行背景与选中态。

## 示例

### 基本用法

```tsx
import { Table } from "@liusize1993/apple-design-macos";

export default () => (
  <Table columns={[{ id: "a", label: "Title", render: (r) => r.a }]} rows={[{ a: "Label" }, { a: "Label" }]} rowKey={(r) => r.a} />
);
```

## 属性

### TableProps

| 属性 | 必填 | 类型 |
|---|---|---|
| columns | 是 | `TableColumn<T>[]` |
| rows | 是 | `T[]` |
| rowKey | 是 | `(row: T) => string` |
| selectedKey | 否 | `string` |
| onRowClick | 否 | `(row: T) => void` |
| alternating | 否 | `boolean` |
| className | 否 | `string` |

## CSS 变量

| 变量 | 默认值 |
|---|---|
| `--ad-background` | `#ffffff` |
| `--ad-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "MiSans", "PingFang SC", "Helvetica Neue", Arial, sans-serif` |
| `--ad-label` | `#000000` |
| `--ad-mac-table-header-height` | `28px` |
| `--ad-mac-table-selected` | `#0165e2` |
| `--ad-mac-text-body` | `400 13px/16px var(--ad-font)` |
| `--ad-material-regular` | `linear-gradient(#ffffff99, #ffffff99), linear-gradient(#ffffff40, #ffffff40)` |
| `--ad-on-tint` | `#ffffff` |
| `--ad-quaternary-fill` | `#74748014` |
| `--ad-radius-sm` | `10px` |
| `--ad-secondary-label` | `#3c3c4399` |
| `--ad-separator` | `#3c3c432e` |
| `--ad-tint` | `var(--ad-blue)` |
