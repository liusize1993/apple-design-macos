import type { ReactNode } from "react";
import "./Table.css";

/** macOS 表格列定义。 */
export interface TableColumn<T> {
  /** 稳定列 id（列间唯一）。 */
  id: string;
  /** 列头文案。 */
  label: string;
  /** 列宽 px；不传则弹性分配。 */
  width?: number;
  /** 单元格对齐，默认 "start"。 */
  align?: "start" | "center" | "end";
  /** 渲染单元格。 */
  render: (row: T) => ReactNode;
}

export interface TableProps<T> {
  /** 列定义，自左向右。 */
  columns: TableColumn<T>[];
  /** 行数据。 */
  rows: T[];
  /** 稳定行键：每行唯一，不能拿可重复的显示文案当键。 */
  rowKey: (row: T) => string;
  /** 选中行键；选中行用强调色填充。受控，配合 onRowClick 更新。 */
  selectedKey?: string;
  /** 行点击回调；传了行才显示手型光标。 */
  onRowClick?: (row: T) => void;
  /** 交替行背景（macOS 默认），默认 true。 */
  alternating?: boolean;
  /** 附加 className。 */
  className?: string;
}

/**
 * Table — macOS 源列表格：13pt 文字、紧凑行高、交替背景、强调色选中。
 * 窄屏时在容器内横向滚动，不挤压列宽。
 */
export function Table<T>({
  columns, rows, rowKey, selectedKey, onRowClick, alternating = true, className,
}: TableProps<T>): ReactNode {
  return (
    <div className={`ad-table-wrap${className ? ` ${className}` : ""}`}>
      <table
        className={`ad-table${alternating ? " ad-table--alternating" : ""}${
          onRowClick ? " ad-table--clickable" : ""
        }`}
      >
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.id} style={c.width ? { width: c.width } : undefined}
                className={c.align ? `ad-table--${c.align}` : undefined}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const key = rowKey(row);
            const selected = key === selectedKey;
            return (
              <tr key={key}
                className={selected ? "ad-table-row--selected" : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}>
                {columns.map((c) => (
                  <td key={c.id} className={c.align ? `ad-table--${c.align}` : undefined}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
