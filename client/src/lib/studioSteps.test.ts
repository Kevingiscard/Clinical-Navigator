import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STUDIO_STEPS_EN, STUDIO_STEPS_FR } from "./studioSteps";

const rows = (file: string) => {
  const src = readFileSync(new URL(file, import.meta.url), "utf8");
  const block = src.slice(src.indexOf("const steps = ["), src.indexOf("] as const;"));
  return [...block.matchAll(/\["([^"]+)", "([^"]+)", "([^"]+)"\]/g)].map(m => [m[1], m[2], m[3]]);
};

describe("studioSteps", () => {
  it("reste identique aux 13 étapes de l'atelier FR", () => {
    expect(rows("../pages/TrialDesignStudio.tsx")).toEqual(STUDIO_STEPS_FR.map(s => [...s]));
    expect(STUDIO_STEPS_FR.length).toBe(13);
  });
  it("reste identique aux 13 étapes de l'atelier EN", () => {
    expect(rows("../pages/en/TrialDesignStudioEn.tsx")).toEqual(STUDIO_STEPS_EN.map(s => [...s]));
  });
});
