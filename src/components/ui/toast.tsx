"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { Check, X, Info } from "lucide-react";

type ToastTone = "success" | "info" | "error";
type Toast = { id: number; message: string; tone: ToastTone };

const ToastContext = createContext<{ toast: (message: string, tone?: ToastTone) => void } | null>(null);

let counter = 0;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((message: string, tone: ToastTone = "success") => {
    const id = ++counter;
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[min(92vw,22rem)] flex-col gap-2.5">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-2.5 border-[3px] border-ink p-3.5 shadow-[5px_5px_0_#0a0a0a] ${
              t.tone === "success" ? "bg-teal text-white" : t.tone === "error" ? "bg-red text-white" : "bg-yellow text-ink"
            } animate-in slide-in-from-bottom-2`}
          >
            <span className="mt-0.5 shrink-0">
              {t.tone === "success" ? <Check className="size-4" /> : t.tone === "error" ? <X className="size-4" /> : <Info className="size-4" />}
            </span>
            <p className="flex-1 text-sm font-bold leading-snug">{t.message}</p>
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="shrink-0 opacity-70 hover:opacity-100">
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  // Safe no-op fallback if used outside a provider (e.g. marketing pages).
  if (!ctx) return { toast: (_m: string, _t?: ToastTone) => {} };
  return ctx;
}
