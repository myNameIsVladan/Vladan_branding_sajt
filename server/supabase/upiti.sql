-- Tabela za upite sa sajta. Pokrenuti jednom u Supabase projektu: SQL Editor → New query → Run.
-- RLS je uključen i nema nijedne dozvole za javne ključeve, pa se tabeli pristupa samo tajnim ključem sa servera.

create table if not exists public.upiti (
  id bigint generated always as identity primary key,
  stigao timestamptz not null default now(),
  jezik text not null check (jezik in ('cnr', 'en')),
  ime text not null,
  mejl text not null,
  telefon text,
  odgovori jsonb not null,
  opis text,
  status text not null default 'novo',
  rok timestamptz not null,
  posljednji_kontakt timestamptz not null default now()
);

alter table public.upiti enable row level security;
revoke all on public.upiti from anon, authenticated;
grant select, insert, update, delete on public.upiti to service_role;

-- Politika privatnosti: upiti se brišu 12 mjeseci od posljednjeg kontakta (provjera svake noći).
create extension if not exists pg_cron;
select cron.schedule(
  'brisanje-starih-upita',
  '15 3 * * *',
  $$delete from public.upiti where posljednji_kontakt < now() - interval '12 months'$$
);
