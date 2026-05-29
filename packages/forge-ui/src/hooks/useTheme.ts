/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { defaultLightTokens, defaultDarkTokens, tokensToCssVars, ThemeTokens } from "../theme/tokens";

export type ThemeType = "light" | "dark";

/**
 * Hook to manage active Forge UI theme tokens and write custom property variables to document body roots.
 */
export function useTheme(initialTheme: ThemeType = "light") {
  const [theme, setTheme] = useState<ThemeType>(initialTheme);
  const [customTokens, setCustomTokens] = useState<ThemeTokens>(
    initialTheme === "light" ? defaultLightTokens : defaultDarkTokens
  );

  // Sync state to local storage and update CSS property tree
  useEffect(() => {
    const activeTokens = theme === "light" ? defaultLightTokens : defaultDarkTokens;
    setCustomTokens(activeTokens);

    const cssVars = tokensToCssVars(activeTokens);
    const root = document.documentElement;

    // Apply each custom token variable directly to index stylesheet roots
    Object.entries(cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const updateTokens = (newTokens: Partial<ThemeTokens["colors"]>) => {
    setCustomTokens((prev) => {
      const merged = {
        ...prev,
        colors: {
          ...prev.colors,
          ...newTokens,
        },
      };

      const cssVars = tokensToCssVars(merged);
      const root = document.documentElement;
      Object.entries(cssVars).forEach(([key, value]) => {
        root.style.setProperty(key, value);
      });

      return merged;
    });
  };

  return {
    theme,
    setTheme,
    toggleTheme,
    tokens: customTokens,
    updateTokens,
  };
}
