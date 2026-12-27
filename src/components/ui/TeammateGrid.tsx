import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { TeamMember } from '../../types/app';
import { useAppState } from '../../context/AppStateContext';

interface TeammateGridProps {
  members: TeamMember[];
  currentUserId?: string;
}

export const TeammateGrid: React.FC<TeammateGridProps> = ({
  members,
  currentUserId,
}) => {
  const { pushToast } = useAppState();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      pushToast(`Đã sao chép ${label}.`, 'success');
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      pushToast(`Không thể sao chép tự động ${label}.`, 'warning');
    }
  };

  return (
    <div className="glass-plane grid grid-cols-1 border-t border-l border-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-5">
      {members.map((member) => {
        const isSelf = currentUserId === member.user_id;
        return (
          <div
            key={member.user_id}
            className={`flex flex-col border-b border-r border-[var(--border-hairline)] p-4 sm:p-5 ${
              isSelf ? 'bg-[#6fe7c9]/[0.07]' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tabular text-xs font-semibold text-[var(--accent-mint)]">
                0{member.member_order}
              </span>
              {isSelf && (
                <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-[var(--accent-aqua)]">
                  BẠN
                </span>
              )}
            </div>

            <div className="mt-3 sm:mt-4">
              <p className="font-display text-base font-bold text-[var(--text-primary)] leading-snug">
                {member.full_name}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{member.university}</p>
            </div>

            <div className="mt-4 sm:mt-5 space-y-1 border-t border-[var(--border-hairline)] pt-2.5 sm:pt-3 text-xs">
              <button
                type="button"
                onClick={() =>
                  handleCopy(member.email, `${member.user_id}-email`, 'email đồng đội')
                }
                className="flex min-h-[40px] sm:min-h-[30px] w-full items-center justify-between gap-2 text-left text-[var(--text-secondary)] hover:text-[var(--accent-mint)] transition-colors cursor-pointer"
                title={`Sao chép email ${member.email}`}
              >
                <span className="truncate">{member.email}</span>
                {copiedKey === `${member.user_id}-email` ? (
                  <Check size={14} strokeWidth={2} aria-hidden="true" className="shrink-0 text-[var(--accent-mint)]" />
                ) : (
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 opacity-70" />
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCopy(member.phone, `${member.user_id}-phone`, 'SĐT đồng đội')
                }
                className="flex min-h-[40px] sm:min-h-[30px] w-full items-center justify-between gap-2 text-left font-mono-tabular text-[var(--text-secondary)] hover:text-[var(--accent-mint)] transition-colors cursor-pointer"
                title={`Sao chép SĐT ${member.phone}`}
              >
                <span>{member.phone}</span>
                {copiedKey === `${member.user_id}-phone` ? (
                  <Check size={14} strokeWidth={2} aria-hidden="true" className="shrink-0 text-[var(--accent-mint)]" />
                ) : (
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 opacity-70" />
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
