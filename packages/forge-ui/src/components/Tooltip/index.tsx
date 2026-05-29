/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

export interface TooltipProps {
  /**
   * Explanatory text rendered inside the bubble
   */
  content: string;
  /**
   * The trigger element (e.g. Button or Icon)
   */
  children: React.ReactElement;
  /**
   * Bubble alignment placement direction
   * @default "top"
   */
  position?: "top" | "bottom" | "left" | "right";
}

/**
 * Forge UI Tooltip component supporting keyboard focus disclosure
 */
export const Tooltip: React.FC<TooltipProps> = ({ content, children, position = "top" }) => {
  const [visible, setVisible] = useState(false);

  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  // Clone child to apply focus/hover attributes nicely
  const child = React.Children.only(children);
  const triggerElement = React.cloneElement(child, {
    onMouseEnter: (e: any) => {
      setVisible(true);
      child.props.onMouseEnter?.(e);
    },
    onMouseLeave: (e: any) => {
      setVisible(false);
      child.props.onMouseLeave?.(e);
    },
    onFocus: (e: any) => {
      setVisible(true);
      child.props.onFocus?.(e);
    },
    onBlur: (e: any) => {
      setVisible(false);
      child.props.onBlur?.(e);
    },
  });

  return (
    <div className="relative inline-block select-none">
      {triggerElement}
      
      {visible && (
        <div
          role="tooltip"
          className={`
            absolute z-50 px-2.5 py-1 text-xs font-semibold rounded-[var(--forge-radius-sm)]
            bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md
            whitespace-nowrap pointer-events-none animate-fade-in
            ${positionClasses[position]}
          `}
        >
          {content}
        </div>
      )}
    </div>
  );
};
