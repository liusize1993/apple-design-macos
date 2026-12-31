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
import { useState } from "react";
import { Table } from "@apple-design/macos";

// rowKey 必须每行唯一：用数据 id，不要用可重复的显示文案当键。
const rows = [
  { id: "1", name: "Label" },
  { id: "2", name: "Label" },
];

export default () => {
  // 选中态受控：selectedKey + onRowClick 一起用，点击后更新选中行。
  const [selectedKey, setSelectedKey] = useState<string>();
  return (
    <Table
      columns={[{ id: "name", label: "Title", render: (r) => r.name }]}
      rows={rows}
      rowKey={(r) => r.id}
      selectedKey={selectedKey}
      onRowClick={(r) => setSelectedKey(r.id)}
    />
  );
};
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
