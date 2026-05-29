/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";

export interface PopoverProps {
  /**
   * Interactive trigger component/button
   */
  trigger: React.ReactNode;
  /**
   * Inside card view content
   */
  children?: React.ReactNode;
  /**
   * Standard direction placing
   * @default "bottom"
   */
  align?: "left" | "right" | "center";
}

/**
 * Forge UI Popover Component
 */
export const Popover: React.FC<PopoverProps> = ({ trigger, children, align = "center" }) => {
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

  const alignmentClasses = {
    left: "left-0",
    right: "right-0",
    center: "left-1/2 -translate-x-1/2",
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <div onClick={() => setOpen((prev) => !prev)} className="inline-block">
        {trigger}
      </div>

      {open && (
        <div
          className={`
            absolute top-full mt-2 z-40 bg-[var(--forge-background)] text-[var(--forge-foreground)]
            border border-[var(--forge-border)] rounded-[var(--forge-radius-lg)] shadow-xl p-4
            min-w-[200px] max-w-sm animate-scale-up outline-none
            ${alignmentClasses[align]}
          `}
        >
          {children}
        </div>
      )}
    </div>
  );
};
