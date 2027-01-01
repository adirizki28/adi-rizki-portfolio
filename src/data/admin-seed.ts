export type ApplicationStatus =
  | "saved"
  | "applied"
  | "interview"
  | "test"
  | "offer"
  | "rejected";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  workType: "On-site" | "Hybrid" | "Remote Lokal" | "Remote Global";
  location: string;
  hrName: string;
  hrEmail: string;
  status: ApplicationStatus;
  cvVersion: "id" | "en";
  highlightedSlugs: string[];
  note: string;
  progress: number;
  appliedAt: string | null;
  tags: string[];
  msgCount: number;
  attachCount: number;
  checklist?: Array<{ label: string; done: boolean }>;
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timeLabel: string;
  isRead: boolean;
}

export const initialApplications: JobApplication[] = [
  {
    id: "app-1",
    company: "Studio Kreatif Sukabumi",
    role: "UI/UX Designer",
    workType: "On-site",
    location: "Sukabumi",
    hrName: "Tim Rekrutmen",
    hrEmail: "hr@studiokreatifsukabumi.co.id",
    status: "saved",
    cvVersion: "id",
    highlightedSlugs: ["bms-wifi-connect", "keysha-kebaya"],
    note: "Highlight BMS Wifi & Keysha Kebaya",
    progress: 70,
    appliedAt: null,
    tags: ["#on-site", "#sukabumi"],
    msgCount: 0,
    attachCount: 2,
  },
  {
    id: "app-2",
    company: "HealthTech Labs UK",
    role: "Brand & UI Designer",
    workType: "Remote Global",
    location: "Remote (UK)",
    hrName: "Sarah Jenkins",
    hrEmail: "careers@healthtechlabs.co.uk",
    status: "saved",
    cvVersion: "en",
    highlightedSlugs: ["thickr-logo", "bms-wifi-connect"],
    note: "Siapkan cover letter EN",
    progress: 50,
    appliedAt: null,
    tags: ["#remote-en", "#saas"],
    msgCount: 0,
    attachCount: 2,
    checklist: [
      { label: "Siapkan CV_ATS_EN.pdf", done: true },
      { label: "Pilih link THICKR & BMS", done: true },
      { label: "Tulis cover letter EN", done: false },
      { label: "Kirim via SMTP Hostinger", done: false },
    ],
  },
  {
    id: "app-3",
    company: "NusaPay",
    role: "Junior Product Designer",
    workType: "Hybrid",
    location: "Bandung",
    hrName: "HRD NusaPay",
    hrEmail: "jobs@nusapay.id",
    status: "saved",
    cvVersion: "id",
    highlightedSlugs: ["bms-wifi-connect"],
    note: "Riset produk sebelum kirim",
    progress: 30,
    appliedAt: null,
    tags: ["#hybrid", "#fintech"],
    msgCount: 0,
    attachCount: 1,
  },
  {
    id: "app-4",
    company: "PT Digital Nusantara",
    role: "Product Designer",
    workType: "Hybrid",
    location: "Jakarta",
    hrName: "Dimas",
    hrEmail: "hr@digitalnusantara.co.id",
    status: "applied",
    cvVersion: "id",
    highlightedSlugs: ["bms-wifi-connect", "keysha-kebaya"],
    note: "Perlu Follow-Up! (8 hari)",
    progress: 90,
    appliedAt: "2026-12-24",
    tags: ["#smtp-sent", "#CV_ATS_ID"],
    msgCount: 1,
    attachCount: 2,
  },
  {
    id: "app-5",
    company: "Remote Agency SG",
    role: "UI/UX Specialist",
    workType: "Remote Global",
    location: "Singapore",
    hrName: "Kevin Lim",
    hrEmail: "talent@remoteagencysg.com",
    status: "applied",
    cvVersion: "en",
    highlightedSlugs: ["bms-wifi-connect", "keysha-kebaya"],
    note: "Terkirim via SMTP Hostinger",
    progress: 40,
    appliedAt: "2026-12-30",
    tags: ["#remote-en", "#CV_ATS_EN"],
    msgCount: 1,
    attachCount: 2,
  },
  {
    id: "app-6",
    company: "Startup EdTech ID",
    role: "UI/UX Designer",
    workType: "Remote Lokal",
    location: "Indonesia",
    hrName: "Nadia",
    hrEmail: "people@edtech.id",
    status: "test",
    cvVersion: "id",
    highlightedSlugs: ["ebook-kaigo-jepang", "bms-wifi-connect"],
    note: "Deadline tes: Rabu, 6 Jan 2027",
    progress: 65,
    appliedAt: "2026-12-26",
    tags: ["#test-ui", "#remote"],
    msgCount: 3,
    attachCount: 2,
  },
  {
    id: "app-7",
    company: "Digital Agency Sukabumi",
    role: "UI/UX Designer",
    workType: "On-site",
    location: "Sukabumi",
    hrName: "Rina",
    hrEmail: "rina@digitalagencysukabumi.id",
    status: "interview",
    cvVersion: "id",
    highlightedSlugs: ["bms-wifi-connect", "keysha-kebaya"],
    note: "Jumat, 10:00 WIB (Online)",
    progress: 80,
    appliedAt: "2026-12-22",
    tags: ["#interview-hr", "#sukabumi"],
    msgCount: 4,
    attachCount: 2,
  },
  {
    id: "app-8",
    company: "Creative House ID",
    role: "UI/UX Designer",
    workType: "On-site",
    location: "Sukabumi",
    hrName: "Andi",
    hrEmail: "hr@creativehouse.id",
    status: "offer",
    cvVersion: "id",
    highlightedSlugs: ["bms-wifi-connect", "keysha-kebaya"],
    note: "Tahap review offering letter",
    progress: 100,
    appliedAt: "2026-12-10",
    tags: ["#offer", "#full-time"],
    msgCount: 7,
    attachCount: 3,
    checklist: [
      { label: "Kirim CV_ATS_ID.pdf", done: true },
      { label: "Screening HRD", done: true },
      { label: "Test Design System", done: true },
      { label: "Interview User", done: true },
      { label: "Negosiasi Offer", done: true },
    ],
  },
  {
    id: "app-9",
    company: "Fintech Local ID",
    role: "UI Designer",
    workType: "Hybrid",
    location: "Bogor",
    hrName: "HRD",
    hrEmail: "hr@fintechlocal.id",
    status: "rejected",
    cvVersion: "id",
    highlightedSlugs: ["bms-wifi-connect"],
    note: "Evaluasi: tambah studi kasus mobile",
    progress: 100,
    appliedAt: "2026-12-18",
    tags: ["#archived", "#rejected"],
    msgCount: 2,
    attachCount: 1,
  },
];

export const initialInbox: InboxMessage[] = [
  {
    id: "msg-1",
    name: "Rina (HRD Studio Sukabumi)",
    email: "rina@studiokreatifsukabumi.co.id",
    subject: "Undangan Interview UI/UX Designer",
    message:
      "Halo Adi,\n\nTerima kasih sudah mengirimkan CV dan portofolio Anda. Tim kami mengapresiasi kerapian struktur proyek BMS Wifi & Keysha Kebaya serta pendekatan design system Anda yang memudahkan developer.\n\nApakah Anda bersedia menjadwalkan sesi wawancara singkat minggu ini?\n\nSalam hangat,\nRina — HRD",
    timeLabel: "10 mnt lalu",
    isRead: false,
  },
  {
    id: "msg-2",
    name: "Budi Santoso",
    email: "budi@umkmkreatif.id",
    subject: "Diskusi Redesign Website UMKM",
    message:
      "Halo Mas Adi, saya lihat portofolio Mas di web. Boleh info estimasi waktu dan biaya untuk redesign landing page usaha kami?",
    timeLabel: "2 jam lalu",
    isRead: false,
  },
  {
    id: "msg-3",
    name: "David Tan (SG)",
    email: "david@example-sg.com",
    subject: "Re: Portfolio Deck — THICKR",
    message:
      "Hi Adi, thanks for sharing the clean Figma file structure and logo identity. Let's keep in touch for our upcoming phase 2 mobile redesign.",
    timeLabel: "Kemarin",
    isRead: true,
  },
];
