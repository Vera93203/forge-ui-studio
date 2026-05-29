/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef } from "react";

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Layout sizing scale for standard spinner indicators
   * @default "md"
   */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /**
   * Color matching classes
   * @default "text-current"
   */
  color?: string;
}

/**
 * Forge UI Spinner component for generic loader cues
 */
export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className = "", size = "md", color = "text-[var(--forge-primary)]", ...props }, ref) => {
    
    const sizeClasses = {
      xs: "h-3.5 w-3.5 stroke-[3px]",
      sm: "h-5 w-5 stroke-[2.5px]",
      md: "h-8 w-8 stroke-[2px]",
      lg: "h-12 w-12 stroke-[1.75px]",
      xl: "h-16 w-16 stroke-[1.5px]",
    };

    return (
      <div
        ref={ref}
        role="status"
        aria-label="Loading indicator"
        className={`inline-flex items-center justify-center ${color} ${className}`}
        {...props}
      >
        <svg
          className={`animate-spin ${sizeClasses[size]}`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-20"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-80"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    );
  }
);

Spinner.displayName = "Spinner";
