# FootRent – osnutek predstavitve (5–7 minut)

## 1. Ideja (30 s)
- **FootRent** – spletna izposoja nogometne opreme.
- Problem: oprema je draga, otroci jo hitro prerastejo, rekreativci in klubi jo potrebujejo le občasno.
- Rešitev: izposoja kopačk, žog, golmanske opreme in opreme za trening že od 1 dneva.

## 2. Uporabniki in vloge (45 s)
- **Gost** – brska po katalogu, se registrira ali prijavi.
- **Uporabnik** – košarica, rezervacija, moje izposoje, profil.
- **Administrator** – upravljanje opreme, zaloge, potrjevanje izposoj, uporabniki.
- Podatkovni model: Uporabnik, Kategorija, Oprema, Izposoja, PostavkaIzposoje, Ocena.

## 3. Struktura komponent (1,5 min)
- 33 komponent v 4 mapah: `layout/`, `shared/`, `home/`, `pages/`.
- Pokaži drevo komponent iz README.
- Primeri večkratne uporabe:
  - `ProductCard` – domača stran, katalog, podobna oprema (podatki prek `input()`),
  - `PageHeader` – 7 strani,
  - `StatCard` – moje izposoje in administracija (sprejme Font Awesome ikono),
  - `AuthCard` – prijava in registracija (vsebina prek `<ng-content>`).

## 4. Demo (2 min)
Pot uporabnika: **Domov → Katalog → Podrobnosti opreme → Košarica → Potrditev → Moje izposoje**, nato **Administracija**.
- Pokaži meni »Račun« (MatMenu), izbiro datuma (MatDatepicker), zavihke (MatTabs), tabelo (MatTable).
- V brskalniku F12 → pogled telefona: pokaži prilagoditev zaslona.

## 5. Knjižnice (45 s)
- **Angular Material** – 16 vrst komponent, tema prilagojena barvam FootRent.
- **Font Awesome** – ikone uvožene v TypeScript, prikazane z `<fa-icon>`.
- Pokaži kratek primer kode iz `header.ts` in `header.html`.

## 6. Težave in rešitve (30 s)
- Podvajanje CSS → skupni razredi v `styles.scss` in nove skupne komponente.
- Velikost paketa po dodajanju knjižnic → povečana omejitev v `angular.json`.
- Napake postavitve, najdene pri testiranju na telefonu (6. teden).

## 7. Nadaljnji razvoj (30 s)
- Node.js + Express REST API, podatkovna baza, JWT prijava, zaščita poti po vlogah.
- Dinamičen katalog s pravimi filtri, preverjanje razpoložljivosti termina, e-poštna obvestila.
