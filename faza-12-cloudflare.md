# Cloudflare pred sajtom (plan, ništa nije uvedeno)

## Preporuka

**Lansiraj bez Cloudflare-a, a uvedi ga poslije, kao zaseban korak.**

- Zaštita od spama već postoji (granice po adresi, ukupne granice za AI, najveća veličina zahtjeva), a trošak AI-ja ima gornju granicu u posredniku.
- Prelazak mijenja servere imena, pa greška u prenosu zapisa može oboriti i mejl. Ne bih to radio istog dana kad i lansiranje.
- Ono čega sada nema je zaštita od velikog napada saobraćajem (DDoS). Ako želiš, uvodi se sedmicu poslije lansiranja, kad sve drugo radi.

Besplatni paket po zvaničnim stranicama uključuje neograničenu DDoS zaštitu na slojevima 3–7 (prilagodljiva pravila su ograničena). Cijena je 0 $. Da li traži karticu, na pročitanim stranicama ne piše. Nalog praviš ti.

## Koraci

1. Napraviti nalog i dodati `vladandjurovic.me` (Free).
2. Uporediti zapise koje Cloudflare uveze sa spiskom ispod. Brzo skeniranje **ne mora naći sve**.
3. Kao **DNS only** (sivi oblak): sve osim `@` i `www`. Posebno MX, SPF, DKIM, DMARC, `send`, `rsend`, `analitika`, `proba`. **Pažnja:** `analitika` i `proba` pokazuju na isti server, pa kao DNS only otkrivaju njegovu adresu i napad može zaobići Cloudflare. Za punu zaštitu treba i njih sakriti (ili ugasiti probu), pa na serveru propustiti portove 80 i 443 samo sa Cloudflare adresa. I tada ranije javna adresa može ostati poznata. Firewall se mijenja samo uz tvoje odobrenje.
4. Provjeriti da li je kod Hostingera uključen DNSSEC; ako jeste, prvo ga isključiti.
5. SSL način **Full (strict)**, nikad Flexible. Certifikat na serveru mora već raditi prije uključivanja narandžastog oblaka.
6. Promijeniti servere imena kod Hostingera i sačekati status „Active“ (do 24 h).
7. **Obavezno, prije narandžastog oblaka:** podesiti Caddy da pravu adresu posjetioca uzima iz zaglavlja `CF-Connecting-IP`, i to samo kad zahtjev stvarno dolazi sa Cloudflare adresa (`trusted_proxies static <opsezi sa cloudflare.com/ips>` i `client_ip_headers CF-Connecting-IP`), pa proslijediti tu adresu sajtu u `X-Forwarded-For`. Bez toga svi posjetioci izgledaju kao nekoliko Cloudflare adresa i granice chata i upitnika blokiraju prave ljude.
8. Testirati upitnik, chat, Telegram webhook, `analitika` i mejl u oba smjera.
9. Provjeriti obnovu certifikata na serveru iza Cloudflare-a (to nijesam mogao potvrditi iz pročitanih stranica).
10. Dodati Cloudflare u tabelu obrađivača na `/privatnost`, na oba jezika.

Izvori: [full setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/), [Full (strict)](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/), [zaglavlja](https://developers.cloudflare.com/fundamentals/reference/http-headers/), [DDoS](https://developers.cloudflare.com/ddos-protection/), [Caddy](https://caddyserver.com/docs/caddyfile/options).

## DNS zapisi 1. 12. 2026. (pročitano iz Hostinger-a, za poređenje i povratak)

| Ime | Tip | TTL | Vrijednost |
|---|---|---|---|
| `@` | A | 50 | `2.57.91.91` (Hostingerova parking stranica) |
| `@` | MX | 60 | `1 SMTP.GOOGLE.COM.` |
| `@` | TXT | 300 | `v=spf1 include:_spf.google.com ~all` |
| `@` | TXT | 300 | `google-site-verification=zfktb0xGObUcS5WjmFhdqm2-DIG1u9-5x8OHzp1Jbhw` |
| `www` | CNAME | 300 | `vladandjurovic.me.` |
| `proba` | A | 300 | `89.116.139.39` |
| `analitika` | A | 300 | `89.116.139.39` |
| `_dmarc` | TXT | 3600 | `v=DMARC1; p=none` |
| `google._domainkey` | TXT | 3600 | Google DKIM (javni ključ; prepisati iz Hostinger-a) |
| `resend._domainkey` | TXT | 3600 | Resend DKIM (javni ključ; prepisati iz Hostinger-a) |
| `send` | CNAME | 3600 | `send.forge.rmta.net.` |
| `rsend` | CNAME | 3600 | `rsend-euw1.forge.rmta.net.` |
| `autodiscover` | CNAME | 300 | `autodiscover.mail.hostinger.com.` |
| `autoconfig` | CNAME | 300 | `autoconfig.mail.hostinger.com.` |
| `hostingermail-a/b/c._domainkey` | CNAME | 300 | `hostingermail-a/b/c.dkim.mail.hostinger.com.` |
| `reach-a/b._domainkey` | CNAME | 300 | `reach-a/b.dkim.reach.hostinger.com.` |

Posljednja četiri reda su po svemu sudeći ostaci Hostinger mejla i alata Reach, a mejl je sada na Google-u. Ne smetaju lansiranju; nijesam ih dirao.
