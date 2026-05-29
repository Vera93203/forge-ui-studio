/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, forwardRef } from "react";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Complete remote image source URL path
   */
  src?: string;
  /**
   * Backup initials content displayed if there is a load error
   */
  fallback: string;
  /**
   * Accessible description of user profile
   */
  alt?: string;
  /**
   * Layout dimension size scaling parameters
   * @default "md"
   */
  avatarSize?: "sm" | "md" | "lg" | "xl";
}

/**
 * Forge UI Avatar component with state fallback features
 */
export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ className = "", src, fallback, alt = "User avatar profile", avatarSize = "md", ...props }, ref) => {
    const [imgError, setImgError] = useState(false);

    const sizeClasses = {
      sm: "h-8 w-8 text-xs",
      md: "h-10 w-10 text-sm",
      lg: "h-14 w-14 text-lg",
      xl: "h-20 w-20 text-2xl",
    };

    return (
      <div
        ref={ref}
        className={`
          relative flex shrink-0 items-center justify-center overflow-hidden rounded-full
          bg-[var(--forge-secondary)] text-[var(--forge-secondary-fg)] border border-[var(--forge-border)]
          font-bold uppercase tracking-wider select-none
          ${sizeClasses[avatarSize]}
          ${className}
        `}
        title={alt}
        {...props}
      >
        {src && !imgError ? (
          <img
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover animate-fade-in"
          />
        ) : (
          <span className="animate-scale-up text-center flex items-center justify-center align-middle w-full h-full">
            {fallback.slice(0, 2)}
          </span>
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";
