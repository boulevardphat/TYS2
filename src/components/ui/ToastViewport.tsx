import React from 'react';
import { X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const ToastViewport: React.FC = () => {
  const { toasts, dismissToast } = useAppState();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed left-1/2 top-[max(4rem,calc(env(safe-area-inset-top)+4rem))] z-50 flex w-full max-w-md -translate-x-1/2 flex-col gap-2 px-4 md:top-20"
    >
      {toasts.map((toast) => {
        const toneClasses =
          toast.tone === 'success'
            ? 'border-[#6fe7c9]/55 text-[var(--accent-ice)]'
            : toast.tone === 'warning'
            ? 'border-[#f4b860]/55 text-[#fae3ba]'
            : toast.tone === 'danger'
            ? 'border-[#f27474]/55 text-[#ffd2d2]'
            : 'border-[var(--border-strong)] text-[var(--text-primary)]';

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-center gap-2 border bg-[#041026]/95 pl-4 pr-2 py-2.5 text-sm backdrop-blur-md ${toneClasses}`}
          >
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="flex h-9 w-9 shrink-0 items-center justify-center opacity-75 transition-opacity hover:opacity-100 cursor-pointer"
              aria-label="Đóng thông báo"
            >
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
