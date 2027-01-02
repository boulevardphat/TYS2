import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { SplitRoundLayout } from '../components/layout/SplitRoundLayout';
import { useAppState } from '../context/AppStateContext';
import {
  formatVnDateShort,
  formatVnDateTime,
  isValidDriveUrl,
  isValidPdfFile,
  isValidVnPhone,
} from '../lib/validation';
import type { CvMode } from '../types/app';

type Round1Step = 'cv' | 'apt' | 'done';

const STEP_ITEMS: { id: Round1Step; num: string; label: string }[] = [
  { id: 'cv', num: '1', label: 'Nộp CV' },
  { id: 'apt', num: '2', label: 'Aptitude Test' },
  { id: 'done', num: '3', label: 'Xác nhận' },
];

export const CvAptPage: React.FC = () => {
  const {
    config,
    isAuthenticated,
    setAuthModalOpen,
    user,
    application,
    saveApplication,
    toggleAptSelfConfirmed,
    pushToast,
  } = useAppState();

  const [step, setStep] = useState<Round1Step>(() =>
    application ? (application.apt_self_confirmed ? 'done' : 'apt') : 'cv'
  );

  const [cvMode, setCvMode] = useState<CvMode>(application?.cv_mode ?? 'upload');
  const [fullName, setFullName] = useState(application?.full_name ?? user.full_name);
  const [phone, setPhone] = useState(application?.phone ?? user.phone);
  const [university, setUniversity] = useState(application?.university ?? user.university);
  const [majorYear, setMajorYear] = useState(application?.major_year ?? user.major_year);
  const [studentId, setStudentId] = useState(application?.student_id ?? user.student_id ?? '');
  const [motivationNote, setMotivationNote] = useState(application?.motivation_note ?? '');
  const [driveUrl, setDriveUrl] = useState(application?.cv_drive_url ?? '');
  const [pdfFileName, setPdfFileName] = useState(application?.cv_file_name ?? '');
  const [pdfFileSize, setPdfFileSize] = useState<number | undefined>(
    application?.cv_file_size_bytes
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copiedCode, setCopiedCode] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = isValidPdfFile(file);
    if (!check.ok) {
      setErrors((prev) => ({ ...prev, cv: check.error ?? 'Tệp không hợp lệ.' }));
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.cv;
      return next;
    });
    setPdfFileName(file.name);
    setPdfFileSize(file.size);
    pushToast(`Đã chọn tệp ${file.name}.`, 'info');
  };

  const handleSubmitCv = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }

    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Vui lòng nhập họ và tên.';
    if (!isValidVnPhone(phone)) {
      nextErrors.phone = 'Số điện thoại không đúng định dạng VN (vd: 0901234567).';
    }
    if (!university.trim()) nextErrors.university = 'Vui lòng nhập trường / khoa.';
    if (!majorYear.trim()) nextErrors.majorYear = 'Vui lòng nhập khóa / năm học.';

    if (cvMode === 'upload') {
      if (!pdfFileName) {
        nextErrors.cv = 'Chọn tệp PDF (≤ 3 MB).';
      }
    } else if (!isValidDriveUrl(driveUrl)) {
      nextErrors.cv = 'Liên kết Google Drive không hợp lệ.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      pushToast('Kiểm tra lại các trường còn thiếu.', 'danger');
      return;
    }

    saveApplication({
      cv_mode: cvMode,
      cv_storage_path: cvMode === 'upload' ? `${user.id}/cv.pdf` : undefined,
      cv_drive_url: cvMode === 'drive_link' ? driveUrl.trim() : undefined,
      cv_file_name: cvMode === 'upload' ? pdfFileName : undefined,
      cv_file_size_bytes: cvMode === 'upload' ? pdfFileSize : undefined,
      full_name: fullName.trim(),
      phone: phone.trim(),
      university: university.trim(),
      major_year: majorYear.trim(),
      student_id: studentId.trim() || undefined,
      motivation_note: motivationNote.trim() || undefined,
      apt_self_confirmed: application?.apt_self_confirmed ?? false,
    });

    pushToast('Đã lưu CV Vòng 1.', 'success');
    setStep('apt');
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(user.candidate_code);
      setCopiedCode(true);
      pushToast(`Đã sao chép mã ${user.candidate_code}.`, 'success');
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      pushToast('Không thể sao chép tự động.', 'warning');
    }
  };

  const deadlineTs = config.deadline_r1 ? new Date(config.deadline_r1).getTime() : NaN;
  const isExpired = !Number.isNaN(deadlineTs) && Date.now() >= deadlineTs;
  const isClosed = config.phase_r1 === 'closed' || isExpired;

  const activeStepIndex = STEP_ITEMS.findIndex((item) => item.id === step);
  const progressPct =
    STEP_ITEMS.length > 1 ? (activeStepIndex / (STEP_ITEMS.length - 1)) * 100 : 0;

  const stepBar = isAuthenticated ? (
    <nav
      aria-label="Tiến trình Vòng 1"
      className="mx-auto w-full max-w-[460px] px-2 sm:max-w-[520px]"
    >
      <div className="relative grid grid-cols-3 items-start">
        {/* Horizontal luminous rail positioned behind the center of the circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[16.666%] right-[16.666%] top-[20px] sm:top-[22px] h-[2px] -translate-y-1/2 rounded-full bg-[rgba(150,213,204,0.22)]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#d9f7e9] via-[#70f2f3] to-[#6fe7c9] shadow-[0_0_12px_rgba(112,242,243,0.65)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {STEP_ITEMS.map((item, idx) => {
          const isCurrent = idx === activeStepIndex;
          const isCompleted = idx < activeStepIndex;
          const isLit = isCurrent || isCompleted;
          const canOpen = item.id === 'cv' || Boolean(application);

          return (
            <button
              key={item.id}
              type="button"
              aria-current={isCurrent ? 'step' : undefined}
              disabled={!canOpen}
              onClick={() => canOpen && setStep(item.id)}
              className={`group relative z-10 flex flex-col items-center gap-2 focus-visible:outline-none ${
                canOpen ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              <span
                className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full font-display tabular-nums text-sm sm:text-base font-extrabold transition-all duration-300 ${
                  isCurrent
                    ? 'tys2-timeline-node text-[#f4fffb] ring-2 ring-[#d9f7e9]/80'
                    : isCompleted
                    ? 'border border-[#d9f7e9]/85 bg-[radial-gradient(circle_at_50%_50%,#041026_0%,#0c3b7a_52%,#1a66a4_78%,#6fe7c9_100%)] text-[#f4fffb] shadow-[0_0_16px_rgba(112,242,243,0.45)]'
                    : 'border border-[rgba(150,213,204,0.32)] bg-[#061836] text-[var(--text-muted)] group-hover:border-[rgba(112,242,243,0.55)] group-hover:text-[var(--text-primary)]'
                }`}
              >
                {item.num}
              </span>
              <span
                className={`text-[11px] sm:text-xs font-semibold leading-tight tracking-tight text-center transition-colors ${
                  isLit
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  ) : undefined;

  const infoColumn = (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          THÔNG TIN VÒNG
        </h2>
        <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
          <div className="py-3.5 first:pt-1">
            <dt className="text-xs text-[var(--text-muted)]">Thời gian</dt>
            <dd className="mt-1 tabular-nums font-semibold text-[var(--text-primary)]">
              26/02 – 26/3/2027
            </dd>
          </div>
          <div className="py-3.5">
            <dt className="text-xs text-[var(--text-muted)]">Hạn nộp</dt>
            <dd className="mt-1 tabular-nums font-semibold text-[var(--text-primary)]">
              {formatVnDateTime(config.deadline_r1)}
            </dd>
          </div>
          <div className="py-3.5 last:pb-1">
            <dt className="text-xs text-[var(--text-muted)]">Chỉ tiêu</dt>
            <dd className="mt-1 font-semibold text-[var(--text-primary)]">
              Top 50 vào Vòng 2
            </dd>
          </div>
        </dl>
      </div>

      {isAuthenticated && (
        <div className="border-t border-[var(--border-hairline)] pt-5">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            THÍ SINH
          </h2>
          <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
            <div className="py-3 first:pt-1">
              <dt className="text-xs text-[var(--text-muted)]">Tài khoản</dt>
              <dd className="mt-1 font-semibold text-[var(--text-primary)] truncate">
                {user.full_name}
              </dd>
              <dd className="text-xs text-[var(--text-secondary)] truncate">{user.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 last:pb-1">
              <div className="min-w-0">
                <dt className="text-xs text-[var(--text-muted)]">Mã thí sinh</dt>
                <dd className="mt-1 font-mono-tabular font-bold text-[var(--accent-mint)] truncate">
                  {user.candidate_code}
                </dd>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-white text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
                aria-label="Sao chép mã thí sinh"
                title={copiedCode ? 'Đã sao chép' : 'Sao chép mã thí sinh'}
              >
                {copiedCode ? (
                  <Check size={16} strokeWidth={2} aria-hidden="true" className="text-[var(--accent-mint)]" />
                ) : (
                  <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </dl>
        </div>
      )}
    </div>
  );

  return (
    <SplitRoundLayout
      title="CV Application & Aptitude Test"
      belowMasthead={stepBar}
      infoColumn={infoColumn}
    >
      {!isAuthenticated ? (
        <div className="py-6 sm:py-10">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--status-warning)]">
            YÊU CẦU ĐĂNG NHẬP
          </h2>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Đăng nhập để nộp CV và nhận Mã thí sinh
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="tys2-shine mt-6 min-h-[48px] rounded-[var(--radius-button)] bg-[#0b7a68] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] cursor-pointer"
          >
            Đăng nhập bằng Google
          </button>
        </div>
      ) : step === 'cv' ? (
        <form onSubmit={handleSubmitCv} className="space-y-6" noValidate>
          <div className="border-b border-[var(--border-hairline)] pb-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              BƯỚC 01 · HỒ SƠ CÁ NHÂN
            </h2>
          </div>

          {isClosed && (
            <div className="rounded-[var(--radius-control)] border border-[#b91c1c]/30 bg-[#fef2f2] px-4 py-3 text-sm text-[#991b1b]">
              Cổng nộp Vòng 1 đã đóng. Bạn chỉ có thể xem lại hồ sơ.
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label
                htmlFor="cv-email"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Email Google
              </label>
              <input
                id="cv-email"
                type="email"
                value={user.email}
                readOnly
                disabled
                className="mt-1.5 w-full truncate rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[#e9f0f5] px-3.5 py-2.5 text-sm text-[var(--text-muted)] cursor-not-allowed"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="cv-studentid"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                MSSV (tùy chọn)
              </label>
              <input
                id="cv-studentid"
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                disabled={isClosed}
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2.5 font-mono-tabular text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="cv-fullname"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Họ và tên *
              </label>
              <input
                id="cv-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={isClosed}
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[var(--status-danger)]">{errors.fullName}</p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="cv-phone"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Số điện thoại *
              </label>
              <input
                id="cv-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isClosed}
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2.5 font-mono-tabular text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-[var(--status-danger)]">{errors.phone}</p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="cv-university"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Trường / Khoa *
              </label>
              <input
                id="cv-university"
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                disabled={isClosed}
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
              />
              {errors.university && (
                <p className="mt-1 text-xs text-[var(--status-danger)]">{errors.university}</p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="cv-majoryear"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Khóa / Năm học *
              </label>
              <input
                id="cv-majoryear"
                type="text"
                value={majorYear}
                onChange={(e) => setMajorYear(e.target.value)}
                disabled={isClosed}
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
              />
              {errors.majorYear && (
                <p className="mt-1 text-xs text-[var(--status-danger)]">{errors.majorYear}</p>
              )}
            </div>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                HỒ SƠ CV *
              </h3>
              <span className="text-xs text-[var(--text-muted)]">PDF ≤ 3 MB hoặc Google Drive</span>
            </div>

            <div
              role="tablist"
              aria-label="Chọn cách nộp CV"
              className="mt-3 grid w-full grid-cols-2 rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[#e9f0f5] p-1 sm:inline-grid sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={cvMode === 'upload'}
                onClick={() => setCvMode('upload')}
                className={`min-h-[40px] rounded-[calc(var(--radius-control)-3px)] px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  cvMode === 'upload'
                    ? 'bg-white text-[#071936] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Tải file PDF
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={cvMode === 'drive_link'}
                onClick={() => setCvMode('drive_link')}
                className={`min-h-[40px] rounded-[calc(var(--radius-control)-3px)] px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  cvMode === 'drive_link'
                    ? 'bg-white text-[#071936] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Link Google Drive
              </button>
            </div>

            {cvMode === 'upload' ? (
              <label
                htmlFor="cv-file-input"
                className={`mt-3 flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-dashed px-4 py-6 text-center transition-colors ${
                  isClosed
                    ? 'border-[var(--border-hairline)] bg-[#e9f0f5]/60 opacity-60 cursor-not-allowed'
                    : 'border-[var(--border-strong)] bg-white/85 hover:border-[var(--accent-mint)] hover:bg-[#edf8f5] cursor-pointer'
                }`}
              >
                <span className="font-mono-tabular text-xs font-bold tracking-[0.14em] text-[var(--accent-mint)]">
                  PDF
                </span>
                <span className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] break-all">
                  {pdfFileName || 'Chọn tệp PDF từ thiết bị'}
                </span>
                <span className="mt-1 font-mono-tabular text-xs text-[var(--text-muted)]">
                  {pdfFileSize
                    ? `${(pdfFileSize / (1024 * 1024)).toFixed(2)} MB`
                    : 'Tối đa 3.00 MB · Họ tên - Mã thí sinh'}
                </span>
                <input
                  id="cv-file-input"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  disabled={isClosed}
                  className="sr-only"
                />
              </label>
            ) : (
              <div className="mt-3">
                <label
                  htmlFor="cv-drive-input"
                  className="block text-xs text-[var(--text-muted)]"
                >
                  Mở quyền xem công khai cho Ban Tổ chức.
                </label>
                <input
                  id="cv-drive-input"
                  type="url"
                  value={driveUrl}
                  onChange={(e) => setDriveUrl(e.target.value)}
                  disabled={isClosed}
                  placeholder="https://drive.google.com/file/d/..."
                  className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
                />
              </div>
            )}
            {errors.cv && (
              <p className="mt-1.5 text-xs text-[var(--status-danger)]">{errors.cv}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cv-note"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Lý do ứng tuyển (tùy chọn)
            </label>
            <textarea
              id="cv-note"
              rows={2}
              value={motivationNote}
              onChange={(e) => setMotivationNote(e.target.value)}
              disabled={isClosed}
              className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
            />
          </div>

          <div className="flex justify-end border-t border-[var(--border-hairline)] pt-5">
            <button
              type="submit"
              disabled={isClosed}
              className="tys2-shine min-h-[48px] w-full sm:w-auto rounded-[var(--radius-button)] bg-[#0b7a68] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              {application ? 'Cập nhật CV & Tiếp tục' : 'Lưu CV & Tiếp tục'}
            </button>
          </div>
        </form>
      ) : step === 'apt' ? (
        <div className="space-y-6">
          <div className="border-b border-[var(--border-hairline)] pb-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              BƯỚC 02 · APTITUDE TEST
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Làm bài bằng đúng thông tin bên dưới
            </p>
          </div>

          <dl className="divide-y divide-[var(--border-hairline)] rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-white/90 px-5 text-sm">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs text-[var(--text-muted)]">Email đăng ký</dt>
              <dd className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                {user.email}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-4">
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Mã thí sinh</dt>
                <dd className="mt-0.5 font-mono-tabular text-base font-bold text-[var(--accent-mint)]">
                  {user.candidate_code}
                </dd>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-button)] border border-[var(--border-strong)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Đã chép</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>Sao chép</span>
                  </>
                )}
              </button>
            </div>
            {!config.apt_test_url && (
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-xs text-[var(--text-muted)]">Ngày mở link</dt>
                <dd className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                  {formatVnDateShort(config.open_date_r1)}
                </dd>
              </div>
            )}
          </dl>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
            <button
              type="button"
              onClick={() => setStep('cv')}
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Sửa lại CV
            </button>

            {config.apt_test_url ? (
              <a
                href={config.apt_test_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setStep('done')}
                className="tys2-shine inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[#0b7a68] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456]"
              >
                <span>Mở bài thi Aptitude Test</span>
                <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setStep('done')}
                className="tys2-shine min-h-[48px] w-full sm:w-auto rounded-[var(--radius-button)] bg-[#0b7a68] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] cursor-pointer"
              >
                Đến bước xác nhận
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="border-b border-[var(--border-hairline)] pb-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-mint)]">
              BƯỚC 03 · XÁC NHẬN
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Hồ sơ đã ghi nhận
            </p>
          </div>

          <dl className="divide-y divide-[var(--border-hairline)] rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-white/90 px-5 text-sm">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs text-[var(--text-muted)]">Thí sinh</dt>
              <dd className="font-semibold text-[var(--text-primary)]">
                {application?.full_name || user.full_name}
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs text-[var(--text-muted)]">Cập nhật lúc</dt>
              <dd className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                {formatVnDateTime(application?.updated_at ?? '')}
              </dd>
            </div>
          </dl>

          <label className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-white/90 p-5">
            <input
              type="checkbox"
              checked={Boolean(application?.apt_self_confirmed)}
              onChange={(e) => {
                toggleAptSelfConfirmed(e.target.checked);
                pushToast(
                  e.target.checked
                    ? 'Đã ghi nhận hoàn thành Aptitude Test.'
                    : 'Đã bỏ đánh dấu hoàn thành Aptitude Test.',
                  e.target.checked ? 'success' : 'info'
                );
              }}
              className="mt-1 h-4 w-4 shrink-0 accent-[#0b7a68]"
            />
            <span className="text-sm font-medium leading-relaxed text-[var(--text-primary)]">
              Tôi đã hoàn thành Aptitude Test trước 23:59 ngày 26/3/2027.
              {application?.apt_self_confirmed && application.apt_confirmed_at && (
                <span className="mt-1 block font-mono-tabular text-xs font-semibold text-[var(--accent-mint)]">
                  Xác nhận lúc {formatVnDateTime(application.apt_confirmed_at)}
                </span>
              )}
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-5 text-sm">
            <button
              type="button"
              onClick={() => setStep('cv')}
              className="font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Sửa lại CV
            </button>
            <button
              type="button"
              onClick={() => setStep('apt')}
              className="font-medium text-[var(--accent-mint)] hover:underline cursor-pointer"
            >
              Quay lại Aptitude Test
            </button>
          </div>
        </div>
      )}
    </SplitRoundLayout>
  );
};
