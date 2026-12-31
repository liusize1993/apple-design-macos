#!/usr/bin/env node
// 备注: 检查 dist-lib 构建产物大小，超预算退出码 1
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { resolve, dirname, basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "..", "dist-lib");

// 预算（gzip 字节），可按需调整
const BUDGET = {
  MAIN_JS_GZIP: 90 * 1024,
  STYLE_CSS_GZIP: 30 * 1024,
  BUTTON_ENTRY_GZIP: 15 * 1024,
};

function gzipSize(buf) {
  return gzipSync(buf).length;
}

function fmt(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

function readFileMaybe(path) {
  return existsSync(path) ? readFileSync(path) : null;
}

function collectImportPaths(jsSource) {
  const paths = new Set();
  const re = /(?:from|import)\s*["'](\.\.?\/[^"']+)["']/g;
  let m;
  while ((m = re.exec(jsSource))) {
    paths.add(m[1]);
  }
  return paths;
}

// 备注: 入口 + 传递闭包 chunk 的 raw/gzip 合计（gzip 按文件分别算后相加，偏保守）
function entryTotals(entryName) {
  const seen = new Set();
  const queue = [join(DIST, entryName)];
  let raw = 0;
  let gz = 0;
  while (queue.length) {
    const file = queue.pop();
    if (seen.has(file) || !existsSync(file)) continue;
    seen.add(file);
    const buf = readFileSync(file);
    raw += buf.length;
    gz += gzipSize(buf);
    for (const rel of collectImportPaths(buf.toString("utf8"))) {
      queue.push(resolve(dirname(file), rel));
    }
  }
  return { raw, gz, files: seen.size };
}

function main() {
  if (!existsSync(DIST)) {
    console.error(`✗ 找不到 ${DIST}`);
    process.exit(1);
  }

  const files = readdirSync(DIST);
  const jsFiles = files.filter((f) => f.endsWith(".js"));

  const rows = [];
  let failed = false;

  // 主入口 JS
  const mainPath = join(DIST, "apple-design-macos.js");
  if (existsSync(mainPath)) {
    const { raw, gz, files } = entryTotals("apple-design-macos.js");
    const over = gz > BUDGET.MAIN_JS_GZIP;
    if (over) failed = true;
    rows.push({ name: `apple-design-macos.js + chunks (${files} files)`, raw, gzip: gz, budget: BUDGET.MAIN_JS_GZIP, over });
  } else {
    console.warn("⚠ 缺少 apple-design-macos.js");
  }

  // style.css
  const cssPath = join(DIST, "style.css");
  if (existsSync(cssPath)) {
    const buf = readFileSync(cssPath);
    const gz = gzipSize(buf);
    const over = gz > BUDGET.STYLE_CSS_GZIP;
    if (over) failed = true;
    rows.push({ name: "style.css", raw: buf.length, gzip: gz, budget: BUDGET.STYLE_CSS_GZIP, over });
  } else {
    console.warn("⚠ 缺少 style.css");
  }

  // button 入口 + 共享 chunk（传递闭包）
  const buttonPath = join(DIST, "button.js");
  if (existsSync(buttonPath)) {
    const { raw, gz, files } = entryTotals("button.js");
    const over = gz > BUDGET.BUTTON_ENTRY_GZIP;
    if (over) failed = true;
    rows.push({ name: `button.js + chunks (${files} files)`, raw, gzip: gz, budget: BUDGET.BUTTON_ENTRY_GZIP, over });
  } else {
    console.warn("⚠ 缺少 button.js（可能尚未构建组件入口）");
  }

  // 全部 JS 总量
  let allRaw = 0;
  let allGz = 0;
  for (const f of jsFiles) {
    const buf = readFileSync(join(DIST, f));
    allRaw += buf.length;
    allGz += gzipSize(buf);
  }

  // 输出表格
  const header = ["File", "Raw", "Gzip", "Budget(gzip)", "Status"];
  const table = [header];
  for (const r of rows) {
    table.push([
      r.name,
      fmt(r.raw),
      fmt(r.gzip),
      fmt(r.budget),
      r.over ? "OVER" : "OK",
    ]);
  }
  table.push(["TOTAL JS", fmt(allRaw), fmt(allGz), "-", "-"]);

  const widths = table[0].map((_, i) => Math.max(...table.map((row) => String(row[i]).length)));
  const line = (row) => row.map((cell, i) => String(cell).padEnd(widths[i])).join("  ");
  console.log(line(table[0]));
  console.log(widths.map((w) => "-".repeat(w)).join("  "));
  for (let i = 1; i < table.length; i++) console.log(line(table[i]));

  if (failed) {
    console.error("\n✗ 超出预算");
    process.exit(1);
  }
  console.log("\n✓ 全部在预算内");
}

main();
