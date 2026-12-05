-- Shivesh Nursing Home & Maternity Centre — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor when connecting a production database.

create extension if not exists "pgcrypto";

-- 1. Appointment Enquiries (Private PII — never readable by anon/public)
create table if not exists public.appointment_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  patient_name text not null,
  mobile_number text not null,
  email text,
  department text not null,
  preferred_doctor text not null,
  preferred_date date not null,
  preferred_time text not null,
  visit_type text not null check (visit_type in ('First Visit', 'Follow-up')),
  message text,
  consent_accepted boolean not null default true,
  status text not null default 'Pending Confirmation' check (status in ('Pending Confirmation', 'Contacted', 'Confirmed', 'Rescheduled', 'Closed')),
  created_at timestamptz not null default now()
);

-- 2. Contact Messages (Private PII — never readable by anon/public)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  mobile_number text not null,
  email text,
  subject text not null,
  message text not null,
  status text not null default 'Unread' check (status in ('Unread', 'Reviewed', 'Resolved')),
  created_at timestamptz not null default now()
);

-- 3. Doctors (Publicly readable, management editable)
create table if not exists public.doctors (
  slug text primary key,
  name text not null,
  designation text not null,
  qualifications text not null,
  experience text not null,
  registration_number text,
  specialisations text[] not null default '{}',
  bio text not null,
  photo_url text,
  opd_note text,
  updated_at timestamptz not null default now()
);

-- 4. Departments (Publicly readable, management editable)
create table if not exists public.departments (
  slug text primary key,
  name text not null,
  short_description text not null,
  overview text not null,
  updated_at timestamptz not null default now()
);

-- 5. Website Settings (Publicly readable contact/hours config)
create table if not exists public.website_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security on all tables
alter table public.appointment_enquiries enable row level security;
alter table public.contact_messages enable row level security;
alter table public.doctors enable row level security;
alter table public.departments enable row level security;
alter table public.website_settings enable row level security;

-- Public read access ONLY for non-sensitive catalog/configuration tables
create policy "Public read doctors" on public.doctors
  for select using (true);

create policy "Public read departments" on public.departments
  for select using (true);

create policy "Public read website_settings" on public.website_settings
  for select using (true);

-- Note: appointment_enquiries and contact_messages intentionally have NO public/anon policies.
-- All form submissions and admin reads/updates are executed strictly through the authenticated
-- server-side API (/api/*) using the SUPABASE_SERVICE_ROLE_KEY.
