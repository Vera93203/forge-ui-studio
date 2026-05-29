/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef } from "react";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The current numeric indicator of progress, bounded between 0 and 100
   * @default 0
   */
  value?: number;
  /**
   * Layout sizing heights
   * @default "md"
   */
  progressSize?: "xs" | "sm" | "md" | "lg";
  /**
   * Visual indicator colors for the progress indicator
   * @default "bg-[var(--forge-primary)]"
   */
  indicatorColor?: string;
}

/**
 * Forge UI Progress Bar Component
 */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ className = "", value = 0, progressSize = "md", indicatorColor = "bg-[var(--forge-primary)]", ...props }, ref) => {
    
    const clampedValue = Math.min(100, Math.max(0, value));

    const heightClasses = {
      xs: "h-1 rounded-[var(--forge-radius-none)]",
      sm: "h-2 rounded-[var(--forge-radius-sm)]",
      md: "h-3.5 rounded-[var(--forge-radius-md)]",
      lg: "h-5 rounded-[var(--forge-radius-lg)]",
    };

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`
          w-full overflow-hidden bg-slate-100 dark:bg-slate-800
          ${heightClasses[progressSize]}
          ${className}
        `}
        {...props}
      >
        <div
          className={`h-full transition-all duration-300 ease-out ${indicatorColor}`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    );
  }
);

Progress.displayName = "Progress";
