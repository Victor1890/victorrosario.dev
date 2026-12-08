import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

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
  globalIgnores([".next/**", ".next-dev/**", ".agents/**", ".claude/**", "out/**", "build/**", "public/**", "next-env.d.ts"]),
]);
