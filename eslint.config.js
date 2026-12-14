import react from "@eslint-react/eslint-plugin";
import javascript from "@eslint/js";
import json from "@eslint/json";
import html from "@html-eslint/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import jsxAccessibility from "eslint-plugin-jsx-a11y-x";
import packageJson from "eslint-plugin-package-json";
import perfectionist from "eslint-plugin-perfectionist";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import regularExpression from "eslint-plugin-regexp";
import sonarjs from "eslint-plugin-sonarjs";
import unicorn from "eslint-plugin-unicorn";
import globals from "globals";

function enableAllRules(pluginName, plugin, customRules = {}) {
  return {
    ...Object.fromEntries(
      Object.entries(plugin.rules)
        .filter(([, ruleDefinition]) => !ruleDefinition.meta?.deprecated)
        .map(([ruleName]) => [`${pluginName}/${ruleName}`, "warn"]),
    ),
    ...customRules,
  };
}

function enableAllPresetRules(preset, customRules = {}) {
  return {
    ...Object.fromEntries(
      Object.keys(preset.rules).map((ruleName) => [ruleName, "warn"]),
    ),
    ...customRules,
  };
}

export default defineConfig([
  globalIgnores([".agents", ".cloudflare", ".idea", "dist", "package-lock.json"]),
  {
    linterOptions: {
      reportUnusedDisableDirectives: "warn",
      reportUnusedInlineConfigs: "warn",
    },
  },
  {
    extends: [
      javascript.configs.all,
      react.configs.all,
      reactRefresh.configs.vite,
      regularExpression.configs["flat/all"],
      unicorn.configs.all,
    ],
    files: ["**/*.{js,jsx,ts}"],
    plugins: {
      "jsx-a11y-x": jsxAccessibility,
      perfectionist,
      "react-hooks": reactHooks,
      sonarjs,
    },
    rules: {
      ...enableAllRules("jsx-a11y-x", jsxAccessibility),
      ...enableAllRules("perfectionist", perfectionist, {
        "perfectionist/sort-arrays": ["warn", { useConfigurationIf: {} }],
        "perfectionist/sort-constructor-parameters": [
          "warn",
          { useConfigurationIf: {} },
        ],
      }),
      ...enableAllRules("react-hooks", reactHooks),
      ...enableAllRules("sonarjs", sonarjs),
      "no-magic-numbers": "off",
    },
  },
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: { globals: globals.browser },
  },
  {
    extends: [html.configs.all],
    files: ["**/*.html"],
    language: "html/html",
    plugins: { html, unicorn },
    rules: enableAllPresetRules(unicorn.configs["recommended-html"]),
  },
  {
    files: ["**/*.json"],
    ignores: ["**/package.json"],
    language: "json/json",
    plugins: { json, unicorn },
    rules: {
      ...enableAllRules("json", json),
      ...enableAllPresetRules(unicorn.configs["recommended-json"]),
    },
  },
  {
    files: ["**/package.json"],
    languageOptions: packageJson.configs.recommended.languageOptions,
    plugins: { "package-json": packageJson },
    rules: enableAllRules("package-json", packageJson),
  },
]);
