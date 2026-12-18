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
        id: "f95c6a8c-14a9-43ac-8703-dcafac4b2f61",
        name: "study-progress",
      }),
      GOOGLE_CLIENT_ID: bindings.secret(),
      GOOGLE_CLIENT_SECRET: bindings.secret(),
    },
    name: "study-progress",
    observability: { enabled: true, traces: { enabled: true } },
  },
});
