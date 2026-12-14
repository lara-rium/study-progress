import react from "@eslint-react/eslint-plugin";
import javascript from "@eslint/js";
import json from "@eslint/json";
import html from "@html-eslint/eslint-plugin";
import jsxAccessibility from "eslint-plugin-jsx-a11y-x";
import packageJson from "eslint-plugin-package-json";
import perfectionist from "eslint-plugin-perfectionist";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import regularExpression from "eslint-plugin-regexp";
import sonarjs from "eslint-plugin-sonarjs";
import unicorn from "eslint-plugin-unicorn";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

function enableAllPresetRules(preset) {
  return Object.fromEntries(
    Object.keys(preset.rules).map((ruleName) => [ruleName, "warn"]),
  );
}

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

/* eslint-disable perfectionist/sort-arrays -- Flat config layer order and ESLint rule option tuples are semantic. */
export default defineConfig([
  globalIgnores([
    ".agents",
    ".cloudflare",
    ".idea",
    "dist",
    "package-lock.json",
  ]),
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
      ...enableAllRules("sonarjs", sonarjs, {
        "sonarjs/arrow-function-convention": [
          "warn",
          { requireParameterParentheses: true },
        ],
        "sonarjs/file-header": "off",
        "sonarjs/no-empty-test-file": "off",
        "sonarjs/shorthand-property-grouping": "off",
      }),
      "func-style": ["error", "declaration"],
      "max-lines-per-function": "off",
      "no-magic-numbers": "off",
      "no-ternary": "off",
      "no-use-before-define": ["warn", { functions: false }],
      "one-var": "off",
      "sort-imports": "off",
      "unicorn/consistent-arrow-return-style": "off",
      "unicorn/no-null": "off",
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
    rules: {
      ...enableAllPresetRules(unicorn.configs["recommended-html"]),
      "html/indent": ["warn", 2],
      "html/no-extra-spacing-tags": ["warn", { enforceBeforeSelfClose: true }],
      "html/require-closing-tags": ["warn", { selfClosing: "always" }],
    },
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
    rules: {
      ...enableAllRules("package-json", packageJson),
      "package-json/require-attribution": "off",
      "package-json/require-author": "off",
      "package-json/require-bin": "off",
      "package-json/require-browser": "off",
      "package-json/require-bugs": "off",
      "package-json/require-bundleDependencies": "off",
      "package-json/require-config": "off",
      "package-json/require-contributors": "off",
      "package-json/require-cpu": "off",
      "package-json/require-description": "off",
      "package-json/require-directories": "off",
      "package-json/require-exports": "off",
      "package-json/require-files": "off",
      "package-json/require-funding": "off",
      "package-json/require-gypfile": "off",
      "package-json/require-homepage": "off",
      "package-json/require-keywords": "off",
      "package-json/require-libc": "off",
      "package-json/require-license": "off",
      "package-json/require-main": "off",
      "package-json/require-man": "off",
      "package-json/require-module": "off",
      "package-json/require-optionalDependencies": "off",
      "package-json/require-os": "off",
      "package-json/require-packageManager": "off",
      "package-json/require-peerDependencies": "off",
      "package-json/require-peerDependenciesMeta": "off",
      "package-json/require-publishConfig": "off",
      "package-json/require-repository": "off",
      "package-json/require-sideEffects": "off",
      "package-json/require-types": "off",
      "package-json/require-version": "off",
    },
  },
]);
