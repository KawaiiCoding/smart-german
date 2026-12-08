import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// base "./" keeps every asset path relative, so the build works on GitHub Pages
// under any repository name and also when opened from a local static server.
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    VitePWA({
      // "prompt": a new version waits until the app is next opened, so an update never reloads a lesson in progress
      registerType: "prompt",
      manifest: {
        name: "Deutsch OS",
        short_name: "Deutsch OS",
        description: "30-day spoken German course for the Einbürgerung conversation",
        display: "standalone",
        start_url: ".",
        background_color: "#ffffff",
        theme_color: "#1c1b19",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
        ],
      },
      workbox: { globPatterns: ["**/*.{js,css,html,svg,png,woff2}"] },
    }),
  ],
  test: { environment: "node" },
});
