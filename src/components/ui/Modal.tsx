import { X } from "lucide-react";
import type { ReactNode } from "react";
import { IconButton } from "./IconButton";

type ModalProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
};

export function Modal({ open, title, children, onClose }: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" role="presentation">
      <section
        className="w-full max-w-lg animate-slide-up rounded-xl border border-border bg-surface p-5 shadow-lift"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="modal-title" className="text-lg font-semibold text-foreground">
            {title}
          </h2>
          <IconButton label="Close modal" icon={<X className="h-4 w-4" />} onClick={onClose} />
        </div>
        {children}
      </section>
    </div>
  );
}
