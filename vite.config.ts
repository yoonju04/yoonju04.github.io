import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages project sites need base: "/<repo-name>/".
// Vercel and a user site (username.github.io) keep base as "/".
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: { main: "index.html", academic: "academic/index.html" },
    },
  },
  server: {
    host: "0.0.0.0",
    port: 4731,
    strictPort: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 4731,
    strictPort: true,
  },
});
