import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Button, Sidebar, SidebarItem, SidebarSection, Table, Toolbar, Window } from "../src";
import "./demo.css";

/** macOS 库最小演示：窗口 + 侧边栏 + 表格。文字全部取自
 * Apple macOS 27 UI Kit 文字层（Window Title / Label / Section
 * Heading / Title）；kit 无 Table 组件，表头用 Kit 页标题 "Tables"。 */
function Demo() {
  return (
    <div className="ad-root">
      <Window title="Window Title">
        <Toolbar items={[{ label: "Label" }]} />
        <div className="ad-mac-split">
          <Sidebar>
            <SidebarSection title="Section Heading">
              <SidebarItem title="Title" selected />
            </SidebarSection>
          </Sidebar>
          <Table columns={[{ id: "name", label: "Tables", render: (row) => row.name }]} rows={[{ name: "Label" }]} rowKey={(row) => row.name} />
        </div>
        <Button>Label</Button>
      </Window>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<StrictMode><Demo /></StrictMode>);
