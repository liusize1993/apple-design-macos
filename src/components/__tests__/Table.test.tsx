// 备注: Table 逻辑测试（行渲染/行点击/选中）。
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Table } from "../Table";

const rows = [{ id: "1", name: "甲" }, { id: "2", name: "乙" }];
describe("Table", () => {
  it("渲染列头与行", () => {
    render(<Table columns={[{ id: "name", label: "名称", render: (r: typeof rows[0]) => r.name }]} rows={rows} rowKey={(r) => r.id} />);
    expect(screen.getByText("名称")).toBeTruthy();
    expect(screen.getByText("乙")).toBeTruthy();
  });
  it("传 onRowClick 时表格带可点击类名，不传则不带", () => {
    const { container, rerender } = render(<Table columns={[{ id: "name", label: "名称", render: (r: typeof rows[0]) => r.name }]} rows={rows} rowKey={(r) => r.id} />);
    expect(container.querySelector(".ad-table--clickable")).toBeNull();
    rerender(<Table columns={[{ id: "name", label: "名称", render: (r: typeof rows[0]) => r.name }]} rows={rows} rowKey={(r) => r.id} onRowClick={() => {}} />);
    expect(container.querySelector(".ad-table--clickable")).toBeTruthy();
  });
  it("点击行触发 onRowClick", () => {
    const onRowClick = vi.fn();
    render(<Table columns={[{ id: "name", label: "名称", render: (r: typeof rows[0]) => r.name }]} rows={rows} rowKey={(r) => r.id} onRowClick={onRowClick} />);
    fireEvent.click(screen.getByText("甲"));
    expect(onRowClick).toHaveBeenCalledWith(rows[0]);
  });
});
