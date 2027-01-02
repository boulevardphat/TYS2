import type {
  AppConfig,
  CaseStudy,
  InterviewSlot,
  RoundMeta,
  TeamInfo,
  UserProfile,
} from '../types/app';

export const BRAND_ASSETS = {
  wordmarkSrc: '/brand/tys2/tys2-logo-tys2.webp',
  wordmarkAlt: '2nd THE YNSIGHT',
  taglineSrc: '/brand/tys2/tys2-tagline-be-the-starter.webp',
  taglineAlt: 'Be the Starter',
  clubLogoSrc: '/brand/tys2/tys2-logo-yhr.webp',
  clubLogoAlt: 'Logo YHR',
  csseLogoSrc: '/brand/tys2/tys2-logo-csse.webp',
  csseLogoAlt: 'Logo CSSE',
  csseYhrBannerSrc: '/brand/tys2/tys2-banner-csse-yhr.webp',
  csseYhrBannerAlt: 'Banner CSSE & YHR',
  tys1BannerSrc: '/brand/tys1/tys1-banner.webp',
  tys1BannerAlt: 'Banner THE YNSIGHT #1 - Làm nghề cho ra tiếng',
  tys1LogoSrc: '/brand/tys1/tys1-logo.webp',
  tys1LogoAlt: 'THE YNSIGHT #1 — Làm nghề cho ra tiếng',
  tys1PosterSrc: '/brand/tys1/tys1-poster.webp',
  tys1PosterAlt: 'Poster THE YNSIGHT #1 — Làm nghề cho ra tiếng',
  tys1ElementSrc: '/brand/tys1/tys1-element.webp',
  tys1ElementAlt: 'Biển báo cách điệu THE YNSIGHT #1',
  backgroundSrc: '/brand/tys2/tys2-bg.webp',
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
    titleVi: 'Vòng thi nhóm',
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

export const MAIN_NAV_SECTIONS = [
  { id: 'gioi-thieu', index: '01', label: 'Giới thiệu' },
  { id: 'don-vi-to-chuc', index: '02', label: 'CSSE & YHR' },
  { id: 'hoat-dong', index: '03', label: 'Hoạt động' },
  { id: 'tys1', index: '04', label: 'Nhìn lại TYS1' },
  { id: 'lo-trinh', index: '05', label: 'Lộ trình' },
  { id: 'lien-he', index: '06', label: 'Liên hệ' },
] as const;

export type MainSectionId = (typeof MAIN_NAV_SECTIONS)[number]['id'];

export const ABOUT_CONTENT = {
  heroSubtitle:
    'Cuộc thi mô phỏng quy trình tuyển dụng thực tế ngành Nhân sự (HR) theo định hướng Management Trainee, do CLB Nguồn Nhân Lực Trẻ (YHR) trực thuộc Trung tâm Hỗ trợ Người học và Khởi nghiệp (CSSE) tổ chức.',
  heroSubtitleSegments: [
    'Cuộc thi mô phỏng quy trình tuyển dụng',
    'thực tế ngành Nhân sự (HR)',
    'theo định hướng Management Trainee,',
    'do CLB Nguồn Nhân Lực Trẻ (YHR)',
    'trực thuộc Trung tâm Hỗ trợ Người học',
    'và Khởi nghiệp (CSSE) tổ chức.',
  ] as const,
  yhr: {
    title: 'CLB Nguồn Nhân Lực Trẻ',
    subtitleLines: [
      'Trực thuộc Trung tâm Hỗ trợ',
      'Người học và Khởi nghiệp',
    ] as const,
    stats: [
      {
        value: '16+',
        labelLines: ['NĂM PHÁT TRIỂN'] as const,
        caption: 'Kết nối sinh\u00a0viên với doanh\u00a0nghiệp qua các chương\u00a0trình chuyên\u00a0môn',
      },
      {
        value: '200+',
        labelLines: ['ĐỐI TÁC', 'DOANH NGHIỆP'] as const,
        caption: 'Đồng\u00a0hành qua các tọa\u00a0đàm và hội\u00a0thảo thực\u00a0tiễn',
      },
      {
        value: '5.000+',
        labelLines: ['NGƯỜI THAM GIA', 'MỖI NĂM'] as const,
        caption: 'Sân\u00a0chơi giúp sinh\u00a0viên nâng\u00a0cao năng\u00a0lực đáp\u00a0ứng nhà\u00a0tuyển\u00a0dụng',
      },
    ],
  },
  csse: {
    titleLines: [
      'Trung tâm Hỗ trợ',
      'Người học & Khởi nghiệp',
    ] as const,
    subtitleLines: [
      'Trực thuộc Phòng Công tác sinh viên',
      'ĐH KHXH&NV, ĐHQG-HCM',
    ] as const,
    paragraphs: [
      'Đơn vị trực thuộc Phòng\u00a0Công\u00a0tác\u00a0sinh\u00a0viên, Trường\u00a0Đại\u00a0học Khoa\u00a0học Xã\u00a0hội và\u00a0Nhân\u00a0văn, ĐHQG-HCM.',
      'Phụ trách hỗ\u00a0trợ người\u00a0học, tư\u00a0vấn hướng\u00a0nghiệp, kết\u00a0nối doanh\u00a0nghiệp – việc\u00a0làm và thúc\u00a0đẩy khởi\u00a0nghiệp trong cộng\u00a0đồng sinh\u00a0viên.',
    ] as const,
  },
};

export const YHR_ACTIVITIES = {
  heading: 'HOẠT ĐỘNG NỔI BẬT',
  items: [
    {
      id: 'yhr-asean-24',
      imageSrc: '/brand/yhr/yhr-2024-11-viec-lam-trong-asean.webp',
      title: 'Việc làm trong ASEAN:\nCơ hội và thách thức',
      year: '11/2024',
    },
    {
      id: 'yhr-ttv-15',
      imageSrc: '/brand/yhr/yhr-2024-10-ttv15-high-key.webp',
      title: 'Thế hệ 15:\nHigh-Key',
      year: '10/2024',
    },
    {
      id: 'yhr-envisioning-24',
      imageSrc: '/brand/yhr/yhr-2024-09-envisioning-your-sound.webp',
      title: 'Talkshow\nEnvisioning Your Sound',
      year: '9/2024',
    },
    {
      id: 'yhr-jobfair-24',
      imageSrc: '/brand/yhr/yhr-2024-05-job-fair-2024.webp',
      title: 'USSH Job Fair 2024',
      year: '5/2024',
    },
    {
      id: 'yhr-xoay-23',
      imageSrc: '/brand/yhr/yhr-2023-12-talkshow-xoay.webp',
      title: 'Talkshow Xoay',
      year: '12/2023',
    },
    {
      id: 'yhr-ttv-14',
      imageSrc: '/brand/yhr/yhr-2023-10-ttv14-newtopian.webp',
      title: 'Thế hệ 14:\nNewtopian',
      year: '10/2023',
    },
    {
      id: 'yhr-sv-truyen-thong-23',
      imageSrc: '/brand/yhr/yhr-2023-09-sinh-vien-lam-them-truyen-thong.webp',
      title: 'Sinh viên làm thêm\ntrong ngành truyền thông:\nDễ hay khó?',
      year: '9/2023',
    },
    {
      id: 'yhr-jobfair-23',
      imageSrc: '/brand/yhr/yhr-2023-05-job-fair-2023.png',
      title: 'USSH Job Fair 2023',
      year: '5/2023',
    },
    {
      id: 'yhr-social-so-sau-23',
      imageSrc: '/brand/yhr/yhr-2023-04-social-khong-so-sau.webp',
      title: 'Talkshow Social\nkhông “So sầu”',
      year: '4/2023',
    },
    {
      id: 'yhr-c2c',
      imageSrc: '/brand/yhr/yhr-2026-11-campus-to-career.webp',
      title: 'Campus to Career 2026',
      year: '11–12/2026',
    },
    {
      id: 'yhr-ttv-17',
      imageSrc: '/brand/yhr/yhr-2026-10-ttv17-kham-tich.webp',
      title: 'Thế hệ 17:\nKhảm Tích',
      year: '10/2026',
    },
    {
      id: 'yhr-jobfair-26',
      imageSrc: '/brand/yhr/yhr-2026-05-job-fair-2026.webp',
      title: 'USSH Job Fair 2026',
      year: '5/2026',
    },
    {
      id: 'yhr-alumni-talk',
      imageSrc: '/brand/yhr/yhr-2025-10-alumni-talk-nghe-truyen-thong.webp',
      title: 'Alumni Talk:\nNghề truyền thông',
      year: '10/2025',
    },
    {
      id: 'yhr-ttv-16',
      imageSrc: '/brand/yhr/yhr-2025-10-ttv16-ket-nhip.webp',
      title: 'Thế hệ 16:\nKết Nhịp',
      year: '10/2025',
    },
    {
      id: 'yhr-kham-pha-25',
      imageSrc: '/brand/yhr/yhr-2025-09-kham-pha-ban-than.webp',
      title: 'Khám phá bản thân\nđịnh vị nghề nghiệp',
      year: '9/2025',
    },
    {
      id: 'yhr-jobfair-25',
      imageSrc: '/brand/yhr/yhr-2025-05-job-fair-2025.webp',
      title: 'USSH Job Fair 2025',
      year: '5/2025',
    },
    {
      id: 'yhr-hang-so-ao-25',
      imageSrc: '/brand/yhr/yhr-2025-03-hang-so-ao.webp',
      title: 'Talkshow\nHằng Số Ảo',
      year: '3/2025',
    },
    {
      id: 'yhr-nan-tron-24',
      imageSrc: '/brand/yhr/yhr-2024-12-nan-tron-nan-det.webp',
      title: 'Talkshow\nNắn Tròn Nắn Dẹt',
      year: '12/2024',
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
