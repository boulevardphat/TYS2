# 2nd The Ynsight (TYS2) — Website Architecture & Technical Specification

> **Bản có hình minh họa bố cục (Visual Wireframes + Sơ đồ luồng):** Giữ nguyên tinh thần trực quan từ bản thảo viết tay của bạn, kết hợp đặc tả kỹ thuật đầy đủ để dev hoặc AI coding tools đọc phát hiểu ngay.
>
> **Gợi ý khi lưu vào repo GitHub/Notion/Obsidian:** Nếu bạn muốn kẹp thêm ảnh chụp note gốc cạnh wireframe, tạo thư mục `docs/assets/` và đặt các ảnh gốc vào đó (đã chừa sẵn link comment ở từng mục bên dưới).

---

## 1. Bức tranh tổng thể & Phễu cuộc thi

```text
┌────────────────────────────────────────────────────────────────────────────┐
│  [V1: CV & Aptitude Test]   Không giới hạn thí sinh (thi cá nhân)          │
│             │               BTC lọc hồ sơ & điểm Apt trên Google Sheets    │
│             ▼                                                              │
│  [V2: Interview]            Top 50 (cá nhân — đặt slot phỏng vấn)          │
│             │               BTC chấm & xếp 6 đội trên Google Sheets        │
│             ▼                                                              │
│  [V3: Assessment Center]    Top 30 = 6 đội × 5 thành viên (thi nhóm)       │
│             │               BTC chọn Top 10 trên Google Sheets             │
│             ▼                                                              │
│  [V4: Final Night]          Top 10 (sự kiện trực tiếp + teammate)          │
└────────────────────────────────────────────────────────────────────────────┘
```

```mermaid
flowchart LR
  SZ["0. Starting Zone\n(/)"] -->|Click CTA| MAIN["2. Main Page\n(/main)"]
  MAIN --> R1["V1: CV & Apt\n(/cv-apt)"]
  MAIN --> R2["V2: Interview\n(/interview)"]
  MAIN --> R3["V3: Assess Cent\n(/assessment)"]
  MAIN --> R4["V4: Final\n(/final)"]
  MAIN --> PROF["Profile\n(/profile)"]

  R1 -.->|Mở khi phase_r2=open| R2
  R2 -.->|Mở khi phase_r3=open| R3
  R3 -.->|Mở khi phase_r4=open| R4
```

---

## 2. Minh họa tất cả giao diện (Bám sát bản thảo viết tay)

### 2.0 Starting Zone (`/`) — *Màn hình chào mới vào*

*(Tham chiếu: Note trang 1 mục 0 + Trang 1 Proposal)*

```text
┌────────────────────────────────────────────────────────────────────┐
│  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║    [Logo CLB] [Logo CSSE]│  ← Góc trên phải:
│  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║         (Logo đơn vị)    │    nền tối, không hộp trắng
│  ║   ✦     *      ┌──────────────────┐  ║                          │
│  ║       *        │    2nd   ★       │  ║   ← Tên chương trình     │
│  ║   *            │       THE        │  ║     (File SVG/PNG gốc)   │
│  ║     ✦          │     YNSIGHT      │  ║   ← Hiệu ứng: Idle       │
│  ║                └──────────────────┘  ║     + Responsive Glow    │
│  ║               * Be the Starter *     ║     (bám chuột trên PC)  │
│  ║                                      ║           /\             │
│  ║         [ Bước vào hành trình → ]    ║          /  \    /\      │  ← Đỉnh lăng kính xanh
│  ║         Đã có tài khoản? Đăng nhập   ║         /    \  /  \     │    cobalt (Prism Peaks)
│  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║  ║        /______\/____\    │
└────────────────────────────────────────────────────────────────────┘
   ▲                                                              ▲
   └─ Dải dọc (║): Rèm kính sọc dọc (Fluted Glass) + soft light   └─ Sao lấp lánh ít, chậm
```

**Ghi chú giữ nguyên từ note:**
* Thông điệp dài chưa rõ vai trò → **không đưa vào** tránh rối bố cục.
* Tagline ngắn *`Be the Starter`* (có sẵn trong Proposal) điều khiển bằng cờ `show_tagline` (`true`/`false`) để BTC bật/tắt tùy ý.
* **Cải tiến chống phiền:** Khi đã vào `/main`, bấm logo `TYS2` ở Header luôn quay về `/main`, không bị lặp lại Starting Zone.
* **Mobile:** Tắt pointer glow (vì không có chuột), thay bằng nhịp sáng nhẹ cực chậm.

---

### 2.1 Header Bar — *Dùng chung trên `/main` và các sub-page*

*(Tham chiếu: Note trang 1 mục 1)*

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ ┌──────┐ │ ┌────────┐ ┌───────────┐ ┌─────────────┐ ┌───────┐ │ [Ava ▾] │
│ │ TYS2 │ │ │CV + Apt│ │ Interview │ │ Assess Cent │ │ Final │ │ Gmail   │
│ └──────┘ │ └────────┘ └───────────┘ └─────────────┘ └───────┘ │         │
└───┬──────┴─────┬────────────┬──────────────┬────────────┬─────┴─────────┘
    │            │            │              │            │
    ▼            ▼            ▼              ▼            ▼
  Logo       CV: điền      Điền trực     Thông báo     Thông tin
  chương     trực tiếp     tiếp (chọn    đề bài +      tĩnh +
  trình      Apt: nối      lịch + tag    teammate      teammate
  → /main    link ngoài    phỏng vấn)    (6 đội × 5)   (Top 10)
```

**Trạng thái nút chưa tới phase (Greyed Out):**
```text
┌─────────────┐     Hover/Tooltip hiện:
│ 🔒 Final    │  →  ┌──────────────────┐
│  Mở 20/06   │     │ Mở ngày 20/06    │
└─────────────┘     └──────────────────┘
 (opacity: 40%)
```
* Nếu thí sinh cố gõ URL thẳng (vd `/assessment`), tự chuyển hướng về `/main` + hiện toast báo ngày mở dự kiến.
* Trên mobile (`< 768px`): Logo trái | Avatar + Hamburger mở menu trượt từ phải.

---

### 2.2 Trang chủ — Main Page (`/main`)

*(Tham chiếu: Note trang 2 mục 2)*

```text
┌────────────────────────────────────────────────────────────────────┐
│  TYS2        CV+Apt   Interview   Assess Cent   Final     [Ava ▾]  │ ← Header
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│                         2nd The Ynsight                            │ ← Hero gọn
│              Giới thiệu ngắn gọn về cuộc thi (2–3 câu)             │
│                  [ Tham gia Vòng 1 ngay → ]                        │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│                      Giới thiệu Y+IR & TYS2                        │ ← 2 cột giới thiệu
│        ┌──────────────────────┐  ┌──────────────────────┐          │
│        │   Về cuộc thi TYS2   │  │   Về CLB / Y+IR      │          │
│        └──────────────────────┘  └──────────────────────┘          │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│                         Lộ trình 4 vòng                            │ ← 4 ô như note
│   ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐       │
│   │ 01        │  │ 02        │  │ 03        │  │ 04        │       │
│   │ CV + Apt  │  │ Interview │  │ Assess C. │  │ Final     │       │
│   │ Unlimited │  │ Top 50    │  │ Top 30    │  │ Top 10    │       │
│   │ ● Đang mở │  │ 🔒 Mở ..  │  │ 🔒 Mở ..  │  │ 🔒 Mở ..  │       │
│   └───────────┘  └───────────┘  └───────────┘  └───────────┘       │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│  TYS2        │       Đơn vị thực hiện       │    Kênh liên hệ      │ ← Footer
└────────────────────────────────────────────────────────────────────┘
```
* Biến 4 nút ở Main thành **Timeline lộ trình** có số lượng thí sinh + badge trạng thái → vừa giữ đúng bố cục bản thảo, vừa không lặp vô nghĩa với Header.

---

### 2.3 Footer — *3 cột chuẩn bản thảo*

*(Tham chiếu: Note trang 3 mục 3)*

```text
┌───────────────────┬─────────────────────────────┬───────────────────────┐
│                   │                             │                       │
│       TYS2        │      Đơn vị thực hiện       │     Kênh liên hệ      │
│  2nd The Ynsight  │    [Logo CLB]  [Logo CSSE]  │  • Fanpage Facebook   │
│  © 2026           │    Tên khoa / trường / CLB  │  • Email BTC          │
│                   │                             │  • Hotline hỗ trợ     │
└───────────────────┴─────────────────────────────┴───────────────────────┘
```

---

### 2.4 Vòng 1: CV Application + Aptitude Test (`/cv-apt`)

*(Tham chiếu: Note trang 1 mục 1 — phần dưới)*

**Sơ đồ luồng 4 màn hình:**
```text
┌──────────────────────────────┐     ┌──────────────────────────────┐     ┌──────────────────────────────┐
│ ┌────────┐ │ Điền CV         │     │                              │     │                              │
│ │        │ │ Email (khóa)    │     │   Bấm để tiếp tục            │     │     3rd-party platform       │
│ │  Info  │ │ Họ tên, SĐT...  │ ──► │   Aptitude Test              │ ──► │   (Mở tab mới khi BTC        │
│ │ Deadline││ [PDF] | [Drive] │     │   Nhắc dùng đúng email/mã    │     │    đã ghim apt_test_url)     │
│ │ Hướng  │ │                 │     │                              │     │                              │
│ │ dẫn    │ │           [ ──►]│     │                    [ ──► ↗ ] │     └──────────────┬───────────────┘
│ └────────┘ └─────────────────┘     └──────────────────────────────┘                    │
└──────────────────────────────┘                                                         ▼
                                      * Nếu cần người tham gia tự xác nhận  ┌──────────────────────────────┐
                                        hoàn thành ở đây (checkbox đối chiếu│          Thank You           │
                                        chéo với dữ liệu thật bên thứ 3)    │   [✓] Tôi đã hoàn thành Apt  │
                                                                            └──────────────────────────────┘
```

**Bố cục chi tiết Form bước 1:**
* **Cột trái (`35%` — Info):** Mô tả vòng, deadline (`JetBrains Mono` + countdown nếu `< 72h`), quy định CV (PDF ≤ 3 MB hoặc link Drive mở quyền xem), thanh bước `1. CV → 2. Apt`.
* **Cột phải (`65%` — Form):**
  * Email tự điền từ Google Sign-In (khóa sửa).
  * Họ tên, SĐT, Trường/Khoa, Khóa/Năm học, MSSV (tùy chọn), câu hỏi phụ (BTC chốt sau).
  * **Tab chọn cách nộp CV:** `[ Tải file PDF (≤ 3MB) ]` | `[ Dán link Google Drive ]`.
  * Cho phép sửa lại hồ sơ trước `deadline_r1`.
* **Bước 2 khi BTC chưa chốt nền tảng (`apt_test_url` rỗng):** Hiện card lịch sự *"Link bài thi Aptitude Test sẽ được công bố tại đây vào DD/MM. CV của bạn đã được lưu!"* — không bao giờ gãy link.
* **Cảnh báo đối chiếu:** Nhắc rõ dùng đúng `email` + Mã thí sinh `TYS2-XXXX` khi thi bên thứ 3.

---

### 2.5 Vòng 2: Interview (`/interview`)

*(Tham chiếu: Note trang 2 mục 1 — phần trên)*

*Dùng chung `<SplitRoundLayout />` với CV Application.*

```text
┌─────────────────────────────────────────┐
│ ┌──────────┐ │  Calendar                │
│ │          │ │  [T2] [T3] [T4] [T5]     │
│ │   Info   │ │  ┌────┐ ┌────┐ ┌────┐    │
│ │ Hướng dẫn│ │  │09h │ │10h │ │14h │    │
│ │ Thời lượng││  │2/3 │ │FULL│ │1/3 │    │
│ │ Hình thức│ │  └────┘ └────┘ └────┘    │
│ │ Hạn đổi  │ │  [ Tag / Phòng PV   ▼ ]  │
│ └──────────┘ │  [ Xác nhận lịch PV   ]  │
└──────────────────┬──────────────────────┘
                   │  (Atomic RPC chống tranh slot!)
                   ▼
┌─────────────────────────────────────────┐
│        Cảm ơn {Họ tên}!                 │
│        Hẹn gặp bạn ở:                   │
│        • Ngày giờ: HH:mm DD/MM/YYYY     │
│        • Phòng / Link: [Tag / Meet]     │
│        [ + Thêm vào Google Calendar ]   │
│        (Đổi lịch trước deadline_r2)     │
└─────────────────────────────────────────┘
```

* Slot đầy tự mờ (`FULL`), không cho bấm.
* Xử lý bằng Postgres Transaction `book_interview_slot` (khóa dòng `FOR UPDATE`) → 2 người cùng bấm chỗ cuối cùng cũng không bao giờ bị trùng.

---

### 2.6 Vòng 3: Assessment Center (`/assessment`)

*(Tham chiếu: Note trang 2 mục 1 — phần giữa)*

**Quy mô:** Top 30 = **6 đội × 5 thành viên**. **5 card = 5 thành viên của đội** (không phải lá bài tây). **Ai trong đội cũng có quyền mở đề.**

```text
  TRẠNG THÁI 1: CHƯA MỞ ĐỀ                                  TRẠNG THÁI 2: ĐÃ MỞ ĐỀ
┌──────────────────────────────────────────┐             ┌─────────────────────────────────┐
│            Đội T01 — Tên đội             │             │  Đề bài                         │
│                 ┌─────────┐              │             │  • Nội dung đề (text/markdown)  │
│        ┌───────┐│  Card 3 │┌───────┐     │             │  • [ Tải PDF đề bài (Signed) ]  │
│┌──────┐│ Card 2││  (Bấm   ││ Card 4│┌───┐│  ────────►  │  • Mở lúc HH:mm bởi {Tên TV}    │
││Card 1││ Tên TV││ mở đề!) ││ Tên TV││C5 ││   Ai mở     ├─────────────────────────────────┤
││Tên TV││       ││ ★ SHINE ││       ││TV ││   cũng OK   │  Thông tin 5 teammate           │
│└──────┘└───────┘└─────────┘└───────┘└───┘│             │  [TV1] [TV2] [TV3] [TV4] [TV5]  │
│          [   ★  Xem đề   ]               │             │  (Họ tên · Email · SĐT — copy)  │
└──────────────────────────────────────────┘             └─────────────────────────────────┘
```

* **Lưu ý hiệu ứng:** Hiệu ứng **Shine** chỉ quét tinh tế trên nút **`Xem đề`** / card trung tâm.
* **Trên mobile (`375px`):** 5 card thành viên xếp dạng cuộn ngang (horizontal snap cards) hoặc lưới 2 cột + nút `Xem đề` cố định nổi bật bên dưới cho dễ bấm.
* **Ghi nhận đồng bộ:** Khi 1 bạn bấm `Xem đề`, RPC `unlock_team_case()` ghi `opened_by` + `opened_at` cho cả đội → 4 bạn còn lại F5 hoặc nhận Realtime là thấy ngay đề đã mở.
* **Bảo mật:** Đề bài và file PDF khóa bằng Postgres RLS — chỉ trả về sau khi có dòng trong `case_unlocks` của đúng `team_id`.

---

### 2.7 Vòng 4: Final Night (`/final`)

*(Tham chiếu: Note trang 2 mục 1 — phần dưới)*

```text
┌────────────────────────────────────────────────────────────────────┐
│                          FINAL NIGHT                               │
│                      Top 10 · Đêm Chung kết                        │
│  ┌────────────────────────────┐  ┌──────────────────────────────┐  │
│  │  Thời gian: HH:mm DD/MM    │  │  Timeline đêm thi            │  │
│  │  Địa điểm: [Hội trường...] │  │  • 18:00  Check-in           │  │
│  │  Dress code: ...           │  │  • 18:30  Khai mạc           │  │
│  │  [ Mở Google Maps ↗ ]      │  │  • ...                       │  │
│  └────────────────────────────┘  └──────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  (Chỉ hiện khi user là Top 10)   Thông tin đội / Teammate    │  │
│  │  [TV1]   [TV2]   [TV3]   [TV4]   [TV5]  (tái sử dụng từ V3)  │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────┘
```

---

### 2.8 Trang Hồ sơ & Trạng thái (`/profile`)

```text
┌────────────────────────────────────────────────────────────────────┐
│  [Avatar]  Nguyễn Văn A                 Mã thí sinh: TYS2-A7K2M    │
│            email@gmail.com              [ Copy mã ]                │
├────────────────────────────────────────────────────────────────────┤
│  Tiến độ cuộc thi:                                                 │
│  • V1 — CV & Apt    : ✅ Đã nộp CV [Xem CV] · ☐ Chưa đánh dấu Apt  │
│  • V2 — Interview   : ⏳ Chưa chọn / ✅ 14:00 18/05 (Online)       │
│  • V3 — Assess Cent : 🔒 Chưa mở / Đội T01 · Chưa mở đề            │
├────────────────────────────────────────────────────────────────────┤
│  (Tùy chọn — Mặc định ẨN theo cờ show_result_banner = false)       │
│  ┌────────────────┐     ┌────────────────┐                         │
│  │   Chúc mừng    │     │    Rất tiếc    │  ← Không ưu tiên vì     │
│  └────────────────┘     └────────────────┘    email đã làm được    │
└────────────────────────────────────────────────────────────────────┘
```

---

## 3. Sơ đồ hệ thống Visual (Tóm tắt từ Note trang 3 mục 4)

```text
                                ┌──► Background: Rèm kính sọc dọc (Fluted Glass)
                                │    + vài sao lấp lánh chậm (≤ 18 điểm, NO canvas)
                                │
  Thống nhất visuals ───────────┼──► Nút CTA chính & thẻ mở đề V3:
  giữa các trang                │    có hiệu ứng Shine tinh tế (hover/focal)
  (Bám màu Proposal P1)         │
                                ├──► Các component còn lại (form, bảng slot, footer):
                                │    hạn chế effect, phẳng & rõ để tránh rối mắt
                                │
                                └──► Hiệu ứng chúc mừng:
                                     CHỈ làm nếu bật giao diện Chúc mừng/Rất tiếc
```

### Bảng màu chuẩn (trích trực tiếp từ Proposal Trang 1)

```css
:root {
  /* Backgrounds & Fluted Glass Surfaces */
  --bg-deep:         #06142e;   /* Nền chính midnight navy */
  --bg-slate-right:  #14243d;   /* Vùng chuyển sắc tối */
  --glass-rib-dark:  rgba(12, 83, 127, 0.28);   /* #0c537f */
  --glass-rib-light: rgba(48, 142, 192, 0.16);  /* #308ec0 */
  --surface-card:    rgba(10, 29, 62, 0.72);
  --surface-elevated:rgba(16, 44, 88, 0.85);
  --prism-core:      #050e6c;   /* Lõi đỉnh lăng kính */
  --prism-edge:      #1a66a4;   /* Cạnh sáng đỉnh lăng kính */

  /* Brand Accents */
  --accent-mint:     #6fe7c9;   /* Accent chính (từ header proposal) */
  --accent-aqua:     #70f2f3;   /* Glow & highlight (từ "Be the Starter") */
  --accent-ice:      #d9f7e9;   /* Chrome edge */
  --accent-soft:     #96d5cc;   /* Viền phụ / badge */

  /* Text Hierarchy (WCAG AA+) */
  --text-primary:    #edf8f6;
  --text-secondary:  #a9c8d6;
  --text-muted:      #6c8ea3;

  /* Hairlines & Semantic */
  --border-hairline: rgba(150, 213, 204, 0.18);
  --border-focus:    rgba(111, 231, 201, 0.75);
  --status-open:     #6fe7c9;
  --status-warning:  #f4b860;
  --status-danger:   #f27474;
  --status-locked:   #6c8ea3;
}
```
> *Ghi chú:* Màu cam `#f48620` **chỉ giữ trong file logo gốc**, không đưa ra màu nút/UI toàn trang.

### Typography & Chống AI-Slop
* **Heading:** `Plus Jakarta Sans` (600–800) *(Riêng wordmark `2nd THE YNSIGHT` dùng thẳng file SVG/PNG gốc, không gõ lại bằng font).*
* **Body / UI:** `Be Vietnam Pro` (400–600 — tối ưu dấu tiếng Việt).
* **Mono (mã thí sinh, ngày giờ, countdown):** `JetBrains Mono` (`tabular-nums`).
* **Anti-AI-Slop rules:** ❌ Không màu tím neon, ❌ không `Inter`, ❌ không 4 card `rounded-3xl` gradient giống hệt nhau, ❌ không particle canvas 60fps, ❌ không bịa số liệu/slogan. ✅ Dùng `rounded-lg`/`rounded-xl`, hairline `1px`, tôn trọng `prefers-reduced-motion`, test kỹ mobile `375px`.

---

## 4. Kiến trúc Deploy & Quản lý thông tin (Note trang 3 mục 5)

```mermaid
flowchart TB
  subgraph Client["Thí sinh (Browser / Mobile)"]
    U["Web App\nVite + React + TS + Tailwind\n(*.vercel.app hoặc domain riêng)"]
  end

  subgraph GH["Deploy & CI/CD"]
    REPO["GitHub Repo"] -->|Auto deploy| VERCEL["Vercel Hobby (Free)"]
    CRON["GitHub Actions\nPing mỗi 3 ngày"] -.->|Chống pause| SB_DB
  end

  subgraph SB["Supabase (Free Tier — KHÔNG cần thẻ)"]
    SB_AUTH["Google Auth\n(50K MAUs)"]
    SB_DB[("PostgreSQL DB\n500 MB + RLS + RPC")]
    SB_ST["Private Storage\n1 GB (bucket: cvs, cases)"]
    SB_EF["Edge Functions\npush-to-sheet / sync-from-sheet"]
  end

  subgraph BTC["Ban Tổ Chức"]
    GS["Google Sheets\n(5 tab quản lý chính)"]
  end

  U --> SB_AUTH
  U --> SB_DB
  U --> SB_ST
  SB_DB -->|Database Webhook| SB_EF
  SB_EF -->|Realtime push| GS
  GS -->|Nút Sync trong Menu| SB_EF
  SB_EF -->|Service Role Update| SB_DB
```

### Tại sao chốt **Supabase Free** thay vì **Firebase Spark**?

| Tiêu chí (Không gắn thẻ) | Firebase Spark | Supabase Free ✅ |
| :--- | :--- | :--- |
| Upload PDF CV trực tiếp | ❌ Bắt buộc Blaze | ✅ **1 GB Storage** private + signed URL |
| Edge Function nối Google Sheets | ❌ Bắt buộc Blaze | ✅ **500K invocations/tháng** |
| Quan hệ Top 50 / 6×5 đội / Slot PV | NoSQL (dễ rối) | ✅ **Postgres SQL + transaction chống race condition** |
| Google Sign-In | ✅ 50K MAUs | ✅ 50K MAUs |
| Tự ngủ sau 7 ngày không traffic | Không | ⚠️ Có → đã xử lý bằng cron GitHub Actions 10 dòng |

> **Dung lượng CV V1 (không giới hạn số đăng ký):** Đặt limit `≤ 3 MB/file PDF` + luôn giữ tab **Dán link Google Drive** song song. Nếu bucket chạm ~800 MB thì tải CV cũ về Drive nội bộ và dọn dần.
> **Domain Vercel:** Miễn phí là **`*.vercel.app`** (*không phải* `.vercel.com`). Khi đội tài chính duyệt domain riêng, trỏ DNS là xong, không sửa code.

### Sơ đồ 5 tab Google Sheets cho BTC

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ Tab 1: Config          (Sheet → Web)  │ Bật phase, apt_test_url, hạn... │
│ Tab 2: R1_Applications (Web → Sheet)  │ Đơn V1 tự đổ về + cột Status    │
│ Tab 3: R2_Interviews   (2 chiều)      │ Tạo slot → Web / Booking → Sheet│
│ Tab 4: R3_Teams        (Sheet → Web)  │ Xếp 6 đội × 5 + case_code       │
│ Tab 5: R4_Finalists    (Sheet → Web)  │ Đánh dấu Top 10 (passed_r3)     │
└─────────────────────────────────────────────────────────────────────────┘
```
* **Chiều Web → Sheet:** Supabase Database Webhook → Edge Function `push-to-sheet` → Google Apps Script Web App (`doPost` kiểm tra `X_SYNC_SECRET`) tự thêm/cập nhật dòng. Với CV PDF, tạo signed URL dài hạn (30–60 ngày) ghi vào cột `CV_Link` để Ban chuyên môn xem trực tiếp từ Sheet.
* **Chiều Sheet → Web:** Menu custom trên Sheet **`🚀 TYS2 Admin → Đồng bộ lên Web`** → gọi Edge Function `sync-from-sheet` (kèm header `Bearer <SYNC_SECRET>`) cập nhật hàng loạt trạng thái, đội thi, slot và config.

---

## 5. Edge Cases bắt buộc xử lý (Thực tế tại Việt Nam)

1. **Google Sign-In lỗi trong Facebook/Messenger/Instagram/Zalo In-App Browser (`disallowed_useragent`):**
   ```text
   ┌────────────────────────────────────────────────────────────────┐
   │ ⚠ Bạn đang mở trong ứng dụng (Messenger/FB/Zalo).              │
   │   Đăng nhập Google có thể bị chặn.                             │
   │   Bấm [⋯] → Mở bằng Safari / Chrome       [ Copy đường dẫn ]  │
   └────────────────────────────────────────────────────────────────┘
   ```
2. **2 thí sinh tranh slot phỏng vấn cuối cùng:** Khóa dòng `FOR UPDATE` trong RPC `book_interview_slot`.
3. **Thí sinh nộp bằng 2 Gmail khác nhau:** Khóa ô Email theo tài khoản Google + cấp Mã thí sinh `TYS2-XXXX` nhắc khi thi Aptitude Test.
4. **Upload lại CV:** Ghi đè đúng path `<user_id>/cv.pdf` (`upsert: true`) để không rác dung lượng.
5. **Múi giờ:** Lưu UTC (`timestamptz`), hiển thị & so sánh hạn chót theo **`Asia/Ho_Chi_Minh` (UTC+7)**.

---

## 6. Database Schema (Supabase PostgreSQL — dán chạy ngay)

```sql
-- 1. Cấu hình động
create table app_config (
  key         text primary key,
  value       text not null,
  updated_at  timestamptz default now()
);
insert into app_config (key, value) values
  ('phase_r1', 'open'), ('phase_r2', 'locked'), ('phase_r3', 'locked'), ('phase_r4', 'locked'),
  ('open_date_r1', ''), ('open_date_r2', ''), ('open_date_r3', ''), ('open_date_r4', ''),
  ('deadline_r1', ''), ('deadline_r2', ''), ('apt_test_url', ''),
  ('show_tagline', 'true'), ('show_result_banner', 'false'), ('show_finalists', 'false');

-- 2. Hồ sơ người dùng
create table profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  email           text unique not null,
  candidate_code  text unique not null default ('TYS2-' || upper(substr(md5(random()::text), 1, 5))),
  full_name       text,
  phone           text,
  university      text,
  major_year      text,
  role            text not null default 'contestant' check (role in ('contestant', 'admin')),
  status          text not null default 'registered'
                  check (status in ('registered', 'submitted_r1', 'passed_r1', 'eliminated_r1',
                                    'passed_r2', 'eliminated_r2', 'passed_r3', 'eliminated_r3')),
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- 3. Đơn Vòng 1 (CV + Apt tự xác nhận)
create table applications (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid unique not null references profiles(id) on delete cascade,
  cv_mode             text not null check (cv_mode in ('upload', 'drive_link')),
  cv_storage_path     text,
  cv_drive_url        text,
  cv_file_name        text,
  extra_info          jsonb default '{}'::jsonb,
  apt_self_confirmed  boolean default false,
  apt_confirmed_at    timestamptz,
  submitted_at        timestamptz default now(),
  updated_at          timestamptz default now(),
  check (
    (cv_mode = 'upload' and cv_storage_path is not null) or
    (cv_mode = 'drive_link' and cv_drive_url is not null)
  )
);

-- 4. Khung giờ phỏng vấn V2
create table interview_slots (
  id           uuid primary key default gen_random_uuid(),
  slot_date    date not null,
  start_time   time not null,
  end_time     time not null,
  panel_tag    text not null default 'General',
  location     text,
  capacity     int not null check (capacity > 0),
  booked_count int not null default 0 check (booked_count >= 0 and booked_count <= capacity),
  is_active    boolean default true
);

create table interview_bookings (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid unique not null references profiles(id) on delete cascade,
  slot_id    uuid not null references interview_slots(id) on delete restrict,
  booked_at  timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. Đội thi & Đề bài V3 (6 đội × 5 thành viên)
create table cases (
  id           uuid primary key default gen_random_uuid(),
  code         text unique not null,
  title        text not null,
  content_md   text,
  file_path    text,
  external_url text,
  is_active    boolean default true
);

create table teams (
  id         uuid primary key default gen_random_uuid(),
  team_code  text unique not null,
  team_name  text not null,
  case_id    uuid references cases(id),
  created_at timestamptz default now()
);

create table team_members (
  team_id      uuid not null references teams(id) on delete cascade,
  user_id      uuid unique not null references profiles(id) on delete cascade,
  member_order int not null check (member_order between 1 and 5),
  member_label text,
  primary key (team_id, user_id)
);

create table case_unlocks (
  team_id   uuid primary key references teams(id) on delete cascade,
  opened_by uuid not null references profiles(id),
  opened_at timestamptz default now()
);

-- 6. RPC đặt/đổi slot phỏng vấn (chống race condition)
create or replace function book_interview_slot(p_slot_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_status text; v_phase text; v_old_slot uuid; v_new_cap int; v_new_booked int;
begin
  if v_uid is null then raise exception 'UNAUTHORIZED'; end if;
  select value into v_phase from app_config where key = 'phase_r2';
  if v_phase <> 'open' then raise exception 'PHASE_NOT_OPEN'; end if;
  select status into v_status from profiles where id = v_uid;
  if v_status not in ('passed_r1', 'passed_r2', 'passed_r3') then raise exception 'NOT_ELIGIBLE'; end if;

  select capacity, booked_count into v_new_cap, v_new_booked
  from interview_slots where id = p_slot_id and is_active = true for update;
  if not found then raise exception 'SLOT_NOT_FOUND'; end if;

  select slot_id into v_old_slot from interview_bookings where user_id = v_uid for update;
  if v_old_slot = p_slot_id then
    return jsonb_build_object('ok', true, 'slot_id', p_slot_id, 'changed', false);
  end if;
  if v_new_booked >= v_new_cap then raise exception 'SLOT_FULL'; end if;

  if v_old_slot is not null then
    update interview_slots set booked_count = booked_count - 1 where id = v_old_slot;
    update interview_bookings set slot_id = p_slot_id, updated_at = now() where user_id = v_uid;
  else
    insert into interview_bookings (user_id, slot_id) values (v_uid, p_slot_id);
  end if;
  update interview_slots set booked_count = booked_count + 1 where id = p_slot_id;
  return jsonb_build_object('ok', true, 'slot_id', p_slot_id, 'changed', true);
end;
$$;

-- 7. RPC mở đề V3 (ai trong đội cũng gọi được)
create or replace function unlock_team_case()
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_phase text; v_team_id uuid; v_existing record;
begin
  if v_uid is null then raise exception 'UNAUTHORIZED'; end if;
  select value into v_phase from app_config where key = 'phase_r3';
  if v_phase <> 'open' then raise exception 'PHASE_NOT_OPEN'; end if;
  select team_id into v_team_id from team_members where user_id = v_uid;
  if v_team_id is null then raise exception 'NO_TEAM_ASSIGNED'; end if;

  insert into case_unlocks (team_id, opened_by, opened_at)
  values (v_team_id, v_uid, now()) on conflict (team_id) do nothing;

  select * into v_existing from case_unlocks where team_id = v_team_id;
  return jsonb_build_object('ok', true, 'team_id', v_team_id,
                            'opened_by', v_existing.opened_by, 'opened_at', v_existing.opened_at);
end;
$$;
```

### Nguyên tắc bảo mật RLS (bắt buộc bật trên tất cả bảng)
* `app_config`: Công khai `SELECT`; chỉ `admin`/Service Role được sửa.
* `profiles`: Chỉ `SELECT/UPDATE` dòng của chính mình (chặn user tự sửa `role`, `status`); đọc đồng đội cùng team qua View/RPC.
* `applications`: Chỉ `SELECT/INSERT/UPDATE` dòng `user_id = auth.uid()`.
* `interview_slots`: Chỉ `passed_r1` (hoặc `admin`) được `SELECT` khi `phase_r2 = 'open'`; cấm `UPDATE` trực tiếp (chỉ qua RPC).
* `cases` & bucket `cases` (Private): Chỉ đọc khi `phase_r3 = 'open'` + thuộc đội có `case_id` khớp + đã tồn tại dòng `case_unlocks`.
* Bucket `cvs` (Private, giới hạn `application/pdf`, `≤ 3 MB`): User chỉ ghi/đọc đúng `<auth.uid()>/cv.pdf`.

---

## 7. Cấu trúc thư mục, Biến môi trường & Keep-Alive

```text
tys2-web/
├── public/brand/              # Wordmark 2nd THE YNSIGHT, Logo CLB, Logo CSSE
├── docs/assets/               # (Tùy chọn) Lưu ảnh chụp note gốc để tham chiếu
├── src/
│   ├── components/layout/     # Header, Footer, SplitRoundLayout, FlutedGlassBg
│   ├── components/guards/     # AuthGate, PhaseGate, InAppBrowserBanner
│   ├── components/ui/         # Button, Card, StatusBadge, Skeleton, Toast
│   ├── content/siteContent.ts # Text giới thiệu, kênh liên hệ, trường form V1
│   ├── lib/                   # supabase.ts, validation.ts
│   └── pages/                 # StartingZone, MainPage, CvAptPage, InterviewPage,
│                              # AssessmentPage, FinalPage, ProfilePage
├── supabase/
│   ├── migrations/001_init.sql
│   └── functions/             # push-to-sheet/, sync-from-sheet/
└── .github/workflows/keep-supabase-alive.yml
```

**`.env.local` & Vercel:**
```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```
*(Tuyệt đối KHÔNG đưa `SERVICE_ROLE_KEY` vào biến `VITE_*`.)*

**`.github/workflows/keep-supabase-alive.yml`:**
```yaml
name: Keep Supabase Alive
on:
  schedule:
    - cron: '0 2 */3 * *' # Mỗi 3 ngày lúc 09:00 sáng (VN)
  workflow_dispatch:
jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping app_config
        run: |
          curl -sf "${{ secrets.SUPABASE_URL }}/rest/v1/app_config?select=key&limit=1" \
            -H "apikey: ${{ secrets.SUPABASE_ANON_KEY }}" \
            -H "Authorization: Bearer ${{ secrets.SUPABASE_ANON_KEY }}"
```

---

## 8. Lộ trình build & Tài nguyên BTC cần chốt

* **Phase 1 (3–4 ngày):** Vite + Tailwind + Design Tokens, `FlutedGlassBg`, Starting Zone, Main Page, Header/Footer, InAppBrowserBanner, Google Sign-In.
* **Phase 2 (3–4 ngày):** SQL schema + RLS, bucket `cvs`, form V1 (PDF + Drive + Apt placeholder), đồng bộ 2 chiều Google Sheets.
* **Phase 3 (3–5 ngày):** V2 (test 2 tab giành slot cuối), V3 (5 member cards + unlock RPC + signed PDF), V4, `/profile`, QA mobile `375px` & Messenger.
* **Phase 4 (Launch):** Bật Google OAuth Production, chạy thử 5 hồ sơ giả, dọn data test, bật workflow keep-alive, chuyển `phase_r1 = open`.

**Checklist tài nguyên cần gom trước khi code:**
- [ ] File SVG/PNG nền trong suốt: Wordmark `2nd THE YNSIGHT`, Logo CLB, Logo CSSE.
- [ ] Ảnh OG chia sẻ Facebook/Zalo (`1200×630px`).
- [ ] Danh sách trường câu hỏi chính thức của form V1.
- [ ] Đoạn giới thiệu `TYS2` + `Y+IR / CLB` + thông tin Footer (Fanpage, Email, SĐT).
- [ ] Ngày mở & deadline dự kiến của 4 vòng (`DD/MM/YYYY HH:mm`).
- [ ] Quyết định bật/tắt tagline *Be the Starter* trên Starting Zone.
