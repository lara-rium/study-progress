import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// eslint-disable-next-line perfectionist/sort-arrays -- Vite plugin order is semantic.
export default defineConfig({ plugins: [react(), cloudflare()] });
