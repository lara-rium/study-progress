import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ mode }) => ({
  worker: {
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    compatibilityDate: "2026-12-14",
    domains: ["study.lara.lv"],
    entrypoint: "./src/worker.js",
    env: {
      BETTER_AUTH_SECRET: bindings.secret(),
      BETTER_AUTH_URL: bindings.text(
        mode === "development"
          ? "http://localhost:5173"
          : "https://study.lara.lv",
      ),
      DATABASE: bindings.d1({
        id: "f95c6a8c-14a9-43ac-8703-dcafac4b2f61",
        name: "study-progress",
      }),
      GOOGLE_CLIENT_ID: bindings.text(
        "501806510126-s6mgsjd5qno033lam5kjik572603nld0.apps.googleusercontent.com",
      ),
      GOOGLE_CLIENT_SECRET: bindings.secret(),
    },
    name: "study-progress",
    observability: {
      enabled: true,
      issues: { enabled: true },
      traces: { enabled: true },
    },
    placement: { mode: "smart" },
  },
}));
