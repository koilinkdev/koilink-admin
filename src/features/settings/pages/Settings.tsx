import { useState } from "react";
import { Upload, Eye, EyeOff, Lock, MoreVertical, RefreshCw, X, ArrowUp, Download } from "lucide-react";
import { Switch } from "@components/Switch";
import { Radio } from "@components/Radio";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";

const settingsNavItems = [
  { id: "general", label: "General" },
  { id: "notifications", label: "Notifications" },
  { id: "appearance", label: "Appearance" },
  { id: "security", label: "Security" },
  { id: "team-members", label: "Team Members" },
  { id: "billing", label: "Billing" },
];

const timezones = [
  "UTC-12:00 Baker Island",
  "UTC-11:00 Samoa",
  "UTC-10:00 Hawaii",
  "UTC-09:00 Alaska",
  "UTC-08:00 Pacific Time",
  "UTC-07:00 Mountain Time",
  "UTC-06:00 Central Time",
  "UTC-05:00 Eastern Time",
  "UTC-04:00 Atlantic Time",
  "UTC-03:00 Buenos Aires",
  "UTC-02:00 Mid-Atlantic",
  "UTC-01:00 Azores",
  "UTC+00:00 London",
  "UTC+01:00 Paris",
  "UTC+02:00 Cairo",
  "UTC+03:00 Moscow",
  "UTC+04:00 Dubai",
  "UTC+05:00 Pakistan",
  "UTC+05:30 India",
  "UTC+06:00 Bangladesh",
  "UTC+07:00 Bangkok",
  "UTC+08:00 Singapore",
  "UTC+09:00 Tokyo",
  "UTC+10:00 Sydney",
  "UTC+11:00 Solomon Islands",
  "UTC+12:00 Fiji",
];

const dateFormats = [
  "MM/DD/YYYY",
  "DD/MM/YYYY",
  "YYYY-MM-DD",
  "DD.MM.YYYY",
  "YYYY/MM/DD",
];

const languages = [
  "English (US)",
  "English (UK)",
  "Spanish",
  "French",
  "German",
  "Italian",
  "Portuguese",
  "Chinese (Simplified)",
  "Chinese (Traditional)",
  "Japanese",
  "Korean",
  "Arabic",
  "Russian",
  "Hindi",
];

export function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [formData, setFormData] = useState({
    organizationName: "Shadcn Admin",
    websiteUrl: "https://example.com",
    timezone: "UTC-05:00 Eastern Time",
    dateFormat: "MM/DD/YYYY",
    language: "English (US)",
  });
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  // Notifications state
  const [notifications, setNotifications] = useState({
    newUserSignup: true,
    userSuspended: true,
    newSupportTicket: true,
    ticketStatusChanged: true,
    newSubscription: true,
    revenueThreshold: false,
    revenueAmount: "5000",
    digestFrequency: "immediately" as "immediately" | "daily" | "weekly",
    inAppNotifications: true,
    badgeCounter: true,
  });

  // Appearance state
  const [appearance, setAppearance] = useState({
    theme: "dark" as "light" | "dark" | "system",
  });

  // Security state
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    showCurrentPassword: false,
    showNewPassword: false,
    showConfirmPassword: false,
    twoFactorEnabled: false,
  });

  // Team Members state
  const [openMemberMenu, setOpenMemberMenu] = useState<string | null>(null);

  const teamMembers = [
    {
      id: "1",
      name: "satnaing",
      initials: "SN",
      email: "satnaingdev@gmail.com",
      role: "Superadmin",
      status: "Active",
      lastActive: "Just now",
    },
    {
      id: "2",
      name: "Sarah Kim",
      initials: "SK",
      email: "sarah.kim@co.com",
      role: "Admin",
      status: "Active",
      lastActive: "2h ago",
    },
    {
      id: "3",
      name: "Michael B.",
      initials: "MB",
      email: "michael@co.com",
      role: "Manager",
      status: "Active",
      lastActive: "1d ago",
    },
  ];

  const pendingInvitations = [
    {
      id: "1",
      email: "jane@email.com",
      role: "Admin",
      sent: "Feb 14",
      expires: "Feb 21",
    },
  ];

  const calculatePasswordStrength = (password: string) => {
    if (!password) return { strength: 0, label: "", color: "" };
    
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 12.5;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 12.5;

    if (strength <= 25) return { strength: 25, label: "Weak", color: "bg-rose-500" };
    if (strength <= 50) return { strength: 50, label: "Fair", color: "bg-amber-500" };
    if (strength <= 75) return { strength: 75, label: "Good", color: "bg-blue-500" };
    return { strength: 100, label: "Strong", color: "bg-emerald-500" };
  };

  const passwordStrength = calculatePasswordStrength(security.newPassword);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    console.log("Saving settings:", formData);
    // Add toast notification here
  };

  return (
    <div className="flex h-[calc(100vh-64px-2rem)] min-h-0 flex-col gap-4 overflow-hidden md:h-[calc(100vh-64px-3rem)] md:flex-row md:gap-6">
      {/* Left Settings Navigation */}
      <aside className="minimal-scrollbar w-full flex-shrink-0 overflow-x-auto border-border md:h-full md:min-h-0 md:w-[200px] md:overflow-y-auto md:border-r md:pr-6">
        <nav className="flex gap-2 border-b border-border pb-4 md:flex-col md:gap-0 md:space-y-1 md:border-b-0 md:pb-4">
          {settingsNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap md:w-full text-left px-3 py-2 text-sm rounded-md transition-colors relative ${
                activeTab === item.id
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}
            >
              {activeTab === item.id && (
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary rounded-r hidden md:block" />
              )}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Right Content Area */}
      <div className="minimal-scrollbar flex-1 min-h-0 overflow-y-auto px-4 pb-8 md:px-0 md:pr-6 md:pb-10">
        {activeTab === "general" && (
          <div>
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-1">General</h2>
              <p className="text-sm text-muted-foreground">
                Platform-wide organization settings
              </p>
            </div>

            {/* Divider */}
            <div className="border-b border-border mb-6" />

            {/* Form */}
            <div className="max-w-[560px]">
              {/* Organization Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  ORGANIZATION
                </h3>

                <div className="space-y-4">
                  {/* Organization Name */}
                  <div>
                    <label
                      htmlFor="orgName"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Organization Name
                    </label>
                    <input
                      id="orgName"
                      type="text"
                      value={formData.organizationName}
                      onChange={(e) =>
                        setFormData({ ...formData, organizationName: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  {/* Logo */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Logo
                    </label>
                    <div className="flex items-center gap-3">
                      {/* Logo Preview */}
                      <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center border border-border overflow-hidden">
                        {logoPreview ? (
                          <img
                            src={logoPreview}
                            alt="Logo preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                            <span className="text-primary-foreground font-bold text-sm">
                              ⌘
                            </span>
                          </div>
                        )}
                      </div>
                      {/* Upload Button */}
                      <label
                        htmlFor="logo-upload"
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm hover:bg-accent cursor-pointer transition-colors"
                      >
                        <Upload className="w-4 h-4" />
                        Upload New
                      </label>
                      <input
                        id="logo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Website URL */}
                  <div>
                    <label
                      htmlFor="websiteUrl"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Website URL
                    </label>
                    <input
                      id="websiteUrl"
                      type="url"
                      value={formData.websiteUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, websiteUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  {/* Timezone */}
                  <div>
                    <label
                      htmlFor="timezone"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Timezone
                    </label>
                    <Select
                      value={formData.timezone}
                      onValueChange={(value) =>
                        setFormData({ ...formData, timezone: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((tz) => (
                          <SelectItem key={tz} value={tz}>
                            {tz}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date Format */}
                  <div>
                    <label
                      htmlFor="dateFormat"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Date Format
                    </label>
                    <Select
                      value={formData.dateFormat}
                      onValueChange={(value) =>
                        setFormData({ ...formData, dateFormat: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {dateFormats.map((format) => (
                          <SelectItem key={format} value={format}>
                            {format}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Language */}
                  <div>
                    <label
                      htmlFor="language"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Language
                    </label>
                    <Select
                      value={formData.language}
                      onValueChange={(value) =>
                        setFormData({ ...formData, language: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang} value={lang}>
                            {lang}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-4 border-t border-border">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div>
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-1">Notifications</h2>
              <p className="text-sm text-muted-foreground">
                Manage your notification preferences
              </p>
            </div>

            {/* Divider */}
            <div className="border-b border-border mb-6" />

            {/* Form */}
            <div className="max-w-[560px]">
              {/* EMAIL NOTIFICATIONS Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  EMAIL NOTIFICATIONS
                </h3>

                <div className="space-y-4">
                  {/* New user signup */}
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">New user signup</label>
                    <Switch
                      checked={notifications.newUserSignup}
                      onChange={(checked) =>
                        setNotifications({
                          ...notifications,
                          newUserSignup: checked,
                        })
                      }
                    />
                  </div>

                  {/* User suspended or deleted */}
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">User suspended or deleted</label>
                    <Switch
                      checked={notifications.userSuspended}
                      onChange={(checked) =>
                        setNotifications({
                          ...notifications,
                          userSuspended: checked,
                        })
                      }
                    />
                  </div>

                  {/* New support ticket opened */}
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">New support ticket opened</label>
                    <Switch
                      checked={notifications.newSupportTicket}
                      onChange={(checked) =>
                        setNotifications({
                          ...notifications,
                          newSupportTicket: checked,
                        })
                      }
                    />
                  </div>

                  {/* Support ticket status changed */}
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">Support ticket status changed</label>
                    <Switch
                      checked={notifications.ticketStatusChanged}
                      onChange={(checked) =>
                        setNotifications({
                          ...notifications,
                          ticketStatusChanged: checked,
                        })
                      }
                    />
                  </div>

                  {/* New Pro or Enterprise subscription */}
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">New Pro or Enterprise subscription</label>
                    <Switch
                      checked={notifications.newSubscription}
                      onChange={(checked) =>
                        setNotifications({
                          ...notifications,
                          newSubscription: checked,
                        })
                      }
                    />
                  </div>

                  {/* Revenue drops below threshold */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm text-foreground">Revenue drops below threshold</label>
                      <Switch
                        checked={notifications.revenueThreshold}
                        onChange={(checked) =>
                          setNotifications({
                            ...notifications,
                            revenueThreshold: checked,
                          })
                        }
                      />
                    </div>
                    {/* Conditional input */}
                    {notifications.revenueThreshold && (
                      <div className="flex items-center gap-2 text-sm text-foreground">
                        <span>Alert when below</span>
                        <div className="relative inline-flex items-center">
                          <span className="absolute left-3 text-muted-foreground">$</span>
                          <input
                            type="text"
                            value={notifications.revenueAmount}
                            onChange={(e) =>
                              setNotifications({
                                ...notifications,
                                revenueAmount: e.target.value.replace(/[^0-9]/g, ""),
                              })
                            }
                            className="w-32 pl-6 pr-3 py-1.5 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>
                        <span>/month</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* DIGEST FREQUENCY Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  DIGEST FREQUENCY
                </h3>

                <div className="space-y-3">
                  <label className="block text-sm text-foreground mb-2">Email digest</label>
                  <div className="flex gap-4">
                    <Radio
                      name="digest"
                      value="immediately"
                      checked={notifications.digestFrequency === "immediately"}
                      onChange={(value) =>
                        setNotifications({ ...notifications, digestFrequency: value as "immediately" | "daily" | "weekly" })
                      }
                      label="Immediately"
                    />
                    <Radio
                      name="digest"
                      value="daily"
                      checked={notifications.digestFrequency === "daily"}
                      onChange={(value) =>
                        setNotifications({ ...notifications, digestFrequency: value as "immediately" | "daily" | "weekly" })
                      }
                      label="Daily"
                    />
                    <Radio
                      name="digest"
                      value="weekly"
                      checked={notifications.digestFrequency === "weekly"}
                      onChange={(value) =>
                        setNotifications({ ...notifications, digestFrequency: value as "immediately" | "daily" | "weekly" })
                      }
                      label="Weekly"
                    />
                  </div>
                </div>
              </div>

              {/* IN-APP NOTIFICATIONS Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  IN-APP NOTIFICATIONS
                </h3>

                <div className="space-y-4">
                  {/* Show notifications in-app */}
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">Show notifications in-app</label>
                    <Switch
                      checked={notifications.inAppNotifications}
                      onChange={(checked) =>
                        setNotifications({
                          ...notifications,
                          inAppNotifications: checked,
                        })
                      }
                    />
                  </div>

                  {/* Badge counter in sidebar */}
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">Badge counter in sidebar</label>
                    <Switch
                      checked={notifications.badgeCounter}
                      onChange={(checked) =>
                        setNotifications({
                          ...notifications,
                          badgeCounter: checked,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-4 border-t border-border">
                <button
                  onClick={() => console.log("Saving notifications:", notifications)}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "appearance" && (
          <div>
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-1">Appearance</h2>
              <p className="text-sm text-muted-foreground">
                Customize the look and feel of your dashboard
              </p>
            </div>

            {/* Divider */}
            <div className="border-b border-border mb-6" />

            <div className="max-w-[720px]">
              {/* THEME Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">THEME</h3>

                <div className="space-y-3">
                  {/* Light Theme */}
                  <label
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-primary/50 ${
                      appearance.theme === "light"
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-md border border-border overflow-hidden flex-shrink-0">
                        <div className="w-full h-full bg-white p-2 flex flex-col gap-1">
                          <div className="h-1 bg-gray-200 rounded" />
                          <div className="flex gap-1">
                            <div className="w-3 h-8 bg-gray-300 rounded" />
                            <div className="flex-1 space-y-1">
                              <div className="h-1 bg-gray-400 rounded" />
                              <div className="h-5 bg-gray-200 rounded" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-medium text-foreground">Light</div>
                        <div className="text-xs text-muted-foreground">Clean bright interface</div>
                      </div>
                    </div>
                    <Radio
                      name="theme"
                      value="light"
                      checked={appearance.theme === "light"}
                      onChange={(value) => setAppearance({ ...appearance, theme: value as "light" | "dark" | "system" })}
                      label=""
                    />
                  </label>

                  {/* Dark Theme */}
                  <label
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-primary/50 ${
                      appearance.theme === "dark"
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-md border border-border overflow-hidden flex-shrink-0">
                        <div className="w-full h-full bg-[#09090B] p-2 flex flex-col gap-1">
                          <div className="h-1 bg-zinc-800 rounded" />
                          <div className="flex gap-1">
                            <div className="w-3 h-8 bg-zinc-800 rounded" />
                            <div className="flex-1 space-y-1">
                              <div className="h-1 bg-zinc-700 rounded" />
                              <div className="h-5 bg-zinc-900 rounded" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-medium text-foreground">Dark</div>
                        <div className="text-xs text-muted-foreground">Easy on the eyes</div>
                      </div>
                    </div>
                    <Radio
                      name="theme"
                      value="dark"
                      checked={appearance.theme === "dark"}
                      onChange={(value) => setAppearance({ ...appearance, theme: value as "light" | "dark" | "system" })}
                      label=""
                    />
                  </label>

                  {/* System Theme */}
                  <label
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-primary/50 ${
                      appearance.theme === "system"
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-md border border-border overflow-hidden flex-shrink-0">
                        <div className="w-full h-full flex">
                          <div className="w-1/2 bg-white p-1 flex flex-col gap-0.5">
                            <div className="h-0.5 bg-gray-200 rounded" />
                            <div className="flex gap-0.5">
                              <div className="w-1.5 h-4 bg-gray-300 rounded" />
                              <div className="flex-1 space-y-0.5">
                                <div className="h-0.5 bg-gray-400 rounded" />
                                <div className="h-2.5 bg-gray-200 rounded" />
                              </div>
                            </div>
                          </div>
                          <div className="w-1/2 bg-[#09090B] p-1 flex flex-col gap-0.5">
                            <div className="h-0.5 bg-zinc-800 rounded" />
                            <div className="flex gap-0.5">
                              <div className="w-1.5 h-4 bg-zinc-800 rounded" />
                              <div className="flex-1 space-y-0.5">
                                <div className="h-0.5 bg-zinc-700 rounded" />
                                <div className="h-2.5 bg-zinc-900 rounded" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-medium text-foreground">System</div>
                        <div className="text-xs text-muted-foreground">Match device preferences</div>
                      </div>
                    </div>
                    <Radio
                      name="theme"
                      value="system"
                      checked={appearance.theme === "system"}
                      onChange={(value) => setAppearance({ ...appearance, theme: value as "light" | "dark" | "system" })}
                      label=""
                    />
                  </label>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-4 border-t border-border">
                <button
                  onClick={() => console.log("Saving appearance:", appearance)}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div>
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-1">Security</h2>
              <p className="text-sm text-muted-foreground">
                Manage your password, 2FA, and account security
              </p>
            </div>

            {/* Divider */}
            <div className="border-b border-border mb-6" />

            <div className="max-w-[560px]">
              {/* CHANGE PASSWORD Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  CHANGE PASSWORD
                </h3>

                <div className="space-y-4">
                  {/* Current Password */}
                  <div>
                    <label
                      htmlFor="currentPassword"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        id="currentPassword"
                        type={security.showCurrentPassword ? "text" : "password"}
                        value={security.currentPassword}
                        onChange={(e) =>
                          setSecurity({ ...security, currentPassword: e.target.value })
                        }
                        className="w-full px-3 py-2 pr-10 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSecurity({
                            ...security,
                            showCurrentPassword: !security.showCurrentPassword,
                          })
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {security.showCurrentPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label
                      htmlFor="newPassword"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        id="newPassword"
                        type={security.showNewPassword ? "text" : "password"}
                        value={security.newPassword}
                        onChange={(e) =>
                          setSecurity({ ...security, newPassword: e.target.value })
                        }
                        className="w-full px-3 py-2 pr-10 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSecurity({
                            ...security,
                            showNewPassword: !security.showNewPassword,
                          })
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {security.showNewPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {/* Password Strength */}
                    {security.newPassword && (
                      <div className="mt-2">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full ${passwordStrength.color} transition-all duration-300`}
                              style={{ width: `${passwordStrength.strength}%` }}
                            />
                          </div>
                          <span
                            className={`text-xs font-medium ${
                              passwordStrength.label === "Weak"
                                ? "text-rose-500"
                                : passwordStrength.label === "Fair"
                                ? "text-amber-500"
                                : passwordStrength.label === "Good"
                                ? "text-blue-500"
                                : "text-emerald-500"
                            }`}
                          >
                            {passwordStrength.label}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={security.showConfirmPassword ? "text" : "password"}
                        value={security.confirmPassword}
                        onChange={(e) =>
                          setSecurity({ ...security, confirmPassword: e.target.value })
                        }
                        className="w-full px-3 py-2 pr-10 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSecurity({
                            ...security,
                            showConfirmPassword: !security.showConfirmPassword,
                          })
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {security.showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Update Button */}
                  <button
                    onClick={() => console.log("Updating password:", security)}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
                  >
                    Update Password
                  </button>
                </div>
              </div>

              {/* TWO-FACTOR AUTHENTICATION Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  TWO-FACTOR AUTHENTICATION
                </h3>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-lg border border-border bg-background">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-foreground">Status:</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                      Not enabled
                    </span>
                  </div>
                  <button
                    onClick={() => console.log("Enable 2FA")}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-blue-500 text-blue-500 text-sm font-medium hover:bg-blue-500/10 transition-colors w-full sm:w-auto"
                  >
                    <Lock className="w-4 h-4" />
                    Enable 2FA
                  </button>
                </div>
              </div>

              {/* ACTIVE SESSIONS Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  ACTIVE SESSIONS
                </h3>

                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="table-unified w-full min-w-[600px]">
                      <thead>
                        <tr className="border-b border-border bg-muted/50">
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Device + Browser
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Location
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Last Active
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr className="bg-background hover:bg-muted/30 transition-colors">
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">
                            MacBook Pro · Chrome
                          </td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">
                            New York, US
                          </td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">Just now</td>
                          <td className="px-3 md:px-4 py-3">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr className="bg-background hover:bg-muted/30 transition-colors">
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">
                            iPhone 14 · Safari
                          </td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">
                            New York, US
                          </td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">1 day ago</td>
                          <td className="px-3 md:px-4 py-3">
                            <button className="text-sm text-rose-500 hover:text-rose-600 transition-colors">
                              Revoke
                            </button>
                          </td>
                        </tr>
                        <tr className="bg-background hover:bg-muted/30 transition-colors">
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">
                            Windows · Firefox
                          </td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">Unknown</td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">5 days ago</td>
                          <td className="px-3 md:px-4 py-3">
                            <button className="text-sm text-rose-500 hover:text-rose-600 transition-colors">
                              Revoke
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-3">
                  <button
                    onClick={() => console.log("Revoke all sessions")}
                    className="px-4 py-2 rounded-md border border-rose-500 text-rose-500 text-sm font-medium hover:bg-rose-500/10 transition-colors"
                  >
                    Revoke All Other Sessions
                  </button>
                </div>
              </div>

              {/* DANGER ZONE Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-rose-500 mb-4">DANGER ZONE</h3>

                <div className="p-4 rounded-lg border border-rose-500/30 bg-rose-500/5">
                  <button
                    onClick={() => console.log("Delete account")}
                    className="px-4 py-2 rounded-md border border-rose-500 text-rose-500 text-sm font-medium hover:bg-rose-500/10 transition-colors"
                  >
                    Delete My Account
                  </button>
                  <p className="text-xs text-muted-foreground mt-2">
                    This action is permanent and cannot be undone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "team-members" && (
          <div>
            {/* Header with Invite Button */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-1">Team Members</h2>
                <p className="text-sm text-muted-foreground">
                  Manage your team members and pending invitations
                </p>
              </div>
              <button
                onClick={() => console.log("Invite member")}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium w-full sm:w-auto"
              >
                + Invite Member
              </button>
            </div>

            {/* Divider */}
            <div className="border-b border-border mb-6" />

            <div className="max-w-[1000px]">
              {/* Active Members Table */}
              <div className="mb-8">
                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="table-unified w-full min-w-[640px]">
                      <thead>
                        <tr className="border-b border-border bg-muted/50">
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Name
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Email
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Role
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Status
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Last Active
                          </th>
                          <th className="px-3 md:px-4 py-3 text-center text-xs font-medium text-muted-foreground">
                            ···
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {teamMembers.map((member) => (
                          <tr key={member.id} className="bg-background hover:bg-muted/30 transition-colors">
                            <td className="px-3 md:px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
                                  {member.initials}
                                </div>
                                <span className="text-sm text-foreground">{member.name}</span>
                              </div>
                            </td>
                            <td className="px-3 md:px-4 py-3 text-sm text-foreground">{member.email}</td>
                            <td className="px-3 md:px-4 py-3 text-sm text-foreground">{member.role}</td>
                            <td className="px-3 md:px-4 py-3">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                                {member.status}
                              </span>
                            </td>
                            <td className="px-3 md:px-4 py-3 text-sm text-foreground">{member.lastActive}</td>
                            <td className="px-3 md:px-4 py-3">
                              <div className="flex justify-center relative">
                                <button
                                  onClick={() => setOpenMemberMenu(openMemberMenu === member.id ? null : member.id)}
                                  className="text-muted-foreground hover:text-foreground transition-colors"
                                >
                                  <MoreVertical className="w-4 h-4" />
                                </button>
                                {openMemberMenu === member.id && (
                                  <>
                                    <div
                                      className="fixed inset-0 z-10"
                                      onClick={() => setOpenMemberMenu(null)}
                                    />
                                    <div className="absolute right-0 top-8 z-20 w-48 bg-background border border-border rounded-lg shadow-lg overflow-hidden">
                                      <button
                                        className="w-full px-4 py-2.5 text-left text-sm text-foreground hover:bg-muted transition-colors"
                                        onClick={() => {
                                          console.log("Edit Role:", member);
                                          setOpenMemberMenu(null);
                                        }}
                                      >
                                        Edit Role
                                      </button>
                                      <button
                                        className="w-full px-4 py-2.5 text-left text-sm text-rose-500 hover:bg-rose-500/10 transition-colors"
                                        onClick={() => {
                                          console.log("Revoke Access:", member);
                                          setOpenMemberMenu(null);
                                        }}
                                      >
                                        Revoke Access
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* PENDING INVITATIONS Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  PENDING INVITATIONS
                </h3>

                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="table-unified w-full min-w-[640px]">
                      <thead>
                        <tr className="border-b border-border bg-muted/50">
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Email
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Role
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Sent
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Expires
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {pendingInvitations.map((invitation) => (
                          <tr key={invitation.id} className="bg-background hover:bg-muted/30 transition-colors">
                            <td className="px-3 md:px-4 py-3 text-sm text-foreground">{invitation.email}</td>
                            <td className="px-3 md:px-4 py-3 text-sm text-foreground">{invitation.role}</td>
                            <td className="px-3 md:px-4 py-3 text-sm text-foreground">{invitation.sent}</td>
                            <td className="px-3 md:px-4 py-3 text-sm text-foreground">{invitation.expires}</td>
                            <td className="px-3 md:px-4 py-3">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => console.log("Resend invitation:", invitation)}
                                  className="inline-flex items-center gap-1 px-2 py-1 text-sm text-foreground hover:text-primary transition-colors"
                                  title="Resend"
                                >
                                  <RefreshCw className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">Resend</span>
                                </button>
                                <button
                                  onClick={() => console.log("Cancel invitation:", invitation)}
                                  className="inline-flex items-center gap-1 px-2 py-1 text-sm text-muted-foreground hover:text-rose-500 transition-colors"
                                  title="Cancel"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "billing" && (
          <div>
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-1">Billing</h2>
              <p className="text-sm text-muted-foreground">
                Manage your subscription, payment method, and billing history
              </p>
            </div>

            {/* Divider */}
            <div className="border-b border-border mb-6" />

            <div className="max-w-[720px]">
              {/* CURRENT PLAN Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  CURRENT PLAN
                </h3>

                <div className="p-4 rounded-lg border border-border bg-background">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-500/10 text-purple-500 w-fit">
                      Pro
                    </span>
                    <span className="text-sm text-foreground">$99/month · Billed monthly</span>
                    <span className="text-sm text-muted-foreground hidden sm:inline">·</span>
                    <span className="text-sm text-muted-foreground">Next billing: March 1, 2026</span>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={() => console.log("Upgrade plan")}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-blue-500 text-blue-500 text-sm font-medium hover:bg-blue-500/10 transition-colors"
                    >
                      <ArrowUp className="w-4 h-4" />
                      Upgrade Plan
                    </button>
                    <button
                      onClick={() => console.log("Cancel plan")}
                      className="px-4 py-2 rounded-md border border-rose-500 text-rose-500 text-sm font-medium hover:bg-rose-500/10 transition-colors"
                    >
                      Cancel Plan
                    </button>
                  </div>
                </div>
              </div>

              {/* PAYMENT METHOD Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  PAYMENT METHOD
                </h3>

                <div className="p-4 rounded-lg border border-border bg-background">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💳</span>
                      <div>
                        <div className="text-sm text-foreground">Visa ending in 4242</div>
                        <div className="text-xs text-muted-foreground">Expires 12/2027</div>
                      </div>
                    </div>
                    <button
                      onClick={() => console.log("Update payment method")}
                      className="px-4 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors w-full sm:w-auto"
                    >
                      Update Payment Method
                    </button>
                  </div>
                </div>
              </div>

              {/* USAGE THIS PERIOD Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  USAGE THIS PERIOD
                </h3>

                <div className="space-y-4">
                  {/* Team Members Usage */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-foreground">Team Members</span>
                      <span className="text-sm text-muted-foreground">3 of 5</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: "60%" }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">60%</div>
                  </div>

                  {/* API Calls Usage */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-foreground">API Calls</span>
                      <span className="text-sm text-muted-foreground">8,420 of 10,000</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 transition-all duration-300"
                        style={{ width: "84%" }}
                      />
                    </div>
                    <div className="text-xs text-amber-500 mt-1">84% - Near limit</div>
                  </div>

                  {/* Storage Usage */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-foreground">Storage</span>
                      <span className="text-sm text-muted-foreground">2.3 GB of 5 GB</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: "46%" }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">46%</div>
                  </div>
                </div>
              </div>

              {/* INVOICE HISTORY Section */}
              <div className="mb-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  INVOICE HISTORY
                </h3>

                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="table-unified w-full min-w-[480px]">
                      <thead>
                        <tr className="border-b border-border bg-muted/50">
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Date
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Amount
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Status
                          </th>
                          <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                            Download
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr className="bg-background hover:bg-muted/30 transition-colors">
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">Feb 1, 2026</td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground font-mono">$99.00</td>
                          <td className="px-3 md:px-4 py-3">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                              Paid
                            </span>
                          </td>
                          <td className="px-3 md:px-4 py-3">
                            <button
                              onClick={() => console.log("Download invoice")}
                              className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
                            >
                              <Download className="w-4 h-4" />
                              <span className="hidden sm:inline">PDF</span>
                            </button>
                          </td>
                        </tr>
                        <tr className="bg-background hover:bg-muted/30 transition-colors">
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">Jan 1, 2026</td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground font-mono">$99.00</td>
                          <td className="px-3 md:px-4 py-3">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                              Paid
                            </span>
                          </td>
                          <td className="px-3 md:px-4 py-3">
                            <button
                              onClick={() => console.log("Download invoice")}
                              className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
                            >
                              <Download className="w-4 h-4" />
                              <span className="hidden sm:inline">PDF</span>
                            </button>
                          </td>
                        </tr>
                        <tr className="bg-background hover:bg-muted/30 transition-colors">
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground">Dec 1, 2025</td>
                          <td className="px-3 md:px-4 py-3 text-sm text-foreground font-mono">$99.00</td>
                          <td className="px-3 md:px-4 py-3">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                              Paid
                            </span>
                          </td>
                          <td className="px-3 md:px-4 py-3">
                            <button
                              onClick={() => console.log("Download invoice")}
                              className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
                            >
                              <Download className="w-4 h-4" />
                              <span className="hidden sm:inline">PDF</span>
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Placeholder for other tabs */}
        {activeTab !== "general" && activeTab !== "notifications" && activeTab !== "appearance" && activeTab !== "security" && activeTab !== "team-members" && activeTab !== "billing" && (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2 capitalize">
                {activeTab.replace("-", " ")}
              </h3>
              <p className="text-sm text-muted-foreground">
                This section is coming soon
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
