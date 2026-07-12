// @ts-check
const tseslint = require("typescript-eslint");
const expoConfig = require("eslint-config-expo/flat");

module.exports = tseslint.config(
  {
    ignores: ["**/dist/**", "**/.expo/**", "**/node_modules/**"],
  },
  ...tseslint.configs.recommended,
  {
    files: ["services/**/*.ts", "packages/**/*.ts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
  {
    files: ["apps/mobile/**/*.{ts,tsx}"],
    extends: expoConfig,
  }
);
