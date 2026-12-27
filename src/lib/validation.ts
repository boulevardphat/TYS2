export function formatVnDateShort(isoDate: string): string {
  if (!isoDate) return 'Đang cập nhật';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(d);
}

export function formatVnDateTime(isoDate: string): string {
  if (!isoDate) return 'Đang cập nhật';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  const time = new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(d);
  const date = new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(d);
  return `${time} ${date}`;
}

export function formatSlotDateDisplay(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function getCountdownInfo(deadlineIso: string): {
  isExpired: boolean;
  isUrgent: boolean; // < 72h
  text: string;
} {
  if (!deadlineIso) {
    return { isExpired: false, isUrgent: false, text: 'Chưa đặt hạn chót' };
  }
  const target = new Date(deadlineIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target)) {
    return { isExpired: false, isUrgent: false, text: '' };
  }
  if (diff <= 0) {
    return { isExpired: true, isUrgent: false, text: 'Đã quá hạn nộp' };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  if (hours < 72) {
    return {
      isExpired: false,
      isUrgent: true,
      text: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    };
  }

  const days = Math.floor(hours / 24);
  return {
    isExpired: false,
    isUrgent: false,
    text: `Còn ${days} ngày`,
  };
}

export function getHmsCountdown(deadlineIso: string): {
  isExpired: boolean;
  isUrgent: boolean;
  hms: string;
} {
  if (!deadlineIso) {
    return { isExpired: false, isUrgent: false, hms: '--:--:--' };
  }
  const target = new Date(deadlineIso).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target)) {
    return { isExpired: false, isUrgent: false, hms: '--:--:--' };
  }
  if (diff <= 0) {
    return { isExpired: true, isUrgent: false, hms: '00:00:00' };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    isExpired: false,
    isUrgent: hours < 72,
    hms: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
  };
}

export function isValidVnPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s.-]/g, '');
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(cleaned);
}

export function isValidDriveUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      (host.includes('drive.google.com') || host.includes('docs.google.com'))
    );
  } catch {
    return false;
  }
}

export function isValidPdfFile(file: File): { ok: boolean; error?: string } {
  const isPdfMime =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfMime) {
    return { ok: false, error: 'Chỉ chấp nhận tệp định dạng PDF (.pdf).' };
  }
  const maxBytes = 3 * 1024 * 1024; // 3 MB
  if (file.size > maxBytes) {
    return {
      ok: false,
      error: `Dung lượng tệp (${(file.size / (1024 * 1024)).toFixed(2)} MB) vượt quá giới hạn 3 MB.`,
    };
  }
  return { ok: true };
}

export function detectInAppBrowser(userAgent?: string): boolean {
  const ua = userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '');
  return /FBAN|FBAV|FB_IAB|Instagram|Zalo|Line|Messenger/i.test(ua);
}

export function buildIcsDownload(params: {
  title: string;
  description: string;
  location: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
}): string {
  const toIcsStamp = (date: string, time: string) => {
    const [y, m, d] = date.split('-');
    const [hh, mm] = time.split(':');
    return `${y}${m}${d}T${hh}${mm}00`;
  };
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//2nd The Ynsight//TYS2//VI',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@theynsight.org`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${params.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${params.location}`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${toIcsStamp(params.date, params.startTime)}`,
    `DTEND;TZID=Asia/Ho_Chi_Minh:${toIcsStamp(params.date, params.endTime)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}

export function triggerTextDownload(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
