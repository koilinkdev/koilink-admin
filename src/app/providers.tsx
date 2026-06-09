import { ReactNode } from "react";
import { ThemeProvider } from "@components/ThemeProvider";
import { ToastProvider } from "@components/ToastProvider";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
