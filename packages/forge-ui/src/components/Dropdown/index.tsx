/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";

export interface DropdownItem {
  key: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

export interface DropdownProps {
  /**
   * Action trigger element/node
   */
  trigger: React.ReactNode;
  /**
   * Item actions checklist
   */
  items: (DropdownItem | { type: "separator" })[];
  /**
   * Align placing direction limits
   * @default "right"
   */
  align?: "left" | "right";
}

/**
 * Forge UI Dropdown Menu component
 */
export const Dropdown: React.FC<DropdownProps> = ({ trigger, items, align = "right" }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleItemClick = (onClick?: () => void) => {
    if (onClick) onClick();
    setOpen(false);
  };

  const alignClass = align === "left" ? "left-0" : "right-0";

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <div onClick={() => setOpen((prev) => !prev)} className="inline-block cursor-pointer">
        {trigger}
      </div>

      {open && (
        <div
          role="menu"
          aria-orientation="vertical"
          className={`
            absolute top-full mt-1.5 z-40 bg-[var(--forge-background)] text-[var(--forge-foreground)]
            border border-[var(--forge-border)] rounded-[var(--forge-radius-md)] shadow-xl p-1
            min-w-[160px] animate-scale-up outline-none
            ${alignClass}
          `}
        >
          {items.map((item, idx) => {
            if ("type" in item && item.type === "separator") {
              return (
                <div
                  key={`sep-${idx}`}
                  className="h-px bg-[var(--forge-border)] my-1 mx-1.5"
                  role="separator"
                />
              );
            }

            const dropdownItem = item as DropdownItem;

            return (
              <button
                key={dropdownItem.key}
                role="menuitem"
                disabled={dropdownItem.disabled}
                onClick={() => handleItemClick(dropdownItem.onClick)}
                className={`
                  w-full text-left px-3 py-2 text-xs font-medium rounded-[var(--forge-radius-sm)]
                  inline-flex items-center gap-2 transition-colors cursor-pointer
                  disabled:opacity-50 disabled:cursor-not-allowed
                  ${
                    dropdownItem.danger
                      ? "text-[var(--forge-error)] hover:bg-[var(--forge-error)]/10"
                      : "hover:bg-[var(--forge-secondary)]"
                  }
                `}
              >
                {dropdownItem.icon && (
                  <span className="shrink-0 text-current opacity-80">{dropdownItem.icon}</span>
                )}
                <span className="flex-1">{dropdownItem.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
