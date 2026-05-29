/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useCallback, useId } from "react";
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastItem {
  id: string;
  message: string;
  title?: string;
  type?: ToastType;
  duration?: number;
}

export interface ToastContextType {
  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, "id">) => string;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

/**
 * Toast Provider to wrap the root application and manage notifications
 */
export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((item: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newItem: ToastItem = {
      ...item,
      id,
      type: item.type || "info",
    };
    
    setToasts((prev) => [...prev, newItem]);

    if (item.duration !== 0) {
      setTimeout(() => {
        removeToast(id);
      }, item.duration || 4000);
    }

    return id;
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      {/* Toast container floating viewport inside bottom right corner */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be accessed through a ToastProvider wrapped container");
  }
  return context;
};

// Sub-component ToastCard
const ToastCard: React.FC<{ toast: ToastItem; onClose: () => void }> = ({ toast, onClose }) => {
  
  const iconMap: Record<ToastType, React.JSX.Element> = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
    error: <X className="h-5 w-5 text-red-500 border border-current rounded-full p-0.5" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
  };

  const borderStyles: Record<ToastType, string> = {
    success: "border-l-4 border-l-emerald-500",
    error: "border-l-4 border-l-red-500",
    warning: "border-l-4 border-l-amber-500",
    info: "border-l-4 border-l-blue-500",
  };

  return (
    <div
      role="alert"
      className={`
        pointer-events-auto flex items-start gap-3 w-full p-4
        bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
        shadow-lg rounded-[var(--forge-radius-md)] ring-1 ring-black/5 animate-fade-in-up
        ${borderStyles[toast.type || "info"]}
      `}
    >
      <div className="shrink-0 pt-0.5">
        {iconMap[toast.type || "info"]}
      </div>
      
      <div className="flex-1 flex flex-col gap-1 text-sm">
        {toast.title && <h4 className="font-semibold text-slate-900 dark:text-white leading-tight">{toast.title}</h4>}
        <p className="text-slate-600 dark:text-slate-300 leading-normal">{toast.message}</p>
      </div>

      <button
        onClick={onClose}
        aria-label="Dismiss toast"
        className="shrink-0 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-250"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
