/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { forwardRef } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "link"
  | "success"
  | "danger";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

// Generic polymorphic type definition for Forge components
export type AsProp<T extends React.ElementType> = {
  as?: T;
};

export type PolymorphicComponentProps<
  T extends React.ElementType,
  Props = {}
> = Props & AsProp<T> & Omit<React.ComponentPropsWithRef<T>, keyof Props | "as">;

export interface BaseButtonProps {
  /**
   * The visual variant style of the button
   * @default "primary"
   */
  variant?: ButtonVariant;
  /**
   * The padding and text size scaling of the button
   * @default "md"
   */
  size?: ButtonSize;
  /**
   * If true, displays a loading spinner instead of any icons, and disables interaction
   * @default false
   */
  isLoading?: boolean;
  /**
   * Optional icon to render BEFORE the button text
   */
  startIcon?: React.ReactNode;
  /**
   * Optional icon to render AFTER the button text
   */
  endIcon?: React.ReactNode;
}

export type ButtonProps<T extends React.ElementType = "button"> =
  PolymorphicComponentProps<T, BaseButtonProps>;

/**
 * Forge UI Polymorphic Button Component
 * Highly accessible, support 7 style variants, full loading state indicators, and keyboard focus rings.
 */
export const Button = forwardRef(
  <T extends React.ElementType = "button">(
    {
      as,
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      startIcon = null,
      endIcon = null,
      disabled,
      className = "",
      ...props
    }: ButtonProps<T>,
    ref: React.ComponentRef<T>
  ) => {
    const Component: React.ElementType = as || "button";

    // Build the tailwind design tokens dynamically from Forge custom variables
    const baseClasses =
      "inline-flex items-center justify-center font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

    // Variant mapping using the core Forge design tokens
    const variantClasses: Record<ButtonVariant, string> = {
      primary:
        "bg-[var(--forge-primary)] text-[var(--forge-primary-fg)] hover:bg-[var(--forge-primary-hover)] focus-visible:ring-[var(--forge-ring)]",
      secondary:
        "bg-[var(--forge-secondary)] text-[var(--forge-secondary-fg)] hover:bg-[var(--forge-secondary-hover)] focus-visible:ring-[var(--forge-ring)]",
      outline:
        "bg-transparent border border-[var(--forge-border)] text-[var(--forge-foreground)] hover:bg-[var(--forge-secondary)] focus-visible:ring-[var(--forge-ring)]",
      ghost:
        "bg-transparent text-[var(--forge-foreground)] hover:bg-[var(--forge-secondary)] focus-visible:ring-[var(--forge-ring)]",
      link: "bg-transparent text-[var(--forge-primary)] hover:underline underline-offset-4 p-0 !h-auto active:scale-100",
      success:
        "bg-[var(--forge-success)] text-[var(--forge-success-fg)] hover:opacity-90 focus-visible:ring-[var(--forge-success)]",
      danger:
        "bg-[var(--forge-error)] text-[var(--forge-error-fg)] hover:opacity-90 focus-visible:ring-[var(--forge-error)]",
    };

    // Sizing maps
    const sizeClasses: Record<ButtonSize, string> = {
      xs: "h-7 px-2.5 text-xs rounded-[var(--forge-radius-sm)] gap-1",
      sm: "h-9 px-3.5 text-sm rounded-[var(--forge-radius-sm)] gap-1.5",
      md: "h-10 px-5 text-sm rounded-[var(--forge-radius-md)] gap-2",
      lg: "h-12 px-6 text-base rounded-[var(--forge-radius-lg)] gap-2.5",
      xl: "h-14 px-8 text-lg rounded-[var(--forge-radius-xl)] gap-3",
    };

    const isButtonDisabled = disabled || isLoading;

    return (
      <Component
        ref={ref}
        disabled={isButtonDisabled}
        aria-busy={isLoading ? "true" : undefined}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            id="button-loading-spinner"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}

        {!isLoading && startIcon && (
          <span className="flex shrink-0 items-center justify-center align-middle">
            {startIcon}
          </span>
        )}

        <span>{children}</span>

        {!isLoading && endIcon && (
          <span className="flex shrink-0 items-center justify-center align-middle">
            {endIcon}
          </span>
        )}
      </Component>
    );
  }
);

Button.displayName = "Button";
