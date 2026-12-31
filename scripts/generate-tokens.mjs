#!/usr/bin/env node
// 备注: 从 design/token-source.json 生成 src/tokens.mac.css / src/tokens.ts
// 备注: macOS 无 kit 提取数据集，源值逐字来自原手写 macos.css 并在源文件标注来源；
// 备注: 无依赖；node scripts/generate-tokens.mjs [--check]

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_PATH = resolve(ROOT, "design/token-source.json");
const CSS_OUT = resolve(ROOT, "src/tokens.mac.css");
const TS_OUT = resolve(ROOT, "src/tokens.ts");

const source = JSON.parse(readFileSync(SOURCE_PATH, "utf8"));

const lines = (map, indent) =>
  Object.entries(map)
    .map(([name, value]) => `${indent}${name}: ${value};`)
    .join("\n");

const css = `/**
 * 生成文件，勿手改：node scripts/generate-tokens.mjs
 * 源头 design/token-source.json（值逐字来自原手写 macos.css，
 * 来源标注见源文件；macOS 无 kit 提取数据集，不编造 kit 值）。
 * macOS 桌面密度层，正文 13px。本文件在 base.css（含 tokens.css）
 * 之后导入，覆盖才生效。
 */
:root {
${lines(source.light, "  ")}
}
[data-ad-appearance="dark"] {
${lines(source.dark, "  ")}
}
@media (prefers-color-scheme: dark) {
  [data-ad-appearance="auto"] {
${lines(source.dark, "    ")}
  }
}
/* 桌面多列布局工具类：侧边栏 + 内容区、等分多列 */
.ad-mac-split { display: grid; grid-template-columns: auto 1fr; min-height: 0; }
.ad-mac-columns { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
`;

const tsEntries = (map) =>
  Object.entries(map)
    .map(([name, value]) => `  ${JSON.stringify(name)}: ${JSON.stringify(value)},`)
    .join("\n");

const ts = `/**
 * 生成文件，勿手改：node scripts/generate-tokens.mjs
 * macOS 桌面密度 token（源头 design/token-source.json）。
 */

/** 浅色 token 值（桌面密度，正文 13px）。 */
export const macTokensLight = {
${tsEntries(source.light)}
} as const;

/** 深色 token 值。 */
export const macTokensDark = {
${tsEntries(source.dark)}
} as const;

/** token 名联合类型。 */
export type MacTokenName = keyof typeof macTokensLight;
`;

if (process.argv.includes("--check")) {
  const stale = [
    [CSS_OUT, css],
    [TS_OUT, ts],
  ].filter(([path, content]) => !existsSync(path) || readFileSync(path, "utf8") !== content);
  if (stale.length > 0) {
    console.error(`token 生成文件过期: ${stale.map(([p]) => p).join(", ")}`);
    process.exit(1);
  }
  console.log("token 生成文件与源一致");
} else {
  writeFileSync(CSS_OUT, css);
  writeFileSync(TS_OUT, ts);
  console.log(`已生成 ${CSS_OUT} / ${TS_OUT}`);
}
