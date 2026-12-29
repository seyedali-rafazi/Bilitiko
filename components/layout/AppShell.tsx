"use client";

import { ReactNode } from "react";
import AppSplash from "./AppSplash";
import NavigationProgress from "./NavigationProgress";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import QueryProvider from "@/components/providers/QueryProvider";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>
        <ToastProvider>
          <AppSplash />
          <NavigationProgress />
          {children}
        </ToastProvider>
      </AuthProvider>
    </QueryProvider>
  );
}
