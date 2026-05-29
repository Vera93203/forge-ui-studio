/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef, useId } from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * The visual error state of the textarea
   */
  error?: string;
  /**
   * Explanatory text rendered below the input
   */
  helperText?: string;
}

/**
 * Forge UI Textarea Component
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", error, helperText, required, id, rows = 4, ...props }, ref) => {
    const defaultId = useId();
    const textareaId = id || defaultId;
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <textarea
          ref={ref}
          id={textareaId}
          required={required}
          rows={rows}
          aria-invalid={!!error}
          aria-describedby={
            error ? errorId : helperText ? helperId : undefined
          }
          className={`
            w-full bg-[var(--forge-background)] border text-[var(--forge-foreground)]
            rounded-[var(--forge-radius-md)] p-3 text-sm
            transition-all duration-150 outline-none resize-y min-h-[80px]
            placeholder:text-[var(--forge-muted-fg)] placeholder:opacity-75
            focus:ring-2 focus:ring-offset-2 focus:ring-[var(--forge-ring)] focus:border-[var(--forge-ring)]
            disabled:opacity-50 disabled:bg-[var(--forge-muted)] disabled:cursor-not-allowed
            ${error ? "border-[var(--forge-error)] focus:ring-[var(--forge-error)] focus:border-[var(--forge-error)]" : "border-[var(--forge-border)]"}
            ${className}
          `}
          {...props}
        />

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

Textarea.displayName = "Textarea";
