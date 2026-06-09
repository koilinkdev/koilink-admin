import { useState } from "react";
import {
  Server,
  Globe,
  Mail,
  Shield,
  Bell,
  Zap,
  Database,
  AlertTriangle,
  CheckCircle,
  Save,
  RotateCcw,
  Cog,
} from "lucide-react";
import { Switch } from "@components/ui/switch";
import { toast } from "sonner";

interface SystemConfig {
  maintenanceMode: boolean;
  newUserSignups: boolean;
  emailNotifications: boolean;
  twoFactorAuth: boolean;
  autoBackups: boolean;
  analyticsTracking: boolean;
  apiRateLimit: string;
  sessionTimeout: string;
  maxFileSize: string;
  dataRetention: string;
}

export function SystemSettings() {
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [config, setConfig] = useState<SystemConfig>({
    maintenanceMode: false,
    newUserSignups: true,
    emailNotifications: true,
    twoFactorAuth: true,
    autoBackups: true,
    analyticsTracking: true,
    apiRateLimit: "1000",
    sessionTimeout: "24",
    maxFileSize: "10",
    dataRetention: "90",
  });

  const [originalConfig] = useState<SystemConfig>(config);

  const handleToggle = (key: keyof SystemConfig) => {
    setConfig((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setHasChanges(true);
  };

  const handleInputChange = (key: keyof SystemConfig, value: string) => {
    setConfig((prev) => ({
      ...prev,
      [key]: value,
    }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    setHasChanges(false);
    toast.success("System settings saved successfully");
  };

  const handleReset = () => {
    setConfig(originalConfig);
    setHasChanges(false);
    toast.info("Changes discarded");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">System Settings</h1>
          <p className="text-muted-foreground">
            Manage platform-wide configurations and system behavior
          </p>
        </div>
        {hasChanges && (
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              <RotateCcw className="w-4 h-4" />
              Discard
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/20 border-t-primary-foreground rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* System Status */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Server className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">System Status</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm text-muted-foreground">API Status</span>
            </div>
            <p className="text-xl font-bold text-foreground">Operational</p>
          </div>
          <div className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-muted-foreground">Database</span>
            </div>
            <p className="text-xl font-bold font-mono text-foreground">99.9%</p>
          </div>
          <div className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-muted-foreground">Response Time</span>
            </div>
            <p className="text-xl font-bold font-mono text-foreground">45ms</p>
          </div>
          <div className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-muted-foreground">Uptime</span>
            </div>
            <p className="text-xl font-bold font-mono text-foreground">30 days</p>
          </div>
        </div>
      </div>

      {/* General Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Server className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">General Settings</h2>
        </div>
        <div className="space-y-6">
          {/* Maintenance Mode */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-border">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <h3 className="font-medium text-foreground">Maintenance Mode</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Temporarily disable access to the platform for maintenance. Only admins
                will be able to access the system.
              </p>
            </div>
            <Switch
              checked={config.maintenanceMode}
              onCheckedChange={() => handleToggle("maintenanceMode")}
            />
          </div>

          {/* New User Signups */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-border">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Globe className="w-4 h-4 text-blue-500" />
                <h3 className="font-medium text-foreground">New User Signups</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Allow new users to create accounts. Disable to prevent new registrations
                during high load periods.
              </p>
            </div>
            <Switch
              checked={config.newUserSignups}
              onCheckedChange={() => handleToggle("newUserSignups")}
            />
          </div>

          {/* Two-Factor Authentication */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-border">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-green-500" />
                <h3 className="font-medium text-foreground">
                  Require Two-Factor Authentication
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Enforce 2FA for all admin accounts to enhance security. Users will be
                prompted to set up 2FA on next login.
              </p>
            </div>
            <Switch
              checked={config.twoFactorAuth}
              onCheckedChange={() => handleToggle("twoFactorAuth")}
            />
          </div>

          {/* Auto Backups */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Database className="w-4 h-4 text-purple-500" />
                <h3 className="font-medium text-foreground">Automatic Backups</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Enable automatic daily backups of all system data. Backups are stored
                securely and retained for 30 days.
              </p>
            </div>
            <Switch
              checked={config.autoBackups}
              onCheckedChange={() => handleToggle("autoBackups")}
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
        </div>
        <div className="space-y-6">
          {/* Email Notifications */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-border">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Mail className="w-4 h-4 text-blue-500" />
                <h3 className="font-medium text-foreground">Email Notifications</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Send transactional emails for important account activities, security
                alerts, and system updates.
              </p>
            </div>
            <Switch
              checked={config.emailNotifications}
              onCheckedChange={() => handleToggle("emailNotifications")}
            />
          </div>

          {/* Analytics Tracking */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-yellow-500" />
                <h3 className="font-medium text-foreground">Analytics Tracking</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Track user behavior and system performance metrics for analytics and
                reporting purposes.
              </p>
            </div>
            <Switch
              checked={config.analyticsTracking}
              onCheckedChange={() => handleToggle("analyticsTracking")}
            />
          </div>
        </div>
      </div>

      {/* Advanced Configuration */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Cog className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">
            Advanced Configuration
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* API Rate Limit */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              API Rate Limit (requests/hour)
            </label>
            <input
              type="number"
              value={config.apiRateLimit}
              onChange={(e) => handleInputChange("apiRateLimit", e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
            />
            <p className="text-xs text-muted-foreground">
              Maximum number of API requests per hour per user
            </p>
          </div>

          {/* Session Timeout */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Session Timeout (hours)
            </label>
            <input
              type="number"
              value={config.sessionTimeout}
              onChange={(e) => handleInputChange("sessionTimeout", e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
            />
            <p className="text-xs text-muted-foreground">
              Automatically log out inactive users after this period
            </p>
          </div>

          {/* Max File Size */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Max File Upload Size (MB)
            </label>
            <input
              type="number"
              value={config.maxFileSize}
              onChange={(e) => handleInputChange("maxFileSize", e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
            />
            <p className="text-xs text-muted-foreground">
              Maximum file size for user uploads
            </p>
          </div>

          {/* Data Retention */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Data Retention Period (days)
            </label>
            <input
              type="number"
              value={config.dataRetention}
              onChange={(e) => handleInputChange("dataRetention", e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
            />
            <p className="text-xs text-muted-foreground">
              How long to retain deleted user data before permanent deletion
            </p>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-card border border-red-500/20 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <h2 className="text-lg font-semibold text-red-500">Danger Zone</h2>
        </div>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border">
            <div>
              <h3 className="font-medium text-foreground mb-1">Clear All Cache</h3>
              <p className="text-sm text-muted-foreground">
                Clear all cached data and force a fresh load for all users. This may
                temporarily impact performance.
              </p>
            </div>
            <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors text-sm font-medium whitespace-nowrap">
              Clear Cache
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border">
            <div>
              <h3 className="font-medium text-foreground mb-1">Reset System Defaults</h3>
              <p className="text-sm text-muted-foreground">
                Reset all system settings to their default values. This action cannot be
                undone.
              </p>
            </div>
            <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors text-sm font-medium whitespace-nowrap">
              Reset Defaults
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-medium text-red-500 mb-1">Export System Logs</h3>
              <p className="text-sm text-muted-foreground">
                Export all system logs and diagnostic data for troubleshooting or
                compliance purposes.
              </p>
            </div>
            <button className="px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/20 rounded-md hover:bg-red-500/20 transition-colors text-sm font-medium whitespace-nowrap">
              Export Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
