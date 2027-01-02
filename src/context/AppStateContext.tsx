import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_USER,
  DEMO_CASE,
  DEMO_TEAM,
  INITIAL_CONFIG,
  INITIAL_INTERVIEW_SLOTS,
  ROUNDS_META,
} from '../content/siteContent';
import type {
  AppConfig,
  AppRoute,
  ApplicationRecord,
  CaseStudy,
  CaseUnlock,
  ContestantStatus,
  InterviewBooking,
  InterviewSlot,
  PhaseState,
  TeamInfo,
  ToastItem,
  UserProfile,
} from '../types/app';
import { detectInAppBrowser, formatVnDateShort } from '../lib/validation';

const STORAGE_KEY = 'tys2_webapp_state_v3';

interface PersistedState {
  config: AppConfig;
  isAuthenticated: boolean;
  user: UserProfile;
  application: ApplicationRecord | null;
  interviewSlots: InterviewSlot[];
  booking: InterviewBooking | null;
  caseUnlock: CaseUnlock | null;
  simulateInAppBrowser: boolean;
}

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/main',
  '/cv-apt',
  '/interview',
  '/assessment',
  '/final',
  '/profile',
];

function normalizeRoute(pathname: string): AppRoute {
  if (VALID_ROUTES.includes(pathname as AppRoute)) {
    return pathname as AppRoute;
  }
  return '/';
}

function getDefaultPersistedState(): PersistedState {
  return {
    config: INITIAL_CONFIG,
    isAuthenticated: false,
    user: DEFAULT_USER,
    application: null,
    interviewSlots: INITIAL_INTERVIEW_SLOTS,
    booking: null,
    caseUnlock: null,
    simulateInAppBrowser: false,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultPersistedState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      config: { ...INITIAL_CONFIG, ...(parsed.config ?? {}) },
      isAuthenticated: Boolean(parsed.isAuthenticated),
      user: { ...DEFAULT_USER, ...(parsed.user ?? {}) },
      application: parsed.application ?? null,
      interviewSlots:
        Array.isArray(parsed.interviewSlots) && parsed.interviewSlots.length > 0
          ? parsed.interviewSlots
          : INITIAL_INTERVIEW_SLOTS,
      booking: parsed.booking ?? null,
      caseUnlock: parsed.caseUnlock ?? null,
      simulateInAppBrowser: Boolean(parsed.simulateInAppBrowser),
    };
  } catch {
    return getDefaultPersistedState();
  }
}

interface AppContextValue {
  route: AppRoute;
  navigate: (target: AppRoute) => void;
  config: AppConfig;
  updateConfig: (patch: Partial<AppConfig>) => void;
  isAuthenticated: boolean;
  user: UserProfile;
  signInWithGoogle: (overrideEmail?: string, overrideName?: string) => void;
  signOut: () => void;
  updateUserStatus: (status: ContestantStatus) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  application: ApplicationRecord | null;
  saveApplication: (record: Omit<ApplicationRecord, 'user_id' | 'submitted_at' | 'updated_at'>) => void;
  toggleAptSelfConfirmed: (checked: boolean) => void;
  interviewSlots: InterviewSlot[];
  booking: InterviewBooking | null;
  bookInterviewSlot: (slotId: string) => { ok: boolean; error?: string; changed?: boolean };
  team: TeamInfo;
  caseStudy: CaseStudy;
  caseUnlock: CaseUnlock | null;
  unlockTeamCase: () => { ok: boolean; error?: string };
  resetTeamCaseUnlock: () => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  isInAppBrowser: boolean;
  simulateInAppBrowser: boolean;
  setSimulateInAppBrowser: (value: boolean) => void;
  getPhaseForRoute: (target: AppRoute) => { state: PhaseState; openDate: string } | null;
  resetAllDemoData: () => void;
}

const AppStateContext = createContext<AppContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const realInApp = useMemo(() => detectInAppBrowser(), []);
  const isInAppBrowser = realInApp || state.simulateInAppBrowser;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4200);
    },
    []
  );

  const getPhaseForRoute = useCallback(
    (target: AppRoute): { state: PhaseState; openDate: string } | null => {
      switch (target) {
        case '/cv-apt':
          return { state: state.config.phase_r1, openDate: state.config.open_date_r1 };
        case '/interview':
          return { state: state.config.phase_r2, openDate: state.config.open_date_r2 };
        case '/assessment':
          return { state: state.config.phase_r3, openDate: state.config.open_date_r3 };
        case '/final':
          return { state: state.config.phase_r4, openDate: state.config.open_date_r4 };
        default:
          return null;
      }
    },
    [state.config]
  );

  const navigate = useCallback(
    (target: AppRoute) => {
      const phaseInfo = getPhaseForRoute(target);
      if (phaseInfo && phaseInfo.state === 'locked') {
        const meta = ROUNDS_META.find((r) => r.route === target);
        const dateLabel = formatVnDateShort(phaseInfo.openDate);
        pushToast(
          `${meta?.navLabel ?? 'Vòng thi'} chưa mở. Dự kiến mở ngày ${dateLabel}.`,
          'warning'
        );
        if (route !== '/main') {
          try {
            window.history.pushState({}, '', '/main');
          } catch {
            // Ignore history restrictions in sandboxed preview iframes
          }
          setRoute('/main');
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
          document.getElementById('app-scroll-container')?.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant' as ScrollBehavior,
          });
        }
        return;
      }

      if (window.location.pathname !== target) {
        try {
          window.history.pushState({}, '', target);
        } catch {
          // Ignore history restrictions in sandboxed preview iframes
        }
      }
      setRoute(target);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.getElementById('app-scroll-container')?.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant' as ScrollBehavior,
      });
    },
    [getPhaseForRoute, pushToast, route]
  );

  // Sync browser back/forward
  useEffect(() => {
    const onPopState = () => {
      const next = normalizeRoute(window.location.pathname);
      setRoute(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Guard direct URL access to locked phase
  useEffect(() => {
    const phaseInfo = getPhaseForRoute(route);
    if (phaseInfo && phaseInfo.state === 'locked') {
      const meta = ROUNDS_META.find((r) => r.route === route);
      const dateLabel = formatVnDateShort(phaseInfo.openDate);
      pushToast(
        `${meta?.navLabel ?? 'Vòng thi'} chưa mở. Dự kiến mở ngày ${dateLabel}.`,
        'warning'
      );
      try {
        window.history.replaceState({}, '', '/main');
      } catch {
        // Ignore history restrictions in sandboxed preview iframes
      }
      setRoute('/main');
    }
  }, [route, getPhaseForRoute, pushToast]);

  const updateConfig = useCallback((patch: Partial<AppConfig>) => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, ...patch },
    }));
  }, []);

  const signInWithGoogle = useCallback(
    (overrideEmail?: string, overrideName?: string) => {
      setState((prev) => {
        const name = overrideName?.trim() || prev.user.full_name || DEFAULT_USER.full_name;
        const initials = name
          .split(/\s+/)
          .filter(Boolean)
          .slice(-2)
          .map((w) => w[0]?.toUpperCase() ?? '')
          .join('');
        return {
          ...prev,
          isAuthenticated: true,
          user: {
            ...prev.user,
            email: overrideEmail?.trim() || prev.user.email,
            full_name: name,
            avatar_initials: initials || 'TS',
          },
        };
      });
      setAuthModalOpen(false);
      pushToast('Đã đăng nhập tài khoản thí sinh thành công.', 'success');
    },
    [pushToast]
  );

  const signOut = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    pushToast('Đã đăng xuất khỏi phiên hiện tại.', 'info');
  }, [pushToast]);

  const updateUserStatus = useCallback((status: ContestantStatus) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, status },
    }));
  }, []);

  const saveApplication = useCallback(
    (record: Omit<ApplicationRecord, 'user_id' | 'submitted_at' | 'updated_at'>) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const existing = prev.application;
        const nextApp: ApplicationRecord = {
          ...record,
          user_id: prev.user.id,
          apt_self_confirmed: record.apt_self_confirmed ?? existing?.apt_self_confirmed ?? false,
          apt_confirmed_at: existing?.apt_confirmed_at,
          submitted_at: existing?.submitted_at ?? now,
          updated_at: now,
        };
        const nextStatus: ContestantStatus =
          prev.user.status === 'registered' ? 'submitted_r1' : prev.user.status;
        return {
          ...prev,
          application: nextApp,
          user: {
            ...prev.user,
            full_name: record.full_name,
            phone: record.phone,
            university: record.university,
            major_year: record.major_year,
            student_id: record.student_id,
            status: nextStatus,
          },
        };
      });
    },
    []
  );

  const toggleAptSelfConfirmed = useCallback((checked: boolean) => {
    const now = new Date().toISOString();
    setState((prev) => {
      if (!prev.application) return prev;
      return {
        ...prev,
        application: {
          ...prev.application,
          apt_self_confirmed: checked,
          apt_confirmed_at: checked ? now : undefined,
          updated_at: now,
        },
      };
    });
  }, []);

  // Simulates atomic RPC book_interview_slot (FOR UPDATE capacity check)
  const bookInterviewSlot = useCallback(
    (slotId: string): { ok: boolean; error?: string; changed?: boolean } => {
      if (!state.isAuthenticated) {
        return { ok: false, error: 'UNAUTHORIZED' };
      }
      if (state.config.phase_r2 !== 'open') {
        return { ok: false, error: 'PHASE_NOT_OPEN' };
      }
      if (!['passed_r1', 'passed_r2', 'passed_r3'].includes(state.user.status)) {
        return { ok: false, error: 'NOT_ELIGIBLE' };
      }

      const target = state.interviewSlots.find((s) => s.id === slotId && s.is_active);
      if (!target) {
        return { ok: false, error: 'SLOT_NOT_FOUND' };
      }
      const oldSlotId = state.booking?.slot_id ?? null;
      if (oldSlotId === slotId) {
        return { ok: true, changed: false };
      }
      if (target.booked_count >= target.capacity) {
        return { ok: false, error: 'SLOT_FULL' };
      }

      const now = new Date().toISOString();
      setState((prev) => {
        const nextSlots = prev.interviewSlots.map((slot) => {
          if (slot.id === oldSlotId) {
            return { ...slot, booked_count: Math.max(0, slot.booked_count - 1) };
          }
          if (slot.id === slotId) {
            return { ...slot, booked_count: Math.min(slot.capacity, slot.booked_count + 1) };
          }
          return slot;
        });
        return {
          ...prev,
          interviewSlots: nextSlots,
          booking: {
            user_id: prev.user.id,
            slot_id: slotId,
            booked_at: prev.booking?.booked_at ?? now,
            updated_at: now,
          },
        };
      });
      return { ok: true, changed: true };
    },
    [state.booking, state.config.phase_r2, state.interviewSlots, state.isAuthenticated, state.user.status]
  );

  // Simulates atomic RPC unlock_team_case()
  const unlockTeamCase = useCallback((): { ok: boolean; error?: string } => {
    if (!state.isAuthenticated) {
      return { ok: false, error: 'UNAUTHORIZED' };
    }
    if (state.config.phase_r3 !== 'open') {
      return { ok: false, error: 'PHASE_NOT_OPEN' };
    }
    if (state.caseUnlock) {
      return { ok: true };
    }
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      caseUnlock: {
        team_id: DEMO_TEAM.id,
        opened_by_id: prev.user.id,
        opened_by_name: prev.user.full_name || 'Thành viên đội',
        opened_at: now,
      },
    }));
    return { ok: true };
  }, [state.caseUnlock, state.config.phase_r3, state.isAuthenticated]);

  const resetTeamCaseUnlock = useCallback(() => {
    setState((prev) => ({ ...prev, caseUnlock: null }));
  }, []);

  const setSimulateInAppBrowser = useCallback((value: boolean) => {
    setState((prev) => ({ ...prev, simulateInAppBrowser: value }));
  }, []);

  const resetAllDemoData = useCallback(() => {
    const fresh = getDefaultPersistedState();
    setState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors in sandboxed iframes
    }
    pushToast('Đã khôi phục toàn bộ dữ liệu xem trước về mặc định.', 'info');
  }, [pushToast]);

  const value: AppContextValue = {
    route,
    navigate,
    config: state.config,
    updateConfig,
    isAuthenticated: state.isAuthenticated,
    user: state.user,
    signInWithGoogle,
    signOut,
    updateUserStatus,
    authModalOpen,
    setAuthModalOpen,
    application: state.application,
    saveApplication,
    toggleAptSelfConfirmed,
    interviewSlots: state.interviewSlots,
    booking: state.booking,
    bookInterviewSlot,
    team: DEMO_TEAM,
    caseStudy: DEMO_CASE,
    caseUnlock: state.caseUnlock,
    unlockTeamCase,
    resetTeamCaseUnlock,
    toasts,
    pushToast,
    dismissToast,
    isInAppBrowser,
    simulateInAppBrowser: state.simulateInAppBrowser,
    setSimulateInAppBrowser,
    getPhaseForRoute,
    resetAllDemoData,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
