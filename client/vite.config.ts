import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const API = "http://localhost:5000";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          mui: ["@mui/material", "@emotion/react", "@emotion/styled"],
          apollo: ["@apollo/client", "graphql"],
        },
      },
    },
  },
  server: {
    port: 5180, // 5173/5174 are used by another local project on this machine
    // Same-origin in dev so the httpOnly auth cookie just works.
    proxy: {
      "/graphql": API,
      "/uploads": API,
    },
  },
});
