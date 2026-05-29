/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TokenSizing {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  "2xl": string;
}

export interface TokenColors {
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  secondary: string;
  secondaryHover: string;
  secondaryForeground: string;
  background: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  ring: string;
  success: string;
  successForeground: string;
  warning: string;
  warningForeground: string;
  error: string;
  errorForeground: string;
  info: string;
  infoForeground: string;
}

export interface ThemeTokens {
  colors: TokenColors;
  spacing: TokenSizing;
  radius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  fontFamily: {
    sans: string;
    mono: string;
  };
}

/**
 * Default design tokens for Forge UI (Forge Light Theme)
 */
export const defaultLightTokens: ThemeTokens = {
  colors: {
    primary: "#0f172a", // Slate 900
    primaryHover: "#1e293b", // Slate 800
    primaryForeground: "#ffffff",
    secondary: "#f1f5f9", // Slate 100
    secondaryHover: "#e2e8f0", // Slate 200
    secondaryForeground: "#0f172a",
    background: "#ffffff",
    foreground: "#0f172a",
    muted: "#f8fafc", // Slate 50
    mutedForeground: "#64748b", // Slate 500
    border: "#e2e8f0", // Slate 200
    ring: "#3b82f6", // Blue 500
    success: "#10b981", // Emerald 500
    successForeground: "#ffffff",
    warning: "#f59e0b", // Amber 500
    warningForeground: "#ffffff",
    error: "#ef4444", // Red 500
    errorForeground: "#ffffff",
    info: "#06b6d4", // Cyan 500
    infoForeground: "#ffffff",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
  },
  radius: {
    none: "0px",
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },
  fontFamily: {
    sans: "Inter, ui-sans-serif, system-ui, sans-serif",
    mono: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace",
  },
};

/**
 * Default dark theme design tokens for Forge UI (Forge Dark Theme)
 */
export const defaultDarkTokens: ThemeTokens = {
  colors: {
    primary: "#f8fafc", // Slate 50
    primaryHover: "#f1f5f9", // Slate 100
    primaryForeground: "#0f172a", // Slate 900
    secondary: "#1e293b", // Slate 800
    secondaryHover: "#334155", // Slate 700
    secondaryForeground: "#f8fafc",
    background: "#090d16", // Deep black slate
    foreground: "#f8fafc",
    muted: "#111827", // Gray 900
    mutedForeground: "#94a3b8", // Slate 400
    border: "#1e293b", // Slate 800
    ring: "#60a5fa", // Blue 400
    success: "#10b981",
    successForeground: "#090d16",
    warning: "#fbbf24",
    warningForeground: "#090d16",
    error: "#f87171",
    errorForeground: "#090d16",
    info: "#22d3ee",
    infoForeground: "#090d16",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
  },
  radius: {
    none: "0px",
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },
  fontFamily: {
    sans: "Inter, ui-sans-serif, system-ui, sans-serif",
    mono: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace",
  },
};

/**
 * Helper to convert a ThemeTokens object to CSS custom variables object
 */
export function tokensToCssVars(tokens: ThemeTokens): Record<string, string> {
  return {
    "--forge-primary": tokens.colors.primary,
    "--forge-primary-hover": tokens.colors.primaryHover,
    "--forge-primary-fg": tokens.colors.primaryForeground,
    "--forge-secondary": tokens.colors.secondary,
    "--forge-secondary-hover": tokens.colors.secondaryHover,
    "--forge-secondary-fg": tokens.colors.secondaryForeground,
    "--forge-background": tokens.colors.background,
    "--forge-foreground": tokens.colors.foreground,
    "--forge-muted": tokens.colors.muted,
    "--forge-muted-fg": tokens.colors.mutedForeground,
    "--forge-border": tokens.colors.border,
    "--forge-ring": tokens.colors.ring,
    "--forge-success": tokens.colors.success,
    "--forge-success-fg": tokens.colors.successForeground,
    "--forge-warning": tokens.colors.warning,
    "--forge-warning-fg": tokens.colors.warningForeground,
    "--forge-error": tokens.colors.error,
    "--forge-error-fg": tokens.colors.errorForeground,
    "--forge-info": tokens.colors.info,
    "--forge-info-fg": tokens.colors.infoForeground,

    "--forge-space-xs": tokens.spacing.xs,
    "--forge-space-sm": tokens.spacing.sm,
    "--forge-space-md": tokens.spacing.md,
    "--forge-space-lg": tokens.spacing.lg,
    "--forge-space-xl": tokens.spacing.xl,
    "--forge-space-2xl": tokens.spacing["2xl"],

    "--forge-radius-none": tokens.radius.none,
    "--forge-radius-sm": tokens.radius.sm,
    "--forge-radius-md": tokens.radius.md,
    "--forge-radius-lg": tokens.radius.lg,
    "--forge-radius-xl": tokens.radius.xl,
    "--forge-radius-full": tokens.radius.full,

    "--font-forge-sans": tokens.fontFamily.sans,
    "--font-forge-mono": tokens.fontFamily.mono,
  };
}
