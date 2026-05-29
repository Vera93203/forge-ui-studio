/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef, useId } from "react";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /**
   * Name property for group coordination
   */
  name: string;
  /**
   * Currently active selected value
   */
  value?: string;
  /**
   * Callback triggers on selection change
   */
  onChange?: (val: string) => void;
  /**
   * List of items to render
   */
  options?: RadioOption[];
  /**
   * Sizing scale
   */
  flexDirection?: "row" | "col";
  /**
   * Label title for this whole set
   */
  label?: string;
  className?: string;
}

/**
 * Forge UI Custom Radio Group Component
 */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      name,
      value,
      onChange,
      options = [],
      flexDirection = "col",
      label,
      className = "",
    },
    ref
  ) => {
    return (
      <div ref={ref} className={`flex flex-col gap-2 ${className}`}>
        {label && (
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--forge-muted-fg)]">
            {label}
          </span>
        )}
        <div
          className={`flex gap-4 ${
            flexDirection === "row" ? "flex-row flex-wrap" : "flex-col"
          }`}
          role="radiogroup"
          aria-label={label}
        >
          {options.map((option) => {
            const optId = `radio-${name}-${option.value}`;
            const isChecked = value === option.value;

            return (
              <div
                key={option.value}
                className="flex items-start gap-3 select-none"
              >
                <div className="relative flex items-center h-5">
                  <input
                    type="radio"
                    id={optId}
                    name={name}
                    value={option.value}
                    checked={isChecked}
                    disabled={option.disabled}
                    onChange={() => onChange?.(option.value)}
                    className="
                      peer h-4.5 w-4.5 rounded-full border border-[var(--forge-border)]
                      bg-[var(--forge-background)] text-[var(--forge-primary)]
                      transition-all duration-150 outline-none cursor-pointer
                      focus:ring-2 focus:ring-offset-2 focus:ring-[var(--forge-ring)]
                      disabled:opacity-50 disabled:cursor-not-allowed
                    "
                  />
                  {/* Radio dot custom animation */}
                  <div
                    className={`
                      absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      h-2 w-2 rounded-full bg-[var(--forge-primary)]
                      pointer-events-none scale-0 transition-transform duration-100
                      peer-checked:scale-100 peer-disabled:bg-slate-400
                    `}
                  />
                </div>

                <div className="flex flex-col leading-none">
                  <label
                    htmlFor={optId}
                    className={`text-sm font-medium cursor-pointer text-[var(--forge-foreground)] ${
                      option.disabled ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {option.label}
                  </label>
                  {option.description && (
                    <p className="text-xs text-[var(--forge-muted-fg)] mt-1">
                      {option.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

RadioGroup.displayName = "RadioGroup";
