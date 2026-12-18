import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 1000,
  },
  // eslint-disable-next-line perfectionist/sort-arrays
  plugins: [react(), cloudflare()],
});
