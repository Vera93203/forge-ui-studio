/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef } from "react";
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from "lucide-react";

export type AlertSeverity = "info" | "success" | "warning" | "error";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Impact warning level severity of notification block
   * @default "info"
   */
  severity?: AlertSeverity;
  /**
   * Inline title header of alert message
   */
  title?: string;
  /**
   * Optional close button callback
   */
  onClose?: () => void;
  /**
   * If true, uses a slightly filled theme instead of outline border
   */
  filled?: boolean;
}

/**
 * Forge UI Alert Component
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className = "", severity = "info", title, children, onClose, filled = false, ...props }, ref) => {
    
    // Choose icons based on type
    const icons: Record<AlertSeverity, React.JSX.Element> = {
      info: <Info className="h-5 w-5 shrink-0 text-[var(--forge-info)]" />,
      success: <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--forge-success)]" />,
      warning: <AlertTriangle className="h-5 w-5 shrink-0 text-[var(--forge-warning)]" />,
      error: <AlertCircle className="h-5 w-5 shrink-0 text-[var(--forge-error)]" />,
    };

    // Styling themes
    const themes: Record<AlertSeverity, { border: string; filledBg: string; text: string }> = {
      info: {
        border: "border-[var(--forge-info)]/30 bg-[var(--forge-info)]/5",
        filledBg: "bg-[var(--forge-info)] text-[var(--forge-info-fg)]",
        text: "text-[var(--forge-foreground)]",
      },
      success: {
        border: "border-[var(--forge-success)]/30 bg-[var(--forge-success)]/5",
        filledBg: "bg-[var(--forge-success)] text-[var(--forge-success-fg)]",
        text: "text-[var(--forge-foreground)]",
      },
      warning: {
        border: "border-[var(--forge-warning)]/30 bg-[var(--forge-warning)]/5",
        filledBg: "bg-[var(--forge-warning)] text-[var(--forge-warning-fg)]",
        text: "text-[var(--forge-foreground)]",
      },
      error: {
        border: "border-[var(--forge-error)]/30 bg-[var(--forge-error)]/5",
        filledBg: "bg-[var(--forge-error)] text-[var(--forge-error-fg)]",
        text: "text-[var(--forge-foreground)]",
      },
    };

    const containerStyle = filled
      ? themes[severity].filledBg
      : `border ${themes[severity].border} ${themes[severity].text}`;

    return (
      <div
        ref={ref}
        role="alert"
        className={`
          flex items-start gap-3 w-full p-4 rounded-[var(--forge-radius-lg)]
          text-sm transition-all duration-200
          ${containerStyle}
          ${className}
        `}
        {...props}
      >
        <div className="flex shrink-0">
          {filled ? (
            // In filled mode, make icon match the color or high contrast white
            <div className="text-white dark:text-black">
              {React.cloneElement(icons[severity], { className: "h-5 w-5 shrink-0 text-current" })}
            </div>
          ) : (
            icons[severity]
          )}
        </div>

        <div className="flex-1 flex flex-col gap-1 leading-normal">
          {title && (
            <h5 className={`font-semibold tracking-tight ${filled ? "text-current" : ""}`}>
              {title}
            </h5>
          )}
          {children && (
            <div className={`${filled && !title ? "font-medium" : "opacity-90"}`}>
              {children}
            </div>
          )}
        </div>

        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close alert notification"
            className="flex shrink-0 p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";
