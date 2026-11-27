import { describe, expect, it } from "vitest";
import { formatUptime, uptimeCells } from "./use-session-uptime.hook";

describe("formatUptime", () => {
  it("shows a placeholder until the client has a value", () => {
    expect(formatUptime(null)).toBe("--:--:--");
  });

  it("prints hours, minutes and seconds on two digits", () => {
    expect(formatUptime(0)).toBe("00:00:00");
    expect(formatUptime(133)).toBe("00:02:13");
    expect(formatUptime(3 * 3600 + 5)).toBe("03:00:05");
  });
});

const changed = (text: string, previous: string) =>
  uptimeCells(text, previous)
    .filter((cell) => cell.from !== undefined)
    .map((cell) => `${cell.from}→${cell.char}@${cell.place}`);

describe("uptimeCells", () => {
  it("marks only the digits that changed, with what they replaced", () => {
    expect(changed("00:01:00", "00:00:59")).toEqual(["0→1@4", "5→0@2", "9→0@1"]);
    expect(changed("00:00:07", "00:00:07")).toEqual([]);
  });

  it("rolls every digit out of the placeholder, never the colons", () => {
    expect(changed("00:00:01", "--:--:--")).toHaveLength(6);
  });

  it("keys cells by place from the right, so growing hours keep the other places", () => {
    const cells = uptimeCells("100:00:00", "99:59:59");
    expect(cells.map((cell) => cell.place)).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1]);
    expect(cells[0]).toEqual({ place: 9, char: "1", from: undefined });
    expect(cells[1]).toEqual({ place: 8, char: "0", from: "9" });
  });
});
