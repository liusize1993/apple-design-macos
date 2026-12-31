#!/usr/bin/env node
// 备注: iOS/macOS 双库 API 契约测试（两仓 contract/check.mjs 同一份）
// 备注: 解析两边 src/index.ts 导出与 src/components/*.tsx 的 *Props 属性名，
// 备注: 共享组件属性集必须一致，差异只能来自下方声明的例外；
// 备注: 用法: node contract/check.mjs [iosRepoPath macosRepoPath]，默认取同级目录

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sibling = (name) => resolve(here, "..", name);
const [iosRoot, macosRoot] = [
  process.argv[2] ?? (here.endsWith("apple-design-ios") ? here : sibling("apple-design-ios")),
  process.argv[3] ?? (here.endsWith("apple-design-macos") ? here : sibling("apple-design-macos")),
];

// 平台独有导出（有意差异）：iOS 移动形态 / macOS 桌面形态
const PLATFORM_ONLY = {
  ios: ["ActionSheet", "ActivityView", "FaceID", "Keyboard", "NavigationBar", "PageControl", "ProductBezel", "TabBar", "showActionSheet", "showActivityView"],
  macos: ["ComboBox", "PopUpButton", "Table", "Window"],
};

// 共享组件属性差异例外：{ Props名: { iosOnly: [...], macosOnly: [...], 理由 } }
// 理由分两类：平台差异（长期）/ 待同步（iOS 2026-12-31 新口径，macOS 未跟）
const PROP_EXCEPTIONS = {
  AlertProps: { iosOnly: ["inputs"], macosOnly: [], 理由: "待同步：iOS Alert 文本输入框，macOS 未加" },
  CheckboxProps: { iosOnly: [], macosOnly: ["indeterminate"], 理由: "平台差异：macOS 半选状态，iOS 无此形态" },
  ListRowProps: { iosOnly: ["swipeActions", "fullSwipe"], macosOnly: [], 理由: "平台差异：触摸滑动操作，桌面不用" },
  MenuProps: { iosOnly: ["quickActions"], macosOnly: [], 理由: "待同步：iOS Menu 快捷操作行，macOS 未加" },
  PopoverProps: { iosOnly: ["variant"], macosOnly: [], 理由: "待同步：iOS Popover 箭头方向 variant，macOS 未加" },
  SearchFieldProps: { iosOnly: ["cancel"], macosOnly: ["showCancel", "cancelLabel", "onCancel", "onFocus", "onBlur"], 理由: "待同步：iOS cancel 对象收拢，macOS 仍平铺（13 prop 超限）" },
  SheetProps: { iosOnly: ["actions", "chrome", "variant"], macosOnly: ["initialDetent", "leadingAction", "trailingAction", "showGrabber", "showCloseButton", "presentation"], 理由: "待同步：iOS Sheet actions/chrome/variant 收拢，macOS 仍平铺（15 prop 超限）" },
  SidebarProps: { iosOnly: ["search", "variant"], macosOnly: ["searchPlaceholder", "onSearchChange", "size"], 理由: "待同步：iOS search 对象/variant；size 为桌面行高档（平台差异）" },
  SliderProps: { iosOnly: ["leadingGlyph", "trailingGlyph"], macosOnly: [], 理由: "待同步：iOS Slider 两端符号，macOS 未加" },
  TextFieldProps: { iosOnly: ["input"], macosOnly: ["type", "autoFocus", "name", "autoComplete", "inputMode", "maxLength", "onFocus", "onBlur"], 理由: "待同步：iOS input 对象收拢，macOS 仍平铺（19 prop 超限）" },
  ToolbarProps: { iosOnly: ["orientation", "size", "inactive"], macosOnly: [], 理由: "待同步：iOS Toolbar 方向/尺寸，macOS 未加" },
};

// prop 上限 12 的既有超限（与上方待同步项对应，收拢后删除）
const PROP_LIMIT_EXCEPTIONS = {
  ListRowProps: "iOS 15/macOS 13，含滑动操作，待拆分",
  SearchFieldProps: "macOS 13，待 cancel 对象收拢",
  SheetProps: "macOS 15，待 actions/chrome 收拢",
  TextFieldProps: "macOS 19，待 input 对象收拢",
};

function exportsOf(root) {
  const text = readFileSync(join(root, "src/index.ts"), "utf8");
  const names = [];
  for (const match of text.matchAll(/export \{([^}]*)\} from/g)) {
    names.push(...match[1].split(",").map((s) => s.trim()).filter(Boolean));
  }
  return new Set(names);
}

function propsOf(root) {
  const dir = join(root, "src/components");
  const out = new Map();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".tsx")) continue;
    const text = readFileSync(join(dir, file), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const match of text.matchAll(/export interface (\w+Props)\s*\{/g)) {
      let depth = 1;
      let i = match.index + match[0].length;
      const start = i;
      while (depth > 0 && i < text.length) {
        if (text[i] === "{") depth += 1;
        else if (text[i] === "}") depth -= 1;
        i += 1;
      }
      const body = text.slice(start, i - 1);
      const props = [];
      let inner = 0;
      for (const line of body.split("\n")) {
        if (inner === 0) {
          const prop = line.match(/^\s*"?([\w-]+)"?\??:/);
          if (prop) props.push(prop[1]);
        }
        inner += (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length;
      }
      out.set(match[1], props);
    }
  }
  return out;
}

const failures = [];
const notes = [];
const diff = (a, b) => [...a].filter((x) => !b.has(x)).sort();

for (const [label, root] of [["ios", iosRoot], ["macos", macosRoot]]) {
  if (!existsSync(join(root, "src/index.ts"))) failures.push(`${label} 仓库不存在: ${root}`);
}
if (failures.length === 0) {
  const [iosExports, macosExports] = [exportsOf(iosRoot), exportsOf(macosRoot)];
  const iosOnlyExports = diff(iosExports, macosExports);
  const macosOnlyExports = diff(macosExports, iosExports);
  const undeclaredIos = iosOnlyExports.filter((n) => !PLATFORM_ONLY.ios.includes(n));
  const undeclaredMacos = macosOnlyExports.filter((n) => !PLATFORM_ONLY.macos.includes(n));
  if (undeclaredIos.length) failures.push(`iOS 独有导出未声明: ${undeclaredIos.join(", ")}`);
  if (undeclaredMacos.length) failures.push(`macOS 独有导出未声明: ${macosOnlyExports.join(", ")}`);
  const staleIos = PLATFORM_ONLY.ios.filter((n) => !iosOnlyExports.includes(n));
  const staleMacos = PLATFORM_ONLY.macos.filter((n) => !macosOnlyExports.includes(n));
  if (staleIos.length) failures.push(`iOS 平台独有清单过期（已同步或已删）: ${staleIos.join(", ")}`);
  if (staleMacos.length) failures.push(`macOS 平台独有清单过期（已同步或已删）: ${staleMacos.join(", ")}`);
  notes.push(`共享导出 ${[...iosExports].filter((n) => macosExports.has(n)).length} 个；平台独有 iOS ${iosOnlyExports.length} / macOS ${macosOnlyExports.length}`);

  const [iosProps, macosProps] = [propsOf(iosRoot), propsOf(macosRoot)];
  let parity = 0;
  for (const name of [...iosProps.keys()].filter((n) => macosProps.has(n)).sort()) {
    const iosSet = new Set(iosProps.get(name));
    const macosSet = new Set(macosProps.get(name));
    const exception = PROP_EXCEPTIONS[name] ?? { iosOnly: [], macosOnly: [] };
    const iosDiff = diff(iosSet, macosSet).filter((p) => !exception.iosOnly.includes(p));
    const macosDiff = diff(macosSet, iosSet).filter((p) => !exception.macosOnly.includes(p));
    if (iosDiff.length || macosDiff.length) {
      failures.push(`${name} 属性不一致: iOS 独有 [${iosDiff}] macOS 独有 [${macosDiff}]`);
    } else if (exception.iosOnly.length || exception.macosOnly.length) {
      notes.push(`${name} 例外: ${exception.理由}`);
    } else {
      parity += 1;
    }
    const count = Math.max(iosSet.size, macosSet.size);
    if (count > 12 && !PROP_LIMIT_EXCEPTIONS[name]) {
      failures.push(`${name} prop ${count} 超过上限 12 且未声明`);
    }
  }
  notes.push(`属性完全一致的共享 Props ${parity} 个`);
  for (const name of Object.keys(PROP_EXCEPTIONS)) {
    if (!iosProps.has(name) || !macosProps.has(name)) failures.push(`例外清单过期: ${name} 不再是共享 Props`);
  }

  // 规则：macOS 无 accessibility 属性；旧 API 名不得残留
  const macosSrc = readdirSync(join(macosRoot, "src/components"))
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => readFileSync(join(macosRoot, "src/components", f), "utf8"))
    .join("\n");
  if (/\baria-[a-z-]+[=?:]/.test(macosSrc)) failures.push("macOS src 残留 aria-* 属性");
  if (/\bhtmlType\b/.test(macosSrc)) failures.push("macOS src 残留旧 API htmlType");
}

for (const note of notes) console.log(`· ${note}`);
if (failures.length) {
  console.error(`契约失败 ${failures.length} 项:`);
  for (const failure of failures) console.error(`✗ ${failure}`);
  process.exit(1);
}
console.log("契约通过：共享 API 一致，差异均为已声明例外");
