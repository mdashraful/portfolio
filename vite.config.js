import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the built site work on any host or sub-folder (GitHub Pages, Netlify, Vercel…)
export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
});
