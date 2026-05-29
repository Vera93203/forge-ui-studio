/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef, useId } from "react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /**
   * Loaded list of options to display
   */
  options?: SelectOption[];
  /**
   * The visual error message of the select component
   */
  error?: string;
  /**
   * Helper description label
   */
  helperText?: string;
  /**
   * Placeholder value to render when no valid item is picked
   */
  placeholder?: string;
  /**
   * Input sizing parameters
   * @default "md"
   */
  selectSize?: "sm" | "md" | "lg";
}

/**
 * Forge UI Select Component
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className = "",
      options = [],
      error,
      helperText,
      placeholder,
      selectSize = "md",
      required,
      id,
      children,
      ...props
    },
    ref
  ) => {
    const defaultId = useId();
    const selectId = id || defaultId;
    const errorId = `${selectId}-error`;
    const helperId = `${selectId}-helper`;

    const sizeClasses = {
      sm: "h-9 text-xs px-2 rounded-[var(--forge-radius-sm)]",
      md: "h-10 text-sm px-3 rounded-[var(--forge-radius-md)]",
      lg: "h-12 text-base px-4 rounded-[var(--forge-radius-lg)]",
    };

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <div className="relative w-full">
          <select
            ref={ref}
            id={selectId}
            required={required}
            aria-invalid={!!error}
            aria-describedby={
              error ? errorId : helperText ? helperId : undefined
            }
            className={`
              w-full bg-[var(--forge-background)] border text-[var(--forge-foreground)]
              transition-all duration-150 outline-none appearance-none cursor-pointer pr-10
              focus:ring-2 focus:ring-offset-2 focus:ring-[var(--forge-ring)] focus:border-[var(--forge-ring)]
              disabled:opacity-50 disabled:bg-[var(--forge-muted)] disabled:cursor-not-allowed
              ${error ? "border-[var(--forge-error)] focus:ring-[var(--forge-error)] focus:border-[var(--forge-error)]" : "border-[var(--forge-border)]"}
              ${sizeClasses[selectSize]}
              ${className}
            `}
            {...props}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}
            
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
                className="bg-[var(--forge-background)] text-[var(--forge-foreground)] text-sm py-1.5"
              >
                {opt.label}
              </option>
            ))}

            {/* Support nested standard children options */}
            {children}
          </select>

          {/* Custom Arrow indicator SVG */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--forge-muted-fg)] pointer-events-none select-none">
            <svg
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {error && (
          <p
            id={errorId}
            className="text-xs font-medium text-[var(--forge-error)]"
          >
            {error}
          </p>
        )}

        {!error && helperText && (
          <p id={helperId} className="text-xs text-[var(--forge-muted-fg)]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
