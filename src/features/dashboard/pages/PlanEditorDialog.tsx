import { useEffect, useState } from "react";
import { Button } from "@components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@components/ui/select";
import { Switch } from "@components/Switch";
import { useToast } from "@components/ToastProvider";
import { ApiError, PlanFeatures, PlanItem, PlanLimits, adminApi } from "@lib/admin-api";

const INPUT_CLASS = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground";

const DEFAULT_FEATURES: PlanFeatures = {
  swipeLimit: 10,
  unlimitedSwipes: false,
  superLikesPerDay: 0,
  rewindEnabled: false,
  seeWhoLikesYou: false,
  priorityMatching: false,
  verifiedBadge: false,
  advancedFilters: false,
  analyticsAccess: false,
  dedicatedSupport: false,
};

const DEFAULT_LIMITS: PlanLimits = {
  dailySwipes: 10,
  monthlyMatches: 50,
  messageCharacterLimit: 500,
};

const BOOLEAN_FEATURES: Array<{ key: keyof PlanFeatures; label: string }> = [
  { key: "unlimitedSwipes", label: "Unlimited swipes" },
  { key: "rewindEnabled", label: "Rewind enabled" },
  { key: "seeWhoLikesYou", label: "See who swiped right on you" },
  { key: "priorityMatching", label: "Priority matching" },
  { key: "verifiedBadge", label: "Verified badge" },
  { key: "advancedFilters", label: "Advanced filters" },
  { key: "analyticsAccess", label: "Analytics access" },
  { key: "dedicatedSupport", label: "Dedicated support" },
];

type PlanEditorDialogProps = {
  open: boolean;
  plan: PlanItem | null;
  onClose: () => void;
  onSaved: () => void;
};

export function PlanEditorDialog({ open, plan, onClose, onSaved }: PlanEditorDialogProps) {
  const { showToast } = useToast();
  const [form, setForm] = useState<Partial<PlanItem>>({});
  const [features, setFeatures] = useState<PlanFeatures>(DEFAULT_FEATURES);
  const [limits, setLimits] = useState<PlanLimits>(DEFAULT_LIMITS);
  const [benefitsText, setBenefitsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    setError("");
    setForm(
      plan ?? {
        name: "",
        displayName: "",
        stripePriceId: "",
        tier: "basic",
        price: 0,
        currency: "usd",
        interval: "month",
        displayOrder: 0,
        isActive: true,
      },
    );
    // Merged over defaults so every key is present. This matters on save: the API
    // does a $set of the whole features subdocument, so any key omitted from the
    // payload would be wiped from the stored plan.
    setFeatures({ ...DEFAULT_FEATURES, ...(plan?.features ?? {}) });
    setLimits({ ...DEFAULT_LIMITS, ...(plan?.limits ?? {}) });
    setBenefitsText((plan?.benefits ?? []).join("\n"));
  }, [open, plan]);

  const setField = <K extends keyof PlanItem>(key: K, value: PlanItem[K]) =>
    setForm((previous) => ({ ...previous, [key]: value }));

  const save = async () => {
    if (!form.name?.trim() || !form.displayName?.trim() || !form.stripePriceId?.trim()) {
      setError("Name, display name, and Stripe price ID are required.");
      return;
    }

    if (!Number.isInteger(features.superLikesPerDay) || features.superLikesPerDay < -1) {
      setError("Super Swipes per day must be a whole number of -1 or higher.");
      return;
    }

    if ((form.price ?? 0) < 0) {
      setError("Price cannot be negative.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await adminApi.savePlan({
        ...form,
        features,
        limits,
        benefits: benefitsText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
      });

      showToast("success", "Plan saved", `${form.displayName} has been ${plan ? "updated" : "created"}.`);
      onSaved();
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save the plan");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{plan ? `Edit ${plan.displayName || plan.name}` : "Create plan"}</DialogTitle>
          <DialogDescription>
            Feature flags here drive real entitlements, including the daily Super Swipe allowance.
          </DialogDescription>
        </DialogHeader>

        {error ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        ) : null}

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Name (internal)</span>
              <input
                value={form.name ?? ""}
                onChange={(event) => setField("name", event.target.value)}
                className={INPUT_CLASS}
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Display name</span>
              <input
                value={form.displayName ?? ""}
                onChange={(event) => setField("displayName", event.target.value)}
                className={INPUT_CLASS}
              />
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs text-muted-foreground">Description</span>
            <input
              value={form.description ?? ""}
              onChange={(event) => setField("description", event.target.value)}
              className={INPUT_CLASS}
            />
          </label>

          <label className="space-y-1 block">
            <span className="text-xs text-muted-foreground">Stripe price ID</span>
            <input
              value={form.stripePriceId ?? ""}
              onChange={(event) => setField("stripePriceId", event.target.value)}
              className={`${INPUT_CLASS} font-mono`}
            />
          </label>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Tier</span>
              <Select
                value={form.tier ?? "basic"}
                onValueChange={(value) => setField("tier", value as PlanItem["tier"])}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["free", "basic", "premium", "enterprise"].map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Price</span>
              <input
                type="number"
                min={0}
                value={form.price ?? 0}
                onChange={(event) => setField("price", Number(event.target.value))}
                className={INPUT_CLASS}
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Interval</span>
              <Select
                value={form.interval ?? "month"}
                onValueChange={(value) => setField("interval", value as PlanItem["interval"])}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["month", "year"].map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Display order</span>
              <input
                type="number"
                value={form.displayOrder ?? 0}
                onChange={(event) => setField("displayOrder", Number(event.target.value))}
                className={INPUT_CLASS}
              />
            </label>
          </div>

          <div className="rounded-lg border border-border p-3">
            <h3 className="mb-3 text-sm font-semibold">Features</h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1">
                <span className="text-xs text-muted-foreground">Super Swipes per day</span>
                <input
                  type="number"
                  min={-1}
                  step={1}
                  value={features.superLikesPerDay}
                  onChange={(event) =>
                    setFeatures((previous) => ({
                      ...previous,
                      superLikesPerDay: Number(event.target.value),
                    }))
                  }
                  className={INPUT_CLASS}
                />
                <span className="text-xs text-muted-foreground">
                  Per day. 0 disables Super Swipes, -1 = unlimited.
                </span>
              </label>
              <label className="space-y-1">
                <span className="text-xs text-muted-foreground">Swipe limit</span>
                <input
                  type="number"
                  min={-1}
                  step={1}
                  value={features.swipeLimit}
                  onChange={(event) =>
                    setFeatures((previous) => ({ ...previous, swipeLimit: Number(event.target.value) }))
                  }
                  className={INPUT_CLASS}
                />
                <span className="text-xs text-muted-foreground">-1 = unlimited.</span>
              </label>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {BOOLEAN_FEATURES.map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between gap-2 py-1">
                  <span className="text-sm">{label}</span>
                  <Switch
                    checked={Boolean(features[key])}
                    onChange={(checked) =>
                      setFeatures((previous) => ({ ...previous, [key]: checked }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border p-3">
            <h3 className="mb-3 text-sm font-semibold">Limits</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(
                [
                  ["dailySwipes", "Daily swipes"],
                  ["monthlyMatches", "Monthly matches"],
                  ["messageCharacterLimit", "Message characters"],
                ] as Array<[keyof PlanLimits, string]>
              ).map(([key, label]) => (
                <label key={key} className="space-y-1">
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <input
                    type="number"
                    min={-1}
                    step={1}
                    value={limits[key]}
                    onChange={(event) =>
                      setLimits((previous) => ({ ...previous, [key]: Number(event.target.value) }))
                    }
                    className={INPUT_CLASS}
                  />
                </label>
              ))}
            </div>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs text-muted-foreground">Benefits (one per line)</span>
            <textarea
              value={benefitsText}
              onChange={(event) => setBenefitsText(event.target.value)}
              rows={4}
              className={INPUT_CLASS}
            />
          </label>

          <div className="flex items-center justify-between gap-2">
            <span className="text-sm">Active</span>
            <Switch
              checked={form.isActive ?? true}
              onChange={(checked) => setField("isActive", checked)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving ? "Saving…" : "Save plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
