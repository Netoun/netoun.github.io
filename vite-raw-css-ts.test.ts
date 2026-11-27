import { describe, expect, it } from "vitest";
import { rawCssTsFile } from "./vite-raw-css-ts";

const ROOT = "/repo";
const id = (path: string) => `\0raw-css-ts:${path}.txt`;

describe("rawCssTsFile", () => {
  it("names a .css.ts file inside the root", () => {
    expect(rawCssTsFile(id("app/styles/theme.css.ts"), ROOT)).toBe("/repo/app/styles/theme.css.ts");
  });

  it("refuses a path that leaves the root", () => {
    expect(rawCssTsFile(id("../other/x.css.ts"), ROOT)).toBeUndefined();
    expect(rawCssTsFile(id("/etc/x.css.ts"), ROOT)).toBeUndefined();
  });

  it("refuses any file that is not .css.ts", () => {
    expect(rawCssTsFile(id("package.json"), ROOT)).toBeUndefined();
    expect(rawCssTsFile(id("../../etc/hosts"), ROOT)).toBeUndefined();
  });

  it("ignores ids from other plugins", () => {
    expect(rawCssTsFile("/repo/app/styles/theme.css.ts", ROOT)).toBeUndefined();
  });
});
