import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// base "./" keeps every asset path relative, so the build works on GitHub Pages
// under any repository name and also when opened from a local static server.
// shown in Settings, so it is easy to tell whether a device runs the latest build
const version = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";

export default defineConfig({
  base: "./",
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [
    react(),
    VitePWA({
      // A new version takes over as soon as it is downloaded and the page reloads once. Sessions are
      // saved after every step, so a reload lands on "Continue where you stopped".
      registerType: "autoUpdate",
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
