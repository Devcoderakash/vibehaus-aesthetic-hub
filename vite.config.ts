import { defineConfig } from "@tanstack/vite-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  nitro: true
});
