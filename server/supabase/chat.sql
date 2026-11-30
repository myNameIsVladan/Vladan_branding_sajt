-- Live chat (faza 8). Pokrenuti jednom, poslije upiti.sql.
-- RLS je uključen i nema dozvola za javne ključeve: tabelama pristupa samo server sajta tajnim ključem.

create table if not exists public.chat_razgovori (
  id uuid primary key default gen_random_uuid(),
  broj bigint generated always as identity,
  token_hash text not null unique,
  jezik text not null check (jezik in ('cnr', 'en')),
  stranica text not null default '/',
  ime text,
  mejl text,
  stanje text not null default 'ceka' check (stanje in ('ceka', 'hermes', 'vladan', 'zatvoren')),
  treba_vladana boolean not null default false,
  obavijesten boolean not null default false,
  ceka_od timestamptz,
  vladan_javio timestamptz,
  ai_zakljucan_do timestamptz,
  kvarovi integer not null default 0,
  stvoren timestamptz not null default now(),
  posljednja_poruka timestamptz not null default now()
);

create table if not exists public.chat_poruke (
  id bigint generated always as identity primary key,
  razgovor_id uuid not null references public.chat_razgovori(id) on delete cascade,
  od text not null check (od in ('posjetilac', 'vladan', 'hermes', 'sistem')),
  tekst text not null check (char_length(tekst) between 1 and 2000),
  predaja boolean not null default false,
  stigla timestamptz not null default now()
);
create index if not exists chat_poruke_razgovor on public.chat_poruke (razgovor_id, id);
create index if not exists chat_razgovori_zadnja on public.chat_razgovori (posljednja_poruka desc);

-- Veza Telegram poruka bota sa razgovorom, da Vladanov „Reply“ ode pravom posjetiocu.
create table if not exists public.chat_telegram (
  poruka_id bigint primary key,
  razgovor_id uuid not null references public.chat_razgovori(id) on delete cascade
);

alter table public.chat_razgovori enable row level security;
alter table public.chat_poruke enable row level security;
alter table public.chat_telegram enable row level security;
revoke all on public.chat_razgovori, public.chat_poruke, public.chat_telegram from anon, authenticated;
grant select, insert, update, delete on public.chat_razgovori, public.chat_poruke, public.chat_telegram to service_role;

-- Politika privatnosti: razgovori se brišu 12 mjeseci od posljednje poruke.
create extension if not exists pg_cron;
select cron.schedule(
  'brisanje-starih-razgovora',
  '25 3 * * *',
  $$delete from public.chat_razgovori where posljednja_poruka < now() - interval '12 months'$$
);
