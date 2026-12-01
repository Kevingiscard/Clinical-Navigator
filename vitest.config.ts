import { defineConfig } from "vitest/config";
import path from "path";

const templateRoot = path.resolve(import.meta.dirname);

export default defineConfig({
  root: templateRoot,
  resolve: {
    alias: {
      "@": path.resolve(templateRoot, "client", "src"),
      "@shared": path.resolve(templateRoot, "shared"),
      "@assets": path.resolve(templateRoot, "attached_assets"),
    },
  },
  test: {
    environment: "node",
    include: ["server/**/*.test.ts", "server/**/*.spec.ts", "client/src/lib/localProgress.test.ts", "client/src/lib/studioSteps.test.ts", "client/src/lib/draftBackup.test.ts", "client/src/lib/contentCounts.test.ts", "client/src/lib/rolesExtra.test.ts", "client/src/lib/glossaryRoles.test.ts", "client/src/lib/workshops.test.ts", "client/src/lib/termBox.test.ts", "client/src/lib/visitCalc.test.ts", "client/src/lib/opsTools.test.ts", "client/src/lib/enrollment.test.ts", "client/src/lib/checklists.test.ts", "client/src/lib/fiches.test.ts", "client/src/lib/extTools.test.ts", "client/src/lib/identifierFilter.test.ts", "client/src/lib/notebook.test.ts", "client/src/lib/en/en.test.ts"],
  },
});
