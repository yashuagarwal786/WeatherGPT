import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import { IconButton } from "./IconButton";

type ToastTone = "info" | "success";
type ToastMessage = {
  id: number;
  title: string;
  tone: ToastTone;
};

type ToastContextValue = {
  notify: (title: string, tone?: ToastTone) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  const value = useMemo<ToastContextValue>(
    () => ({
      notify: (title, tone = "info") => {
        const id = Date.now();
        setMessages((current) => [...current, { id, title, tone }]);
        window.setTimeout(() => {
          setMessages((current) => current.filter((message) => message.id !== id));
        }, 3600);
      },
    }),
    [],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3" aria-live="polite">
        {messages.map((message) => {
          const Icon = message.tone === "success" ? CheckCircle2 : Info;

          return (
            <div key={message.id} className="glass-panel flex items-center gap-3 rounded-lg p-3 shadow-lift">
              <Icon className="h-5 w-5 shrink-0 text-accent" />
              <p className="min-w-0 flex-1 text-sm font-medium text-foreground">{message.title}</p>
              <IconButton
                label="Dismiss notification"
                icon={<X className="h-4 w-4" />}
                className="h-8 w-8 border-transparent shadow-none"
                onClick={() => setMessages((current) => current.filter((item) => item.id !== message.id))}
              />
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
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
