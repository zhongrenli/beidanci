import { describe, expect, it } from "vitest";
import { getTongtongStarterData } from "@/data/tongtong-starter";
import { getYangyangStarterData } from "@/data/yangyang-starter";

describe("starter vocabulary data", () => {
  it("keeps Yangyang starter levels at 10 words", () => {
    const levels = getYangyangStarterData().flatMap((theme) => theme.levels);

    expect(levels.length).toBeGreaterThan(0);
    for (const level of levels) {
      expect(level.items).toHaveLength(10);
    }
  });

  it("keeps Tongtong starter levels at 6 words", () => {
    const levels = getTongtongStarterData().flatMap((theme) => theme.levels);

    expect(levels.length).toBeGreaterThan(0);
    for (const level of levels) {
      expect(level.items).toHaveLength(6);
    }
  });

  it("requires English, Chinese, and valid route values for every item", () => {
    const themes = [...getYangyangStarterData(), ...getTongtongStarterData()];
    const items = themes.flatMap((theme) => theme.levels.flatMap((level) => level.items));

    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.english.trim().length).toBeGreaterThan(0);
      expect(item.chinese.trim().length).toBeGreaterThan(0);
      expect(["YANGYANG", "TONGTONG"]).toContain(item.route);
    }
  });
});
