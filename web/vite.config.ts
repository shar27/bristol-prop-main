import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run dev` here, with `npm start` running at the repo root, forwards /admin and /api to it.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: { copyPublicDir: !isSsrBuild },
  server: {
    proxy: {
      "/api": "http://localhost:8080",
      "/admin": "http://localhost:8080",
    },
  },
}));
