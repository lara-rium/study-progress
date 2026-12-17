import { bindings, defineConfig } from "cf/config";

export default defineConfig({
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
      BETTER_AUTH_URL: bindings.secret(),
      DATABASE: bindings.d1({
        id: "940edc2b-791e-40ce-8d7e-908b57734e56",
        name: "study-progress",
      }),
      GOOGLE_CLIENT_ID: bindings.secret(),
      GOOGLE_CLIENT_SECRET: bindings.secret(),
    },
    name: "study-progress",
    observability: { enabled: true, traces: { enabled: true } },
  },
});
