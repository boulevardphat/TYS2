import type {
  AppConfig,
  CaseStudy,
  InterviewSlot,
  RoundMeta,
  TeamInfo,
  UserProfile,
} from '../types/app';

export const BRAND_ASSETS = {
  wordmarkSrc: '/brand/TYS2/logo-tys2.webp',
  wordmarkAlt: '2nd THE YNSIGHT',
  taglineSrc: '/brand/TYS2/tagline-be-the-starter.webp',
  taglineAlt: 'Be the Starter',
  clubLogoSrc: '/brand/TYS2/logo-yhr.webp',
  clubLogoAlt: 'Logo YHR',
  csseLogoSrc: '/brand/TYS2/logo-csse.webp',
  csseLogoAlt: 'Logo CSSE',
  csseYhrBannerSrc: '/brand/TYS2/Banner%20CSSE%20YHR.webp',
  csseYhrBannerAlt: 'Banner CSSE & YHR',
  tys1BannerSrc: '/brand/TYS1/Banner%20TYS1.webp',
  tys1BannerAlt: 'Banner THE YNSIGHT #1 - Làm nghề cho ra tiếng',
  tys1LogoSrc: '/brand/TYS1/Logo%20TYS1.webp',
  tys1LogoAlt: 'THE YNSIGHT #1 — Làm nghề cho ra tiếng',
  tys1PosterSrc: '/brand/TYS1/Poster%20TYS1.webp',
  tys1PosterAlt: 'Poster THE YNSIGHT #1 — Làm nghề cho ra tiếng',
  tys1ElementSrc: '/brand/TYS1/Element%20TYS1.webp',
  tys1ElementAlt: 'Biển báo cách điệu THE YNSIGHT #1',
  backgroundSrc: '/brand/TYS2/background.webp',
};

export const INITIAL_CONFIG: AppConfig = {
  phase_r1: 'open',
  phase_r2: 'open',
  phase_r3: 'open',
  phase_r4: 'open',
  open_date_r1: '2027-02-26T09:00:00+07:00',
  open_date_r2: '2027-04-05T09:00:00+07:00',
  open_date_r3: '2027-04-18T09:00:00+07:00',
  open_date_r4: '2027-04-24T18:00:00+07:00',
  deadline_r1: '2027-03-26T23:59:00+07:00',
  deadline_r2: '2027-04-08T20:00:00+07:00',
  apt_test_url: '',
  show_tagline: true,
  show_result_banner: false,
  show_finalists: false,
};

export const DEFAULT_USER: UserProfile = {
  id: 'usr-demo-01',
  email: 'lorem.ipsum@gmail.com',
  candidate_code: 'TYS2-A7K2M',
  full_name: 'Lorem Ipsum',
  phone: '0901234567',
  university: 'Lorem ipsum dolor sit amet',
  major_year: 'Lorem ipsum · Dolor',
  student_id: '00000000',
  avatar_initials: 'LI',
  role: 'contestant',
  status: 'passed_r1',
};

export const ROUNDS_META: RoundMeta[] = [
  {
    id: 'r1',
    index: '01',
    navLabel: 'Vòng 1',
    title: 'CV Application & Aptitude Test',
    titleVi: 'Hồ sơ CV & Kiểm tra Năng lực',
    route: '/cv-apt',
    quotaLabel: 'Top 50',
    formatLabel: 'Cá nhân',
    summary:
      '26/02 – 26/3/2027 · Xét duyệt hồ sơ học tập, kinh nghiệm, hoạt động cá nhân cùng bài kiểm tra năng lực tư duy logic và xử lý thông tin.',
  },
  {
    id: 'r2',
    index: '02',
    navLabel: 'Vòng 2',
    title: 'Individual Interview',
    titleVi: 'Phỏng vấn Cá nhân',
    route: '/interview',
    quotaLabel: 'Top 30',
    formatLabel: 'Cá nhân',
    summary:
      '05/4 – 08/4/2027 (dự kiến) · Phỏng vấn cá nhân bằng tiếng Việt cùng Ban Giám khảo về giao tiếp, tư duy và định hướng nghề Nhân sự.',
  },
  {
    id: 'r3',
    index: '03',
    navLabel: 'Vòng 3',
    title: 'Assessment Center',
    titleVi: 'Trung tâm Đánh giá',
    route: '/assessment',
    quotaLabel: 'Top 10 · 6 đội × 5',
    formatLabel: 'Nhóm & Cá nhân',
    summary:
      '18/4/2027 (dự kiến) · Gồm Group Discussion Case (07 ngày chuẩn bị, 40 phút trình bày & phản biện) và Individual Case (bốc thăm đề).',
  },
  {
    id: 'r4',
    index: '04',
    navLabel: 'Final Night',
    title: 'Final Night',
    titleVi: 'Đêm Vinh Quang',
    route: '/final',
    quotaLabel: 'Top 3',
    formatLabel: 'Chung kết trực tiếp',
    summary:
      '24/4/2027 (dự kiến) · Present Big Case, Functional Case và Motivation Speech để tìm ra Quán quân, Á quân và Quý quân.',
  },
];

export const ABOUT_CONTENT = {
  heroSubtitle:
    'Cuộc thi mô phỏng quy trình tuyển dụng thực tế ngành Nhân sự (HR) theo định hướng Management Trainee, do CLB Nguồn Nhân Lực Trẻ (YHR) trực thuộc Trung tâm Hỗ trợ Người học và Khởi nghiệp (CSSE) tổ chức.',
  yhr: {
    title: 'CLB Nguồn Nhân Lực Trẻ',
    subtitle: 'Trực thuộc Trung tâm Hỗ trợ Người học và Khởi nghiệp',
    stats: [
      {
        value: '16+',
        label: 'NĂM PHÁT TRIỂN',
        caption: 'Kết nối sinh viên với doanh nghiệp qua các chương trình chuyên môn',
      },
      {
        value: '200+',
        label: 'ĐỐI TÁC DOANH NGHIỆP',
        caption: 'Đồng hành qua các tọa đàm và hội thảo thực tiễn',
      },
      {
        value: '5.000+',
        label: 'NGƯỜI THAM GIA MỖI NĂM',
        caption: 'Sân chơi giúp sinh viên nâng cao năng lực đáp ứng nhà tuyển dụng',
      },
    ],
  },
  csse: {
    title: 'Trung tâm Hỗ trợ Người học & Khởi nghiệp',
    subtitle: 'Trực thuộc Phòng Công tác sinh viên · ĐH KHXH&NV, ĐHQG-HCM',
    pillars: [
      {
        value: 'LOREM',
        label: 'IPSUM DOLOR',
        caption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        value: 'SIT AMET',
        label: 'CONSECTETUR',
        caption: 'Sed do eiusmod tempor incididunt ut labore et dolore.',
      },
      {
        value: 'ADIPISCING',
        label: 'ELIT SED DO',
        caption: 'Ut enim ad minim veniam, quis nostrud exercitation.',
      },
    ],
  },
};

export const YHR_ACTIVITIES = {
  heading: 'HOẠT ĐỘNG NỔI BẬT',
  items: [
    {
      id: 'yhr-jobfair-25',
      imageSrc: '/brand/YHR/Jobfair25.webp',
      title: 'USSH Job Fair 2025',
      year: '5/2025',
    },
    {
      id: 'yhr-ttv-15',
      imageSrc: '/brand/YHR/TTV15.webp',
      title: 'Thế hệ 15: High-Key',
      year: '10/2024',
    },
    {
      id: 'yhr-ttv-14',
      imageSrc: '/brand/YHR/TTV14.webp',
      title: 'Thế hệ 14: Newtopian',
      year: '10/2023',
    },
    {
      id: 'yhr-jobfair-23',
      imageSrc: '/brand/YHR/Jobfair23.png',
      title: 'Ngày hội Tuyển dụng 2023',
      year: '5/2023',
    },
    {
      id: 'yhr-c2c',
      imageSrc: '/brand/YHR/C2C.webp',
      title: 'Campus to Career 2026',
      year: '11–12/2026',
    },
    {
      id: 'yhr-ttv-17',
      imageSrc: '/brand/YHR/TTV17.webp',
      title: 'Thế hệ 17: Khảm Tích',
      year: '10/2026',
    },
    {
      id: 'yhr-jobfair-26',
      imageSrc: '/brand/YHR/Jobfair26.webp',
      title: 'USSH Job Fair 2026',
      year: '5/2026',
    },
    {
      id: 'yhr-ttv-16',
      imageSrc: '/brand/YHR/TTV16.webp',
      title: 'Thế hệ 16: Kết Nhịp',
      year: '10/2025',
    },
    {
      id: 'yhr-alumni-talk',
      imageSrc: '/brand/YHR/Alumni%20talk.webp',
      title: 'Alumni Talk 2025',
      year: '10/2025',
    },
  ],
};

export const TYS1_RECAP_CONTENT = {
  bannerHeading: 'Nhìn lại THE YNSIGHT #1 — Làm nghề cho ra tiếng',
  bannerEyebrow: 'NHÌN LẠI THE YNSIGHT #1',
  stats: [
    { value: '60+', label: 'THÀNH VIÊN BTC', note: '', compact: false },
    { value: '50.000.000+', label: 'TỔNG KINH PHÍ', note: 'VNĐ', compact: true },
    { value: '400+', label: 'NGƯỜI THAM GIA', note: '', compact: false },
  ],
};

export const FOOTER_CONTENT = {
  organizerHeading: 'Đơn vị tổ chức và thực hiện',
  partnersHeading: 'Đơn vị đồng hành',
  contactHeading: 'Kênh liên hệ',
  contacts: [
    {
      id: 'facebook' as const,
      label: 'Fanpage Facebook',
      value: 'CLB Nguồn Nhân Lực Trẻ USSH',
      href: 'https://www.facebook.com/YHR.USSH',
    },
    {
      id: 'email' as const,
      label: 'Email BTC',
      value: 'nguonnhanluctre@hcmussh.edu.vn',
      href: 'mailto:nguonnhanluctre@hcmussh.edu.vn',
    },
    {
      id: 'tiktok' as const,
      label: 'TikTok',
      value: 'TikTok',
      href: 'https://www.tiktok.com/',
    },
    {
      id: 'instagram' as const,
      label: 'Instagram',
      value: 'Instagram',
      href: 'https://www.instagram.com/',
    },
    {
      id: 'linkedin' as const,
      label: 'LinkedIn',
      value: 'LinkedIn',
      href: 'https://www.linkedin.com/',
    },
  ],
};

export const INTERVIEW_DAYS = [
  { date: '2027-04-05', dayLabel: 'T2', display: '05/4' },
  { date: '2027-04-06', dayLabel: 'T3', display: '06/4' },
  { date: '2027-04-07', dayLabel: 'T4', display: '07/4' },
  { date: '2027-04-08', dayLabel: 'T5', display: '08/4' },
];

export const INITIAL_INTERVIEW_SLOTS: InterviewSlot[] = [
  {
    id: 'slot-t2-0900',
    slot_date: '2027-04-05',
    day_label: 'T2',
    start_time: '09:00',
    end_time: '09:45',
    panel_tag: 'Panel A',
    location: 'Google Meet',
    format: 'Online',
    capacity: 3,
    booked_count: 1,
    is_active: true,
  },
  {
    id: 'slot-t2-1000',
    slot_date: '2027-04-05',
    day_label: 'T2',
    start_time: '10:00',
    end_time: '10:45',
    panel_tag: 'Panel A',
    location: 'Google Meet',
    format: 'Online',
    capacity: 3,
    booked_count: 3,
    is_active: true,
  },
  {
    id: 'slot-t2-1400',
    slot_date: '2027-04-05',
    day_label: 'T2',
    start_time: '14:00',
    end_time: '14:45',
    panel_tag: 'Panel B',
    location: 'USSH Student Hub (Linh Xuân)',
    format: 'Offline',
    capacity: 3,
    booked_count: 2,
    is_active: true,
  },
  {
    id: 'slot-t3-0900',
    slot_date: '2027-04-06',
    day_label: 'T3',
    start_time: '09:00',
    end_time: '09:45',
    panel_tag: 'Panel B',
    location: 'USSH Student Hub (Linh Xuân)',
    format: 'Offline',
    capacity: 3,
    booked_count: 0,
    is_active: true,
  },
  {
    id: 'slot-t3-1400',
    slot_date: '2027-04-06',
    day_label: 'T3',
    start_time: '14:00',
    end_time: '14:45',
    panel_tag: 'Panel C',
    location: 'Google Meet',
    format: 'Online',
    capacity: 3,
    booked_count: 2,
    is_active: true,
  },
  {
    id: 'slot-t3-1530',
    slot_date: '2027-04-06',
    day_label: 'T3',
    start_time: '15:30',
    end_time: '16:15',
    panel_tag: 'Panel C',
    location: 'Google Meet',
    format: 'Online',
    capacity: 3,
    booked_count: 3,
    is_active: true,
  },
  {
    id: 'slot-t4-0930',
    slot_date: '2027-04-07',
    day_label: 'T4',
    start_time: '09:30',
    end_time: '10:15',
    panel_tag: 'Panel A',
    location: 'USSH Student Hub (Linh Xuân)',
    format: 'Offline',
    capacity: 3,
    booked_count: 1,
    is_active: true,
  },
  {
    id: 'slot-t4-1430',
    slot_date: '2027-04-07',
    day_label: 'T4',
    start_time: '14:30',
    end_time: '15:15',
    panel_tag: 'Panel B',
    location: 'Google Meet',
    format: 'Online',
    capacity: 3,
    booked_count: 2,
    is_active: true,
  },
  {
    id: 'slot-t5-0900',
    slot_date: '2027-04-08',
    day_label: 'T5',
    start_time: '09:00',
    end_time: '09:45',
    panel_tag: 'Panel D',
    location: 'USSH Student Hub (Linh Xuân)',
    format: 'Offline',
    capacity: 3,
    booked_count: 0,
    is_active: true,
  },
  {
    id: 'slot-t5-1400',
    slot_date: '2027-04-08',
    day_label: 'T5',
    start_time: '14:00',
    end_time: '14:45',
    panel_tag: 'Panel D',
    location: 'Google Meet',
    format: 'Online',
    capacity: 3,
    booked_count: 2,
    is_active: true,
  },
];

export const DEMO_TEAM: TeamInfo = {
  id: 'team-t01',
  team_code: 'T01',
  team_name: 'Lorem Ipsum',
  case_id: 'case-ac-01',
  members: [
    {
      user_id: 'usr-t01-01',
      member_order: 1,
      member_label: 'TV 01',
      full_name: 'Lorem Ipsum',
      email: 'member01@lorem.ipsum',
      phone: '0900000001',
      university: 'Lorem ipsum dolor',
      initials: '01',
    },
    {
      user_id: 'usr-t01-02',
      member_order: 2,
      member_label: 'TV 02',
      full_name: 'Dolor Sit Amet',
      email: 'member02@lorem.ipsum',
      phone: '0900000002',
      university: 'Lorem ipsum dolor',
      initials: '02',
    },
    {
      user_id: 'usr-demo-01',
      member_order: 3,
      member_label: 'TV 03',
      full_name: 'Lorem Ipsum',
      email: 'lorem.ipsum@gmail.com',
      phone: '0901234567',
      university: 'Lorem ipsum dolor',
      initials: '03',
    },
    {
      user_id: 'usr-t01-04',
      member_order: 4,
      member_label: 'TV 04',
      full_name: 'Consectetur Elit',
      email: 'member04@lorem.ipsum',
      phone: '0900000004',
      university: 'Lorem ipsum dolor',
      initials: '04',
    },
    {
      user_id: 'usr-t01-05',
      member_order: 5,
      member_label: 'TV 05',
      full_name: 'Sed Eiusmod',
      email: 'member05@lorem.ipsum',
      phone: '0900000005',
      university: 'Lorem ipsum dolor',
      initials: '05',
    },
  ],
};

export const DEMO_CASE: CaseStudy = {
  id: 'case-ac-01',
  code: 'CASE-01',
  title: 'Lorem ipsum dolor sit amet consectetur adipiscing elit',
  summary:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
  sections: [
    {
      heading: '01. Lorem ipsum',
      body: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      ],
    },
    {
      heading: '02. Dolor sit amet',
      body: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
        'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
      ],
    },
    {
      heading: '03. Consectetur adipiscing',
      body: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ],
    },
  ],
  deliverables: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
  ],
  pdf_file_name: 'TYS2_CASE_01_T01.pdf',
};

export const FINAL_NIGHT_CONTENT = {
  dateTime: '18:00 — 24/4/2027 (Dự kiến)',
  venue: 'USSH Student Hub, Toà B5 (A1 cũ), Trường ĐH KHXH&NV, ĐHQG-HCM, Khu phố 33, Phường Linh Xuân, TP.HCM',
  dressCode: 'Smart Formal / Business Attire',
  mapsUrl: 'https://maps.app.goo.gl/dHKuN6BdGbbkCoNG6',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s10.8706908,106.7997419!6i18!3m1!1svi!5m1!1svi',
  timeline: [
    {
      time: '18:00 - 18:30',
      title: 'ĐÓN KHÁCH & KHAI MẠC',
      subtitle: 'Đêm chung kết Final Night',
    },
    {
      time: '18:30 - 19:30',
      title: 'PRESENT BIG CASE',
      subtitle: 'Top 10 chia thành 02 nhóm',
    },
    {
      time: '19:30 - 20:30',
      title: 'FUNCTIONAL CASE',
      subtitle: 'Phản biện cùng Ban Giám khảo',
    },
    {
      time: '20:30 - 21:15',
      title: 'MOTIVATION SPEECH',
      subtitle: 'Top 03 thí sinh xuất sắc nhất',
    },
    {
      time: '21:15',
      title: 'CÔNG BỐ & TRAO GIẢI',
      subtitle: 'Quán quân, Á quân, Quý quân & Thí sinh được yêu thích nhất',
    },
  ],
};
