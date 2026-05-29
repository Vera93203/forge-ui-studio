/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef } from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Custom shape modifier
   * @default "rect"
   */
  variant?: "rect" | "circle" | "text";
  /**
   * If true, keeps animating the pulse shimmer
   * @default true
   */
  animate?: boolean;
}

/**
 * Forge UI Skeleton Loader Component
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className = "", variant = "rect", animate = true, ...props }, ref) => {
    
    const variantClasses = {
      rect: "rounded-[var(--forge-radius-md)]",
      circle: "rounded-full aspect-square",
      text: "h-3.5 rounded w-3/4 my-1",
    };

    const pulseClass = animate ? "animate-pulse" : "";

    return (
      <div
        ref={ref}
        className={`
          bg-slate-200 dark:bg-slate-800/80
          ${variantClasses[variant]}
          ${pulseClass}
          ${className}
        `}
        styles={{ minHeight: variant === "text" ? undefined : "1.25rem" }}
        {...props}
      />
    );
  }
);

Skeleton.displayName = "Skeleton";
