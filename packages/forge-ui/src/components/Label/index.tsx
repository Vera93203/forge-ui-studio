/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef } from "react";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /**
   * If true, displays a small red mark denoting field necessity
   */
  required?: boolean;
}

/**
 * Forge UI Label Component
 */
export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ children, required, className = "", ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={`text-xs font-semibold uppercase tracking-wider text-[var(--forge-foreground)] select-none flex items-center gap-0.5 ${className}`}
        {...props}
      >
        <span>{children}</span>
        {required && (
          <span className="text-[var(--forge-error)] font-bold ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
    );
  }
);

Label.displayName = "Label";
