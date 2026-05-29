/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef, useId } from "react";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /**
   * Explanatory label displayed alongside the checkbox
   */
  label?: React.ReactNode;
  /**
   * Description message rendered of smaller, muted style below
   */
  description?: string;
  /**
   * The visual error state style
   */
  error?: boolean;
}

/**
 * Forge UI Custom Checkbox Component
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className = "", label, description, error, id, ...props }, ref) => {
    const defaultId = useId();
    const checkboxId = id || defaultId;

    return (
      <div className="flex items-start gap-3 select-none">
        <div className="relative flex items-center h-5">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className={`
              peer h-4 w-4 shrink-0 rounded-[var(--forge-radius-sm)] border
              bg-[var(--forge-background)] text-[var(--forge-primary)]
              transition-all duration-150 outline-none cursor-pointer
              focus:ring-2 focus:ring-offset-2 focus:ring-[var(--forge-ring)]
              disabled:opacity-50 disabled:cursor-not-allowed
              ${error ? "border-[var(--forge-error)]" : "border-[var(--forge-border)]"}
              ${className}
            `}
            {...props}
          />
          {/* Custom Checkmark Overlay (controlled by native peer checked) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none peer-checked:opacity-100 transition-opacity duration-100 text-white dark:text-[var(--forge-background)]">
            <svg
              className="h-3 w-3 fill-current font-bold"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {label && (
          <div className="flex flex-col gap-0.5 justify-center leading-none">
            <label
              htmlFor={checkboxId}
              className={`text-sm font-medium cursor-pointer text-[var(--forge-foreground)] peer-disabled:cursor-not-allowed peer-disabled:opacity-50`}
            >
              {label}
            </label>
            {description && (
              <p className="text-xs text-[var(--forge-muted-fg)] leading-normal">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
