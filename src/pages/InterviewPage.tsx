import React, { useMemo, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { SplitRoundLayout } from '../components/layout/SplitRoundLayout';
import { INTERVIEW_DAYS } from '../content/siteContent';
import { useAppState } from '../context/AppStateContext';
import {
  buildIcsDownload,
  formatSlotDateDisplay,
  formatVnDateTime,
  triggerTextDownload,
} from '../lib/validation';

export const InterviewPage: React.FC = () => {
  const {
    config,
    isAuthenticated,
    setAuthModalOpen,
    user,
    interviewSlots,
    booking,
    bookInterviewSlot,
    pushToast,
  } = useAppState();

  const [selectedDate, setSelectedDate] = useState(INTERVIEW_DAYS[0].date);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(booking?.slot_id ?? null);
  const [panelFilter, setPanelFilter] = useState<string>('Tất cả');
  const [editing, setEditing] = useState(false);

  const isEligible = ['passed_r1', 'passed_r2', 'passed_r3'].includes(user.status);
  const bookedSlot = useMemo(
    () => interviewSlots.find((s) => s.id === booking?.slot_id) ?? null,
    [booking?.slot_id, interviewSlots]
  );

  const panelTags = useMemo(() => {
    const tags = Array.from(new Set(interviewSlots.map((s) => s.panel_tag)));
    return ['Tất cả', ...tags];
  }, [interviewSlots]);

  const visibleSlots = useMemo(
    () =>
      interviewSlots.filter(
        (s) =>
          s.slot_date === selectedDate &&
          (panelFilter === 'Tất cả' || s.panel_tag === panelFilter)
      ),
    [interviewSlots, panelFilter, selectedDate]
  );

  const selectedSlot = useMemo(
    () => interviewSlots.find((s) => s.id === selectedSlotId) ?? null,
    [interviewSlots, selectedSlotId]
  );

  const handleConfirm = () => {
    if (!selectedSlotId) {
      pushToast('Vui lòng chọn một khung giờ.', 'warning');
      return;
    }
    const result = bookInterviewSlot(selectedSlotId);
    if (!result.ok) {
      const errorText =
        result.error === 'SLOT_FULL'
          ? 'Khung giờ vừa chọn đã hết chỗ.'
          : result.error === 'NOT_ELIGIBLE'
          ? 'Tài khoản chưa đủ điều kiện đặt lịch Vòng 2.'
          : 'Không thể xác nhận lịch lúc này.';
      pushToast(errorText, 'danger');
      return;
    }
    pushToast(
      result.changed ? 'Đã xác nhận lịch phỏng vấn.' : 'Bạn đang giữ khung giờ này.',
      'success'
    );
    setEditing(false);
  };

  const handleDownloadCalendar = () => {
    if (!bookedSlot) return;
    const ics = buildIcsDownload({
      title: `Phỏng vấn Vòng 2 — TYS2 (${user.candidate_code})`,
      description: `Hội đồng: ${bookedSlot.panel_tag}\nHình thức: ${bookedSlot.format}\nMã thí sinh: ${user.candidate_code}`,
      location: bookedSlot.location,
      date: bookedSlot.slot_date,
      startTime: bookedSlot.start_time,
      endTime: bookedSlot.end_time,
    });
    triggerTextDownload(`TYS2_Interview_${user.candidate_code}.ics`, ics, 'text/calendar;charset=utf-8');
    pushToast('Đã tải tệp lịch (.ics).', 'success');
  };

  const infoColumn = (
    <div>
      <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
        THÔNG TIN VÒNG
      </h2>
      <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
        <div className="py-3.5 first:pt-1">
          <dt className="text-xs text-[var(--text-muted)]">Thời gian</dt>
          <dd className="mt-1 tabular-nums font-semibold text-[var(--text-primary)]">
            05/4 – 08/4/2027 (dự kiến)
          </dd>
        </div>
        <div className="py-3.5">
          <dt className="text-xs text-[var(--text-muted)]">Hạn đổi lịch</dt>
          <dd className="mt-1 tabular-nums font-semibold text-[var(--text-primary)]">
            {formatVnDateTime(config.deadline_r2)}
          </dd>
        </div>
        <div className="py-3.5">
          <dt className="text-xs text-[var(--text-muted)]">Ngôn ngữ</dt>
          <dd className="mt-1 font-semibold text-[var(--text-primary)]">Tiếng Việt</dd>
        </div>
        <div className="py-3.5 last:pb-1">
          <dt className="text-xs text-[var(--text-muted)]">Chỉ tiêu</dt>
          <dd className="mt-1 font-semibold text-[var(--text-primary)]">Top 30 vào Vòng 3</dd>
        </div>
      </dl>
    </div>
  );

  return (
    <SplitRoundLayout
      kicker="VÒNG 02"
      title="Individual Interview"
      meta="Phỏng vấn Cá nhân · Top 50 → Top 30"
      infoColumn={infoColumn}
    >
      {!isAuthenticated ? (
        <div className="py-6 sm:py-10">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--status-warning)]">
            YÊU CẦU ĐĂNG NHẬP
          </h2>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Đăng nhập để chọn khung giờ phỏng vấn
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="tys2-shine mt-6 min-h-[48px] rounded-[var(--radius-button)] bg-[#0b7a68] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] cursor-pointer"
          >
            Đăng nhập bằng Google
          </button>
        </div>
      ) : !isEligible ? (
        <div className="py-6 sm:py-10">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            CHƯA ĐỦ ĐIỀU KIỆN
          </h2>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Tài khoản này chưa được mở đặt lịch
          </p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Dành cho thí sinh Top 50 sau Vòng 1.
          </p>
        </div>
      ) : bookedSlot && !editing ? (
        <div className="space-y-6">
          <div className="border-b border-[var(--border-hairline)] pb-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-mint)]">
              ĐÃ XÁC NHẬN
            </h2>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Lịch phỏng vấn của {user.full_name}
            </p>
          </div>

          <dl className="divide-y divide-[var(--border-hairline)] rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-white/90 px-5 text-sm">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs text-[var(--text-muted)]">Thời gian</dt>
              <dd className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                {bookedSlot.start_time}–{bookedSlot.end_time} · {formatSlotDateDisplay(bookedSlot.slot_date)}
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs text-[var(--text-muted)]">Hội đồng</dt>
              <dd className="font-semibold text-[var(--text-primary)]">{bookedSlot.panel_tag}</dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs text-[var(--text-muted)]">Hình thức &amp; Địa điểm</dt>
              <dd className="font-semibold text-[var(--text-primary)]">
                {bookedSlot.format} · {bookedSlot.location}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-5">
            <button
              type="button"
              onClick={handleDownloadCalendar}
              className="tys2-shine inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[#0b7a68] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] cursor-pointer"
            >
              <CalendarPlus size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Thêm vào Google Calendar</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedDate(bookedSlot.slot_date);
                setSelectedSlotId(bookedSlot.id);
                setEditing(true);
              }}
              className="min-h-[44px] px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Đổi lịch
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              CHỌN KHUNG GIỜ PHỎNG VẤN
            </h2>
            {editing && (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Huỷ đổi lịch
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Chọn ngày phỏng vấn"
            className="grid grid-cols-4 gap-1 rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[#e9f0f5] p-1"
          >
            {INTERVIEW_DAYS.map((day) => {
              const active = selectedDate === day.date;
              return (
                <button
                  key={day.date}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDate(day.date)}
                  className={`flex min-h-[54px] flex-col items-center justify-center rounded-[calc(var(--radius-control)-3px)] px-2 py-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0b7a68] text-white shadow-sm'
                      : 'bg-transparent text-[var(--text-secondary)] hover:bg-white/80 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="font-display text-sm font-bold">{day.dayLabel}</span>
                  <span className="font-mono-tabular text-[11px] opacity-85">{day.display}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="w-full sm:w-auto">
              <label
                htmlFor="panel-filter"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Hội đồng
              </label>
              <select
                id="panel-filter"
                value={panelFilter}
                onChange={(e) => setPanelFilter(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full sm:min-w-[240px] rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none"
              >
                {panelTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
            <p className="font-mono-tabular text-xs text-[var(--text-muted)]">
              {visibleSlots.length} khung giờ
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {visibleSlots.map((slot) => {
              const isMine = booking?.slot_id === slot.id;
              const isFull = slot.booked_count >= slot.capacity && !isMine;
              const isSelected = selectedSlotId === slot.id;

              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={isFull}
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`flex min-h-[88px] flex-col items-start justify-between rounded-[var(--radius-card)] border p-3.5 sm:p-4 text-left transition-all ${
                    isFull
                      ? 'border-[var(--border-hairline)] bg-[#e9f0f5]/70 opacity-55 cursor-not-allowed'
                      : isSelected
                      ? 'border-[#0b7a68] bg-[#e6f7f3] shadow-sm cursor-pointer'
                      : 'border-[var(--border-hairline)] bg-white/90 hover:border-[#0b7a68]/50 hover:bg-white cursor-pointer'
                  }`}
                >
                  <div className="flex w-full items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-base font-bold text-[var(--text-primary)] whitespace-nowrap">
                      {slot.start_time}
                    </span>
                    <span
                      className={`font-mono-tabular text-[11px] font-semibold whitespace-nowrap ${
                        isFull
                          ? 'text-[var(--status-danger)]'
                          : isMine
                          ? 'text-[var(--accent-mint)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {isFull ? 'Hết chỗ' : `${slot.booked_count}/${slot.capacity}`}
                    </span>
                  </div>
                  <div className="mt-2 w-full">
                    <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                      {slot.panel_tag}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {slot.format}
                      {isMine ? ' · Đang giữ' : ''}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {selectedSlot ? (
                <>
                  <span className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                    {selectedSlot.start_time}–{selectedSlot.end_time} · {formatSlotDateDisplay(selectedSlot.slot_date)}
                  </span>{' '}
                  · {selectedSlot.panel_tag}
                </>
              ) : (
                'Chưa chọn khung giờ.'
              )}
            </p>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!selectedSlotId}
              className="tys2-shine min-h-[48px] w-full sm:w-auto shrink-0 rounded-[var(--radius-button)] bg-[#0b7a68] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Xác nhận lịch
            </button>
          </div>
        </div>
      )}
    </SplitRoundLayout>
  );
};
