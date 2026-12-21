import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
  },
  build: {
    // three.js is lazy-loaded (only fetched when a 3D scene nears the viewport), so its chunk is large by design.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("firebase") || id.includes("@firebase")) return "vendor-firebase";
          if (id.includes("three") || id.includes("@react-three")) return "vendor-three";
          if (id.includes("framer-motion") || id.includes("gsap") || id.includes("lenis")) return "vendor-motion";
          if (id.includes("lucide-react") || id.includes("react-icons")) return "vendor-icons";
          if (
            id.includes("react-dom") ||
            id.includes("react-router") ||
            id.includes("react-helmet-async") ||
            /[\\/]react[\\/]/.test(id)
          ) {
            return "vendor-react";
          }
        },
      },
    },
  },
});
