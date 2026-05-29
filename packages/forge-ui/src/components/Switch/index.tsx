/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef, useId } from "react";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /**
   * Explanatory label displayed alongside the switch
   */
  label?: string;
  /**
   * Description message rendered lower
   */
  description?: string;
  /**
   * Layout size scaling
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
}

/**
 * Forge UI Switch / Toggle Component
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className = "", label, description, checked, defaultChecked, size = "md", id, ...props }, ref) => {
    const defaultId = useId();
    const switchId = id || defaultId;

    const sizeClasses = {
      sm: {
        track: "w-8 h-4.5 p-0.5",
        thumb: "h-3.5 w-3.5 data-[state=checked]:translate-x-3.5",
      },
      md: {
        track: "w-11 h-6 p-0.5",
        thumb: "h-5 w-5 data-[state=checked]:translate-x-5",
      },
      lg: {
        track: "w-14 h-7.5 p-0.5",
        thumb: "h-6.5 w-6.5 data-[state=checked]:translate-x-6.5",
      },
    };

    // Keep track of active state internally if uncontrolled, or respect props if controlled
    const [isChecked, setIsChecked] = React.useState(checked ?? defaultChecked ?? false);
    
    React.useEffect(() => {
      if (checked !== undefined) {
        setIsChecked(checked);
      }
    }, [checked]);

    const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (checked === undefined) {
        setIsChecked(e.target.checked);
      }
      props.onChange?.(e);
    };

    return (
      <div className="flex items-start gap-3 select-none">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            ref={ref}
            id={switchId}
            checked={isChecked}
            onChange={handleToggle}
            className="sr-only peer"
            {...props}
          />
          
          {/* Custom Track */}
          <div
            data-state={isChecked ? "checked" : "unchecked"}
            className={`
              rounded-full bg-slate-200 dark:bg-slate-700
              transition-colors duration-200 ease-in-out outline-none
              peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-[var(--forge-ring)]
              peer-disabled:opacity-50 peer-disabled:cursor-not-allowed
              data-[state=checked]:bg-[var(--forge-primary)]
              ${sizeClasses[size].track}
              ${className}
            `}
          >
            {/* Custom Thumb */}
            <div
              data-state={isChecked ? "checked" : "unchecked"}
              className={`
                rounded-full bg-white shadow-sm ring-0
                transition-transform duration-200 ease-in-out transform translate-x-0
                ${sizeClasses[size].thumb}
              `}
            />
          </div>
        </label>

        {label && (
          <div className="flex flex-col gap-0.5 leading-none justify-center">
            <label
              htmlFor={switchId}
              className={`text-sm font-medium cursor-pointer text-[var(--forge-foreground)] ${
                props.disabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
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

Switch.displayName = "Switch";
