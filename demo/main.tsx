import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Button, Sidebar, Table, Toolbar, Window } from "../src";
import "./demo.css";

/** macOS 库最小演示：窗口 + 侧边栏 + 表格，桌面密度。 */
function Demo() {
  return (
    <div className="ad-root">
      <Window title="macOS 组件库">
        <Toolbar items={[{ label: "新建" }]} />
        <div className="ad-mac-split">
          <Sidebar sections={[{ items: [{ id: "all", label: "全部" }] }]} selectedId="all" />
          <Table columns={[{ id: "name", label: "名称", render: (row) => row.name }]} rows={[{ name: "示例行" }]} rowKey={(row) => row.name} />
        </div>
        <Button>按钮</Button>
      </Window>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<StrictMode><Demo /></StrictMode>);
