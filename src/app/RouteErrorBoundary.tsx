import { useEffect, useRef } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";
import { captureRouteError } from "@services/telemetry";

export function RouteErrorBoundary() {
  const routeError = useRouteError();
  const hasReportedErrorRef = useRef(false);

  useEffect(() => {
    if (hasReportedErrorRef.current) {
      return;
    }

    hasReportedErrorRef.current = true;
    captureRouteError(routeError, window.location.pathname);
  }, [routeError]);

  if (isRouteErrorResponse(routeError)) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
        <h1 className="text-2xl font-semibold text-foreground">
          {routeError.status} {routeError.statusText}
        </h1>
        <p className="text-sm text-muted-foreground">
          {routeError.data?.message ?? "The page failed to load."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-2xl font-semibold text-foreground">Route error</h1>
      <p className="text-sm text-muted-foreground">
        This route crashed while rendering. The incident has been logged.
      </p>
    </div>
  );
}
