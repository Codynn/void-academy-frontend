"use client";

/**
 * Shared light/dark theme provider for every Codynn app. Self-contained: the
 * app only needs `next-themes` installed and to wrap its body with this.
 *
 * Uses the `class` strategy (Tailwind `darkMode: ["class"]`), light by default,
 * no system preference, so nothing changes until a user picks dark mode.
 */
import React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function CodynnThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="codynn-theme"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
