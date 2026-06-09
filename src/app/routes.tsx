import { Suspense, lazy, type ComponentType } from "react";
import { createBrowserRouter } from "react-router";
import { RouteErrorBoundary } from "@app/RouteErrorBoundary";

const LayoutPage = lazy(async () => ({
  default: (await import("@components/layout/Layout")).Layout,
}));
const SignInPage = lazy(async () => ({
  default: (await import("@features/auth/pages/SignIn")).SignIn,
}));
const DashboardPage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/Dashboard")).Dashboard,
}));
const AnalyticsPage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/Analytics")).Analytics,
}));
const NotificationsPage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/Notifications")).Notifications,
}));
const RevenuePage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/Revenue")).Revenue,
}));
const MatchesPage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/Matches")).Matches,
}));
const VerificationsPage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/Verifications")).Verifications,
}));
const ContentManagementPage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/ContentManagement")).ContentManagement,
}));
const PlanManagementPage = lazy(async () => ({
  default: (await import("@features/dashboard/pages/PlanManagement")).PlanManagement,
}));
const UserListPage = lazy(async () => ({
  default: (await import("@features/users/pages/UserList")).UserList,
}));
const UserDetailPage = lazy(async () => ({
  default: (await import("@features/users/pages/UserDetail")).UserDetail,
}));
const Error401Page = lazy(async () => ({
  default: (await import("@features/errors/pages/Error401")).Error401,
}));
const Error403Page = lazy(async () => ({
  default: (await import("@features/errors/pages/Error403")).Error403,
}));
const Error404Page = lazy(async () => ({
  default: (await import("@features/errors/pages/Error404")).Error404,
}));
const Error500Page = lazy(async () => ({
  default: (await import("@features/errors/pages/Error500")).Error500,
}));
const Error503Page = lazy(async () => ({
  default: (await import("@features/errors/pages/Error503")).Error503,
}));

function RouteFallback() {
  return (
    <div className="flex min-h-[240px] items-center justify-center text-sm text-muted-foreground">
      Loading page...
    </div>
  );
}

function withSuspense(PageComponent: ComponentType) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <PageComponent />
    </Suspense>
  );
}

const routeErrorElement = <RouteErrorBoundary />;

export const router = createBrowserRouter([
  {
    path: "/signin",
    element: withSuspense(SignInPage),
    errorElement: routeErrorElement,
  },
  {
    path: "/error/401",
    element: withSuspense(Error401Page),
    errorElement: routeErrorElement,
  },
  {
    path: "/error/403",
    element: withSuspense(Error403Page),
    errorElement: routeErrorElement,
  },
  {
    path: "/error/404",
    element: withSuspense(Error404Page),
    errorElement: routeErrorElement,
  },
  {
    path: "/error/500",
    element: withSuspense(Error500Page),
    errorElement: routeErrorElement,
  },
  {
    path: "/error/503",
    element: withSuspense(Error503Page),
    errorElement: routeErrorElement,
  },
  {
    path: "/",
    element: withSuspense(LayoutPage),
    errorElement: routeErrorElement,
    children: [
      { index: true, element: withSuspense(DashboardPage) },
      { path: "analytics", element: withSuspense(AnalyticsPage) },
      { path: "notifications", element: withSuspense(NotificationsPage) },
      { path: "revenue", element: withSuspense(RevenuePage) },
      { path: "users", element: withSuspense(UserListPage) },
      { path: "users/:id", element: withSuspense(UserDetailPage) },
      { path: "matches", element: withSuspense(MatchesPage) },
      { path: "verifications", element: withSuspense(VerificationsPage) },
      { path: "content", element: withSuspense(ContentManagementPage) },
      { path: "plans", element: withSuspense(PlanManagementPage) },
      { path: "*", element: withSuspense(Error404Page) },
    ],
  },
]);
