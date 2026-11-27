import postcssGlobalData from "@csstools/postcss-global-data";
import react from "@vitejs/plugin-react";
import postcssCustomMedia from "postcss-custom-media";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [
        postcssGlobalData({ files: ["./src/styles/breakpoints.css"] }),
        postcssCustomMedia(),
      ],
    },
  },
});
