import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { useEffect } from "react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  id: string;
  type: ToastType;
  title: string;
  description: string;
  onClose: (id: string) => void;
  duration?: number;
}

const iconMap = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const colorMap = {
  success: "text-primary",
  error: "text-destructive",
  warning: "text-[#6D9DC5]",
  info: "text-secondary",
};

const progressColorMap = {
  success: "bg-primary",
  error: "bg-destructive",
  warning: "bg-[#6D9DC5]",
  info: "bg-secondary",
};

const progressBgMap = {
  success: "bg-primary/20",
  error: "bg-destructive/20",
  warning: "bg-[#6D9DC5]/20",
  info: "bg-secondary/20",
};

export function Toast({
  id,
  type,
  title,
  description,
  onClose,
  duration = 5000,
}: ToastProps) {
  const Icon = iconMap[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  return (
    <div className="w-80 overflow-hidden rounded-lg border border-border bg-card shadow-lg animate-in slide-in-from-right">
      <div className="flex items-start gap-3 px-4 py-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${colorMap[type]}`} />
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <button
          onClick={() => onClose(id)}
          className="shrink-0 text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      {/* Progress Bar */}
      <div className={`h-0.5 w-full ${progressBgMap[type]}`}>
        <div
          className={`h-full animate-toast-progress ${progressColorMap[type]}`}
          style={{ animationDuration: `${duration}ms` }}
        ></div>
      </div>
    </div>
  );
}
