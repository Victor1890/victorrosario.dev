import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const modules = ["editorial", "stats", "profile", "utilities"];

// Layout rules: see docs/adr/0001-routes-compose-independent-modules.md
const restrict = (files, regex, message) => ({
  files: [files],
  rules: {
    "no-restricted-imports": ["error", { patterns: [{ regex, message }] }],
  },
});

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      "react/no-unescaped-entities": "off",
      "@next/next/no-img-element": "off",
      // Template code reads browser-only values after mount.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  ...modules.map((name) => {
    const others = modules.filter((other) => other !== name).join("|");
    return restrict(
      `src/modules/${name}/**`,
      `^(@/modules/|(\\.\\./)+(modules/)?)(${others})(/|$)`,
      "A module never imports another module. Combine them in src/app.",
    );
  }),
  restrict(
    "src/{shared,content}/**",
    "^(@/|(\\.\\./)+)modules(/|$)",
    "shared and content never import a module.",
  ),
  restrict(
    "src/app/**",
    "^@/modules/[^/]+/(?!server$)",
    "Import a module through its index.ts or server.ts.",
  ),
  globalIgnores([".next/**", ".next-dev/**", ".agents/**", ".claude/**", "out/**", "build/**", "public/**", "next-env.d.ts"]),
]);
