/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

export interface DrawerProps {
  /**
   * Controlled indicator for visibility
   */
  open: boolean;
  /**
   * Dismiss callback
   */
  onClose: () => void;
  /**
   * Title heading for the drawer
   */
  title?: string;
  /**
   * View details body
   */
  children?: React.ReactNode;
  /**
   * Slide placement side
   * @default "right"
   */
  placement?: "left" | "right";
  /**
   * Drawer width size
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | "xl";
}

/**
 * Forge UI Side Drawer component (off-canvas panel)
 */
export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  title,
  children,
  placement = "right",
  size = "md",
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Esc listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Lock scroll bar on body when modal is visible
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const placementClasses = {
    right: "right-0 top-0 bottom-0 h-full border-l animate-slide-in-right",
    left: "left-0 top-0 bottom-0 h-full border-r animate-slide-in-left",
  };

  const widthClasses = {
    sm: "max-w-xs",
    md: "max-w-sm",
    lg: "max-w-md",
    xl: "max-w-xl",
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex cursor-pointer"
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={panelRef}
        className={`
          absolute w-full bg-[var(--forge-background)] text-[var(--forge-foreground)] border-[var(--forge-border)]
          p-6 shadow-2xl flex flex-col gap-5 cursor-default
          ${placementClasses[placement]}
          ${widthClasses[size]}
        `}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between pointer-events-auto">
          {title ? (
            <h3 className="text-lg font-bold tracking-tight">
              {title}
            </h3>
          ) : (
            <div />
          )}
          <button
            onClick={onClose}
            aria-label="Close drawer panel"
            className="p-1.5 hover:bg-[var(--forge-secondary)] text-[var(--forge-muted-fg)] hover:text-[var(--forge-foreground)] rounded-full transition-colors cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Content viewport scroll */}
        <div className="flex-1 overflow-y-auto pr-1" id="drawer-scroll-container">
          {children}
        </div>
      </div>
    </div>
  );
};
