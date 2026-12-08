import "@mantine/core/styles.css";
import "./app.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider, createTheme } from "@mantine/core";
import { registerSW } from "virtual:pwa-register";
import App from "./App";
import { unlockSpeechOnFirstTouch } from "./lib/speech";
import { requestPersistence } from "./engine/store";

registerSW({ immediate: true }); // caches the app so it keeps working offline; updates apply on the next launch
requestPersistence();

unlockSpeechOnFirstTouch();

const theme = createTheme({ primaryColor: "indigo", defaultRadius: "md" });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <App />
    </MantineProvider>
  </StrictMode>,
);
