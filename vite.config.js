import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: "build" },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3's Sass uses syntax that Dart Sass now warns about
        // (hundreds of lines per build). Hide warnings from node_modules and
        // these known deprecations; anything else in our own styles still shows.
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
      },
    },
  },
});
