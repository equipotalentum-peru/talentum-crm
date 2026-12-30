"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  AlertCircle,
  CheckCircle2,
  Info,
  TriangleAlert,
  X,
} from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

type ToastMessage = {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration: number;
};

type ToastInput = {
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
};

type ToastContextValue = {
  showToast: (toast: ToastInput) => void;
  dismissToast: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const toastStyles = {
  success: {
    icon: CheckCircle2,
    color: "text-[#16834b]",
    background: "bg-[#e9f9f0]",
    border: "border-l-[#20a65b]",
  },
  error: {
    icon: AlertCircle,
    color: "text-[#d43e4b]",
    background: "bg-[#fff0f1]",
    border: "border-l-[#dc3545]",
  },
  warning: {
    icon: TriangleAlert,
    color: "text-[#a96c12]",
    background: "bg-[#fff7e8]",
    border: "border-l-[#e5a12b]",
  },
  info: {
    icon: Info,
    color: "text-[#3865b5]",
    background: "bg-[#edf4ff]",
    border: "border-l-[#4b83db]",
  },
};

export function ToastProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const timers = useRef(
    new Map<string, ReturnType<typeof setTimeout>>(),
  );

  const dismissToast = useCallback((id: string) => {
    const timer = timers.current.get(id);

    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }

    setToasts((previous) =>
      previous.filter((toast) => toast.id !== id),
    );
  }, []);

  const showToast = useCallback(
    (input: ToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;

      const toast: ToastMessage = {
        id,
        type: input.type,
        title: input.title,
        description: input.description,
        duration: input.duration ?? 4500,
      };

      setToasts((previous) => [...previous, toast]);

      const timer = setTimeout(() => {
        dismissToast(id);
      }, toast.duration);

      timers.current.set(id, timer);
    },
    [dismissToast],
  );

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => clearTimeout(timer));
      timers.current.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}

      {/* Contenedor global */}
      <div
        className="pointer-events-none fixed right-5 top-5 z-[200] flex w-[calc(100%-40px)] max-w-[390px] flex-col gap-3"
        aria-live="polite"
        aria-relevant="additions removals"
      >
        {toasts.map((toast) => {
          const style = toastStyles[toast.type];
          const Icon = style.icon;

          return (
            <div
              key={toast.id}
              role={toast.type === "error" ? "alert" : "status"}
              className={`pointer-events-auto flex items-start gap-3 overflow-hidden rounded-xl border border-[#e8eaf0] border-l-[4px] ${style.border} bg-white p-4 shadow-[0_10px_35px_rgba(20,40,75,0.16)] animate-in slide-in-from-right-4 fade-in duration-200`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.background} ${style.color}`}
              >
                <Icon size={19} />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-[13px] font-bold text-[#203450]">
                  {toast.title}
                </p>

                {toast.description && (
                  <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#7b8798]">
                    {toast.description}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Cerrar notificación"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#8993a2] transition hover:bg-[#f1f2f7] hover:text-[#34445b]"
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast debe utilizarse dentro de ToastProvider.",
    );
  }

  return context;
}