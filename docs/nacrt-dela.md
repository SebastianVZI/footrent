# FootRent – načrt dela

Delo je razdeljeno na šest tedenskih sklopov. Vsaka naloga ima naslov, kratek opis, predviden rok in stanje (*Načrtovano / V delu / Zaključeno*). Delo poteka samostojno, zato so vse naloge dodeljene meni.

**Stanje:** ✅ Zaključeno · 🔄 V delu · ⬜ Načrtovano

## 1. teden – Načrtovanje projekta
| # | Naloga | Opis | Rok | Stanje |
|---|---|---|---|---|
| 1.1 | Izbira ideje in imena | Izposoja nogometne opreme, ime FootRent. | konec 1. tedna | ✅ |
| 1.2 | Namen, ciljna skupina, problem | Opis v README (poglavja 1–2). | konec 1. tedna | ✅ |
| 1.3 | Funkcionalnosti in vloge | Gost, uporabnik, administrator in njihove pravice. | konec 1. tedna | ✅ |
| 1.4 | Podatkovni model | Entitete Uporabnik, Oprema, Kategorija, Izposoja, PostavkaIzposoje, Ocena. | konec 1. tedna | ✅ |
| 1.5 | Osnutki zaslonov | Osnutki glavnih zaslonov v `docs/osnutki/`. | konec 1. tedna | ✅ |
| 1.6 | Seznam komponent in hierarhija | Drevo komponent v README (poglavje 6). | konec 1. tedna | ✅ |
| 1.7 | Načrt dela | Ta dokument, naloge po tednih. | konec 1. tedna | ✅ |
| 1.8 | Angular projekt in README | `ng new footrent`, začetni README. | konec 1. tedna | ✅ |

## 2. teden – Osnovna struktura s komponentami
| # | Naloga | Opis | Rok | Stanje |
|---|---|---|---|---|
| 2.1 | Ustvarjanje komponent z Angular CLI | `ng generate component` za layout, strani in skupne dele. | konec 2. tedna | ✅ |
| 2.2 | Postavitev aplikacije | Zgornja vrstica, glava, navigacija, noga. | konec 2. tedna | ✅ |
| 2.3 | Domača stran | HeroBanner, kategorije, priljubljena oprema, Kako deluje, e-novice. | konec 2. tedna | ✅ |
| 2.4 | Glavne strani | Katalog, podrobnosti, prijava, registracija, košarica, moje izposoje, administracija, o nas, kontakt. | konec 2. tedna | ✅ |
| 2.5 | Prve skupne komponente | ProductCard, CategoryCard, SectionTitle na več mestih. | konec 2. tedna | ✅ |
| 2.6 | Usmerjanje | Poti med vsemi prikazi (`app.routes.ts`). | konec 2. tedna | ✅ |

## 3. teden – Razširitev uporabniškega vmesnika
| # | Naloga | Opis | Rok | Stanje |
|---|---|---|---|---|
| 3.1 | Obrazci | Prijava, registracija, kontakt, dodajanje opreme (vizualni osnutki). | konec 3. tedna | ✅ |
| 3.2 | Statični prikazi podatkov | Seznami, kartice, podrobnosti, mnenja, statistika. | konec 3. tedna | ✅ |
| 3.3 | Nove skupne komponente | PageHeader, StatusBadge, RentalItem, StatCard, CartItem, ReviewItem, PromoBanner. | konec 3. tedna | ✅ |
| 3.4 | Nova prikaza | Pogosta vprašanja in stran 404. | konec 3. tedna | ✅ |
| 3.5 | Barve, tipografija, razmiki | Enotna barvna shema in pisave. | konec 3. tedna | ✅ |
| 3.6 | Prilagoditev za telefon | Media queries pri 900, 768 in 480 px. | konec 3. tedna | ✅ |

## 4. teden – Dodelava komponent in oblikovanja
| # | Naloga | Opis | Rok | Stanje |
|---|---|---|---|---|
| 4.1 | Pregled strukture komponent | Iskanje podvojene HTML in CSS kode. | konec 4. tedna | ✅ |
| 4.2 | Skupni slogi | Podvojeni slogi premaknjeni v `styles` kot skupni razredi. | konec 4. tedna | ✅ |
| 4.3 | Dodatne skupne komponente | AuthCard (`<ng-content>`), AccountSidebar. | konec 4. tedna | ✅ |
| 4.4 | Manjkajoči prikazi | Moj profil, potrditev rezervacije. | konec 4. tedna | ✅ |
| 4.5 | Uporabniška izkušnja | Lepljiva navigacija, aktivna stran, fokus, aktivni filtri, oštevilčenje. | konec 4. tedna | ✅ |
| 4.6 | Posodobitev dokumentacije | Primerjava z načrtom iz 1. tedna. | konec 4. tedna | ✅ |

## 5. teden – Angular Material in Font Awesome
| # | Naloga | Opis | Rok | Stanje |
|---|---|---|---|---|
| 5.1 | Namestitev Angular Material | `ng add @angular/material`, tema v barvah FootRent. | konec 5. tedna | ✅ |
| 5.2 | Material komponente | Vsaj 4 vrste (uporabljenih 16: gumbi, kartice, vnosna polja, zavihki, tabela …). | konec 5. tedna | ✅ |
| 5.3 | Namestitev Font Awesome | `@fortawesome/angular-fontawesome` + paketa solid in brands. | konec 5. tedna | ✅ |
| 5.4 | Ikone prek TypeScripta | Vsaj 5 ikon, uvoženih v TS, prikaz z `<fa-icon>` (brez CDN in `<i class>`). | konec 5. tedna | ✅ |
| 5.5 | Zamenjava emoji ikon | Vse ikone vmesnika zamenjane s Font Awesome. | konec 5. tedna | ✅ |

## 6. teden – Zaključek, preverjanje in oddaja
| # | Naloga | Opis | Rok | Stanje |
|---|---|---|---|---|
| 6.1 | Preverjanje prevajanja | `ng build` brez napak. | konec 6. tedna | ✅ |
| 6.2 | Pregled vseh prikazov | Računalnik (1440 px) in telefon (390 px). | konec 6. tedna | ✅ |
| 6.3 | Odprava napak | Vizualne in strukturne napake (glej README, 6. teden). | konec 6. tedna | ✅ |
| 6.4 | Prehod na SCSS | Vse datoteke slogov pretvorjene v `.scss`. | konec 6. tedna | ✅ |
| 6.5 | README in posnetki zaslona | Dokončan README, posnetki v `docs/screenshots/`. | konec 6. tedna | ✅ |
| 6.6 | Predstavitev | Osnutek v `docs/PREDSTAVITEV.md`. | konec 6. tedna | ✅ |
| 6.7 | Oddaja v Moodle | Povezava do repozitorija, osnutki, načrt dela, posnetki zaslona. | konec 6. tedna | 🔄 |
