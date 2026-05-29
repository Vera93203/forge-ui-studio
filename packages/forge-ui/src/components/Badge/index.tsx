/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef } from "react";

export type BadgeVariant = "solid" | "secondary" | "outline" | "success" | "warning" | "error" | "info";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Style theme variant
   * @default "solid"
   */
  variant?: BadgeVariant;
  /**
   * If true, uses a capsule rounding pattern instead of regular tag borders
   * @default true
   */
  pill?: boolean;
}

/**
 * Forge UI Badge Pill component
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = "", variant = "solid", pill = true, children, ...props }, ref) => {
    
    const variantClasses: Record<BadgeVariant, string> = {
      solid: "bg-[var(--forge-primary)] text-[var(--forge-primary-fg)]",
      secondary: "bg-[var(--forge-secondary)] text-[var(--forge-secondary-fg)]",
      outline: "bg-transparent border border-[var(--forge-border)] text-[var(--forge-foreground)]",
      success: "bg-[var(--forge-success)]/10 text-[var(--forge-success)] border border-[var(--forge-success)]/20",
      warning: "bg-[var(--forge-warning)]/10 text-[var(--forge-warning)] border border-[var(--forge-warning)]/20",
      error: "bg-[var(--forge-error)]/10 text-[var(--forge-error)] border border-[var(--forge-error)]/20",
      info: "bg-[var(--forge-info)]/10 text-[var(--forge-info)] border border-[var(--forge-info)]/20",
    };

    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center justify-center text-[10px] font-bold tracking-wider uppercase
          h-5 px-2 py-0.5 select-none leading-none
          ${pill ? "rounded-full" : "rounded-[var(--forge-radius-sm)]"}
          ${variantClasses[variant]}
          ${className}
        `}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
