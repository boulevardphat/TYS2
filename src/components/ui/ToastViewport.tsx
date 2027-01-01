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
            ? 'border-[#0b7a68]/35 text-[#064e42]'
            : toast.tone === 'warning'
            ? 'border-[#a15c07]/35 text-[#784204]'
            : toast.tone === 'danger'
            ? 'border-[#b91c1c]/35 text-[#881313]'
            : 'border-[var(--border-strong)] text-[var(--text-primary)]';

        return (
          <div
            key={toast.id}
            role="status"
            className={`glass-plane-strong pointer-events-auto flex items-center gap-2 rounded-[var(--radius-card)] border pl-4 pr-2 py-2.5 text-sm ${toneClasses}`}
          >
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] opacity-70 transition-opacity hover:bg-[#0f2a4a]/6 hover:opacity-100 cursor-pointer"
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
