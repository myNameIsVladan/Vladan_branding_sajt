-- Čuvanje i brisanje (1. 12. 2026). Pokrenuti jednom, poslije upiti.sql i chat.sql.
-- VAŽNO: pokrenuti PRIJE objave koda od 1. 12. Novi kod više ne upisuje posljednja_poruka (to radi okidač ispod),
-- a Telegram dugmad za klijente traže kolonu klijent_provjera. Smije se pokrenuti i više puta.

-- Klik na dugme za zakazivanje u chatu: takav razgovor je važan.
alter table public.chat_razgovori add column if not exists zakazivanje_klik timestamptz;

-- Upiti: status je 'novo', 'klijent' (saradnja traje, ne briše se) ili 'zavrsen' (12 mjeseci od završetka).
alter table public.upiti add column if not exists klijent_provjera timestamptz;
alter table public.upiti drop constraint if exists upiti_status_check;
alter table public.upiti add constraint upiti_status_check check (status in ('novo', 'klijent', 'zavrsen'));

-- Vrijeme posljednje poruke upisuje sama baza, u istom koraku sa porukom.
create or replace function public.chat_zadnja_poruka() returns trigger
language plpgsql set search_path = '' as $$
begin
  update public.chat_razgovori set posljednja_poruka = new.stigla where id = new.razgovor_id;
  return new;
end $$;

drop trigger if exists chat_poruke_zadnja on public.chat_poruke;
create trigger chat_poruke_zadnja after insert on public.chat_poruke
  for each row execute function public.chat_zadnja_poruka();

-- Rokovi iz politike privatnosti. cron.schedule sa istim imenom zamjenjuje raniji posao.
-- Chat: obični razgovor 30 dana od posljednje poruke, važan 6 mjeseci. Važan je ako je predat Vladanu, ako Hermes
-- nije mogao da odgovori, ako je Vladan pisao, ako je posjetilac kliknuo na zakazivanje ili (stariji) ostavio mejl.
select cron.schedule(
  'brisanje-starih-razgovora',
  '25 3 * * *',
  $$delete from public.chat_razgovori r
    where r.posljednja_poruka < now() - interval '30 days'
      and (
        r.posljednja_poruka < now() - interval '6 months'
        or (
          r.zakazivanje_klik is null
          and r.mejl is null
          and not exists (
            select 1 from public.chat_poruke p
            where p.razgovor_id = r.id
              and (p.predaja or p.od = 'vladan' or (p.od = 'sistem' and p.tekst = 'hermes_nedostupan'))
          )
        )
      )$$
);
select cron.schedule(
  'brisanje-starih-upita',
  '15 3 * * *',
  $$delete from public.upiti where status <> 'klijent' and posljednji_kontakt < now() - interval '12 months'$$
);
