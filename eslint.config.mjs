import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import jsxA11y from "eslint-plugin-jsx-a11y";

const modules = ["editorial", "stats", "profile", "utilities"];

// Layout rules: see docs/adr/0001-routes-compose-independent-modules.md
const restrict = (files, regex, message, ignores = []) => ({
  files: [files],
  ignores,
  rules: {
    "no-restricted-imports": ["error", { patterns: [{ regex, message }] }],
  },
});

export default defineConfig([
  ...nextVitals,
  // eslint-config-next already registers the plugin, so add only its rules.
  { rules: jsxA11y.flatConfigs.recommended.rules },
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
  // Everything else, such as src/app, sees only a module's two entry points.
  restrict(
    "src/**",
    "^(@/|\\.{1,2}/(.*/)?)modules/[^/]+/(?!server$)",
    "Import a module through its index.ts or server.ts.",
    ["src/{modules,shared,content}/**"],
  ),
  globalIgnores([".next/**", ".next-dev/**", ".agents/**", ".claude/**", "out/**", "build/**", "public/**", "next-env.d.ts"]),
]);
