type TelemetryProvider = "none" | "posthog" | "sentry" | "otlp";
type ErrorSource = "render" | "route" | "api" | "unhandled";

interface TelemetryEvent {
  source: ErrorSource;
  message: string;
  name?: string;
  stack?: string;
  pathname?: string;
  method?: string;
  status?: number;
  statusText?: string;
  url?: string;
  context?: Record<string, unknown>;
  timestamp: string;
}

interface SerializedError {
  name?: string;
  message: string;
  stack?: string;
}

interface ApiFailureEvent {
  method: string;
  url: string;
  status?: number;
  statusText?: string;
  error?: unknown;
  context?: Record<string, unknown>;
}

let telemetryInitialized = false;

const TELEMETRY_PROVIDER = readProvider();
const APP_ENV = import.meta.env.MODE;
const APP_NAME = import.meta.env.VITE_APP_NAME ?? "mimic-ai-web";
const SESSION_ID = createSessionId();

function readProvider(): TelemetryProvider {
  const value = (import.meta.env.VITE_TELEMETRY_PROVIDER ?? "none")
    .toString()
    .toLowerCase();

  if (value === "posthog" || value === "sentry" || value === "otlp") {
    return value;
  }

  return "none";
}

function createSessionId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function serializeError(error: unknown): SerializedError {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  if (typeof error === "string") {
    return { message: error };
  }

  return { message: "Unknown error" };
}

function sanitizeContext(context?: Record<string, unknown>) {
  if (!context) {
    return undefined;
  }

  try {
    return JSON.parse(JSON.stringify(context)) as Record<string, unknown>;
  } catch {
    return { note: "Context serialization failed" };
  }
}

function postJson(url: string, payload: unknown, headers?: Record<string, string>) {
  const body = JSON.stringify(payload);

  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    const beaconBody = new Blob([body], { type: "application/json" });
    const accepted = navigator.sendBeacon(url, beaconBody);
    if (accepted) {
      return;
    }
  }

  void fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(headers ?? {}),
    },
    body,
    keepalive: true,
  }).catch(() => undefined);
}

function toOtlpLogRecord(event: TelemetryEvent) {
  const attributes = [
    { key: "app.name", value: { stringValue: APP_NAME } },
    { key: "app.environment", value: { stringValue: APP_ENV } },
    { key: "telemetry.source", value: { stringValue: event.source } },
    { key: "session.id", value: { stringValue: SESSION_ID } },
  ];

  if (event.pathname) {
    attributes.push({ key: "path.name", value: { stringValue: event.pathname } });
  }

  if (event.url) {
    attributes.push({ key: "http.url", value: { stringValue: event.url } });
  }

  if (event.method) {
    attributes.push({ key: "http.method", value: { stringValue: event.method } });
  }

  if (typeof event.status === "number") {
    attributes.push({
      key: "http.status_code",
      value: { stringValue: String(event.status) },
    });
  }

  return {
    timeUnixNano: `${Date.now()}000000`,
    severityText: "ERROR",
    body: { stringValue: event.message },
    attributes,
  };
}

function reportPosthog(event: TelemetryEvent) {
  const apiKey = import.meta.env.VITE_POSTHOG_KEY;
  if (!apiKey) {
    return;
  }

  const host = (import.meta.env.VITE_POSTHOG_HOST ?? "https://app.posthog.com").replace(
    /\/$/,
    ""
  );

  postJson(`${host}/capture/`, {
    api_key: apiKey,
    event: "frontend_error",
    distinct_id: SESSION_ID,
    properties: {
      app: APP_NAME,
      env: APP_ENV,
      ...event,
    },
    timestamp: event.timestamp,
  });
}

function reportSentryTunnel(event: TelemetryEvent) {
  const tunnelUrl = import.meta.env.VITE_SENTRY_TUNNEL_URL;
  if (!tunnelUrl) {
    return;
  }

  postJson(tunnelUrl, {
    app: APP_NAME,
    env: APP_ENV,
    sessionId: SESSION_ID,
    level: "error",
    ...event,
  });
}

function reportOtlp(event: TelemetryEvent) {
  const logsEndpoint = import.meta.env.VITE_OTEL_LOGS_ENDPOINT;
  if (!logsEndpoint) {
    return;
  }

  postJson(logsEndpoint, {
    resourceLogs: [
      {
        resource: {
          attributes: [
            { key: "service.name", value: { stringValue: APP_NAME } },
            { key: "deployment.environment", value: { stringValue: APP_ENV } },
          ],
        },
        scopeLogs: [
          {
            scope: { name: "frontend.telemetry", version: "1.0.0" },
            logRecords: [toOtlpLogRecord(event)],
          },
        ],
      },
    ],
  });
}

function dispatchTelemetry(event: TelemetryEvent) {
  if (TELEMETRY_PROVIDER === "none") {
    return;
  }

  if (TELEMETRY_PROVIDER === "posthog") {
    reportPosthog(event);
    return;
  }

  if (TELEMETRY_PROVIDER === "sentry") {
    reportSentryTunnel(event);
    return;
  }

  reportOtlp(event);
}

export function captureException(
  error: unknown,
  source: ErrorSource,
  context?: Record<string, unknown>
) {
  const normalized = serializeError(error);

  dispatchTelemetry({
    source,
    name: normalized.name,
    message: normalized.message,
    stack: normalized.stack,
    pathname: typeof window !== "undefined" ? window.location.pathname : undefined,
    context: sanitizeContext(context),
    timestamp: new Date().toISOString(),
  });
}

export function captureRouteError(error: unknown, pathname?: string) {
  const normalized = serializeError(error);

  dispatchTelemetry({
    source: "route",
    name: normalized.name,
    message: normalized.message,
    stack: normalized.stack,
    pathname: pathname ?? (typeof window !== "undefined" ? window.location.pathname : undefined),
    timestamp: new Date().toISOString(),
  });
}

export function captureApiFailure(event: ApiFailureEvent) {
  const normalized = serializeError(event.error);

  dispatchTelemetry({
    source: "api",
    name: normalized.name,
    message:
      event.status === undefined
        ? normalized.message
        : `API request failed with ${event.status} ${event.statusText ?? ""}`.trim(),
    stack: normalized.stack,
    pathname: typeof window !== "undefined" ? window.location.pathname : undefined,
    method: event.method,
    url: event.url,
    status: event.status,
    statusText: event.statusText,
    context: sanitizeContext(event.context),
    timestamp: new Date().toISOString(),
  });
}

export function initializeTelemetry() {
  if (telemetryInitialized || typeof window === "undefined") {
    return;
  }

  telemetryInitialized = true;

  window.addEventListener("error", (event) => {
    captureException(event.error ?? event.message, "unhandled");
  });

  window.addEventListener("unhandledrejection", (event) => {
    captureException(event.reason, "unhandled");
  });
}
