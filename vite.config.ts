import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base path para GitHub Pages: https://apalpan.github.io/aecode-que-es-la-ia/
export default defineConfig({
  base: "/aecode-que-es-la-ia/",
  plugins: [react()],
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: { react: ["react", "react-dom"] },
      },
    },
  },
});
