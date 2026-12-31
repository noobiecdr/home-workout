

import { defineConfig } from "vite";

export default defineConfig({
  base: "/home-workout/",
  root: "www",
  server: {
    host: "0.0.0.0",
    port: 1421,
    strictPort: true
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true
  }
});
