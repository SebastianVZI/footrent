# FootRent – spletna izposoja nogometne opreme

FootRent je spletna aplikacija za izposojo nogometne opreme (kopačke, žoge, golmanska oprema, dresi, ščitniki, oprema za trening). Uporabnik pobrska po katalogu, izbere opremo in obdobje izposoje ter odda rezervacijo; administrator upravlja opremo, zalogo in izposoje.

> V tej fazi je izdelan **samo čelni del (Angular)**. Zaledni del (Node.js), podatkovna baza ter prava prijava in avtorizacija so načrtovani za nadaljnji razvoj.

---

## 1. Problem, ki ga aplikacija rešuje
Nogometna oprema je draga, otroci jo hitro prerastejo, rekreativci in manjši klubi pa jo potrebujejo le občasno (turnirji, tabori, preizkus pred nakupom). FootRent omogoča cenovno ugodno izposojo kakovostne opreme za poljubno število dni.

## 2. Ciljna skupina
- rekreativni nogometaši,
- starši otrok v nogometnih šolah,
- manjši klubi in organizatorji turnirjev,
- turisti in posamezniki, ki želijo opremo preizkusiti pred nakupom.

## 3. Načrtovane funkcionalnosti
| # | Funkcionalnost | Opis |
|---|---|---|
| 1 | Registracija, prijava, odjava | Avtentikacija uporabnikov (JWT – nadaljnji razvoj) |
| 2 | Katalog opreme s filtriranjem | Filtri po kategoriji, velikosti, znamki, ceni in razpoložljivosti; razvrščanje |
| 3 | Podrobnosti opreme | Opis, velikosti, zaloga, ocene, izbira termina in izračun cene |
| 4 | Košarica in rezervacija izposoje | Izbira datuma od–do, povzetek cene in varščine, oddaja rezervacije |
| 5 | Moje izposoje | Pregled izposoj s statusi (v obdelavi → potrjeno → prevzeto → vrnjeno), preklic |
| 6 | Administracija | Upravljanje opreme (CRUD), zaloge, potrjevanje izposoj, pregled uporabnikov |
| 7 | Ocene opreme | Uporabnik oceni izposojeno opremo (nadaljnji razvoj) |
| 8 | Informacijske strani | O nas, Kako deluje, Pogoji izposoje, Pogosta vprašanja, Kontakt |

## 4. Uporabniške vloge in pravice
| Vloga | Pravice |
|---|---|
| **Gost** | brskanje po katalogu, filtriranje, ogled podrobnosti, registracija, prijava |
| **Uporabnik** | vse kot gost + košarica, oddaja rezervacije, pregled in preklic svojih izposoj, urejanje profila, ocenjevanje |
| **Administrator** | upravljanje opreme in kategorij, zaloge, potrjevanje/zaključevanje izposoj, pregled uporabnikov in statistike |

## 5. Podatkovni model (načrt)
```
Uporabnik        (id, ime, priimek, email, gesloHash, telefon, vloga, datumRegistracije)
Kategorija       (id, naziv, slika)
Oprema           (id, naziv, opis, znamka, kategorijaId → Kategorija, velikost,
                  cenaNaDan, zaloga, slikaUrl, stanje)
Izposoja         (id, uporabnikId → Uporabnik, datumOd, datumDo, status,
                  skupnaCena, varscina, datumOddaje)
PostavkaIzposoje (id, izposojaId → Izposoja, opremaId → Oprema, kolicina, cenaNaDan)
Ocena            (id, uporabnikId → Uporabnik, opremaId → Oprema, ocena 1–5, komentar, datum)
```
**Povezave:**
- Uporabnik 1 : N Izposoja
- Izposoja 1 : N PostavkaIzposoje
- Oprema 1 : N PostavkaIzposoje
- Kategorija 1 : N Oprema
- Uporabnik 1 : N Ocena, Oprema 1 : N Ocena

## 6. Angular komponente
### Hierarhija
```
App
├── TopBar
├── Header
├── NavMenu
├── <router-outlet>
│   ├── HomePage ─ HeroBanner, SectionTitle*, CategoryCard*, ProductCard*, PromoBanner, HowItWorks
│   ├── CatalogPage ─ PageHeader*, ProductCard*
│   ├── ProductDetailPage ─ ReviewItem*, SectionTitle*, ProductCard*
│   ├── LoginPage, RegisterPage ─ AuthCard*
│   ├── RentalCartPage ─ PageHeader*, CartItem*
│   ├── ConfirmationPage ─ StatusBadge*
│   ├── MyRentalsPage ─ PageHeader*, AccountSidebar*, StatCard*, RentalItem* ─ StatusBadge*
│   ├── ProfilePage ─ PageHeader*, AccountSidebar*
│   ├── AdminDashboardPage ─ PageHeader*, StatCard*, StatusBadge*
│   ├── AboutPage, ContactPage, FaqPage ─ PageHeader*
│   └── NotFoundPage
├── Newsletter
└── Footer
```
`*` = večkratno uporabljena komponenta

### Opis
| Komponenta | Mapa | Opis |
|---|---|---|
| TopBar | `layout/` | zgornji zeleni pas s prednostmi (dostava, vračilo) |
| Header | `layout/` | logotip, iskalnik, povezave do prijave, izposoj, admina in košarice |
| NavMenu | `layout/` | navigacija po kategorijah opreme |
| Footer | `layout/` | noga s povezavami in kontaktnimi podatki |
| ProductCard | `shared/` | kartica opreme (slika, značka, znamka, naziv, cena) – **večkratna uporaba** |
| CategoryCard | `shared/` | kartica kategorije – **večkratna uporaba** |
| SectionTitle | `shared/` | naslov razdelka s povezavo »Prikaži vse« – **večkratna uporaba** |
| PageHeader | `shared/` | drobtinice, naslov in podnaslov strani – **večkratna uporaba** (7 strani) |
| StatusBadge | `shared/` | barvna značka statusa (zelena, rumena, siva, oranžna) – **večkratna uporaba** |
| RentalItem | `shared/` | kartica ene izposoje s statusom in gumbom za preklic – **večkratna uporaba** |
| StatCard | `shared/` | kartica s statistiko (ikona, vrednost, oznaka) – **večkratna uporaba** |
| CartItem | `shared/` | vrstica v košarici izposoje – **večkratna uporaba** |
| ReviewItem | `shared/` | mnenje uporabnika o opremi – **večkratna uporaba** |
| PromoBanner | `shared/` | oranžen akcijski pas |
| AuthCard | `shared/` | okvir za obrazce prijave/registracije z vsebino prek `<ng-content>` – **večkratna uporaba** |
| AccountSidebar | `shared/` | profilni meni uporabnika – **večkratna uporaba** (moje izposoje, profil) |
| HeroBanner | `home/` | velik uvodni pas na domači strani |
| HowItWorks | `home/` | 3 koraki izposoje |
| Newsletter | `home/` | prijava na e-novice |
| HomePage | `pages/` | domača stran |
| CatalogPage | `pages/` | katalog s filtri |
| ProductDetailPage | `pages/` | podrobnosti opreme in izbira termina |
| LoginPage / RegisterPage | `pages/` | obrazca za prijavo in registracijo |
| RentalCartPage | `pages/` | košarica izposoje in povzetek |
| MyRentalsPage | `pages/` | seznam izposoj uporabnika |
| AdminDashboardPage | `pages/` | statistika in upravljanje opreme |
| AboutPage / ContactPage | `pages/` | informacijske strani |
| FaqPage | `pages/` | pogosta vprašanja in pogoji izposoje |
| ProfilePage | `pages/` | urejanje osebnih podatkov, gesla in obvestil |
| ConfirmationPage | `pages/` | potrditev oddane rezervacije |
| NotFoundPage | `pages/` | stran 404 |

### Poti
| Pot | Prikaz |
|---|---|
| `/` | Domov |
| `/katalog` | Katalog |
| `/oprema` | Podrobnosti opreme |
| `/prijava`, `/registracija` | Prijava, registracija |
| `/kosarica` | Košarica izposoje |
| `/potrditev` | Potrditev rezervacije |
| `/moje-izposoje` | Moje izposoje |
| `/profil` | Moj profil |
| `/admin` | Administracija |
| `/o-nas`, `/kontakt`, `/pogosta-vprasanja` | Informacijske strani |
| `/**` | Stran 404 |

## 7. Tehnologije
- Angular 22 (samostojne komponente, signal `input()`)
- HTML5, CSS3 (CSS Grid, Flexbox, media queries)
- Angular Material 22 (Material 3 tema, prilagojena v `src/material-theme.scss`)
- Font Awesome 7 – `@fortawesome/angular-fontawesome`, `free-solid-svg-icons`, `free-brands-svg-icons`
- Načrtovano: Node.js + Express, MongoDB ali PostgreSQL, JWT

### Uporabljene Angular Material komponente
| Komponenta | Kje |
|---|---|
| `MatToolbar` | glava (Header) |
| `MatMenu` | meni »Račun« v glavi (prijava, registracija, profil, odjava) |
| `MatBadge` | število izdelkov na ikoni košarice |
| `MatButton`, `MatIconButton` | vsi glavni gumbi, gumbi za urejanje/brisanje |
| `MatCard` | ProductCard, StatCard |
| `MatFormField` + `MatInput` | prijava, registracija, profil, kontakt, administracija |
| `MatSelect` | razvrščanje v katalogu, velikost dresa, kategorija, zadeva sporočila |
| `MatCheckbox` | filtri v katalogu, »Zapomni si me«, strinjanje s pogoji |
| `MatSlider` | filter cene v katalogu |
| `MatSlideToggle` | »Samo razpoložljivo«, nastavitve obvestil |
| `MatChips` | aktivni filtri v katalogu |
| `MatDatepicker` (razpon datumov) | termin izposoje na podrobnostih opreme |
| `MatTabs` | podrobnosti opreme (Opis/Specifikacije/Ocene), administracija |
| `MatTable` | tabela opreme v administraciji |
| `MatRadio` | način prevzema v košarici |
| `MatExpansionPanel` | pogosta vprašanja |

### Uporabljene Font Awesome ikone (izbor)
Ikone so uvožene v TypeScript datoteki komponente in prikazane z `<fa-icon [icon]="...">`:

```ts
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';

@Component({ imports: [FaIconComponent], ... })
export class Header {
  protected readonly faCartShopping = faCartShopping;
}
```
```html
<fa-icon [icon]="faCartShopping" />
```

| Ikona | Funkcionalnost |
|---|---|
| `faFutbol` | logotip, korak »Igraj in vrni«, stran 404 |
| `faCartShopping` | košarica izposoje |
| `faUser`, `faUserPlus`, `faRightToBracket`, `faRightFromBracket` | račun, registracija, prijava, odjava |
| `faCalendarDays`, `faCalendarPlus`, `faCalendarCheck` | izposoje, dodajanje v izposojo, oddaja rezervacije |
| `faMagnifyingGlass` | iskanje |
| `faShieldHalved` | administracija |
| `faTruckFast`, `faStore` | dostava, osebni prevzem |
| `faPen`, `faTrashCan`, `faPlus` | urejanje, brisanje, dodajanje opreme |
| `faStar` | ocene opreme |
| `faInstagram`, `faFacebookF`, `faTiktok` | družbena omrežja (brands) |

> Emoji na karticah izdelkov so le **nadomestne slike izdelkov**; v nadaljnjem razvoju jih bodo zamenjale prave fotografije iz baze. Vse ikone uporabniškega vmesnika so Font Awesome.

## 8. Namestitev in zagon
```bash
git clone https://github.com/<uporabnik>/footrent.git
cd footrent
npm install
ng serve -o        # http://localhost:4200
ng build           # produkcijska izgradnja v dist/
```
Zahteve: Node.js 20+ in Angular CLI (`npm install -g @angular/cli`).

## 9. Organizacija dela
Načrt dela z nalogami po tednih (naslov, opis, rok, stanje *Načrtovano / V delu / Zaključeno*) je v [`docs/nacrt-dela.md`](docs/nacrt-dela.md).

### Osnutki zaslonov
Osnutki glavnih zaslonov so v mapi [`docs/osnutki/`](docs/osnutki/):

| | |
|---|---|
| ![Domov](docs/osnutki/01-domov.png) | ![Katalog](docs/osnutki/02-katalog.png) |
| ![Podrobnosti opreme](docs/osnutki/03-podrobnosti-opreme.png) | ![Košarica](docs/osnutki/04-kosarica.png) |
| ![Prijava in registracija](docs/osnutki/05-prijava-registracija.png) | ![Moje izposoje](docs/osnutki/06-moje-izposoje.png) |
| ![Administracija](docs/osnutki/07-administracija.png) | ![Domov – telefon](docs/osnutki/08-domov-telefon.png) |

## 10. Tedenski dnevnik
### 1. teden – Načrtovanje
- **Načrtovano:** ideja, opis, vloge, podatkovni model, osnutki zaslonov, seznam komponent, tabla z nalogami, Angular projekt.
- **Izdelano:** README z načrtom, Angular projekt, seznam komponent in poti.
- **Težave:** določiti obseg aplikacije, da je dovolj velika za delitev na komponente in poznejši zaledni del, a izvedljiva v šestih tednih.
- **Naslednji koraki:** izdelava komponent in osnovne postavitve.

### 2. teden – Osnovna struktura s komponentami
- **Načrtovano:** ustvarjanje komponent z Angular CLI, glava, navigacija, noga, glavne strani.
- **Izdelano:** 20 komponent, usmerjanje med 10 prikazi, statična vsebina brez `@if`/`@for`, večkratna uporaba ProductCard, CategoryCard in SectionTitle.
- **Težave:** ker `@if` in `@for` še nista bila dovoljena, je bilo treba ponavljajoče se kartice (npr. ProductCard) v predloge vstaviti ročno, s statično vsebino.
- **Naslednji koraki:** razširitev zaslonov, nove skupne komponente (RentalItem, StatCard, StatusBadge).

### 3. teden – Razširitev uporabniškega vmesnika
- **Načrtovano:** razširitev glavnih zaslonov, obrazci, statični prikazi podatkov, izločitev ponavljajočih se elementov v komponente, odzivnost.
- **Izdelano:**
  - 7 novih skupnih komponent: PageHeader, StatusBadge, RentalItem, StatCard, CartItem, ReviewItem, PromoBanner,
  - nova prikaza: Pogosta vprašanja s pogoji izposoje in stran 404,
  - domača stran: akcijski pas, razdelek »Za klube in ekipe«, prednosti FootRent,
  - podrobnosti opreme: povzetek cene z varščino, zavihki, specifikacije, mnenja, podobna oprema,
  - košarica: koraki postopka, izbira prevzema, koda za popust,
  - moje izposoje: profilni meni, statistika, aktivne in zaključene izposoje,
  - administracija: statusi zaloge, čakajoče rezervacije, obrazec za dodajanje opreme,
  - preverjena prilagoditev za mobilne zaslone (media queries pri 900 px, 768 px in 480 px).
- **Težave:** prilagoditev za telefon: mreže kartic in obrazci so se na ozkih zaslonih prelivali, zato so bili potrebni dodatni prelomi (media queries).
- **Naslednji koraki:** pregled podvajanja CSS, dodelava vizualne hierarhije in uporabniške izkušnje.

### 4. teden – Dodelava komponent in oblikovanja
- **Načrtovano:** pregled strukture, odprava podvajanja HTML/CSS, dodatne skupne komponente, izboljšave UX, manjkajoči prikazi, primerjava z načrtom.
- **Izdelano:**
  - podvojeni slogi (drobtinice, izbira velikosti, vrstice povzetka, majhni gumbi, tabele, dvostolpčni obrazci) premaknjeni v `styles.scss` kot skupni razredi,
  - nove skupne komponente: TabsBar, AuthCard (uporablja `<ng-content>`), AccountSidebar,
  - prijava in registracija zdaj uporabljata isti okvir AuthCard s stranskim pasom prednosti,
  - nova prikaza: Moj profil in Potrditev rezervacije (košarica → potrditev → moje izposoje),
  - katalog: aktivni filtri (»chips«), oštevilčenje strani, stranska vrstica s filtri ostane vidna med drsenjem,
  - UX: lepljiva navigacija, označena aktivna stran v glavi in profilnem meniju, viden fokus pri tipkovnici, `aria-label` na iskalniku.
- **Primerjava z načrtom:** vsi načrtovani prikazi iz 1. tedna so izdelani; dodani so še FAQ, 404, profil in potrditev.
- **Težave:** isti slogi (drobtinice, tabele, gumbi, obrazci) so bili podvojeni v več komponentah; poiskati jih je bilo treba in jih premakniti v skupne razrede.
- **Naslednji koraki:** namestitev Angular Material in Font Awesome ter zamenjava emoji ikon s `<fa-icon>`.

### 5. teden – Angular Material in Font Awesome
- **Načrtovano:** namestitev Angular Material, vsaj 4 vrste Material komponent, namestitev Font Awesome, vsaj 5 ikon prek TypeScripta in `<fa-icon>`.
- **Izdelano:**
  - `ng add @angular/material`, tema prilagojena barvam FootRent (zelena primarna barva, pisavi Inter in Oswald),
  - uporabljenih 16 vrst Material komponent (glej tabelo zgoraj),
  - `ng add @fortawesome/angular-fontawesome` + paketa solid in brands; več kot 40 ikon, vse uvožene v TS datotekah,
  - vse emoji ikone uporabniškega vmesnika zamenjane s Font Awesome,
  - komponenta TabsBar odstranjena in nadomeščena z `MatTabs` (zdaj zavihki dejansko preklapljajo vsebino),
  - StatCard zdaj sprejme Font Awesome ikono prek `input<IconDefinition>()`,
  - tabela opreme v administraciji uporablja `MatTable` s statičnimi podatki v TS (pripravljeno za API),
  - nastavljena slovenska oblika datuma (`MAT_DATE_LOCALE = 'sl-SI'`).
- **Težave:** velikost paketa je z Material in FA presegla privzeto omejitev 1 MB, zato je omejitev v `angular.json` povečana na 2 MB.
- **Naslednji koraki:** končno testiranje na računalniku in telefonu, posnetki zaslona, predstavitev, oddaja.

### 6. teden – Zaključek, preverjanje in oddaja
- **Načrtovano:** preverjanje prevajanja, pregled vseh prikazov na računalniku in telefonu, odprava napak, dokončan README, posnetki zaslona, predstavitev, oddaja.
- **Izdelano:**
  - `ng build` se zaključi brez napak in opozoril,
  - pregledanih vseh 14 prikazov pri širini 1440 px (računalnik) in 390 px (telefon),
  - odpravljene napake: podstrani so bile zamaknjene 20 px levo od glave (`.page` je povozil stranski odmik `.container`), mreža kartic je na široki strani naredila 5 stolpcev in pustila prazen prostor (zdaj 4 → 3 → 2 stolpca), značka na košarici je bila v Material 3 le pika (zdaj prikaže številko), poravnava gumba »Račun« v glavi, prelom gumba v pasu za e-novice na telefonu, prelom povezave »Prikaži vse« pod dolgimi naslovi, ozadje Material tabele,
  - posnetki zaslona v `docs/screenshots/`,
  - osnutek predstavitve v `docs/PREDSTAVITEV.md`.
  - vse CSS datoteke komponent in `styles.css` pretvorjene v SCSS (`.scss`), Angular CLI nastavljen, da nove komponente ustvari s SCSS.
- **Težave:** napake v postavitvi, odkrite pri pregledu na računalniku in telefonu (zamaknjene podstrani, prazen prostor v mreži kartic, značka na košarici), opisane zgoraj.
- **Naslednji koraki:** razvoj zalednega dela (glej poglavje 13).

## 11. Preverjanje tehničnih zahtev
| Področje | Zahteva | Stanje v FootRent |
|---|---|---|
| Angular | projekt se zažene in ima pravilno strukturo |  `ng serve` in `ng build` brez napak |
| Komponente | vsaj 8 lastnih komponent |  33 komponent (4 `layout/`, 12 `shared/`, 3 `home/`, 14 `pages/`) |
| Večkratna uporaba | vsaj 2 komponenti na več mestih |  11 skupnih komponent (ProductCard, PageHeader, StatCard, StatusBadge, AuthCard …) |
| Prikazi | vsaj 4 različni prikazi |  14 prikazov (poti) |
| Angular Material | vsaj 4 vrste komponent |  16 vrst |
| Font Awesome | vsaj 5 ikon prek TypeScripta |  več kot 40 ikon, `<fa-icon>`, brez CDN in `<i class>` |
| Oblikovanje | enoten slog, prilagoditev telefonu |  skupne barve in pisave, media queries 1100/900/768/480 px |
| Dokumentacija | urejen README.md |  ta dokument |
| Organizacija | tedensko načrtovanje |  dnevnik zgoraj + `docs/nacrt-dela.md` |

## 12. Posnetki zaslona
Vsi posnetki so v mapi [`docs/screenshots/`](docs/screenshots/).

| Računalnik | Telefon |
|---|---|
| ![Domov](docs/screenshots/01-domov-racunalnik.png) | ![Domov – telefon](docs/screenshots/01-domov-telefon.png) |
| ![Katalog](docs/screenshots/02-katalog-racunalnik.png) | ![Katalog – telefon](docs/screenshots/02-katalog-telefon.png) |
| ![Podrobnosti opreme](docs/screenshots/03-podrobnosti-opreme-racunalnik.png) | ![Podrobnosti – telefon](docs/screenshots/03-podrobnosti-opreme-telefon.png) |
| ![Administracija](docs/screenshots/10-administracija-racunalnik.png) | ![Administracija – telefon](docs/screenshots/10-administracija-telefon.png) |

## 13. Še neimplementirano in nadaljnji razvoj
- Node.js/Express REST API (`/api/oprema`, `/api/izposoje`, `/api/auth`, `/api/uporabniki`)
- podatkovna baza po zgornjem modelu
- prava registracija in prijava (bcrypt + JWT), odjava
- zaščita poti (route guards) glede na vlogo uporabnik/administrator
- filter po kategoriji že deluje (`/katalog?kategorija=dresi`, `@for`); dodati je treba še filtre po velikosti, znamki in ceni ter podatke prek storitve in HttpClient
- preverjanje razpoložljivosti opreme za izbrani termin
- e-poštna obvestila o statusu izposoje, ocene opreme
- prave fotografije opreme namesto nadomestnih emoji slik

### Načrt zalednega dela
| Metoda | Pot | Opis | Dostop |
|---|---|---|---|
| POST | `/api/auth/registracija` | registracija uporabnika | gost |
| POST | `/api/auth/prijava` | prijava, vrne JWT | gost |
| GET | `/api/oprema?kategorija=&velikost=&cenaDo=` | katalog s filtri | vsi |
| GET | `/api/oprema/:id` | podrobnosti opreme | vsi |
| POST / PUT / DELETE | `/api/oprema/:id` | upravljanje opreme | administrator |
| POST | `/api/izposoje` | oddaja rezervacije | uporabnik |
| GET | `/api/izposoje/moje` | moje izposoje | uporabnik |
| PATCH | `/api/izposoje/:id/status` | potrditev / zavrnitev / vračilo | administrator |
| GET | `/api/uporabniki` | seznam uporabnikov | administrator |

## 14. Oddaja (Moodle)
- [x] povezava do Git repozitorija (brez `node_modules`)
- [x] README.md (ta dokument)
- [x] osnutki zaslonov (`docs/osnutki/`)
- [x] načrt dela (`docs/nacrt-dela.md`)
- [x] posnetki končnega vmesnika (`docs/screenshots/`)
