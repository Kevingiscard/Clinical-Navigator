import { describe, expect, it } from "vitest";
import { modules } from "../../../shared/clinicalModules";
import { scenarios } from "../../../shared/clinicalContent";
import { MODULE_COUNT, SCENARIO_COUNT } from "./contentCounts";

describe("contentCounts", () => {
  it("correspond aux données réelles", () => {
    expect(MODULE_COUNT).toBe(modules.length);
    expect(SCENARIO_COUNT).toBe(scenarios.length);
  });
});
