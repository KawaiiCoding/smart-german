import "@mantine/core/styles.css";
import "./app.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider, createTheme } from "@mantine/core";
import { registerSW } from "virtual:pwa-register";
import App from "./App";
import { setSpeechRate, unlockSpeechOnFirstTouch } from "./lib/speech";
import { getState, requestPersistence, subscribe } from "./engine/store";

// Caches the app so it keeps working offline. It also looks for a newer version whenever the app
// comes back to the foreground, because an installed app can stay open in the background for days.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") void registration.update(); });
  },
});
requestPersistence();

unlockSpeechOnFirstTouch();
// the voice follows the speed chosen in Settings, now and whenever it changes
setSpeechRate(getState().speed);
subscribe(() => setSpeechRate(getState().speed));

const theme = createTheme({ primaryColor: "indigo", defaultRadius: "md" });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <App />
    </MantineProvider>
  </StrictMode>,
);
