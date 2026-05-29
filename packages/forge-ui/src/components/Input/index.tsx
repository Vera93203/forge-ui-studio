/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef, useId } from "react";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /**
   * The visual error state of the input
   */
  error?: string;
  /**
   * Explanatory text rendered below the input
   */
  helperText?: string;
  /**
   * Optional icon to render inside the start of the input
   */
  startIcon?: React.ReactNode;
  /**
   * Optional icon to render inside the end of the input
   */
  endIcon?: React.ReactNode;
  /**
   * Sizing scale
   * @default "md"
   */
  inputSize?: "sm" | "md" | "lg";
}

/**
 * Forge UI Input Component
 * Features fully accessible focus states, dark-theme custom styling, and error handling.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      error,
      helperText,
      startIcon,
      endIcon,
      inputSize = "md",
      required,
      id,
      ...props
    },
    ref
  ) => {
    const defaultId = useId();
    const inputId = id || defaultId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const sizeClasses = {
      sm: "h-9 text-xs px-2.5 rounded-[var(--forge-radius-sm)]",
      md: "h-10 text-sm px-3 rounded-[var(--forge-radius-md)]",
      lg: "h-12 text-base px-4 rounded-[var(--forge-radius-lg)]",
    };

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <div className="relative flex items-center w-full">
          {startIcon && (
            <div className="absolute left-3 flex items-center justify-center text-[var(--forge-muted-fg)] pointer-events-none select-none">
              {startIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            required={required}
            aria-invalid={!!error}
            aria-describedby={
              error ? errorId : helperText ? helperId : undefined
            }
            className={`
              w-full bg-[var(--forge-background)] border text-[var(--forge-foreground)]
              transition-all duration-150 outline-none
              placeholder:text-[var(--forge-muted-fg)] placeholder:opacity-75
              focus:ring-2 focus:ring-offset-2 focus:ring-[var(--forge-ring)] focus:border-[var(--forge-ring)]
              disabled:opacity-50 disabled:bg-[var(--forge-muted)] disabled:cursor-not-allowed
              ${startIcon ? "pl-9" : ""}
              ${endIcon ? "pr-9" : ""}
              ${error ? "border-[var(--forge-error)] focus:ring-[var(--forge-error)] focus:border-[var(--forge-error)]" : "border-[var(--forge-border)]"}
              ${sizeClasses[inputSize]}
              ${className}
            `}
            {...props}
          />

          {endIcon && (
            <div className="absolute right-3 flex items-center justify-center text-[var(--forge-muted-fg)] pointer-events-none select-none">
              {endIcon}
            </div>
          )}
        </div>

        {error && (
          <p
            id={errorId}
            className="text-xs font-medium text-[var(--forge-error)] flex items-center gap-1"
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

Input.displayName = "Input";
