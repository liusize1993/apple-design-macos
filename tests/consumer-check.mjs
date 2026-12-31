#!/usr/bin/env node
// 备注: 消费者 tree-shaking 实测：只 import Button 打包，断言体积小且不含其它组件
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const tmp = mkdtempSync(path.join(tmpdir(), "consumer-"));
const esbuild = path.join(root, "node_modules/.bin/esbuild");

function bundle(name, entryCode) {
  const entry = path.join(tmp, `${name}.tsx`);
  const out = path.join(tmp, `${name}.js`);
  writeFileSync(entry, entryCode);
  execFileSync(esbuild, [entry, "--bundle", "--minify", "--format=esm",
    "--external:react", "--external:react-dom", "--external:react/jsx-runtime",
    `--outfile=${out}`], { cwd: root, stdio: "pipe" });
  const buf = readFileSync(out);
  return { raw: buf.length, gzip: gzipSync(buf).length, code: buf.toString("utf8") };
}

const results = [];
const check = (name, cond, extra = "") => {
  results.push({ name, pass: !!cond, extra });
  console.log(cond ? "PASS" : "FAIL", name, extra);
};

// 备注: 1. 主入口只取 Button（tree-shaking）
const main = bundle("main-button",
  `import { Button } from ${JSON.stringify(path.join(root, "dist-lib/apple-design-macos.js"))};\nconsole.log(Button);\n`);
check("main entry Button-only bundle small", main.gzip < 15 * 1024, `raw=${main.raw} gzip=${main.gzip}`);
check("main entry Button-only excludes Sheet/Dialog",
  !main.code.includes("ad-sheet") && !main.code.includes("ad-dialog"));

// 备注: 2. 组件入口 ./button
const buttonEntry = path.join(root, "dist-lib/button.js");
check("button entry exists", existsSync(buttonEntry));
if (existsSync(buttonEntry)) {
  const sub = bundle("sub-button",
    `import { Button } from ${JSON.stringify(buttonEntry)};\nconsole.log(Button);\n`);
  check("button entry bundle small", sub.gzip < 15 * 1024, `raw=${sub.raw} gzip=${sub.gzip}`);
  check("button entry excludes Sheet/Dialog", !sub.code.includes("ad-sheet") && !sub.code.includes("ad-dialog"));
}
writeFileSync(path.join(here, "consumer-results.json"), JSON.stringify(results, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`RESULT ${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
