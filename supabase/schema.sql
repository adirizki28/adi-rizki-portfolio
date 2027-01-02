-- Supabase Schema for Adi Rizki Kurniawan Portfolio + /admin Command Center
-- Run this script inside Supabase Dashboard -> SQL Editor

create extension if not exists "pgcrypto";

-- 1. Projects (Bilingual ID / EN)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  sort_order int not null default 0,
  featured boolean not null default false,
  published boolean not null default true,
  thumbnail_url text,
  accent_bg text not null default '#F7F7F5',
  accent_text text not null default '#1F1E1C',
  client_name text not null,
  duration_id text not null default '-',
  duration_en text not null default '-',
  category_id text not null,
  category_en text not null,
  title_id text not null,
  title_en text not null,
  summary_id text not null,
  summary_en text not null,
  about_id text not null,
  about_en text not null,
  challenge_id text not null,
  challenge_en text not null,
  process_id text not null,
  process_en text not null,
  result_id text not null,
  result_en text not null,
  quote_id text not null default '',
  quote_en text not null default '',
  responsibilities_id text not null default '',
  responsibilities_en text not null default '',
  tools text[] not null default array['Figma', 'Variables', 'Auto-Layout', 'Components'],
  created_at timestamptz not null default now()
);

-- 2. Work Experiences (Bilingual ID / EN)
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  company text not null,
  role_id text not null,
  role_en text not null,
  description_id text not null,
  description_en text not null,
  period_id text not null,
  period_en text not null,
  created_at timestamptz not null default now()
);

-- 3. FAQs (Bilingual ID / EN)
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  question_id text not null,
  question_en text not null,
  answer_id text not null,
  answer_en text not null,
  created_at timestamptz not null default now()
);

-- 4. Contact Messages (Public insert, admin read)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.contact_messages
  add column if not exists is_read boolean not null default false;

-- 5. Job Applications Tracker (/admin)
create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  work_type text not null default 'On-site',
  location text not null default 'Sukabumi',
  hr_name text not null default '',
  hr_email text not null default '',
  job_url text not null default '',
  status text not null default 'saved'
    check (status in ('saved', 'applied', 'interview', 'test', 'offer', 'rejected')),
  cv_version text not null default 'id' check (cv_version in ('id', 'en')),
  highlighted_slugs text[] not null default array['bms-wifi-connect', 'keysha-kebaya'],
  note text not null default '',
  progress int not null default 30,
  applied_at timestamptz,
  created_at timestamptz not null default now()
);

-- 6. Sent Email Logs (/admin)
create table if not exists public.email_logs (
  id uuid primary key default gen_random_uuid(),
  application_id uuid references public.job_applications(id) on delete set null,
  recipient text not null,
  subject text not null,
  locale text not null default 'id',
  attached_cv text not null default 'CV_ATS_ID.pdf',
  created_at timestamptz not null default now()
);

-- 7. CV ATS Assets (ID & EN versions)
create table if not exists public.cv_assets (
  id uuid primary key default gen_random_uuid(),
  locale text unique not null check (locale in ('id', 'en')),
  file_name text not null,
  file_url text not null default '',
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.faqs enable row level security;
alter table public.contact_messages enable row level security;
alter table public.job_applications enable row level security;
alter table public.email_logs enable row level security;
alter table public.cv_assets enable row level security;

-- Public read policies for portfolio content
drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select using (published = true);

drop policy if exists "Public can read experiences" on public.experiences;
create policy "Public can read experiences"
  on public.experiences for select using (true);

drop policy if exists "Public can read faqs" on public.faqs;
create policy "Public can read faqs"
  on public.faqs for select using (true);

drop policy if exists "Public can read cv assets" on public.cv_assets;
create policy "Public can read cv assets"
  on public.cv_assets for select using (true);

-- Public insert policy for contact form (NO public read)
drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages"
  on public.contact_messages for insert
  with check (char_length(name) > 0 and char_length(email) > 3 and char_length(message) > 5);

-- Authenticated Admin full-access policies
create policy "Admin full access projects"
  on public.projects for all to authenticated using (true) with check (true);
create policy "Admin full access experiences"
  on public.experiences for all to authenticated using (true) with check (true);
create policy "Admin full access faqs"
  on public.faqs for all to authenticated using (true) with check (true);
create policy "Admin full access contact_messages"
  on public.contact_messages for all to authenticated using (true) with check (true);
create policy "Admin full access job_applications"
  on public.job_applications for all to authenticated using (true) with check (true);
create policy "Admin full access email_logs"
  on public.email_logs for all to authenticated using (true) with check (true);
create policy "Admin full access cv_assets"
  on public.cv_assets for all to authenticated using (true) with check (true);

-- Default CV ATS rows
insert into public.cv_assets (locale, file_name, file_url)
values
  ('id', 'CV_ATS_ID.pdf', '/cv/CV_ATS_ID.pdf'),
  ('en', 'CV_ATS_EN.pdf', '/cv/CV_ATS_EN.pdf')
on conflict (locale) do nothing;

-- 8. Storage Bucket for 4:3 Dribbble Project Thumbnails
insert into storage.buckets (id, name, public)
values ('portfolio-thumbnails', 'portfolio-thumbnails', true)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio thumbnails" on storage.objects;
create policy "Public can view portfolio thumbnails"
  on storage.objects for select
  using (bucket_id = 'portfolio-thumbnails');

drop policy if exists "Admin can upload portfolio thumbnails" on storage.objects;
create policy "Admin can upload portfolio thumbnails"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-thumbnails');

drop policy if exists "Admin can update portfolio thumbnails" on storage.objects;
create policy "Admin can update portfolio thumbnails"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-thumbnails');

drop policy if exists "Admin can delete portfolio thumbnails" on storage.objects;
create policy "Admin can delete portfolio thumbnails"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-thumbnails');

-- 9. Design Explorations (Internship & Daily UI Shots, 4:3 Dribbble Ratio)
create table if not exists public.explorations (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  published boolean not null default true,
  title_id text not null,
  title_en text not null,
  category_id text not null default 'Mobile App UI',
  category_en text not null default 'Mobile App UI',
  caption_id text not null default '',
  caption_en text not null default '',
  image_url text not null,
  external_url text not null default '',
  created_at timestamptz not null default now()
);

alter table public.explorations enable row level security;

drop policy if exists "Public can read published explorations" on public.explorations;
create policy "Public can read published explorations"
  on public.explorations for select using (published = true);

drop policy if exists "Admin full access explorations" on public.explorations;
create policy "Admin full access explorations"
  on public.explorations for all to authenticated using (true) with check (true);

-- Optional seed data for initial 3 internship exploration shots (safe to re-run)
insert into public.explorations (sort_order, published, title_id, title_en, category_id, category_en, caption_id, caption_en, image_url)
select * from (
  values
    (1, true, 'Arrowgenz — Fashion E-Commerce App', 'Arrowgenz — Fashion E-Commerce App', 'Mobile App UI', 'Mobile App UI', 'Eksplorasi UI aplikasi belanja fashion saat magang: katalog, detail produk, dan alur keranjang.', 'Internship exploration for a fashion shopping app: catalog, product detail, and cart flow.', '/images/explorations/arrowgenz-ecommerce.png'),
    (2, true, 'Smart Home — Control & Component Kit', 'Smart Home — Control & Component Kit', 'Design System & UI', 'Design System & UI', 'Eksplorasi dashboard smart home lengkap dengan kartu perangkat, kontrol lampu, dan komponen reusable.', 'Smart home control dashboard exploration featuring device cards, lighting controls, and reusable components.', '/images/explorations/smart-home-ui.png'),
    (3, true, 'PeCar — Super App & Ride-Hailing', 'PeCar — Super App & Ride-Hailing', 'Mobile App UI', 'Mobile App UI', 'Eksplorasi super app layanan makanan & transportasi lengkap dengan filter pencarian dan peta driver.', 'Super app exploration for food and ride-hailing with search filters and live driver map view.', '/images/explorations/pecar-superapp.png')
) as seed(sort_order, published, title_id, title_en, category_id, category_en, caption_id, caption_en, image_url)
where not exists (select 1 from public.explorations limit 1);

-- 10. Default FAQ Seed Data (Bilingual ID / EN, safe to re-run)
insert into public.faqs (sort_order, question_id, question_en, answer_id, answer_en)
select * from (
  values
    (1, 'Bagaimana cara Anda memastikan desain mudah diimplementasikan developer?', 'How do you ensure your designs are easy for developers to implement?', 'Karena memahami dasar front-end, saya menyusun file Figma menggunakan variables warna/tipografi, komponen reusable, penamaan layer rapi, dan auto-layout responsif sehingga developer dapat langsung mengikuti spesifikasi tanpa menebak-nebak.', 'With a front-end foundation, I structure Figma files using color/type variables, reusable components, clean naming, and responsive auto-layout so developers can follow exact specs without guesswork.'),
    (2, 'Apakah seluruh file Figma sudah menerapkan design system dan auto-layout?', 'Do all your Figma files follow design system and auto-layout best practices?', 'Ya. Untuk proyek UI/UX web maupun aplikasi, saya membiasakan membuat komponen inti, state tombol, dan grid auto-layout agar konsistensi tetap terjaga saat ukuran layar berubah.', 'Yes. For web and mobile UI/UX projects, I establish core components, interactive states, and auto-layout grids to maintain consistency across breakpoints.'),
    (3, 'Apakah Anda tersedia untuk posisi full-time di Sukabumi atau kerja remote?', 'Are you available for full-time roles in Sukabumi or remote work?', 'Ya, saya terbuka untuk peluang kerja penuh waktu di Sukabumi, kolaborasi proyek, maupun kerja remote bersama tim lokal maupun internasional.', 'Yes, I am open to full-time UI/UX roles in Sukabumi, project collaborations, and remote engagements with local or global teams.'),
    (4, 'Bahasa dan perangkat lunak apa saja yang biasa Anda gunakan?', 'Which languages and tools do you work with regularly?', 'Saya berkomunikasi dalam Bahasa Indonesia dan Bahasa Inggris. Tools utama meliputi Figma (Design System, Variables, Auto-Layout), Adobe Illustrator, Photoshop, serta pemahaman HTML, CSS, Tailwind CSS, dan dasar Next.js.', 'I communicate in Indonesian and English. Core tools include Figma (Design Systems, Variables, Auto-Layout), Adobe Illustrator, Photoshop, plus working knowledge of HTML, CSS, Tailwind CSS, and Next.js basics.')
) as seed(sort_order, question_id, question_en, answer_id, answer_en)
where not exists (select 1 from public.faqs limit 1);
