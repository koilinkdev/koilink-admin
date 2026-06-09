import { useState } from "react";
import { Search, Edit, Trash2, Plus, X, Eye, EyeOff } from "lucide-react";
import { Switch } from "@components/ui/switch";
import { Button } from "@components/ui/button";
import { Badge } from "@components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@components/ui/dialog";
import { toast } from "sonner";

interface LLMConfig {
  id: string;
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
  apiKey: string;
  active: boolean;
}

const PROVIDERS = [
  { value: "openai", label: "OpenAI", models: ["gpt-4", "gpt-4-turbo", "gpt-3.5-turbo"] },
  { value: "anthropic", label: "Anthropic", models: ["claude-3-opus", "claude-3-sonnet", "claude-3-haiku"] },
  { value: "google", label: "Google", models: ["gemini-pro", "gemini-pro-vision"] },
  { value: "cohere", label: "Cohere", models: ["command", "command-light"] },
];

export function LLMConfigurations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProvider, setSelectedProvider] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingConfig, setEditingConfig] = useState<LLMConfig | null>(null);
  const [showApiKey, setShowApiKey] = useState(false);

  const [configs, setConfigs] = useState<LLMConfig[]>([
    {
      id: "1",
      provider: "openai",
      model: "gpt-4",
      temperature: 0.7,
      maxTokens: 1500,
      apiKey: "sk-proj-1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t",
      active: true,
    },
    {
      id: "2",
      provider: "google",
      model: "gemini-pro",
      temperature: 0.7,
      maxTokens: 1500,
      apiKey: "AIzaSyD1234567890AbCdEfGhIjKlMnOpQrStUvWxYz",
      active: true,
    },
  ]);

  // Form state
  const [formData, setFormData] = useState({
    provider: "openai",
    model: "gpt-4",
    temperature: 0.7,
    maxTokens: 1500,
    apiKey: "",
  });

  const getProviderLabel = (value: string) => {
    return PROVIDERS.find((p) => p.value === value)?.label || value;
  };

  const getProviderModels = (provider: string) => {
    return PROVIDERS.find((p) => p.value === provider)?.models || [];
  };

  const filteredConfigs = configs.filter((config) => {
    const matchesSearch =
      config.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getProviderLabel(config.provider)
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesProvider =
      selectedProvider === "all" || config.provider === selectedProvider;

    return matchesSearch && matchesProvider;
  });

  const handleOpenModal = (config?: LLMConfig) => {
    if (config) {
      setEditingConfig(config);
      setFormData({
        provider: config.provider,
        model: config.model,
        temperature: config.temperature,
        maxTokens: config.maxTokens,
        apiKey: config.apiKey,
      });
    } else {
      setEditingConfig(null);
      setFormData({
        provider: "openai",
        model: "gpt-4",
        temperature: 0.7,
        maxTokens: 1500,
        apiKey: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setShowApiKey(false);
    setEditingConfig(null);
    setFormData({
      provider: "openai",
      model: "gpt-4",
      temperature: 0.7,
      maxTokens: 1500,
      apiKey: "",
    });
  };

  const handleSaveConfig = () => {
    if (!formData.apiKey) {
      toast.error("Please enter an API key");
      return;
    }

    if (editingConfig) {
      // Update existing config
      setConfigs(
        configs.map((c) =>
          c.id === editingConfig.id
            ? {
                ...c,
                provider: formData.provider,
                model: formData.model,
                temperature: formData.temperature,
                maxTokens: formData.maxTokens,
                apiKey: formData.apiKey,
              }
            : c
        )
      );
      toast.success("Configuration updated successfully");
    } else {
      // Add new config
      const newConfig: LLMConfig = {
        id: String(configs.length + 1),
        provider: formData.provider,
        model: formData.model,
        temperature: formData.temperature,
        maxTokens: formData.maxTokens,
        apiKey: formData.apiKey,
        active: true,
      };
      setConfigs([...configs, newConfig]);
      toast.success("Configuration added successfully");
    }

    handleCloseModal();
  };

  const handleToggleActive = (id: string) => {
    setConfigs(
      configs.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
    const config = configs.find((c) => c.id === id);
    toast.success(
      `${config?.model} ${config?.active ? "deactivated" : "activated"}`
    );
  };

  const handleDeleteConfig = (id: string, model: string) => {
    setConfigs(configs.filter((c) => c.id !== id));
    toast.success(`${model} configuration deleted`);
  };

  const handleProviderChange = (provider: string) => {
    const models = getProviderModels(provider);
    setFormData({
      ...formData,
      provider,
      model: models[0] || "",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            LLM Configurations
          </h1>
          <p className="text-muted-foreground">
            Manage AI model configurations and API keys
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Configuration
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search configurations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Select value={selectedProvider} onValueChange={setSelectedProvider}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Provider" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Providers</SelectItem>
              {PROVIDERS.map((provider) => (
                <SelectItem key={provider.value} value={provider.value}>
                  {provider.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Configurations Count */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">
          LLM Configurations ({filteredConfigs.length})
        </h2>
      </div>

      {/* Configurations Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table-unified w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Provider
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Model
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Settings
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredConfigs.length > 0 ? (
                filteredConfigs.map((config) => (
                  <tr
                    key={config.id}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <span className="text-xs font-bold text-primary uppercase">
                            {config.provider.substring(0, 2)}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          {getProviderLabel(config.provider)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-foreground font-mono">
                        {config.model}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-muted-foreground">
                        <span>Temp: </span>
                        <span className="font-mono">{config.temperature}</span>
                        <span className="mx-2">|</span>
                        <span>Tokens: </span>
                        <span className="font-mono">{config.maxTokens}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="outline"
                        className={
                          config.active
                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                            : "bg-gray-500/10 text-gray-400 border-gray-500/20"
                        }
                      >
                        {config.active ? "Active" : "Inactive"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-3">
                        <Switch
                          checked={config.active}
                          onCheckedChange={() => handleToggleActive(config.id)}
                        />
                        <button
                          onClick={() => handleOpenModal(config)}
                          className="p-2 hover:bg-muted rounded-md transition-colors"
                        >
                          <Edit className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                        </button>
                        <button
                          onClick={() =>
                            handleDeleteConfig(config.id, config.model)
                          }
                          className="p-2 hover:bg-muted rounded-md transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="w-12 h-12 text-muted-foreground/50" />
                      <p className="text-sm text-muted-foreground">
                        No configurations found
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>
                {editingConfig ? "Edit Configuration" : "Add Configuration"}
              </DialogTitle>
            </div>
            <DialogDescription>
              Configure the LLM provider settings and parameters for your application.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Provider and Model */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Provider
                </label>
                <Select
                  value={formData.provider}
                  onValueChange={handleProviderChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Provider" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROVIDERS.map((provider) => (
                      <SelectItem key={provider.value} value={provider.value}>
                        {provider.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Model
                </label>
                <Select
                  value={formData.model}
                  onValueChange={(value) =>
                    setFormData({ ...formData, model: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Model" />
                  </SelectTrigger>
                  <SelectContent>
                    {getProviderModels(formData.provider).map((model) => (
                      <SelectItem key={model} value={model}>
                        {model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Temperature Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">
                  Temperature
                </label>
                <span className="text-sm font-mono text-muted-foreground">
                  {formData.temperature.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={formData.temperature}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    temperature: parseFloat(e.target.value),
                  })
                }
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Precise</span>
                <span>Balanced</span>
                <span>Creative</span>
              </div>
            </div>

            {/* Max Tokens */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Max Tokens
              </label>
              <input
                type="number"
                value={formData.maxTokens}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    maxTokens: parseInt(e.target.value) || 0,
                  })
                }
                min="1"
                max="4096"
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
              />
            </div>

            {/* API Key */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                API Key
              </label>
              <div className="relative">
                <input
                  type={showApiKey ? "text" : "password"}
                  value={formData.apiKey}
                  onChange={(e) =>
                    setFormData({ ...formData, apiKey: e.target.value })
                  }
                  placeholder="Enter your API key"
                  className="w-full px-3 py-2 pr-10 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showApiKey ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                Your API key will be encrypted and stored securely
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button
              onClick={handleCloseModal}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveConfig}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
            >
              {editingConfig ? "Update" : "Add Configuration"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
