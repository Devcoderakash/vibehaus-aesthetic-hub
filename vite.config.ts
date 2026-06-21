import { defineConfig } from "@tanstack/vite-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  nitro: {
    preset: "cloudflare-pages",
    compatibilityDate: "2026-06-20"
  }
});
