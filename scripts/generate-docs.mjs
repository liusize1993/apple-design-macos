// 备注: 生成 Dumi 组件文档页（antd-mobile 版式：分类导航、示例代码、属性表、CSS 变量表）。
// 用法: node scripts/generate-docs.mjs（在各库根目录运行，包名读 package.json）
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PKG = JSON.parse(readFileSync(resolve(ROOT, "package.json"), "utf8")).name;

// 备注: 组件元数据：中文名、分类、一句话说明、示例（文字照套件 Label/Title/Play）
const META = {
  Button: ["按钮", "通用", "标记一个操作命令，响应用户点击行为。", [["基本用法", `<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>\n    <Button>Play</Button>\n    <Button variant="gray">Play</Button>\n    <Button variant="plain">Play</Button>\n    <Button variant="glass">Label</Button>\n    <Button variant="glassProminent">Label</Button>\n    <Button role="destructive">Label</Button>\n    <Button loading>Label</Button>\n    <Button disabled>Label</Button>\n  </div>`], ["尺寸", `<div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>\n    <Button size="small">Play</Button>\n    <Button size="large">Play</Button>\n  </div>`]]],
  Badge: ["徽标", "展示", "出现在图标或文字旁的数字或红点标记。", [["基本用法", `<div style={{ display: "flex", gap: 16 }}><Badge count={3} /><Badge count={128} /><Badge variant="dot" /></div>`]]],
  Layout: ["布局", "布局", "页面级布局容器，处理安全区与背景。", [["基本用法", `<Layout><p>Label</p></Layout>`]]],
  List: ["列表", "展示", "分组列表行，支持左滑操作与全滑删除。", [["基本用法", `<List>\n    <ListGroup title="Header">\n      <ListItem title="Title" value="Value" accessory="chevron" />\n      <ListItem title="Title" value="Value" />\n    </ListGroup>\n  </List>`]]],
  Drawer: ["侧边栏", "导航", "侧边栏导航，按钮弹出滑入，点遮罩或 Esc 关闭。", [["基本用法", `const [open, setOpen] = useState(false);
return (
  <>
    <Button onClick={() => setOpen(true)}>Play</Button>
    <Drawer open={open} onChange={setOpen}>
      <DrawerSection title="Header">
        <DrawerItem title="Title" selected />
        <DrawerItem title="Title" />
      </DrawerSection>
    </Drawer>
  </>
);`, "body"]]],
  Navbar: ["导航栏", "导航", "顶部导航栏，支持大标题滚动折叠。", [["大标题", `<Navbar title="Title" size="large" />`], ["普通标题", `<Navbar title="Title" />`]]],
  Tabbar: ["标签栏", "导航", "底部标签栏，玻璃胶囊选中态。", [["基本用法", `<Tabbar defaultValue={0} tabs={[{ label: "Label" }, { label: "Label" }]} />`]]],
  Toolbar: ["工具栏", "导航", "底部或顶部工具栏，玻璃按钮组。", [["基本用法", `<Toolbar items={[{ label: "Label" }, { label: "Label" }]} />`]]],
  Segmented: ["分段选择器", "导航", "在几个互斥选项之间切换。", [["基本用法", `<Segmented options={[{ label: "Label" }, { label: "Label" }]} />`]]],
  Menu: ["菜单", "导航", "长按或点击弹出的上下文菜单，函数式与组件式两种调法。", [["基本用法", `return (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {/* 函数式调用 */}
    <Button onClick={(e) => showMenu({ anchor: e.currentTarget, items: [{ label: "Label" }, { label: "Label" }] })}>Play</Button>
    {/* 组件式调用 */}
    <Menu items={[{ label: "Label" }, { label: "Label" }]} trigger={<Button>Play</Button>} />
  </div>
);`, "body"]]],
  Input: ["文本输入框", "数据录入", "单行文本输入，键盘避让与清除按钮。", [["基本用法", `<Input placeholder="Label" />`]]],
  Searchbar: ["搜索框", "数据录入", "搜索输入，清除保留焦点、取消失焦。", [["基本用法", `<Searchbar cancel={{ show: true }} />`]]],
  Toggle: ["开关", "数据录入", "在开与关两种状态之间切换。", [["基本用法", `<Toggle defaultChecked />`]]],
  Checkbox: ["复选框", "数据录入", "iOS 打勾圈样式的多选框。", [["基本用法", `<Checkbox defaultChecked>Label</Checkbox>`]]],
  Radio: ["单选框", "数据录入", "iOS 打勾圈样式的单选框。", [["基本用法", `<Radio defaultChecked>Label</Radio>`]]],
  Range: ["滑动输入条", "数据录入", "拖动选择连续数值。", [["基本用法", `<Range defaultValue={0.5} />`]]],
  Stepper: ["步进器", "数据录入", "加减按钮调整数值。", [["基本用法", `<Stepper defaultValue={1} />`]]],
  Picker: ["选择器", "数据录入", "滚轮选择，Scroll Snap 吸附。", [["基本用法", `<Picker options={[{ value: "a", label: "Label" }, { value: "b", label: "Label" }]} />`]]],
  DateTimePicker: ["日期时间选择器", "数据录入", "日期与时间滚轮选择。", [["基本用法", `<DateTimePicker />`]]],
  ColorPicker: ["颜色选择器", "数据录入", "色板、光谱与滑杆选色。", [["基本用法", `<ColorPicker />`]]],
  ComboBox: ["组合框", "数据录入", "可编辑输入加候选菜单。", [["基本用法", `<ComboBox options={[{ value: "a", label: "Label" }, { value: "b", label: "Label" }]} placeholder="Label" />`]]],
  PopUpButton: ["弹出按钮", "数据录入", "点击弹出单选菜单的胶囊按钮。", [["基本用法", `<PopUpButton options={[{ value: "a", label: "Label" }, { value: "b", label: "Label" }]} defaultValue="a" />`]]],
  Dialog: ["对话框", "反馈", "模态对话框，函数式与组件式两种调法，函数式返回选中结果。", [["基本用法", `const [open, setOpen] = useState(false);
return (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {/* 函数式调用 */}
    <Button onClick={() => showDialog({ title: "Title", message: "Message", actions: [{ label: "Label" }] })}>Play</Button>
    {/* 组件式调用 */}
    <Button onClick={() => setOpen(true)}>Play</Button>
    <Dialog open={open} title="Title" message="Message" actions={[{ label: "Label" }]} onClose={() => setOpen(false)} />
  </div>
);`, "body"]]],
  Actions: ["动作面板", "反馈", "底部动作列表，函数式与组件式两种调法。", [["基本用法", `const [open, setOpen] = useState(false);
return (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {/* 函数式调用 */}
    <Button onClick={() => showActions({ actions: [{ label: "Label" }, { label: "Label", destructive: true }] })}>Play</Button>
    {/* 组件式调用 */}
    <Button onClick={() => setOpen(true)}>Play</Button>
    <Actions open={open} actions={[{ label: "Label" }, { label: "Label", destructive: true }]} onClose={() => setOpen(false)} />
  </div>
);`, "body"]]],
  Sheet: ["半屏面板", "反馈", "可拖拽断点的底部面板，函数式与组件式两种调法。", [["基本用法", `const [open, setOpen] = useState(false);
return (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {/* 函数式调用 */}
    <Button onClick={() => showSheet({ title: "Title", children: <p>Label</p> })}>Play</Button>
    {/* 组件式调用 */}
    <Button onClick={() => setOpen(true)}>Play</Button>
    <Sheet open={open} title="Title" onClose={() => setOpen(false)}><p>Label</p></Sheet>
  </div>
);`, "body"]]],
  Popover: ["气泡卡片", "反馈", "锚定元素旁的气泡，12 个箭头位，函数式与组件式两种调法。", [["基本用法", `return (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {/* 函数式调用 */}
    <Button onClick={(e) => showPopover({ anchor: e.currentTarget, content: <p>Label</p> })}>Play</Button>
    {/* 组件式调用 */}
    <Popover trigger={<Button>Play</Button>}><p>Label</p></Popover>
  </div>
);`, "body"]]],
  Notification: ["通知横幅", "反馈", "顶部横幅通知，函数式与组件式两种调法。", [["基本用法", `const [open, setOpen] = useState(false);
return (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {/* 函数式调用 */}
    <Button onClick={() => notify({ title: "Title", message: "Message" })}>Play</Button>
    {/* 组件式调用 */}
    <Button onClick={() => setOpen(true)}>Play</Button>
    <Notification open={open} title="Title" message="Message" onClose={() => setOpen(false)} />
  </div>
);`, "body"]]],
  Toast: ["轻提示", "反馈", "操作后短暂浮现、自动消失的轻提示，函数式与组件式两种调法。", [["基本用法", `const [open, setOpen] = useState(false);
return (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {/* 函数式调用 */}
    <Button onClick={() => toast("Label")}>Play</Button>
    {/* 组件式调用 */}
    <Button onClick={() => setOpen(true)}>Play</Button>
    <Toast open={open} onClose={() => setOpen(false)}>Label</Toast>
  </div>
);`, "body"]]],
  Progressbar: ["进度指示器", "反馈", "线性与环形进度。", [["基本用法", `<div style={{ display: "grid", gap: 16 }}><Progressbar variant="linear" value={0.5} /><Progressbar variant="circular" /></div>`]]],
  EmptyState: ["空状态", "反馈", "无内容时的图标、标题与说明。", [["基本用法", `<EmptyState title="Title" message="Message" />`]]],
  Table: ["表格", "展示", "桌面源列表格，交替行背景与选中态。", [["基本用法", `<Table columns={[{ id: "a", label: "Title", render: (r) => r.a }]} rows={[{ a: "Label" }, { a: "Label" }]} rowKey={(r) => r.a} />`]]],
  Window: ["窗口", "布局", "macOS 窗口框，红绿灯与标题栏。", [["基本用法", `<Window title="Title"><p>Label</p></Window>`]]],
};
const OVERLAY_NOTES = `## 两种调法

函数式是默认调法，组件式是同一组件的另一种调法，示例里放一起。
不用预先把组件埋进页面，不用在根部套 Provider，样式走 CSS \`:root\` 变量，在哪儿调用都不会丢；React 外面调用也可以。

- \`showDialog\` / \`showActions\` / \`showMenu\` 返回 Promise：选中 resolve 选中的项，遮罩 / Esc 关闭 resolve \`null\`；Promise 上带 \`close()\` 可主动关。
- \`showSheet\` / \`showPopover\` / \`notify\` / \`toast\` 返回 \`{ close(), closed }\` 句柄。
- 可以叠放：后弹的在上面，Esc 和遮罩只关最上面一个。
- 深色：\`data-ad-appearance="dark"\` 设在 \`<html>\` 或任意外层元素上，两种调法都自动跟随。

`;
const OVERLAY_COMPS = new Set(["Dialog", "Actions", "Sheet", "Menu", "Popover", "Notification", "Toast"]);
const GROUP_ORDER = { 通用: 1, 布局: 2, 导航: 3, 数据录入: 4, 反馈: 5, 展示: 6 };
const EXTRA_IMPORTS = { Toast: ", toast", Dialog: ", showDialog", Actions: ", showActions", Sheet: ", showSheet", Menu: ", showMenu", Popover: ", showPopover", Notification: ", notify", Drawer: ", DrawerSection, DrawerItem", List: ", ListGroup, ListItem" };
const NEED_BUTTON = new Set(["Dialog", "Actions", "Sheet", "Menu", "Popover", "Notification", "Toast", "Drawer"]);

// 备注: 解析全部 Props 接口（含子接口）生成属性表
function apiTables(src) {
  const out = [];
  const re = /export interface (\w+Props)(?:<[^>]*>)?(?: extends [^{]+)? \{([\s\S]*?)\n\}/g;
  let m;
  while ((m = re.exec(src))) {
    const rows = [];
    for (const line of m[2].split("\n")) {
      const pm = /^\s{2}("?[a-zA-Z-]+"?)(\?)?:\s*(.+);$/.exec(line);
      if (pm) rows.push(`| ${pm[1]} | ${pm[2] ? "否" : "是"} | \`${pm[3].replace(/\|/g, "\\|")}\` |`);
    }
    if (rows.length) out.push(`### ${m[1]}\n\n| 属性 | 必填 | 类型 |\n|---|---|---|\n${rows.join("\n")}`);
  }
  return out.join("\n\n");
}

// 备注: 组件 CSS 用到的变量 + token 定义值
const tokenDefs = {};
for (const f of readdirSync(resolve(ROOT, "src")).filter((f) => f.endsWith(".css"))) {
  const css = readFileSync(resolve(ROOT, "src", f), "utf8");
  for (const m of css.matchAll(/(--ad-[a-z0-9-]+)\s*:\s*([^;]+);/g)) if (!tokenDefs[m[1]]) tokenDefs[m[1]] = m[2].trim();
}
function cssVarsTable(comp) {
  const p = resolve(ROOT, `src/components/${comp}.css`);
  if (!existsSync(p)) return "";
  const css = readFileSync(p, "utf8");
  const used = [...new Set([...css.matchAll(/var\((--ad-[a-z0-9-]+)/g)].map((m) => m[1]))].sort();
  if (!used.length) return "";
  const rows = used.map((v) => `| \`${v}\` | \`${(tokenDefs[v] ?? "组件内定义").replace(/\|/g, "\\|")}\` |`);
  return `## CSS 变量\n\n| 变量 | 默认值 |\n|---|---|\n${rows.join("\n")}\n`;
}

mkdirSync(resolve(ROOT, "docs/components"), { recursive: true });
const files = readdirSync(resolve(ROOT, "src/components")).filter((f) => f.endsWith(".tsx"));
let n = 0;
for (const file of files) {
  const comp = file.replace(".tsx", "");
  const meta = META[comp];
  if (!meta) { console.warn(`缺元数据，跳过 ${comp}`); continue; }
  const [cn, group, desc, demos] = meta;
  const slug = comp.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  const src = readFileSync(resolve(ROOT, `src/components/${file}`), "utf8");
  const imports = (NEED_BUTTON.has(comp) ? "Button, " : "") + comp + (EXTRA_IMPORTS[comp] ?? "");
  const demoMd = demos.map(([title, code, kind]) => kind === "body"
    ? `### ${title}\n\n\`\`\`tsx\n${code.includes("useState") ? 'import { useState } from "react";\n' : ""}import { ${imports} } from "${PKG}";\n\nexport default () => {\n${code.split("\n").map((l) => "  " + l).join("\n")}\n};\n\`\`\``
    : `### ${title}\n\n\`\`\`tsx\nimport { ${imports} } from "${PKG}";\n\nexport default () => (\n  ${code}\n);\n\`\`\``).join("\n\n");
  const page = `---\ntitle: ${comp} ${cn}\ngroup:\n  title: ${group}\n  order: ${GROUP_ORDER[group]}\n---\n\n# ${comp} ${cn}\n\n${desc}\n\n## 何时使用\n\n${desc}\n\n## 示例\n\n${demoMd}\n\n${OVERLAY_COMPS.has(comp) ? OVERLAY_NOTES : ""}## 属性\n\n${apiTables(src)}\n\n${cssVarsTable(comp)}`;
  writeFileSync(resolve(ROOT, `docs/components/${slug}.md`), page);
  n++;
}
console.log(`生成 ${n} 页（${PKG}）`);
