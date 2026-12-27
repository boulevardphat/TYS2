import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy } from 'lucide-react';
import { SplitRoundLayout } from '../components/layout/SplitRoundLayout';
import { useAppState } from '../context/AppStateContext';
import {
  formatVnDateShort,
  formatVnDateTime,
  getHmsCountdown,
  isValidDriveUrl,
  isValidPdfFile,
  isValidVnPhone,
} from '../lib/validation';
import type { CvMode } from '../types/app';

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

  const [step, setStep] = useState<'cv' | 'apt' | 'done'>(() =>
    application ? (application.apt_self_confirmed ? 'done' : 'apt') : 'cv'
  );
  const [countdown, setCountdown] = useState(() => getHmsCountdown(config.deadline_r1));

  // Form states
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

  useEffect(() => {
    const tick = () => setCountdown(getHmsCountdown(config.deadline_r1));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [config.deadline_r1]);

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
      nextErrors.phone = 'Số điện thoại không đúng định dạng Việt Nam (vd: 0901234567).';
    }
    if (!university.trim()) nextErrors.university = 'Vui lòng nhập trường / khoa.';
    if (!majorYear.trim()) nextErrors.majorYear = 'Vui lòng nhập chuyên ngành và năm học.';

    if (cvMode === 'upload') {
      if (!pdfFileName) {
        nextErrors.cv = 'Vui lòng chọn tệp CV định dạng PDF (≤ 3 MB).';
      }
    } else if (!isValidDriveUrl(driveUrl)) {
      nextErrors.cv =
        'Vui lòng dán liên kết Google Drive hợp lệ (drive.google.com hoặc docs.google.com).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      pushToast('Vui lòng kiểm tra lại các trường thông tin còn thiếu.', 'danger');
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

    pushToast('Đã lưu hồ sơ CV Vòng 1. Tiếp tục bước Aptitude Test.', 'success');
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

  const isClosed = config.phase_r1 === 'closed' || countdown.isExpired;

  const stepsMeta: {
    key: 'cv' | 'apt' | 'done';
    num: string;
    label: string;
    completed: boolean;
    active: boolean;
    accessible: boolean;
  }[] = [
    {
      key: 'cv',
      num: '01',
      label: 'Nộp CV',
      completed: Boolean(application) && step !== 'cv',
      active: step === 'cv',
      accessible: true,
    },
    {
      key: 'apt',
      num: '02',
      label: 'Apt Test',
      completed: step === 'done' || Boolean(application?.apt_self_confirmed),
      active: step === 'apt',
      accessible: Boolean(application),
    },
    {
      key: 'done',
      num: '03',
      label: 'Xác nhận',
      completed: Boolean(application?.apt_self_confirmed),
      active: step === 'done',
      accessible: Boolean(application),
    },
  ];

  const infoColumn = (
    <div className="flex flex-col gap-3.5 sm:gap-5">
      <div>
        <p className="font-mono-tabular text-[11px] sm:text-xs text-[var(--accent-mint)]">VÒNG 01</p>
        <h1 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
          CV Application &amp; Aptitude Test
        </h1>
        <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
          26/02 – 26/03/2027 · Xem xét quá trình học tập, kinh nghiệm, hoạt động cá nhân qua CV cùng bài kiểm tra năng lực tư duy logic và xử lý thông tin. Chọn Top 50 thí sinh vào Vòng 2.
        </p>
      </div>

      <div className="border-t border-[var(--border-hairline)] pt-3 sm:pt-4">
        <p className="font-mono-tabular text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)]">
          THÔNG TIN THÍ SINH
        </p>

        {isAuthenticated ? (
          <div className="mt-2.5 flex flex-col gap-2.5 sm:mt-3 sm:gap-3">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-[#1a66a4]/30 font-display text-xs sm:text-sm font-bold text-[var(--accent-ice)]">
                  {user.avatar_initials}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
                    {user.full_name}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] truncate">{user.email}</p>
                </div>
              </div>

              {/* Compact inline code copy on mobile */}
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 bg-transparent px-1 font-mono-tabular text-[11px] font-semibold text-[var(--accent-mint)] transition-opacity hover:opacity-80 sm:hidden cursor-pointer"
                aria-label="Sao chép mã thí sinh"
                title={copiedCode ? 'Đã sao chép' : 'Sao chép mã thí sinh'}
              >
                <span>{user.candidate_code}</span>
                {copiedCode ? (
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" className="opacity-80" />
                )}
              </button>
            </div>

            <div className="hidden items-center justify-between gap-2 border border-[var(--border-hairline)] bg-[#041026]/55 px-3 py-2 sm:flex">
              <div className="min-w-0">
                <p className="text-[11px] text-[var(--text-muted)]">Mã thí sinh</p>
                <p className="font-mono-tabular text-sm font-semibold text-[var(--accent-mint)] truncate">
                  {user.candidate_code}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="flex h-9 w-9 shrink-0 items-center justify-center bg-transparent text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-mint)] cursor-pointer"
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
          </div>
        ) : (
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Vui lòng đăng nhập để hiển thị thông tin thí sinh và nhận Mã thí sinh.
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full pb-20 sm:pb-24">
      {/* Main Split Form — clean & uncluttered without top progress box */}
      <SplitRoundLayout infoColumn={infoColumn}>
        {!isAuthenticated ? (
          <div className="flex flex-col items-start justify-center py-8">
            <p className="font-mono-tabular text-xs text-[var(--status-warning)]">
              YÊU CẦU ĐĂNG NHẬP
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
              Đăng nhập để lưu hồ sơ và nhận Mã thí sinh
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
              Hệ thống tự động cấp Mã thí sinh định danh sau khi đăng nhập Google để đối chiếu kết quả CV và Aptitude Test.
            </p>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="tys2-shine mt-6 border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-5 py-2.5 text-sm font-semibold text-[#041026] cursor-pointer"
            >
              Đăng nhập bằng Google
            </button>
          </div>
        ) : step === 'cv' ? (
          <form onSubmit={handleSubmitCv} className="space-y-3.5 sm:space-y-5" noValidate>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 sm:pb-4">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                Điền thông tin &amp; Nộp CV
              </h2>
              <span className="hidden sm:inline font-mono-tabular text-xs text-[var(--text-muted)]">
                Mã thí sinh: {user.candidate_code}
              </span>
            </div>

            {isClosed && (
              <div className="border border-[#f27474]/40 bg-[#f27474]/10 p-3 text-xs text-[#ffd2d2]">
                Cổng nộp Vòng 1 đã đóng. Bạn chỉ có thể xem lại hồ sơ đã nộp.
              </div>
            )}

            {/* Row 1: Email Google + MSSV side-by-side even on mobile */}
            <div className="grid grid-cols-[1.35fr_0.65fr] gap-2.5 sm:grid-cols-2 sm:gap-4">
              <div className="min-w-0">
                <label
                  htmlFor="cv-email"
                  className="block truncate text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email Google (khóa sửa)
                </label>
                <input
                  id="cv-email"
                  type="email"
                  value={user.email}
                  readOnly
                  disabled
                  className="mt-1 sm:mt-1.5 w-full truncate border border-[var(--border-hairline)] bg-[#041026]/45 px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-[var(--text-muted)] cursor-not-allowed"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="cv-studentid"
                  className="block truncate text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                >
                  MSSV (tùy chọn)
                </label>
                <input
                  id="cv-studentid"
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  disabled={isClosed}
                  className="mt-1 sm:mt-1.5 w-full border border-[var(--border-hairline)] bg-[#041026]/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5 font-mono-tabular text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
                />
              </div>
            </div>

            {/* Row 2: Full name + Phone side-by-side even on mobile */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="min-w-0">
                <label
                  htmlFor="cv-fullname"
                  className="block truncate text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                >
                  Họ và tên *
                </label>
                <input
                  id="cv-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={isClosed}
                  className="mt-1 sm:mt-1.5 w-full border border-[var(--border-hairline)] bg-[#041026]/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
                />
                {errors.fullName && (
                  <p className="mt-1 text-[11px] text-[var(--status-danger)]">{errors.fullName}</p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="cv-phone"
                  className="block truncate text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                >
                  Số điện thoại *
                </label>
                <input
                  id="cv-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={isClosed}
                  className="mt-1 sm:mt-1.5 w-full border border-[var(--border-hairline)] bg-[#041026]/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5 font-mono-tabular text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
                />
                {errors.phone && (
                  <p className="mt-1 text-[11px] text-[var(--status-danger)]">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Row 3: University + Major/Year side-by-side even on mobile */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="min-w-0">
                <label
                  htmlFor="cv-university"
                  className="block truncate text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                >
                  Trường / Khoa *
                </label>
                <input
                  id="cv-university"
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  disabled={isClosed}
                  className="mt-1 sm:mt-1.5 w-full border border-[var(--border-hairline)] bg-[#041026]/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
                />
                {errors.university && (
                  <p className="mt-1 text-[11px] text-[var(--status-danger)]">{errors.university}</p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="cv-majoryear"
                  className="block truncate text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                >
                  Khóa / Năm học *
                </label>
                <input
                  id="cv-majoryear"
                  type="text"
                  value={majorYear}
                  onChange={(e) => setMajorYear(e.target.value)}
                  disabled={isClosed}
                  className="mt-1 sm:mt-1.5 w-full border border-[var(--border-hairline)] bg-[#041026]/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
                />
                {errors.majorYear && (
                  <p className="mt-1 text-[11px] text-[var(--status-danger)]">{errors.majorYear}</p>
                )}
              </div>
            </div>

            {/* CV Mode Tabs with field-level rules */}
            <div className="border-t border-[var(--border-hairline)] pt-3.5 sm:pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]">
                  Hình thức nộp CV *
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  PDF ≤ 3 MB / Google Drive link.
                </span>
              </div>
              <div
                role="tablist"
                aria-label="Chọn cách nộp CV"
                className="mt-2 grid w-full grid-cols-2 border border-[var(--border-hairline)] bg-[#041026]/70 sm:inline-grid sm:w-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={cvMode === 'upload'}
                  onClick={() => setCvMode('upload')}
                  className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    cvMode === 'upload'
                      ? 'bg-[#1a66a4]/50 text-[var(--accent-ice)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="hidden sm:inline">Tải file PDF (≤ 3MB)</span>
                  <span className="sm:hidden">File PDF ≤ 3MB</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={cvMode === 'drive_link'}
                  onClick={() => setCvMode('drive_link')}
                  className={`min-h-[40px] sm:min-h-[44px] border-l border-[var(--border-hairline)] px-2.5 sm:px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    cvMode === 'drive_link'
                      ? 'bg-[#1a66a4]/50 text-[var(--accent-ice)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="hidden sm:inline">Dán link Google Drive</span>
                  <span className="sm:hidden">Link Drive</span>
                </button>
              </div>

              {cvMode === 'upload' ? (
                <div className="mt-2.5 sm:mt-4">
                  <label
                    htmlFor="cv-file-input"
                    className={`flex flex-col items-center justify-center border border-dashed px-3 py-4 sm:px-5 sm:py-7 text-center transition-colors ${
                      isClosed
                        ? 'border-[var(--border-hairline)] opacity-60 cursor-not-allowed'
                        : 'border-[var(--border-strong)] bg-[#041026]/45 hover:border-[var(--accent-mint)] cursor-pointer'
                    }`}
                  >
                    <span className="font-mono-tabular text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[var(--accent-mint)]">
                      PDF
                    </span>
                    <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] break-all">
                      {pdfFileName ? pdfFileName : 'Chọn tệp PDF từ thiết bị'}
                    </span>
                    <span className="mt-0.5 sm:mt-1 font-mono-tabular text-[11px] sm:text-xs text-[var(--text-muted)]">
                      {pdfFileSize
                        ? `${(pdfFileSize / (1024 * 1024)).toFixed(2)} MB`
                        : 'PDF ≤ 3.00 MB · Đặt tên rõ ràng Họ tên - Mã thí sinh.'}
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
                </div>
              ) : (
                <div className="mt-2.5 sm:mt-4">
                  <label
                    htmlFor="cv-drive-input"
                    className="block text-[11px] sm:text-xs text-[var(--text-muted)]"
                  >
                    Google Drive link (mở quyền xem công khai cho Ban Tổ chức).
                  </label>
                  <input
                    id="cv-drive-input"
                    type="url"
                    value={driveUrl}
                    onChange={(e) => setDriveUrl(e.target.value)}
                    disabled={isClosed}
                    placeholder="https://drive.google.com/file/d/..."
                    className="mt-1.5 sm:mt-2 w-full border border-[var(--border-hairline)] bg-[#041026]/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
                  />
                </div>
              )}
              {errors.cv && (
                <p className="mt-1.5 text-[11px] sm:text-xs text-[var(--status-danger)]">{errors.cv}</p>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <label
                  htmlFor="cv-note"
                  className="text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                >
                  Câu hỏi phụ
                </label>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Không bắt buộc · Chia sẻ ngắn gọn định hướng HR của bạn.
                </span>
              </div>
              <textarea
                id="cv-note"
                rows={2}
                value={motivationNote}
                onChange={(e) => setMotivationNote(e.target.value)}
                disabled={isClosed}
                placeholder="Chia sẻ động lực tham gia THE YNSIGHT #2: Be the starter..."
                className="mt-1.5 sm:mt-2 w-full border border-[var(--border-hairline)] bg-[#041026]/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5 sm:min-h-[84px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-mint)] focus:outline-none disabled:opacity-60"
              />
            </div>

            <div className="flex justify-end pt-1 sm:pt-2">
              <button
                type="submit"
                disabled={isClosed}
                className="tys2-shine min-h-[46px] sm:min-h-[50px] w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-6 py-3 sm:py-3.5 text-sm font-semibold text-[#041026] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>{application ? 'Cập nhật CV & Tiếp tục' : 'Lưu CV & Tiếp tục'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        ) : step === 'apt' ? (
          <div className="space-y-6">
            <div className="border-b border-[var(--border-hairline)] pb-4">
              <p className="font-mono-tabular text-xs text-[var(--accent-mint)]">
                BƯỚC 02 / 03 · APTITUDE TEST
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                Bấm để tiếp tục bài thi Aptitude Test
              </h2>
            </div>

            <div className="border border-[#f4b860]/35 bg-[#f4b860]/10 p-5">
              <p className="text-sm font-semibold text-[var(--status-warning)]">
                Lưu ý bắt buộc để đối chiếu kết quả
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                Sử dụng đúng email{' '}
                <span className="font-mono-tabular text-[var(--accent-ice)]">{user.email}</span> và
                Mã thí sinh bên dưới.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="border border-[var(--border-strong)] bg-[#041026]/80 px-3.5 py-2 font-mono-tabular text-sm font-semibold text-[var(--accent-mint)]">
                  {user.candidate_code}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="border border-[var(--border-hairline)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-mint)] cursor-pointer"
                >
                  {copiedCode ? 'Đã sao chép' : 'Copy mã'}
                </button>
              </div>
            </div>

            {config.apt_test_url ? (
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                <button
                  type="button"
                  onClick={() => setStep('cv')}
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  ← Chỉnh sửa CV
                </button>
                <a
                  href={config.apt_test_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setStep('done')}
                  className="tys2-shine inline-flex items-center gap-2 border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-6 py-3 text-sm font-semibold text-[#041026]"
                >
                  <span>Mở bài thi Aptitude Test</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            ) : (
              <div className="border border-[var(--border-hairline)] bg-[#041026]/55 p-6">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  CV của bạn đã được lưu!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Link bài thi Aptitude Test sẽ được công bố tại đây vào ngày{' '}
                  <span className="font-mono-tabular text-[var(--text-primary)]">
                    {formatVnDateShort(config.open_date_r1)}
                  </span>
                  .
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setStep('cv')}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    ← Xem / sửa lại CV
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('done')}
                    className="text-sm font-medium text-[var(--accent-mint)] hover:underline cursor-pointer"
                  >
                    Đến bước tự xác nhận →
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6 py-2">
            <div>
              <p className="font-mono-tabular text-xs text-[var(--accent-mint)]">
                HOÀN TẤT BƯỚC 03 / 03
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                Cảm ơn {application?.full_name || user.full_name}!
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Hồ sơ CV Vòng 1 đã được ghi nhận lúc{' '}
                <span className="font-mono-tabular text-[var(--text-primary)]">
                  {formatVnDateTime(application?.updated_at ?? '')}
                </span>
                .
              </p>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[#041026]/55 p-5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={Boolean(application?.apt_self_confirmed)}
                  onChange={(e) => {
                    toggleAptSelfConfirmed(e.target.checked);
                    pushToast(
                      e.target.checked
                        ? 'Đã ghi nhận xác nhận hoàn thành Aptitude Test.'
                        : 'Đã bỏ đánh dấu hoàn thành Aptitude Test.',
                      e.target.checked ? 'success' : 'info'
                    );
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#6fe7c9]"
                />
                <span className="text-sm leading-relaxed text-[var(--text-primary)]">
                  Tôi đã hoàn thành Aptitude Test trên nền tảng đối tác.
                  <span className="mt-1 block text-xs text-[var(--text-muted)]">
                    Kết quả được BTC đối chiếu trực tiếp qua email đăng ký và hoàn tất trước 23:59 ngày 26/03/2027.
                  </span>
                </span>
              </label>
              {application?.apt_self_confirmed && application.apt_confirmed_at && (
                <p className="mt-3 pl-7 font-mono-tabular text-xs text-[var(--accent-mint)]">
                  Đã xác nhận lúc {formatVnDateTime(application.apt_confirmed_at)}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-5 text-sm">
              <button
                type="button"
                onClick={() => setStep('cv')}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Chỉnh sửa lại CV
              </button>
              <button
                type="button"
                onClick={() => setStep('apt')}
                className="text-[var(--accent-mint)] hover:underline cursor-pointer"
              >
                Quay lại bước Aptitude Test
              </button>
            </div>
          </div>
        )}
      </SplitRoundLayout>

      {/* Sleek floating bottom dock portaled directly to body so Footer/main stacking context never hides it — ALWAYS visible including step 'done' */}
      {typeof document !== 'undefined' &&
        createPortal(
          <nav
            aria-label="Tiến trình Vòng 1"
            className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-[35] flex h-11 sm:h-12 max-w-[calc(100vw-1rem)] -translate-x-1/2 items-stretch border border-[var(--border-strong)] bg-[#041026]/92 backdrop-blur-xl shadow-[0_10px_32px_rgba(2,8,22,0.65)]"
          >
            <div
              className={`flex items-center px-3 sm:px-4 font-mono-tabular text-xs sm:text-[13px] font-semibold tracking-[0.06em] whitespace-nowrap ${
                countdown.isExpired
                  ? 'text-[var(--status-danger)]'
                  : countdown.isUrgent
                  ? 'text-[var(--status-warning)]'
                  : 'text-[var(--accent-mint)]'
              }`}
              title={`Hạn chót: ${formatVnDateTime(config.deadline_r1)}`}
              aria-label={`Thời gian còn lại ${countdown.hms}`}
            >
              {countdown.hms}
            </div>

            <div className="flex items-stretch border-l border-[var(--border-hairline)]">
              {stepsMeta.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    if (!item.accessible) {
                      pushToast('Vui lòng hoàn thành và lưu CV trước khi chuyển bước.', 'warning');
                      return;
                    }
                    setStep(item.key);
                  }}
                  aria-current={item.active ? 'step' : undefined}
                  className={`flex h-full items-center gap-1.5 sm:gap-2 whitespace-nowrap px-2.5 sm:px-3.5 transition-colors duration-200 ${
                    item.accessible ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                  } ${
                    item.active
                      ? 'bg-[#6fe7c9]/18 text-[var(--accent-mint)]'
                      : item.completed
                      ? 'text-[var(--accent-aqua)] hover:bg-white/[0.04]'
                      : 'text-[var(--text-muted)] hover:bg-white/[0.04] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="font-display text-sm sm:text-base font-extrabold leading-none">
                    {item.num}
                  </span>
                  {item.active && (
                    <span className="text-[11px] sm:text-xs font-semibold text-[var(--text-primary)]">
                      {item.label}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </nav>,
          document.body
        )}
    </div>
  );
};
