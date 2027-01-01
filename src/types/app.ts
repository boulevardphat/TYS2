export type AppRoute =
  | '/'
  | '/main'
  | '/cv-apt'
  | '/interview'
  | '/assessment'
  | '/final'
  | '/profile';

export type PhaseState = 'open' | 'locked' | 'closed';

export type ContestantStatus =
  | 'registered'
  | 'submitted_r1'
  | 'passed_r1'
  | 'eliminated_r1'
  | 'passed_r2'
  | 'eliminated_r2'
  | 'passed_r3'
  | 'eliminated_r3';

export interface AppConfig {
  phase_r1: PhaseState;
  phase_r2: PhaseState;
  phase_r3: PhaseState;
  phase_r4: PhaseState;
  open_date_r1: string;
  open_date_r2: string;
  open_date_r3: string;
  open_date_r4: string;
  deadline_r1: string;
  deadline_r2: string;
  apt_test_url: string;
  show_tagline: boolean;
  show_result_banner: boolean;
  show_finalists: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  candidate_code: string;
  full_name: string;
  phone: string;
  university: string;
  major_year: string;
  student_id?: string;
  avatar_initials: string;
  role: 'contestant' | 'admin';
  status: ContestantStatus;
}

export type CvMode = 'upload' | 'drive_link';

export interface ApplicationRecord {
  user_id: string;
  cv_mode: CvMode;
  cv_storage_path?: string;
  cv_drive_url?: string;
  cv_file_name?: string;
  cv_file_size_bytes?: number;
  full_name: string;
  phone: string;
  university: string;
  major_year: string;
  student_id?: string;
  motivation_note?: string;
  apt_self_confirmed: boolean;
  apt_confirmed_at?: string;
  submitted_at: string;
  updated_at: string;
}

export interface InterviewSlot {
  id: string;
  slot_date: string; // YYYY-MM-DD
  day_label: string; // e.g., T2
  start_time: string; // HH:mm
  end_time: string; // HH:mm
  panel_tag: string;
  location: string;
  format: 'Online' | 'Offline';
  capacity: number;
  booked_count: number;
  is_active: boolean;
}

export interface InterviewBooking {
  user_id: string;
  slot_id: string;
  booked_at: string;
  updated_at: string;
}

export interface TeamMember {
  user_id: string;
  member_order: number;
  member_label: string;
  full_name: string;
  email: string;
  phone: string;
  university: string;
  initials: string;
}

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  summary: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  deliverables: string[];
  pdf_file_name: string;
}

export interface TeamInfo {
  id: string;
  team_code: string;
  team_name: string;
  case_id: string;
  members: TeamMember[];
}

export interface CaseUnlock {
  team_id: string;
  opened_by_id: string;
  opened_by_name: string;
  opened_at: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning' | 'danger';
}

export interface RoundMeta {
  id: 'r1' | 'r2' | 'r3' | 'r4';
  index: string;
  navLabel: string;
  title: string;
  titleVi: string;
  route: AppRoute;
  quotaLabel: string;
  formatLabel: string;
  summary: string;
}
