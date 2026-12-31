// 备注: 双库 API 契约测试并入标准 test 套件（原 contract/check.mjs 逻辑不变）。
// 备注: 需要同级目录存在另一仓；单独克隆一仓时跳过并说明，不假装通过。
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const sibling = resolve(process.cwd(), "..", "apple-design-ios");

describe("双库 API 契约", () => {
  it.skipIf(!existsSync(sibling))("iOS/macOS 共享导出与 Props 一致（例外见 check.mjs）", () => {
    const out = execFileSync("node", ["contract/check.mjs"], { encoding: "utf8" });
    expect(out).toBeTruthy();
  });
});
