import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    compatibilityDate: "2026-12-14",
    entrypoint: "./src/worker.js",
    env: {
      BETTER_AUTH_SECRET: bindings.secret(),
      BETTER_AUTH_URL: bindings.secret(),
      DATABASE: bindings.d1({
        id: "00000000-0000-4000-8000-000000000000",
        name: "study-progress",
      }),
      GOOGLE_CLIENT_ID: bindings.secret(),
      GOOGLE_CLIENT_SECRET: bindings.secret(),
    },
    name: "study-progress",
  },
});
