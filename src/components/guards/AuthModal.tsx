import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen, signInWithGoogle, user } = useAppState();
  const [email, setEmail] = useState(user.email);
  const [fullName, setFullName] = useState(user.full_name);

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    signInWithGoogle(email, fullName);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#020816]/82 backdrop-blur-sm"
        onClick={() => setAuthModalOpen(false)}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md border border-[var(--border-strong)] bg-[#041026]/95 p-6 sm:p-8 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setAuthModalOpen(false)}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-transparent text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-mint)] cursor-pointer"
          aria-label="Đóng hộp thoại đăng nhập"
          title="Đóng"
        >
          <X size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <p className="font-mono-tabular text-xs text-[var(--accent-mint)]">GOOGLE SIGN-IN</p>

        <h2
          id="auth-modal-title"
          className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]"
        >
          Đăng nhập thí sinh
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          Đăng nhập bằng tài khoản Google để nộp hồ sơ Vòng 1, đặt lịch phỏng vấn và theo dõi kết quả xuyên suốt cuộc thi.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label
              htmlFor="auth-fullname"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Họ và tên
            </label>
            <input
              id="auth-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[#06142e]/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Tài khoản Google (Gmail)
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[#06142e]/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="tys2-shine mt-2 flex w-full items-center justify-center border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-4 py-3 text-sm font-semibold text-[#041026] transition-opacity hover:opacity-95 cursor-pointer"
          >
            Tiếp tục với tài khoản Google
          </button>
        </form>
      </div>
    </div>
  );
};
