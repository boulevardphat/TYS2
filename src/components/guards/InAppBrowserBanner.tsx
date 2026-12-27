import React from 'react';
import { useAppState } from '../../context/AppStateContext';

export const InAppBrowserBanner: React.FC = () => {
  const { isInAppBrowser, pushToast } = useAppState();
  const [copied, setCopied] = React.useState(false);

  if (!isInAppBrowser) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      pushToast('Đã sao chép đường dẫn. Hãy mở bằng Safari hoặc Chrome.', 'success');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      pushToast('Không thể sao chép tự động. Vui lòng chọn và sao chép URL trên thanh địa chỉ.', 'warning');
    }
  };

  return (
    <div
      role="alert"
      className="border-b border-[#f4b860]/45 bg-[#2a200d]/92 text-[var(--text-primary)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong className="font-semibold text-[var(--status-warning)]">
            Bạn đang mở trong ứng dụng (Messenger / Facebook / Zalo).
          </strong>{' '}
          Đăng nhập Google có thể bị chặn. Bấm <strong>⋯</strong> →{' '}
          <strong>Mở bằng Safari / Chrome</strong>.
        </p>
        <button
          type="button"
          onClick={handleCopy}
          className="border border-[#f4b860]/55 bg-[#041026]/75 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[#041026] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? 'Đã sao chép' : 'Copy đường dẫn'}
        </button>
      </div>
    </div>
  );
};
