import { captureApiFailure } from "@services/telemetry";

let fetchTelemetryInstalled = false;

function resolveRequestUrl(input: RequestInfo | URL) {
  if (typeof input === "string") {
    return input;
  }

  if (input instanceof URL) {
    return input.toString();
  }

  return input.url;
}

function resolveRequestMethod(input: RequestInfo | URL, init?: RequestInit) {
  if (init?.method) {
    return init.method.toUpperCase();
  }

  if (typeof input !== "string" && !(input instanceof URL)) {
    return input.method.toUpperCase();
  }

  return "GET";
}

export function installFetchTelemetry() {
  if (fetchTelemetryInstalled || typeof window === "undefined") {
    return;
  }

  fetchTelemetryInstalled = true;

  const nativeFetch = window.fetch.bind(window);

  window.fetch = (async (...args: Parameters<typeof fetch>) => {
    const [input, init] = args;
    const method = resolveRequestMethod(input, init);
    const url = resolveRequestUrl(input);

    try {
      const response = await nativeFetch(...args);

      if (!response.ok) {
        captureApiFailure({
          method,
          url,
          status: response.status,
          statusText: response.statusText,
        });
      }

      return response;
    } catch (error) {
      captureApiFailure({
        method,
        url,
        error,
      });
      throw error;
    }
  }) as typeof fetch;
}
