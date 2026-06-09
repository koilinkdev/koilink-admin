import { createRoot } from "react-dom/client";
import App from "@app/App";
import { installFetchTelemetry } from "@services/fetchTelemetry";
import { initializeTelemetry } from "@services/telemetry";
import "@styles/index.css";

export function bootstrapApp() {
  const rootElement = document.getElementById("root");

  if (!rootElement) {
    throw new Error("Root element with id 'root' was not found.");
  }

  initializeTelemetry();
  installFetchTelemetry();

  createRoot(rootElement).render(<App />);
}
