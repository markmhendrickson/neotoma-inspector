import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ["react", "react-dom", "react-router", "react-router-dom"],
    alias: {
      // Point @ to inspector/src so all @/hooks, @/lib, @/api, @/components resolve
      // to the complete, working source tree. Tests mock what they don't need.
      "@": path.resolve(__dirname, "../inspector/src"),
      // Unify React instance: force all packages to use root node_modules
      react: path.resolve(__dirname, "../node_modules/react"),
      "react-dom": path.resolve(__dirname, "../node_modules/react-dom"),
      "react-router": path.resolve(__dirname, "../node_modules/react-router"),
      "react-router-dom": path.resolve(__dirname, "../node_modules/react-router-dom"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["../vitest.setup.ts"],
    include: ["src/**/*.test.tsx", "src/**/*.test.ts", "src/**/*.spec.tsx", "src/**/*.spec.ts"],
    server: {
      deps: {
        inline: ["react-router", "react-router-dom"],
      },
    },
  },
});
