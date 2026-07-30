export type AuthRole = "investor" | "company" | "broker" | "admin";

export type AuthSession = {
  user: {
    id: string;
    email?: string;
    phone?: string;
    role: AuthRole;
  };
  tokens: {
    access: string;
    refresh?: string;
  };
};

export type ApiEnvelope<T> = {
  success?: boolean;
  data?: T;
  error?: string;
  message?: string;
};

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const AUTH_SESSION_KEY = "koilink.admin.session";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:4000/api/v1";

export function saveAuthSession(session: AuthSession) {
  window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

export function getAuthSession(): AuthSession | null {
  const raw = window.localStorage.getItem(AUTH_SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function clearAuthSession() {
  window.localStorage.removeItem(AUTH_SESSION_KEY);
}

export function getAccessToken() {
  return getAuthSession()?.tokens.access ?? null;
}

function extractErrorMessage(data: Record<string, unknown> | null) {
  if (typeof data?.error === "string" && data.error) return data.error;
  if (typeof data?.message === "string" && data.message) return data.message;
  return "Request failed";
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  token?: string | null;
  expectEnvelope?: boolean;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const url = new URL(`${API_BASE_URL}${path}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function request<T>(path: string, options: RequestOptions = {}) {
  const response = await fetch(buildUrl(path, options.query), {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const data = (await response.json().catch(() => null)) as
    | ApiEnvelope<T>
    | Record<string, unknown>
    | null;

  if (!response.ok) {
    throw new ApiError(response.status, extractErrorMessage(data as Record<string, unknown> | null), data);
  }

  if (options.expectEnvelope === false) return (data ?? {}) as T;

  const envelope = data as ApiEnvelope<T> | null;
  return (envelope?.data ?? data ?? {}) as T;
}

export async function loginAdmin(payload: { identifier: string; password: string }) {
  const session = await request<AuthSession>("/auth/login", {
    method: "POST",
    body: payload,
    expectEnvelope: false,
  });

  if (session.user.role !== "admin") {
    throw new ApiError(403, "This account is not an admin account");
  }

  saveAuthSession(session);
  return session;
}

export async function adminRequest<T>(path: string, options: Omit<RequestOptions, "token"> = {}) {
  const token = getAccessToken();
  if (!token) throw new ApiError(401, "Unauthorized");
  return request<T>(path, { ...options, token });
}

export type Pagination = {
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
};

export type AdminUser = {
  _id: string;
  email?: string;
  phone?: string;
  role: AuthRole;
  isActive: boolean;
  isBlocked: boolean;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  subscriptionTier: "free" | "basic" | "premium" | "enterprise";
  isPremium?: boolean;
  swipeLimit?: number;
  createdAt?: string;
  lastLoginAt?: string;
  profile?: {
    firstName?: string;
    lastName?: string;
    displayName?: string;
    profilePhoto?: string;
    completionPercentage?: number;
    roleType?: AuthRole;
    isVerified?: boolean;
    country?: string;
    state?: string;
    city?: string;
    bio?: string;
    keyData?: string;
    companyProfile?: Record<string, unknown>;
    investorProfile?: Record<string, unknown>;
    brokerProfile?: Record<string, unknown>;
  } | null;
  subscription?: Record<string, unknown> | null;
};

export type AdminMatch = {
  _id: string;
  userId1: AdminUser | string;
  userId2: AdminUser | string;
  status: "active" | "unmatched" | "blocked" | "expired";
  matchScore?: number;
  matchedAt?: string;
};

export type VerificationRequest = {
  _id: string;
  userId: AdminUser | string;
  reviewerId?: AdminUser | string;
  type?: string;
  status: "pending" | "approved" | "rejected";
  reason?: string;
  createdAt?: string;
  reviewedAt?: string;
  documents?: unknown[];
  payload?: Record<string, unknown>;
};

export type ContentItem = {
  _id: string;
  slug: string;
  title: string;
  body: string;
  segments: Array<AuthRole | "all">;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type PlanFeatures = {
  swipeLimit: number;
  unlimitedSwipes: boolean;
  /** Per day. 0 disables Super Swipes for the tier, -1 means unlimited. */
  superLikesPerDay: number;
  rewindEnabled: boolean;
  seeWhoLikesYou: boolean;
  priorityMatching: boolean;
  verifiedBadge: boolean;
  advancedFilters: boolean;
  analyticsAccess: boolean;
  dedicatedSupport: boolean;
  customFeatures?: string[];
};

export type PlanLimits = {
  dailySwipes: number;
  monthlyMatches: number;
  messageCharacterLimit: number;
};

export type PlanItem = {
  _id: string;
  name: string;
  displayName: string;
  stripePriceId: string;
  tier: "free" | "basic" | "premium" | "enterprise";
  price: number;
  currency: string;
  interval: "month" | "year";
  isActive: boolean;
  displayOrder?: number;
  subscriberCount?: number;
  features?: Partial<PlanFeatures>;
  limits?: Partial<PlanLimits>;
  description?: string;
  benefits?: string[];
};

export type SystemAlert = {
  _id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "error" | "success";
  priority: "low" | "normal" | "high";
  targetRole: AuthRole | "all";
  targetTier: "free" | "basic" | "premium" | "enterprise" | "all";
  isActive: boolean;
  dismissible: boolean;
  createdAt?: string;
};

export const adminApi = {
  dashboard: () => adminRequest<any>("/admin/analytics/dashboard"),
  userAnalytics: () => adminRequest<any>("/admin/analytics/users"),
  matchAnalytics: () => adminRequest<any>("/admin/analytics/matches"),
  subscriptionAnalytics: () => adminRequest<any>("/admin/analytics/subscriptions"),
  engagementAnalytics: () => adminRequest<any>("/admin/analytics/engagement"),
  users: (query?: Record<string, string | number | boolean | undefined>) =>
    adminRequest<{ users: AdminUser[]; pagination: Pagination }>("/admin/users", { query }),
  userStats: () => adminRequest<any>("/admin/users/stats"),
  userDetails: (id: string) => adminRequest<any>(`/admin/users/${id}`),
  updateUser: (id: string, body: Partial<AdminUser>) =>
    adminRequest<{ user: AdminUser }>(`/admin/users/${id}`, { method: "PATCH", body }),
  blockUser: (id: string) => adminRequest<any>(`/admin/users/${id}/block`, { method: "POST" }),
  unblockUser: (id: string) => adminRequest<any>(`/admin/users/${id}/unblock`, { method: "POST" }),
  deactivateUser: (id: string) => adminRequest<any>(`/admin/users/${id}`, { method: "DELETE" }),
  matches: (query?: Record<string, string | number | boolean | undefined>) =>
    adminRequest<{ matches: AdminMatch[]; pagination: Pagination }>("/admin/matches", { query }),
  matchStats: () => adminRequest<any>("/admin/matches/stats"),
  updateMatch: (id: string, body: Partial<AdminMatch>) =>
    adminRequest<{ match: AdminMatch }>(`/admin/matches/${id}`, { method: "PATCH", body }),
  deleteMatch: (id: string) => adminRequest<any>(`/admin/matches/${id}`, { method: "DELETE" }),
  verifications: (query?: Record<string, string | number | boolean | undefined>) =>
    adminRequest<{ requests: VerificationRequest[]; pagination: Pagination }>("/admin/verifications", { query }),
  verificationStats: () => adminRequest<any>("/admin/verifications/stats"),
  reviewVerification: (id: string, status: "approved" | "rejected", reason?: string) =>
    adminRequest<any>(`/admin/verifications/${id}/review`, { method: "POST", body: { status, reason } }),
  content: (query?: Record<string, string | number | boolean | undefined>) =>
    adminRequest<{ items: ContentItem[]; pagination: Pagination }>("/admin/content", { query }),
  contentStats: () => adminRequest<any>("/admin/content/stats"),
  toggleContent: (idOrSlug: string, published: boolean) =>
    adminRequest<any>(`/admin/content/${idOrSlug}/publish`, { method: "POST", body: { published } }),
  saveContent: (body: Partial<ContentItem>) =>
    body._id
      ? adminRequest<any>(`/admin/content/${body._id}`, { method: "PATCH", body })
      : adminRequest<any>("/admin/content", { method: "POST", body }),
  plans: (query?: Record<string, string | number | boolean | undefined>) =>
    adminRequest<{ plans: PlanItem[] }>("/admin/plans", { query }),
  planStats: () => adminRequest<any>("/admin/plans/stats"),
  togglePlan: (id: string, isActive: boolean) =>
    adminRequest<any>(`/admin/plans/${id}/toggle-status`, { method: "POST", body: { isActive } }),
  planDetails: (id: string) => adminRequest<{ plan: PlanItem }>(`/admin/plans/${id}`),
  savePlan: (body: Partial<PlanItem>) =>
    body._id
      ? adminRequest<{ plan: PlanItem }>(`/admin/plans/${body._id}`, { method: "PATCH", body })
      : adminRequest<{ plan: PlanItem }>("/admin/plans", { method: "POST", body }),
  deletePlan: (id: string) => adminRequest<any>(`/admin/plans/${id}`, { method: "DELETE" }),
  notificationStats: () => adminRequest<any>("/admin/notifications/stats"),
  broadcastNotification: (body: Record<string, unknown>) =>
    adminRequest<any>("/admin/notifications/broadcast", { method: "POST", body }),
  alerts: (query?: Record<string, string | number | boolean | undefined>) =>
    adminRequest<{ alerts: SystemAlert[]; pagination: Pagination }>("/admin/alerts", { query }),
  saveAlert: (body: Partial<SystemAlert>) =>
    body._id
      ? adminRequest<any>(`/admin/alerts/${body._id}`, { method: "PATCH", body })
      : adminRequest<any>("/admin/alerts", { method: "POST", body }),
  deleteAlert: (id: string) => adminRequest<any>(`/admin/alerts/${id}`, { method: "DELETE" }),
};

export function displayUserName(user?: AdminUser | string | null) {
  if (!user || typeof user === "string") return String(user ?? "Unknown user");
  const profile = user.profile;
  return profile?.displayName || [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") || user.email || user.phone || user._id;
}

export function formatDate(value?: string) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export function formatCurrency(value?: number, currency = "USD") {
  return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(value ?? 0);
}
