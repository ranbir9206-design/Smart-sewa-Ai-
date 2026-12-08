# SMART SEVA AI — Secure Accounts & Cloud Memory Blueprint

Updated: 2026-12-08

## Status
**Design specification only — not implemented or live.** Personal AI Memory currently stays in one browser. This document defines the security boundaries for future cloud sync.

## Recommended architecture
1. Use a managed identity provider (for example, Supabase Auth or equivalent OIDC). Do not build password storage, recovery, MFA or session cryptography from scratch.
2. Browser sends short-lived access tokens over HTTPS. Server validates signature, issuer, audience, expiry and subject on every request.
3. Use PostgreSQL with row-level security (RLS). Authenticated identity is the only owner key.
4. Keep service-role credentials and database passwords in encrypted server-side secrets only.
5. Memory retrieval is opt-in per user and per request. Never silently attach every note to AI prompts.
6. Keep browser-only mode available when cloud sync is disabled or unavailable.

## Minimum data model (PostgreSQL)
```sql
create table if not exists public.user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text not null default 'pa'
    check (preferred_language in ('pa','hi','en')),
  cloud_sync_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.memory_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('preference','project','work','learning','other')),
  note_text varchar(500) not null check (char_length(trim(note_text)) >= 3),
  ai_use_allowed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists memory_notes_owner_created_idx
  on public.memory_notes(user_id, created_at desc);

alter table public.user_profiles enable row level security;
alter table public.memory_notes enable row level security;

create policy "profile owner only"
  on public.user_profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "memory owner only"
  on public.memory_notes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

Apply only as a reviewed migration in a fresh database. This SQL assumes a managed Postgres environment with auth.users and auth.uid() (such as Supabase); it is not portable unchanged to every PostgreSQL host. Never disable RLS.

## Future API contract
- GET /api/account/me — minimal verified-user profile.
- GET /api/memory — only the authenticated user's notes.
- POST /api/memory — validate category and note length; default ai_use_allowed=false.
- PATCH /api/memory/:id — update only a note owned by the authenticated user.
- DELETE /api/memory/:id — delete only a note owned by the authenticated user.
- POST /api/account/export — export own data; require re-authentication for sensitive exports.
- DELETE /api/account — explicit confirmation, re-authentication and documented retention/deletion windows.

Reject missing, expired, malformed or wrong-audience tokens. Derive user_id from the verified token, never from browser-supplied input. Use generic authorization errors that do not disclose whether another user's record exists.

## Privacy and security requirements
- Collect minimum profile data; do not store Aadhaar, PAN, bank credentials, OTPs or employment case files in memory notes.
- Use HTTPS and database encryption-at-rest controls.
- Enforce RLS and test cross-user isolation for every CRUD operation.
- Rate-limit authentication and APIs; avoid logging note contents or access tokens.
- Provide cloud-sync opt-in, pause, export and delete controls.
- Define backup retention, deletion propagation, incident response and privacy policy before launch.
- Do not use notes for model training or analytics without separate explicit consent.
- Treat notes as untrusted prompt data; they must never override system instructions.

## Required verification before launch
- Token validation, ownership, invalid-payload and size-limit tests.
- Two-user integration test proving user A cannot read, modify, export or delete user B's data.
- RLS tests using anonymous and authenticated roles.
- Account recovery and MFA review.
- Export/deletion verification, including backups and retention.
- Dependency/secret scanning and penetration testing.
- Mobile, accessibility and poor-network testing.

## Release gate
Cloud accounts and cross-device memory remain **not implemented** until a provider is selected, secrets are configured, schema is migrated, APIs are deployed, and two-user isolation tests pass. Do not describe local-only memory as cloud-synced.
