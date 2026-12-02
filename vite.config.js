import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
export default defineConfig({
  // Absolute base keeps history-mode deep links working. Override for
  // repository deployments with `npm run build:gh`.
  base: "/",
  plugins: [vue()],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    manifest: true,
  },
});
