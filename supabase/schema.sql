-- Supabase Schema for Adi Rizki Kurniawan Portfolio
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

-- 4. Contact Messages (Public insert, authenticated read)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.faqs enable row level security;
alter table public.contact_messages enable row level security;

-- Public read policies for portfolio content
create policy "Public can read published projects"
  on public.projects for select
  using (published = true);

create policy "Public can read experiences"
  on public.experiences for select
  using (true);

create policy "Public can read faqs"
  on public.faqs for select
  using (true);

-- Public insert policy for contact form (no public read!)
create policy "Public can submit contact messages"
  on public.contact_messages for insert
  with check (char_length(name) > 0 and char_length(email) > 3 and char_length(message) > 5);

-- Seed Experiences (matching Adi Rizki's Figma data)
insert into public.experiences (sort_order, company, role_id, role_en, description_id, description_en, period_id, period_en)
values
  (1, 'Kotoba Digital Printing', 'Graphic Designer', 'Graphic Designer',
    'Merancang kebutuhan identitas visual, materi promosi cetak & digital dengan standar siap produksi.',
    'Designed visual identity assets and print/digital promotional materials meeting production standards.',
    'Agustus – Oktober 2026', 'Aug – Oct 2026'),
  (2, 'Mangcoding', 'Graphic & UI/UX Designer', 'Graphic & UI/UX Designer',
    'Merancang antarmuka web dan aplikasi responsif lengkap dengan design system, komponen, serta auto-layout.',
    'Designed responsive web and app interfaces with design systems, reusable components, and auto-layout.',
    'Sept 2025 – Januari 2026', 'Sep 2025 – Jan 2026'),
  (3, 'PLN Indonesia Power', 'Graphic Designer', 'Graphic Designer',
    'Mendukung kebutuhan visual internal dan komunikasi korporat (juga dipercaya sebagai juri lomba di UBP JPR2).',
    'Supported internal visual communication needs and served as a guest judge at PLN Indonesia Power UBP JPR2.',
    'Sept 2025 – Januari 2026', 'Sep 2025 – Jan 2026'),
  (4, 'Freelance', 'Graphic & UI/UX Designer', 'Graphic & UI/UX Designer',
    'Membantu bisnis lokal dan klien remote internasional dalam branding, logo, serta produk digital end-to-end.',
    'Partnered with local businesses and international remote clients on branding, logos, and end-to-end UI/UX.',
    'Sept 2025 – Januari 2026', 'Sep 2025 – Jan 2026')
on conflict do nothing;
