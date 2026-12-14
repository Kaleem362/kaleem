import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  subtitle?: string;
}

export function Modal({ isOpen, onClose, title, subtitle, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="case-dialog"
    >
      <div className="case-dialog-inner">
        <div className="flex items-start justify-between gap-3 border-b border-line pb-5 mb-6">
          <div>
            <h3 id={titleId} className="text-xl sm:text-2xl font-extrabold text-ink font-display">{title}</h3>
            {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} className="icon-button" aria-label="Close case study">
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-6 text-copy">{children}</div>
      </div>
    </dialog>
  );
}
