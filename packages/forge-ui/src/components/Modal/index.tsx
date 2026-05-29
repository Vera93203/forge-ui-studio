/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

export interface ModalProps {
  /**
   * Controlled indicator for modal visibility
   */
  open: boolean;
  /**
   * Set visibility indicator to false callback
   */
  onClose: () => void;
  /**
   * Modal container title
   */
  title?: string;
  /**
   * Body content node
   */
  children?: React.ReactNode;
  /**
   * If true, keeps close operations safe from background clicks
   * @default false
   */
  preventCloseOnBackdropClick?: boolean;
  /**
   * Container size width matching
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

/**
 * Forge UI Modal Dialog Component
 */
export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  children,
  preventCloseOnBackdropClick = false,
  size = "md",
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Esc keyboard dismiss listener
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
    if (preventCloseOnBackdropClick) return;
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const widthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-2xl",
    full: "max-w-[calc(100vw-2rem)] md:max-w-[92vw] h-[92vh]",
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="forge-modal-title"
    >
      <div
        ref={modalRef}
        className={`
          w-full bg-[var(--forge-background)] text-[var(--forge-foreground)] border border-[var(--forge-border)]
          p-6 rounded-[var(--forge-radius-xl)] shadow-2xl relative
          flex flex-col gap-4 animate-scale-up
          ${widthClasses[size]}
        `}
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between">
          {title ? (
            <h3 id="forge-modal-title" className="text-lg font-bold tracking-tight">
              {title}
            </h3>
          ) : (
            <div />
          )}
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 hover:bg-[var(--forge-secondary)] text-[var(--forge-muted-fg)] hover:text-[var(--forge-foreground)] rounded-full transition-colors cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable contents */}
        <div className="overflow-y-auto max-h-[70vh] flex-1 pr-1" id="modal-nested-scroller">
          {children}
        </div>
      </div>
    </div>
  );
};
