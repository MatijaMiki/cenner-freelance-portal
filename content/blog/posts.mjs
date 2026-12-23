// Blog posts written in the repo (not in the admin CMS), so they ship with the build:
// pages/Blog.tsx and pages/BlogPost.tsx show them next to the CMS posts, and
// scripts/prerender-static-routes.mjs bakes each one into dist/blog/<slug>/index.html
// with its own <head> and the full article text, before any JS runs.
// scripts/generate-sitemap.mjs lists them, and scripts/generate-landing-pages.mjs links
// each /usluge page to the posts that name it in `services`.
//
// Each post targets one cluster of Search Console queries (GSC export 2026-10-23, last
// 3 months); `keywords` keeps that cluster next to the text it was written for.
// Facts about Cenner must come from the site itself (pages/Subscription.tsx,
// pages/Services.tsx, pages/Onboarding.tsx): no invented numbers, clients or quotes.
//
// Plain .mjs so the Node build scripts can import it without a TypeScript step.

import { priceItem, hrDate } from '../../lib/cjenik.js';

// Cenner's own prices come from the price list (lib/cjenik.js, generated from prices.json), with the
// bazna cijena beside each one as NN 132/2026 asks, so a post can't show a stale or bare price.
const eur = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €`;
const per = { month: ' mjesečno', year: ' godišnje', 'from-month': ' mjesečno' };
const C = (id) => {
  const it = priceItem(id);
  const u = per[it.unit] || '';
  return `${eur(it.price)}${u} (bazna cijena ${hrDate(it.anchor.date)}: ${eur(it.anchor.price)}${u})`;
};
// for a price already inside brackets: "19 € mjesečno; bazna cijena 10. 9. 2026.: 19 € mjesečno"
const P = (id) => C(id).replace(' (', '; ').slice(0, -1);

export const BLOG_POSTS = [
  {
    slug: 'izrada-web-stranice-za-firmu-i-obrt',
    title: 'Izrada poslovnih web stranica za firme i obrte: 7 koraka od ideje do objave',
    seoTitle: 'Izrada poslovnih web stranica za obrte: 7 koraka',
    description:
      'Obrtu i maloj firmi dovoljna je stranica od pet dijelova koja se brzo otvara na mobitelu. Što još provjeriti prije plaćanja i tko mora biti vlasnik domene?',
    excerpt:
      'Što treba poslovna web stranica obrta, d.o.o.-a, poduzetnika ili proizvođača, po čemu se prepoznaje profesionalna stranica, sedam koraka izrade i cijene.',
    keywords: [
      'izrada web stranica',
      'profesionalna izrada web stranica',
      'izrada web stranica firma',
      'izrada internet stranica',
      'izrada web rješenja',
      'izrada web stranica za male firme',
      'izrada naprednih web stranica po mjeri',
      'izrada poslovnih web stranica',
      'izrada stranice za obrte',
      'profesionalna internet web stranica',
      'profesionalne web stranice',
      'izrada web stranica za poduzetnike',
      'izrada web stranica za proizvođače',
      'izrada web stranica za poduzeća',
    ],
    services: ['izrada-web-stranica', 'wordpress-izrada'],
    publishedAt: '2026-10-23',
    updatedAt: '2026-12-01',
    author: 'Cenner',
    content: `**Koliko košta izrada web stranice u Hrvatskoj (prosinac 2026.):**

| Vrsta stranice | Okvirna cijena |
|---|---|
| Jednostavna predstavljajuća stranica obrta ili male firme | 300 € do 800 € |
| Korporativna stranica s više podstranica i CMS-om | 800 € do 2.500 € |
| Web shop ili složenija web aplikacija | 2.000 € do 10.000 € i više |
| Cenner tim: jednostavna web stranica / WordPress | od ${C('studio-web-stranice')} / od ${C('studio-wordpress')} |

Uz izradu računaj domenu i hosting (nekoliko desetaka eura godišnje) i, ako ga želiš, održavanje. Ispod je što ti zaista treba i kako usporediti ponude.

Ponude za istu web stranicu znaju se razlikovati i po nekoliko puta, a iz njih rijetko jasno piše što zapravo dobivaš. Većina malih firmi i obrta ne treba "najbolju web stranicu na svijetu". Treba stranicu koja se brzo otvara na mobitelu, jasno kaže što radiš i gdje si, i kupcu omogućuje da te nazove, pošalje upit ili rezervira termin. Sve ostalo je dodatak koji ima smisla tek kad osnova radi.

Ovaj vodič prolazi cijeli put: od toga što ti zaista treba, preko izbora tehnologije i sedam koraka izrade, do pitanja koja trebaš postaviti prije nego što nekome platiš.

## Što treba poslovna web stranica male firme ili obrta?

Za obrt, ured ili malu tvrtku dovoljna je kratka, uredna stranica od pet dijelova:

- **Početna** koja u jednoj rečenici kaže što radiš, za koga i gdje.
- **Usluge ili ponuda**, svaka s kratkim opisom, a po mogućnosti i okvirnom cijenom ili načinom obračuna.
- **O nama**: tko stoji iza posla, koliko dugo to radite, fotografije pravih ljudi i prostora.
- **Reference ili radovi**, ako ih imaš. Tri dobra primjera vrijede više od dvadeset osrednjih.
- **Kontakt**: telefon koji se na mobitelu može kliknuti, e-mail, adresa, radno vrijeme i karta.

Uz to dolaze stvari koje se ne vide, a jednako su važne: stranica mora raditi na svim veličinama ekrana, brzo se učitavati, imati SSL certifikat (lokot u pregledniku), osnovnu SEO postavku i povezan Google Business profil. Bez toga i najljepši dizajn ostaje nevidljiv.

## Što je profesionalna internet web stranica?

Profesionalna web stranica je ona koja se brzo otvara na mobitelu, jasno kaže što nudiš i kupcu daje jedan očit sljedeći korak: poziv, upit ili rezervaciju. Skup dizajn to ne jamči, a jeftina stranica to ne isključuje.

Profesionalne web stranice prepoznaju se po nekoliko stvari koje kupac primijeti i kad ih ne zna nazvati:

- **Vlastita domena i poslovni e-mail** (ime@tvojafirma.hr umjesto besplatne adrese).
- **Lokot u pregledniku** (SSL) i stranica koja se ne raspada na mobitelu.
- **Prave fotografije** ljudi, prostora i radova umjesto fotografija sa stock stranica.
- **Kontakt na jedan dodir**: broj se na mobitelu može kliknuti, adresa otvara kartu.
- **Svjež sadržaj**: cijene, radno vrijeme i ponuda odgovaraju stvarnosti.
- **Podaci o firmi** (naziv, adresa, OIB) koje poslovna stranica treba imati.

## Web stranica za obrt ili za d.o.o.: postoji li razlika?

Tehnički nema razlike, razlika je u sadržaju i podacima koje stranica mora prikazati. Izrada stranice za obrte i izrada stranice za tvrtku idu istim koracima, ali s drugim naglaskom.

**Obrt** je najčešće jedna osoba ili mali tim koji radi lokalno. Kupac želi brzo vidjeti što radiš, gdje si, kad radiš i kako te dobiti. Najviše vrijede telefon, radno vrijeme, galerija radova i povezan Google Business profil, a na stranici trebaju biti naziv obrta i podaci o vlasniku.

**D.o.o. ili j.d.o.o.** češće prodaje drugim firmama, pa kupac prije upita provjerava tko ste: reference, tim, certifikati, ponekad i stranica na engleskom. Trgovačko društvo uz to mora navesti propisane podatke o društvu (npr. registarski sud, MBS i temeljni kapital). Popis i primjer su u vodiču [web stranica za tvrtku: obvezni podaci](/blog/web-stranica-za-tvrtku-obvezni-podaci), a točan popis provjeri s knjigovođom.

## Kakva web stranica treba poduzetnicima, proizvođačima i poduzećima?

Ovisi o tome kome prodaješ: krajnjem kupcu treba jasna ponuda i brz kontakt, a poslovnom kupcu katalog, specifikacije i upit za ponudu.

- **Poduzetnici na početku**: jedna dobro napisana stranica s ponudom i kontaktom dovoljna je da provjeriš ima li interesa. Proširuje se kad posao krene.
- **Proizvođači**: katalog proizvoda s tehničkim podacima, specifikacije za preuzimanje, upit za veleprodaju i često više jezika ako izvoziš. Web shop treba samo ako stvarno prodaješ krajnjim kupcima online.
- **Poduzeća s više odjela**: više podstranica, novosti, stranica za zapošljavanje i CMS u kojem više ljudi uređuje sadržaj.

## Treba ti prezentacijska stranica, web shop ili rješenje po mjeri?

Za većinu obrta i malih firmi dovoljna je prezentacijska stranica, a web shop ili rješenje po mjeri trebaju tek kad prodaješ online ili trebaš posebne funkcije. Prije traženja ponuda odluči koju vrstu projekta zapravo naručuješ, jer se razlikuju u trajanju i cijeni:

1. **Prezentacijska stranica.** Nekoliko podstranica, kontakt obrazac, Google karta. To je ono što treba većini obrtnika, ordinacija, ureda i lokalnih servisa.
2. **Web shop.** Katalog proizvoda, košarica, online plaćanje, dostava, računi. Posla je znatno više, a i odgovornosti: plaćanja, uvjeti prodaje, povrati.
3. **Napredna web stranica ili aplikacija po mjeri.** Rezervacije, korisnički računi, pretraga oglasa, više jezika, povezivanje s CRM-om ili knjigovodstvom.

Primjer iz naše prakse: za agenciju za nekretnine Selected Real Estate Cenner tim izradio je portal s oglasima, pretragom, profilima agenata i više jezika, a za zagrebačku firmu za čišćenje Čistimo platformu za online rezervacije s jasnim cijenama. Takvi projekti traže drugačiji opseg od stranice s pet podstranica, pa ih ne treba uspoređivati istom mjerom.

## Je li bolji WordPress ili izrada od nule?

Ni jedno nije bolje samo po sebi: WordPress je bolji kad sam uređuješ sadržaj, a izrada od nule kad su presudni brzina ili posebne funkcije.

**WordPress** je dobar izbor kad želiš sam mijenjati tekstove, dodavati objave ili voditi manji web shop (WooCommerce), a stranica ne treba neobične funkcije. Prednost je velik izbor gotovih dodataka i lako pronalaženje nekoga tko ga zna održavati. Više o tome piše na stranici o [izradi WordPress stranica](/usluge/wordpress-izrada).

**Izrada od nule** (npr. React, Next.js ili Astro) isplati se kad su ti presudni brzina, poseban dizajn ili funkcije koje dodaci ne pokrivaju dobro. Zauzvrat ovisiš više o developeru koji je stranicu napravio, pa traži da kod bude dokumentiran i predan tebi.

Nijedno nije "bolje" samo po sebi. Dobar izvođač preporučit će ono što odgovara tvom poslu, a ne ono što on najčešće radi.

## Kako izgleda izrada web stranice, korak po korak?

Izrada ide u sedam koraka, od cilja i sadržaja do održavanja nakon objave:

1. **Cilj i sadržaj.** Zapiši što stranica treba postići (pozivi, upiti, prodaja, rezervacije) i skupi tekstove, fotografije i logo. Nedostatak sadržaja najčešći je razlog kašnjenja.
2. **Domena i hosting.** Domenu registriraj na svoje ime ili ime firme. Ako je za tebe registrira izvođač, provjeri da si ti vlasnik.
3. **Struktura i dizajn.** Prvo raspored podstranica i sadržaja, zatim izgled. Traži da vidiš dizajn i za mobitel, ne samo za računalo.
4. **Razvoj.** Izrada stranice, obrasci, integracije (karte, rezervacije, plaćanje, newsletter).
5. **SEO osnova.** Naslovi i opisi stranica, čitljivi URL-ovi, sitemap, brzina učitavanja, povezivanje s Google Search Consoleom i Google Business profilom.
6. **Testiranje i objava.** Provjera na više uređaja i preglednika, test obrazaca, preusmjeravanja sa stare stranice ako je imaš.
7. **Održavanje.** Ažuriranja, sigurnosne kopije i sitne izmjene. Dogovori unaprijed tko to radi i koliko košta.

## O čemu ovisi cijena izrade web stranice?

Cijena ovisi o broju podstranica, tome tko piše tekstove, posebnim funkcijama (rezervacije, plaćanje, više jezika), dizajnu po mjeri ili gotovoj temi te o tome uključuje li ponuda hosting i održavanje. Okvirne raspone za različite vrste projekata držimo na stranici o [profesionalnoj izradi web stranica](/usluge/izrada-web-stranica).

Kad uspoređuješ ponude, nemoj gledati samo ukupan iznos. Usporedi **što je točno uključeno**: broj revizija dizajna, unos sadržaja, SEO postavku, obuku za uređivanje i rok. Jeftinija ponuda koja ne uključuje unos sadržaja ili mobilnu verziju dizajna na kraju često ispadne skuplja.

## Što provjeriti prije nego što platiš izradu web stranice?

Pet stvari: opseg u pisanom obliku, tko je vlasnik domene i koda, plaćanje po fazama, reference koje se mogu otvoriti i tko održava stranicu nakon objave.

- **Opseg u pisanom obliku**: koje podstranice, koje funkcije, koliko revizija, koji rok.
- **Vlasništvo**: domena, hosting, pristupni podaci i (kod izrade od nule) izvorni kod moraju na kraju biti tvoji.
- **Plaćanje po fazama**: dio na početku, ostatak po isporuci ili po dogovorenim etapama, nikad cijeli iznos unaprijed nekome koga ne poznaješ.
- **Reference koje se mogu otvoriti**: žive stranice, ne samo slike.
- **Što je nakon objave**: tko popravlja greške i koliko se dugo to radi bez naplate.

## Kako ide izrada web stranice preko Cennera?

Na Cenneru imaš dva puta: sam biraš freelancera na marketplaceu ili posao preuzima Cenner tim po fiksnoj cijeni.

**Marketplace s freelancerima.** Pregledaš gotove pakete web developera s fiksnom cijenom i rokom ili objaviš projekt i usporediš ponude. Freelanceri prolaze KYC provjeru identiteta, a plaćanje ide kroz platformu: novac se drži dok posao nije isporučen, a veći projekti mogu se podijeliti na etape koje se plaćaju jedna po jedna.

**Cenner tim.** Ako ne želiš uspoređivati ponude, Cenner i sam izrađuje web stranice po fiksnoj cijeni: jednostavne web stranice od ${C('studio-web-stranice')}, WordPress stranice od ${C('studio-wordpress')}, a web stranice s dizajnom po mjeri od ${C('studio-web-dizajn')}. Prvo razgovaramo o tome što trebaš, zatim dobiješ jasan opseg, rok i cijenu, gradimo u fazama koje vidiš, a hosting i objava dio su posla. Više na stranici [usluga Cenner tima](/services).

### Kratki popis za kraj

- Znam što stranica treba postići i imam sadržaj.
- Domena je (ili će biti) na moje ime.
- Ponude uspoređujem po opsegu, ne samo po cijeni.
- Plaćanje je po fazama ili zaštićeno.
- Nakon objave znam tko održava stranicu.
`,
    faq: [
      {
        q: 'Koliko košta izrada poslovne web stranice za obrt ili malu firmu?',
        a: `Jednostavna predstavljajuća stranica obrta ili male firme obično staje 300 € do 800 €, a korporativna stranica s više podstranica i CMS-om 800 € do 2.500 €. Cenner tim radi jednostavne web stranice od ${C('studio-web-stranice')} i WordPress stranice od ${C('studio-wordpress')}.`,
      },
      {
        q: 'Koliko traje izrada web stranice za obrt?',
        a: 'Predstavljajuća stranica obrta ili male firme obično je gotova za 1 do 3 tjedna. Najčešći razlog kašnjenja je sadržaj (tekstovi i fotografije) koji nije spreman na vrijeme.',
      },
      {
        q: 'Treba li obrtu web stranica ako već ima Facebook ili Instagram profil?',
        a: 'Treba ako želiš da te pronađu na Googleu i da imaš prostor koji je tvoj. Profil na društvenoj mreži ovisi o pravilima te mreže, a vlastita stranica i domena ostaju tvoje.',
      },
      {
        q: 'Priznaje li se izrada web stranice kao poslovni trošak?',
        a: 'Kod obrta koji vodi poslovne knjige i kod tvrtke to je u pravilu poslovni trošak, a način knjiženja dogovori s knjigovođom. Paušalni obrt porez plaća prema primicima, pa mu troškovi ne smanjuju porez.',
      },
      {
        q: 'Tko treba biti vlasnik domene?',
        a: 'Ti ili tvoja firma. Ako domenu registrira izvođač, traži da bude na tvoje ime, zajedno s pristupnim podacima za hosting i, kod izrade od nule, izvornim kodom.',
      },
    ],
  },
  {
    slug: 'kako-odabrati-web-developera',
    title: 'Kako odabrati web developera: 10 pitanja prije nego što ga angažiraš',
    seoTitle: 'Kako odabrati web developera u Hrvatskoj: 10 pitanja',
    description:
      'Usluge profesionalnih web developera razlikuju se više nego što cijena pokazuje. Deset pitanja koja razdvajaju dobrog developera od lošeg izbora, i znakovi za uzbunu.',
    excerpt:
      'Najbolji web developer nije onaj s najljepšim portfoliom, nego onaj koji odgovara tvom projektu. Deset pitanja koja to brzo pokažu.',
    keywords: [
      'usluge profesionalnih web developera',
      'najbolji web developeri u hrvatskoj',
      'freelance web dizajner hrvatska',
      'web developer hrvatska',
      'web dizajner',
      'web development',
    ],
    services: ['web-developeri', 'programiranje'],
    publishedAt: '2026-10-23',
    author: 'Cenner',
    content: `"Najbolji web developer u Hrvatskoj" ne postoji kao jedna osoba. Postoji developer koji najbolje odgovara tvom projektu: tvom roku, proračunu, tehnologiji i načinu na koji voliš raditi. Netko tko je izvrstan za složenu web aplikaciju može biti loš izbor za brzu prezentacijsku stranicu, i obrnuto.

Dobra vijest je da se to može provjeriti prije nego što potrošiš novac. Evo kako.

## Što zapravo uključuju usluge web developera

Pod "web developer" kriju se prilično različiti poslovi:

- **Front-end**: ono što posjetitelj vidi i koristi, izgled na svim ekranima, brzina, pristupačnost.
- **Back-end**: baze podataka, korisnički računi, plaćanja, API-ji i sve što radi "iza".
- **WordPress i web shopovi**: prilagodba tema i dodataka, WooCommerce, održavanje.
- **Održavanje i nadogradnja**: popravci, ažuriranja, nove funkcije na postojećoj stranici.

Web dizajner i web developer nisu isto: dizajner osmišljava izgled i iskustvo, developer to pretvara u stranicu koja radi. Mnogi freelanceri rade oboje, ali pitaj izravno tko će raditi dizajn.

## Freelancer, agencija ili studio?

**Freelancer** je najčešće najisplativiji za male i srednje projekte: razgovaraš izravno s osobom koja radi posao, odluke su brže, a nema režija agencije. Rizik je ovisnost o jednoj osobi, pa je važno da kod, pristupi i dokumentacija budu kod tebe.

**Agencija** ima smisla kad ti istovremeno treba više ljudi (dizajn, razvoj, tekstovi, marketing) pod jednim ugovorom i jednim odgovornim.

**Manji studio** je između: mali tim, izravna komunikacija, ali i zamjena ako netko otpadne.

## 10 pitanja koja trebaš postaviti

1. **Možeš li mi pokazati tri slična projekta koja su živa?** Ne slike, nego stranice koje možeš otvoriti na mobitelu i vidjeti kako se ponašaju.
2. **Koju tehnologiju predlažeš i zašto baš nju?** Dobar developer objasni izbor jednostavnim riječima i spomene alternative.
3. **Što točno ulazi u ponudu?** Broj stranica, funkcije, revizije, unos sadržaja, SEO osnova, obuka.
4. **Što ne ulazi?** Ovo je često korisnije pitanje od prethodnog.
5. **Kakav je raspored i kada vidim prve rezultate?** Traži etape s datumima, ne samo konačan rok.
6. **Kako se plaća?** Po fazama ili kroz zaštićeno plaćanje. Cijeli iznos unaprijed je loš znak.
7. **Kome pripadaju domena, hosting, kod i pristupi?** Odgovor mora biti: tebi.
8. **Kako izgleda održavanje nakon objave?** Koliko dugo se greške popravljaju besplatno i koliko košta mjesečno održavanje.
9. **Kako ćemo komunicirati?** Kanal, učestalost javljanja i tko odgovara kad je hitno.
10. **Kako ćeš znati da je stranica brza?** Dobar developer spomene konkretna mjerenja (npr. Core Web Vitals), a ne samo "bit će brza".

## Znakovi za uzbunu

- Ponuda bez opisa opsega, samo s jednim iznosom.
- Traženje cijelog iznosa unaprijed.
- Odbijanje da domena ili pristupi budu na tvoje ime.
- Portfolio od kojeg se ništa ne može otvoriti.
- Obećanje "prvog mjesta na Googleu" kao dijela izrade stranice.

## Kako usporediti ponude

Stavi ponude jednu pored druge i za svaku zapiši: opseg, rok, način plaćanja, što je nakon objave i ukupnu cijenu. Tek kad su opsezi usporedivi, cijena postaje smislena usporedba. Okvirne satnice i cijene projekata navodimo na stranici o [uslugama profesionalnih web developera](/usluge/web-developeri).

## Kako pomaže Cenner

Na Cenneru možeš pregledati profile i gotove pakete web developera i programera s fiksnom cijenom i rokom isporuke, ili objaviti svoj projekt i dobiti više ponuda na jednom mjestu. Freelanceri prolaze KYC provjeru identiteta, profili prikazuju ocjene prijašnjih klijenata, a plaćanje ide kroz platformu i oslobađa se po isporuci. Za veće projekte posao se može podijeliti na etape.

Ako trebaš razvoj aplikacije, integraciju ili automatizaciju, pogledaj i [usluge programiranja](/usluge/programiranje). A ako ne želiš sam birati, [Cenner tim](/services) preuzima projekt po fiksnoj cijeni.
`,
  },
  {
    slug: 'koliko-kosta-seo-optimizacija',
    title: 'SEO optimizacija cijena: koliko košta SEO i kako odabrati stručnjaka',
    seoTitle: 'SEO optimizacija cijena: koliko košta SEO?',
    description:
      'SEO optimizacija cijena: okvirni rasponi za SEO audit i mjesečne pakete, zašto se ponude toliko razlikuju i kako prepoznati SEO stručnjaka kojem se isplati platiti.',
    excerpt:
      'Zašto jedna ponuda za SEO košta pet puta više od druge, što bi trebalo biti uključeno i kako prepoznati SEO stručnjaka kojemu se isplati platiti.',
    keywords: [
      'seo optimizacija cijena',
      'cijena seo optimizacije',
      'koliko košta seo optimizacija',
      'seo marketing cijena',
      'seo stručnjak',
      'seo konzultant',
      'seo agencija',
    ],
    services: ['seo-optimizacija', 'digitalni-marketing'],
    publishedAt: '2026-10-23',
    updatedAt: '2026-12-01',
    author: 'Cenner',
    content: `**Kratki odgovor (cijene u Hrvatskoj, prosinac 2026.):**

| SEO usluga | Okvirna cijena |
|---|---|
| Jednokratni SEO audit s preporukama | 200 € do 600 € |
| Mjesečni paket za malu web stranicu | 300 € do 800 € mjesečno |
| Veći web shopovi i nacionalne kampanje | od 1.000 € mjesečno |
| Cennerova jednokratna SEO i AI provjera | ${C('studio-seo-provjera')} |

Ispod je objašnjenje zašto se ponude toliko razlikuju i kako odabrati stručnjaka.

Kad pitaš za cijenu SEO optimizacije, možeš dobiti tri ponude koje se razlikuju nekoliko puta, a sve se zovu isto. Razlog nije (samo) pohlepa: pod "SEO" se prodaju vrlo različiti poslovi. Ovaj članak objašnjava što zapravo plaćaš, o čemu ovisi cijena i kako odabrati SEO stručnjaka, konzultanta ili agenciju.

Usput, i ovaj blog nastao je iz SEO posla: pogledali smo u Google Search Consoleu za koje pretrage se Cenner pojavljuje, a pitanja o cijeni SEO-a bila su među onima s najviše prikaza.

## Tri načina na koja se SEO naplaćuje

### 1. Jednokratni SEO audit

Stručnjak pregleda stranicu i preda ti popis problema i preporuka: tehničko stanje (indeksiranje, brzina, struktura), sadržaj, ključne riječi i konkurenciju. Dobar audit ne završava popisom od 200 stavki, nego redoslijedom: što popraviti prvo i zašto.

Audit ima smisla kad imaš developera ili nekoga u firmi tko će preporuke provesti.

### 2. Mjesečni paket

Kontinuirani rad: popravci, novi i bolji sadržaj, interne poveznice, lokalni SEO, praćenje rezultata i izvještaj. Ovdje plaćaš vrijeme i iskustvo kroz duže razdoblje, jer se rezultati SEO-a grade mjesecima.

### 3. Projekt ili satnica

Konkretan zadatak s početkom i krajem: migracija na novu stranicu bez gubitka pozicija, postavljanje strukturiranih podataka, optimizacija web shopa ili SEO konzultacije za tvoj tim.

## Okvirne cijene SEO optimizacije u Hrvatskoj

- **Jednokratni SEO audit** s preporukama: od **200 € do 600 €**.
- **Mjesečni paket** optimizacije za malu web stranicu: od **300 € do 800 € mjesečno**.
- **Veći e-commerce projekti i nacionalne kampanje**: od **1.000 € mjesečno** i više.

To su rasponi, ne cjenik: tvoja cijena ovisi o stvarima iz sljedećeg odjeljka. Što sve ulazi u pojedine [SEO usluge](/usluge/seo-optimizacija) opisali smo na zasebnoj stranici.

## O čemu ovisi cijena SEO optimizacije

- **Veličina stranice.** Stranica obrta s deset podstranica i web shop s tisućama proizvoda nisu isti posao.
- **Konkurencija.** Pojam koji traži cijela Hrvatska teže je osvojiti od lokalne usluge u manjem gradu.
- **Početno stanje.** Spora stranica s tehničkim greškama prvo treba popravak, pa tek onda sadržaj.
- **Tko piše sadržaj.** Ako tekstove piše SEO stručnjak, to je velik dio posla i cijene.
- **Poveznice.** Rad na tome da te drugi relevantni webovi spominju i povezuju dugotrajan je i zahtjevan.
- **Izvještavanje.** Mjesečni izvještaj s jasnim brojkama iz Search Consolea i Analyticsa traži vrijeme, ali bez njega ne znaš za što plaćaš.

## Lokalni SEO: trebaš li stručnjaka iz svog grada?

Ne nužno. SEO se radi na daljinu, pa za SEO optimizaciju u Zagrebu, Splitu, Sisku ili Poreču ne trebaš nekoga iz istog grada, nego nekoga tko zna raditi lokalni SEO: Google Business profil, točne i ujednačene podatke o firmi (naziv, adresa, telefon), recenzije, lokalne ključne riječi i stranice po lokacijama kad imaju smisla. U manjim mjestima konkurencija je obično slabija, pa se pomaci mogu vidjeti brže. Kako to izgleda po regijama opisali smo za [Zagreb](/usluge/seo-optimizacija-zagreb), [Split i Dalmaciju](/usluge/seo-optimizacija-split-dalmacija), [Istru](/usluge/seo-optimizacija-istra), [Rijeku i Kvarner](/usluge/seo-optimizacija-rijeka-kvarner), [Osijek i Slavoniju](/usluge/seo-optimizacija-osijek-slavonija) te [Sisak, Bjelovar i Koprivnicu](/usluge/seo-optimizacija-sredisnja-hrvatska).

## Kako odabrati SEO stručnjaka, konzultanta ili agenciju

Pitaj:

1. **Što bi prvo napravio na mojoj stranici i zašto?** Dobar stručnjak već nakon kratkog pregleda zna navesti dva ili tri konkretna problema.
2. **Kako ćemo mjeriti napredak?** Očekuj prikaze, klikove i pozicije iz Search Consolea te upite ili prodaju, a ne samo "rangiranje".
3. **Tko radi posao?** Kod agencije pitaj hoće li tvoj projekt voditi iskusna osoba ili junior.
4. **Što od tebe treba?** SEO bez pristupa stranici, Search Consoleu i bez tvog znanja o kupcima ide sporo.
5. **Možeš li pokazati primjer izvještaja?** Izvještaj puno govori o načinu rada.

### Znakovi za uzbunu

- Jamstvo "prvog mjesta na Googleu". To nitko ne može obećati.
- Tajne metode koje ti ne smiju objasniti.
- Kupovina velikog broja poveznica za malo novca.
- Ugovor na godinu dana bez mogućnosti izlaska i bez mjesečnih izvještaja.

## Što možeš napraviti sam, danas

- Poveži stranicu s **Google Search Consoleom** i pogledaj za koje se pretrage već pojavljuješ.
- Otvori ili uredi **Google Business profil**: radno vrijeme, fotografije, kategorije, odgovori na recenzije.
- Provjeri da svaka važna stranica ima **jedinstven naslov i opis** koji kaže što na njoj piše.
- Napiši sadržaj koji odgovara na pitanja koja kupci stvarno postavljaju, kao što je ovaj članak.

## SEO stručnjaci na Cenneru

Na Cenneru možeš pronaći SEO freelancere i stručnjake za [digitalni marketing](/usluge/digitalni-marketing), usporediti gotove pakete s fiksnom cijenom ili objaviti projekt i dobiti više ponuda. Freelanceri prolaze KYC provjeru identiteta, a plaćanje se oslobađa po isporuci dogovorenog posla. Ako SEO dolazi uz novu stranicu, dobra je ideja odmah ga uključiti u [izradu web stranice](/usluge/izrada-web-stranica) umjesto da se kasnije popravlja.
`,
  },
  {
    slug: 'freelance-u-hrvatskoj',
    title: 'Freelance u Hrvatskoj: kako početi, što znači freelancer i što ti nitko ne kaže o paušalu',
    seoTitle: 'Freelance u Hrvatskoj: što nitko ne kaže o paušalu',
    description:
      'Za freelance u Hrvatskoj većini je dovoljan paušalni obrt. Ali troškovi ti ne smanjuju porez, a doprinosi stižu i u mjesecu bez posla. Što još znati?',
    excerpt:
      'Što znači freelancer i honorarni posao, kako zakonito početi (ugovor o djelu ili paušalni obrt), četiri stvari koje iznenade paušaliste i kako izbjeći prevaru.',
    keywords: [
      'freelance hrvatska',
      'freelance',
      'freelancer hrvatska',
      'freelance platforma',
      'freelanceri',
      'honorarni posao online',
      'honorarni poslovi online',
      'freelance poslovi hrvatska',
      'freelancer',
      'freelancer značenje',
      'honorarni posao',
      'što znači honorarni posao',
      'honorarni ugovor',
    ],
    services: ['digitalni-marketing', 'programiranje'],
    publishedAt: '2026-10-23',
    updatedAt: '2026-11-16',
    author: 'Cenner',
    content: `Daš otkaz ili uzmeš prvi honorarni projekt, a onda shvatiš da nitko nije objasnio kako se izdaje račun, koliko ide državi i zašto ti platforma ne želi isplatiti zaradu. Freelance je u Hrvatskoj sve češći način rada: dizajneri, programeri, prevoditelji, marketinški stručnjaci i mnogi drugi rade za više klijenata umjesto za jednog poslodavca. Sloboda je stvarna, ali i odgovornost: sam tražiš posao, sam određuješ cijenu i sam brineš o porezima.

Ovaj vodič je za one koji tek kreću ili žele honorarni posao online pretvoriti u nešto stabilnije. Ako tražiš freelancera, a ne posao, skoči na zadnji odjeljak.

## Što znači freelancer?

Freelancer je osoba koja radi samostalno, za više klijenata, po projektu ili po satu, bez ugovora o radu s jednim poslodavcem. Riječ dolazi iz engleskog "free lance", slobodno koplje: tako su se nekad zvali plaćenici koji nisu služili jednom gospodaru.

Freelance je način rada, ne zanimanje. Freelancer može biti dizajner, programer, prevoditelj, fotograf ili marketinški stručnjak.

## Što znači honorarni posao i po čemu se razlikuje od freelancea?

Honorarni posao je posao za koji primaš honorar umjesto plaće, najčešće uz stalni posao, a freelance je kad je takav rad tvoj glavni izvor prihoda. U svakodnevnom govoru znače gotovo isto: radiš na projektima za klijente, bez ugovora o radu. Pravila oko računa i poreza vrijede za oboje.

## Kako se plaća honorarni posao: ugovor o djelu ili obrt?

Povremeni posao može se isplatiti preko ugovora o djelu ili autorskog ugovora, a za redovan rad za više klijenata treba ti obrt ili tvrtka.

- **Ugovor o djelu ili autorski ugovor** ima smisla za jednokratan posao: naručitelj ti isplaćuje honorar i pritom obračunava porez i doprinose. Zato ga obično nude firme, a ne pojedinci, a za isplatu preko platformi poput Cennera nije dovoljan.
- **Paušalni obrt** je najčešći izbor kad radiš redovno, za više klijenata ili za klijente iz inozemstva, jer sam izdaješ račune.
- **J.d.o.o. ili d.o.o.** dolazi kad posao naraste ili kad radiš s partnerima.

Ako honorarno radiš uz stalni posao, provjeri ugovor o radu: radnik bez odobrenja poslodavca ne smije za svoj račun raditi u istoj djelatnosti kojom se bavi poslodavac.

## Kako zakonito početi raditi kao freelancer?

Za većinu početnika najjednostavniji put je paušalni obrt. Da bi u Hrvatskoj mogao izdavati račune klijentima, trebaš registriran oblik djelatnosti. Za većinu freelancera koji kreću najjednostavniji je **paušalni obrt**: umjesto vođenja poslovnih knjiga plaća se paušalni porez prema razredu godišnjeg primitka. Kad posao naraste, mnogi prelaze na obrt koji vodi knjige ili osnivaju j.d.o.o. ili d.o.o.

Iznose poreza, doprinosa i pragova godišnjeg primitka uvijek provjeri na stranicama Porezne uprave ili kod knjigovođe, jer se mijenjaju. Korake otvaranja paušalnog obrta opisali smo u vodiču [Početak rada: otvaranje paušalnog obrta](/onboarding).

Važno ako radiš preko Cennera: platforma isplaćuje zaradu samo registriranim poreznim obveznicima (obrt, paušalni obrt ili tvrtka), jer bez registriranog subjekta ne možeš izdati račun.

## Što ti nitko ne kaže o paušalnom obrtu?

Paušal je jednostavan, ali ima četiri stvari koje početnike iznenade:

1. **Troškovi ti ne smanjuju porez.** Paušalist plaća porez prema razredu godišnjeg primitka, a ne prema dobiti. Novi laptop ili program koji kupiš za posao ne mijenjaju iznos poreza.
2. **Doprinosi stižu i u mjesecu bez posla.** Ako je obrt tvoja jedina djelatnost, doprinosi se plaćaju svaki mjesec, bez obzira na to koliko si taj mjesec zaradio. Zato drži rezervu za slabije mjesece.
3. **Paušal ima gornju granicu.** Kad godišnji primici prijeđu propisani prag, prelaziš u drugi sustav oporezivanja. Iznos praga provjeri na stranicama Porezne uprave jer se mijenja.
4. **Bez registracije nema isplate.** Platforme koje rade po pravilima, pa tako i Cenner, zaradu isplaćuju samo registriranom obrtu ili tvrtki.

Ništa od toga nije razlog da ne kreneš, ali jest razlog da cijenu računaš s porezima i doprinosima, a ne bez njih.

## Gdje tražiti honorarni posao online?

Najbrže preko vlastite mreže i freelance platformi, a zatim preko LinkedIna i lokalnih firmi. Detaljnije o tome koji se poslovi traže piše u vodičima [honorarni posao online](/blog/honorarni-posao-online) i [freelance poslovi u Hrvatskoj](/blog/freelance-poslovi-hrvatska).

- **Vlastita mreža.** Prvi klijenti vrlo često dolaze preko bivših kolega, poslodavaca i poznanika. Javi im da radiš i što točno nudiš.
- **Freelance platforme.** Prednost je što klijenti tamo već traže izvođača, a plaćanje je zaštićeno. Nedostatak je konkurencija, pa profil mora biti dobar.
- **LinkedIn i društvene mreže.** Objavljuj konkretne radove i rezultate, ne samo "dostupan sam za posao".
- **Lokalne firme.** Obrti i male tvrtke u tvom kraju često trebaju web stranicu, grafike ili oglase, a nemaju koga pitati.

## Kako složiti freelance profil koji dobiva posao?

Profil koji dobiva posao ima jasnu specijalizaciju, prave radove i konkretnu ponudu s cijenom i rokom.

1. **Jasna specijalizacija.** "Izrađujem WordPress stranice za ordinacije i salone" prodaje bolje od "radim sve vezano uz web".
2. **Portfolio s pravim radovima.** Ako tek krećeš, napravi dva ili tri projekta za sebe ili neprofitnu udrugu i pokaži ih.
3. **Konkretna ponuda.** Paket s opisom što je uključeno, rokom i cijenom klijentu skraćuje odluku.
4. **Brz i jasan odgovor.** Na upite odgovaraj isti dan, čak i ako je odgovor "javim se sutra s ponudom".
5. **Provjeren identitet.** Klijenti radije biraju nekoga čiji je identitet potvrđen.

## Kako odrediti cijenu kao freelancer?

Kreni od toga koliko trebaš zaraditi mjesečno, dodaj poreze i doprinose, troškove alata i opreme te vrijeme koje nije naplativo (komunikacija, ponude, administracija). Tek onda usporedi s tržištem. Pogreška početnika je cijena koja pokriva samo sate rada na projektu.

## Kako izbjeći prevare s honorarnim poslom?

Pravilo je jednostavno: ti nikad ne plaćaš da bi dobio posao.

- Nikad ne plaćaj "klijentu" za materijale, licence ili "ulaznu naknadu" da bi dobio posao.
- Ne radi veliki posao bez pisanog dogovora o opsegu, roku i cijeni.
- Budi oprezan kad netko inzistira da komunikacija i plaćanje odmah idu izvan platforme.
- Kod većih projekata traži plaćanje po etapama.

## Kako freelance izgleda na Cenneru?

Cenner je hrvatska freelance platforma na kojoj freelanceri nude gotove pakete (opis, fiksna cijena, rok isporuke) i odgovaraju na projekte koje objavljuju klijenti. Identitet se potvrđuje KYC provjerom, a plaćanje ide kroz platformu: klijent plaća unaprijed, novac se drži dok posao nije isporučen, a veći ugovori mogu se podijeliti na etape.

Otvaranje profila je besplatno. Na besplatnom planu provizija je 15 %, Pro (${P('plan-pro')}) spušta je na 10 %, Ultra (${P('plan-ultra')}) na 5 %, a Enterprise (${P('plan-enterprise')}) na 0 %. Klijent pri plaćanju plaća naknadu od 5 %, osim kod Enterprise prodavatelja. Sve je na stranici [planova i cijena](/subscription).

U studenom stiže i **job matching**: poslovi rangirani prema tvojim vještinama, oglasima i profilu, tako da prvo vidiš projekte za koje imaš najviše šanse.

Ako tek krećeš, prvo uredi profil i objavi jedan dobro opisan paket. To je najbrži put do prvog upita.

## Freelanceri po gradovima

Freelance posao vodi se online, ali klijenti često traže i nekoga iz svog kraja. Pogledaj tko radi u [Zagrebu](/freelanceri/zagreb), [Splitu](/freelanceri/split), [Rijeci](/freelanceri/rijeka) i [Osijeku](/freelanceri/osijek).

## Tražiš freelancera, a ne posao?

Ako si klijent, na [Marketplaceu](/marketplace) pregledaš gotove pakete s fiksnom cijenom ili objaviš projekt i usporediš ponude. Novac se drži na platformi i freelanceru se isplaćuje tek kad je posao isporučen. Za web projekte pogledaj [izradu web stranica](/usluge/izrada-web-stranica) i [web developere](/usluge/web-developeri).
`,
    faq: [
      {
        q: 'Što znači freelancer?',
        a: 'Freelancer je osoba koja samostalno radi za više klijenata, po projektu ili po satu, bez ugovora o radu s jednim poslodavcem.',
      },
      {
        q: 'Što znači honorarni posao?',
        a: 'Honorarni posao je posao za koji primaš honorar umjesto plaće, najčešće povremeno ili uz stalni posao. Isplaćuje se preko ugovora o djelu, autorskog ugovora ili računa obrta ili tvrtke.',
      },
      {
        q: 'Trebam li otvoriti obrt da bih radio kao freelancer?',
        a: 'Za redovan rad za više klijenata da, jer bez registrirane djelatnosti ne možeš izdavati račune. Za većinu početnika najjednostavniji je paušalni obrt.',
      },
      {
        q: 'Smanjuju li troškovi porez paušalnom obrtu?',
        a: 'Ne. Paušalist plaća porez prema razredu godišnjeg primitka, pa troškovi opreme i alata ne mijenjaju iznos poreza.',
      },
      {
        q: 'Koliko Cenner uzima od freelancera?',
        a: `Na besplatnom planu provizija je 15 %, na Pro planu (${P('plan-pro')}) 10 %, na Ultra (${P('plan-ultra')}) 5 %, a na Enterprise (${P('plan-enterprise')}) 0 %. Otvaranje profila je besplatno.`,
      },
    ],
  },
  {
    slug: 'dizajn-loga-i-vizualnog-identiteta',
    title: 'Dizajn loga i vizualnog identiteta: 7 stvari koje moraš dobiti od dizajnera',
    seoTitle: 'Dizajn loga: 7 stvari koje moraš dobiti uz logo',
    description:
      'Uz dobar logo dobivaš vektorske datoteke, varijante i pisani prijenos prava. Bez toga ga možda ne možeš zaštititi kao žig. Što još tražiti i koliko košta?',
    excerpt:
      'Vrste logotipa, redoslijed dizajna logotipa i brendiranja, brief za dizajnera, cijene te sedam datoteka i prava koje moraš dobiti kad je logo gotov.',
    keywords: [
      'dizajn loga',
      'izrada vizualnog identiteta',
      'izrada loga',
      'vizualni identitet',
      'izrada vizuala',
      'grafički dizajn',
      'logo dizajn',
      'dizajn logotipa',
      'dizajn logotipa i brendiranje',
    ],
    services: ['dizajn-loga'],
    publishedAt: '2026-10-23',
    updatedAt: '2026-11-16',
    author: 'Cenner',
    content: `Logo izgleda odlično na slici koju ti je dizajner poslao, a onda se na vizitki razmaže, na majici ga se ne može izvesti, a tiskara traži datoteku koju nemaš. Dobar logo prepoznaje se i na kartici od nekoliko milimetara i na kombiju. Razlika najčešće ne ovisi o talentu, nego o tome koliko je dobro bio postavljen zadatak.

Ovaj vodič je za naručitelje: kako se pripremiti, što tražiti i sedam stvari koje moraš dobiti na kraju.

## Koja je razlika između loga, vizualnog identiteta i brenda?

Logo je znak, vizualni identitet je cijeli sustav oko njega (boje, pisma, pravila), a brend je dojam koji ljudi imaju o tebi.

- **Logo** je znak i/ili ime u određenom pismu. To je jedna, istina najvažnija, stavka.
- **Vizualni identitet** je sustav: logo, boje, tipografija, način korištenja fotografija i grafika, pravila primjene.
- **Brend** je ono što ljudi misle i osjećaju o tebi. Vizualni identitet ga podržava, ali ga ne može sam stvoriti.

Za mali obrt ponekad je dovoljan logo s osnovnim bojama. Firma koja će imati web, društvene mreže, ambalažu i vozila treba cijeli vizualni identitet, inače svaka primjena izgleda malo drugačije. Što ulazi u [izradu vizualnog identiteta](/usluge/dizajn-loga) i kako pronaći dizajnera, pregledali smo na posebnoj stranici.

## Koje vrste logotipa postoje?

U logo dizajnu najčešće se koristi pet vrsta, a izbor ovisi o imenu firme i o tome gdje će se logo koristiti:

- **Logotip od slova** (wordmark): samo ime u posebno oblikovanom pismu. Dobar kad je ime kratko i lako pamtljivo.
- **Monogram**: inicijali, za duga imena ili imena od više riječi.
- **Znak ili simbol**: slika bez teksta. Snažan kad je brend već poznat, rizičan za firmu koja tek kreće.
- **Kombinirani logo**: znak i ime zajedno, uz mogućnost da se kasnije koriste i odvojeno. Najčešći izbor za male firme.
- **Amblem**: ime unutar oblika, poput pečata. Dobro izgleda na ambalaži i odjeći, slabije u maloj veličini.

## Dizajn logotipa i brendiranje: kojim redom?

Prvo odluči kome se obraćaš i kako želiš djelovati, zatim radi logo, a tek onda ostatak identiteta. Obrnuti redoslijed znači da se boje i pisma kasnije prilagođavaju logu koji ne odgovara poslu.

Za **obrt ili malu firmu** često je dovoljan logo s osnovnim bojama i pismom. Za **firmu koja raste**, s webom, ambalažom, vozilima i više ljudi koji izrađuju materijale, isplati se cijeli vizualni identitet s pravilima primjene, jer bez pravila svaka primjena izgleda malo drugačije.

## Kako napisati brief za dizajnera?

Brief ne mora biti dug. Dobar brief na jednoj stranici odgovara na šest pitanja:

1. **Tko ste i što radite**, u dvije ili tri rečenice.
2. **Tko su kupci**: dob, gdje vas susreću, što im je važno.
3. **Kako želite djelovati**: tri pridjeva (npr. pouzdano, toplo, moderno) i tri koja izbjegavate.
4. **Konkurencija**: dva ili tri konkurenta i što vam se kod njih sviđa ili ne.
5. **Gdje će se logo koristiti**: web, društvene mreže, vizitke, natpisi, ambalaža, vez na odjeći.
6. **Ograničenja**: postojeće boje, naziv koji se ne mijenja, rok, proračun.

Primjeri logotipa koji vam se sviđaju korisni su, ali objasni *zašto* vam se sviđaju. Dizajneru to govori više od same slike.

## Kako izgleda proces izrade loga?

Proces ide od briefa preko nekoliko početnih smjerova do finalnih datoteka. Uobičajeno: brief i razgovor, istraživanje, nekoliko početnih smjerova, odabir jednog, dorade, pa izrada finalnih datoteka i pravila korištenja. Prije početka dogovori **koliko je smjerova i koliko krugova izmjena uključeno**. Neograničene izmjene zvuče dobro, ali obično znače da zadatak nije jasno postavljen.

Traži da vidiš logo **u primjeni**: na mobitelu, u maloj veličini, u jednoj boji, na tamnoj i svijetloj podlozi.

## Što moraš dobiti od dizajnera kad je logo gotov?

Sedam stvari: vektorske i rasterske datoteke, varijante, kodove boja, nazive fontova, pravila korištenja i pisani prijenos prava.

- **Vektorske datoteke** (SVG, PDF ili AI/EPS) za tisak i natpise.
- **Rasterske datoteke** (PNG s prozirnom pozadinom) za web i društvene mreže.
- **Varijante**: puni logo, skraćeni znak, jednobojna i inverzna verzija.
- **Kodove boja** za ekran (HEX, RGB) i tisak (CMYK, po potrebi Pantone).
- **Nazive fontova** i informaciju o licenci.
- **Kratka pravila korištenja**: minimalna veličina, zaštitni prostor, što se ne smije.
- **Prijenos imovinskih autorskih prava** u pisanom obliku, ako želiš logo koristiti bez ograničenja. Bez toga autor zadržava prava, što može biti problem kod registracije žiga ili prodaje firme.

## Koliko košta dizajn loga i o čemu ovisi cijena?

Jednostavan logo s par revizija obično staje 80 € do 250 €, a kompletan vizualni identitet 300 € do 1.200 €. Cijena ovisi o iskustvu dizajnera, broju početnih smjerova i krugova izmjena, tome je li to samo logo ili cijeli vizualni identitet, broju primjena koje treba pripremiti (vizitke, predlošci za društvene mreže, ambalaža) i o prijenosu prava. Okvirne raspone za logo i vizualni identitet navodimo na stranici [dizajn loga i vizualnog identiteta](/usluge/dizajn-loga).

Jeftin logo iz generatora ili gotovog predloška može poslužiti za početak, ali ga vjerojatno nećeš moći zaštititi, a ista slika možda se nalazi i kod nekog drugog.

## Što dolazi nakon loga: izrada vizuala?

Nakon loga slijede vizuali za društvene mreže, oglase i tisak. Kad imaš identitet, slijede vizuali za društvene mreže, oglase i tisak. Ako su pravila jasna, izrada vizuala je brža i jeftinija, a sve objave izgledaju kao da dolaze od iste firme, čak i kad ih radi netko drugi.

## Gdje naručiti dizajn loga u Hrvatskoj?

Na Cenneru možeš pregledati gotove pakete grafičkih dizajnera s fiksnom cijenom i rokom isporuke ili objaviti projekt i usporediti ponude. Dizajneri prolaze KYC provjeru identiteta, a plaćanje se oslobađa po isporuci. Ako želiš da posao preuzme Cenner tim, grafički dizajn (logo, vizualni identitet, grafike za društvene mreže i oglase, datoteke spremne za tisak) radimo od ${C('studio-dizajn')}. Pogledaj [usluge Cenner tima](/services).
`,
    faq: [
      {
        q: 'Koliko košta dizajn loga u Hrvatskoj?',
        a: `Jednostavan logo s par revizija obično staje 80 € do 250 €, kompletan vizualni identitet 300 € do 1.200 €, a brending paket s brand guideom od 800 € naviše. Cenner tim grafički dizajn radi od ${C('studio-dizajn')}.`,
      },
      {
        q: 'Koje datoteke moram dobiti uz logo?',
        a: 'Vektorske datoteke (SVG, PDF ili AI/EPS), PNG s prozirnom pozadinom, punu, skraćenu, jednobojnu i inverznu verziju, kodove boja za ekran i tisak, nazive fontova i kratka pravila korištenja.',
      },
      {
        q: 'Tko je vlasnik autorskih prava na logo?',
        a: 'Autor, dok ti imovinska prava ne prenese pisanim ugovorom. Traži prijenos prava u pisanom obliku ako logo želiš koristiti bez ograničenja ili ga registrirati kao žig.',
      },
      {
        q: 'Mogu li koristiti logo iz generatora ili predloška?',
        a: 'Za sam početak može poslužiti, ali takav logo vjerojatno nećeš moći zaštititi, a ista slika možda se nalazi i kod nekog drugog.',
      },
      {
        q: 'Što je izrada vizualnog identiteta?',
        a: 'Izrada sustava oko loga: boje, tipografija, način korištenja fotografija i grafika te pravila primjene, tako da web, društvene mreže i tisak izgledaju kao da dolaze od iste firme.',
      },
    ],
  },
  {
    slug: 'kako-smo-izradili-ranwhat',
    title: 'Kako smo izradili ranwhat: od problema do proizvoda koji radi',
    seoTitle: 'Kako smo izradili ranwhat: studio iza proizvoda',
    description:
      'Priča o izradi ranwhata, besplatnog alata koji provjerava što su AI agenti za kodiranje zapisali na tvoje računalo: zašto smo ga napravili, što je bilo teško i što smo naučili.',
    excerpt:
      'Zašto smo napravili alat za sigurnost AI agenata, koje smo odluke donijeli, gdje smo pogriješili i što iz toga vrijedi za svaki web projekt.',
    keywords: [
      'izrada web aplikacije',
      'izrada web stranica',
      'razvoj softvera po mjeri',
      'web developer Hrvatska',
      'izrada web rješenja',
    ],
    services: ['izrada-web-stranica', 'web-developeri'],
    publishedAt: '2026-11-02',
    pinned: 1,
    author: 'Cenner',
    content: `Uz klijentske projekte, Cenner tim gradi i vlastite proizvode. Jedan od njih je [ranwhat](https://ranwhat.com), besplatan alat otvorenog koda koji provjerava što su AI agenti za kodiranje (Claude Code, Codex, Cursor i drugi) ostavili na tvom računalu. Ovdje pišemo kako je nastao, što nas je namučilo i što iz toga vrijedi za svakoga tko naručuje ili gradi web proizvod. Namjerno ne ulazimo u tehničke detalje: priča je zanimljivija od recepta.

## Zašto smo ga uopće napravili

I sami svaki dan radimo s AI agentima. Primijetili smo nešto što gotovo nitko ne gleda: agent sve što radi sprema u običnu tekstualnu datoteku na disku. Ako je neka naredba ispisala lozinku ili ključ za pristup, taj je podatak sada zapisan u povijesti razgovora. Alati koji traže tajne u kodu to ne vide, jer tajna nije u kodu nego u zapisu razgovora.

Pitanje "što je moj agent zapravo radio i što je usput pročitao?" nije imalo dobar odgovor. Zato smo ga napravili sami.

## Odluke koje su oblikovale proizvod

- **Sve se događa na tvom računalu.** Alat nema račun, ne šalje podatke i ne treba internet. Za alat koji dira osjetljive podatke to nije marketing, nego uvjet da mu itko vjeruje.
- **Besplatno mora ostati besplatno.** Plaćeni dio rastemo samo funkcijama koje bez poslužitelja ne mogu postojati. Ništa što se računa lokalno ne zaključavamo iza pretplate, jer bi to prije ili kasnije slomilo povjerenje korisnika.
- **Prvo mjerenje, onda tvrdnje.** Napravili smo vlastiti test s unaprijed postavljenim tajnama i mamcima te objavljujemo samo ono što bilo tko može ponoviti. U proizvodu koji govori o sigurnosti, preuveličana tvrdnja je najgora moguća pogreška.
- **Ne kopiramo konkurenciju.** Kad se pojavio sličan alat, odlučili smo ugraditi vlastite verzije zamisli koje vrijede, ali nikad tuđi kod, tekst ni pravila. Ideje su slobodne, tuđi rad nije.

![Terminal: ranwhat bench javlja da je pronašao svih 12 podmetnutih tajni i nije dirao nijedan mamac](/blog/ranwhat-bench.webp)

*Isječak izlaza naredbe ranwhat bench, na izmišljenim podacima. Potpuni izlaz uključuje i popis stvari koje alat ne hvata.*

## Što je bilo teško

**Svaki alat piše svoj format.** Što više agenata podržavaš, to više različitih zapisa moraš razumjeti, a oni se s novim verzijama mijenjaju. Naučili smo sve svesti na jedan zajednički oblik čim podaci uđu u alat, tako da novi agent znači jedan novi čitač, a ne promjene posvuda.

**Kod koji čita tuđi tekst mora biti otporan na zloban tekst.** Pokazalo se da se jedan naoko bezazlen izraz za prepoznavanje na neobičnom ulazu uspori do te mjere da se alat praktički zaledi. Našla ga je provjera koda, ne naši testovi. Od tada svaki dio koji čita nepouzdan tekst ima testove s namjerno pakosnim ulazima.

**"Radi kod mene" nije dovoljno.** Dio testova pretpostavljao je Mac, pa su na Linuxu i Windowsu pali. Naučili smo da se prenosivost ne dodaje na kraju, nego se provjerava od prvog dana, na svim sustavima koje obećavaš.

**Lažni alarmi su jednako loši kao propušteni.** Alat koji viče na svaku sitnicu korisnik ugasi. Dugo smo ugađali granicu između "upozori" i "šuti", i svaku promjenu mjerili na istom testu.

## Web stranica je dio proizvoda

Stranica nije samo ulaz, nego dio onoga što isporučujemo: vodiči odgovaraju na pitanja koja ljudi doista postavljaju, a svaka stranica ima i verziju koju strojevi lako čitaju. Realno, rezultati dolaze sporo. Prvih nekoliko tjedana pretraživač je stranicu pokazivao tek nekoliko stotina puta, uz samo nekoliko klikova. Za novu domenu bez poveznica to je normalno, i dobar podsjetnik klijentima: SEO nije prekidač, nego rad koji se zbraja tjednima.

Ni objava na Hacker Newsu nije prošla iz prve. Nove račune zajednica filtrira i cijeni sudjelovanje više od reklame. Prošli smo kroz to i naučili da proizvod ne postoji dok ga netko ne pronađe, a to treba graditi odvojeno od koda.

## Što iz ovoga vrijedi za tvoj projekt

1. **Odluči što nikad nećeš naplaćivati** prije nego što prvi put naplatiš nešto.
2. **Mjeri prije nego što tvrdiš.** Brojke bez načina da ih netko ponovi ne vrijede.
3. **Nepouzdan ulaz tretiraj kao neprijatelja.** Obrasci, uploadi i uvezeni podaci jednako vrijede kao i alati.
4. **Provjera koda od druge osobe (ili drugog alata) hvata ono što autor ne vidi.**
5. **Planiraj vidljivost kao dio projekta**, ne kao nešto što dolazi nakon objave.

Ako razmišljaš o web stranici ili aplikaciji i želiš s timom koji ovako razmišlja, pogledaj [izradu web stranica](/usluge/izrada-web-stranica) ili [usluge Cenner tima](/services). Alat možeš isprobati besplatno na [ranwhat.com](https://ranwhat.com).
`,
  },
  {
    slug: 'kako-smo-izradili-stenvakt',
    title: 'Kako smo izradili Stenvakt: aplikacija za održavanje servera bez straha',
    seoTitle: 'Kako smo izradili Stenvakt: studio iza proizvoda',
    description:
      'Priča o izradi Stenvakta, Mac aplikacije za pregled, zaštitu i ažuriranje Linux servera: zašto smo je napravili, kako smo se riješili straha od zaključavanja i što smo naučili.',
    excerpt:
      'Zašto smo napravili aplikaciju za održavanje servera, kako smo riješili najveći strah administratora i što smo usput naučili o dizajnu i proizvodima.',
    keywords: [
      'izrada web aplikacije',
      'razvoj aplikacija po mjeri',
      'izrada web stranica',
      'web developer Hrvatska',
      'održavanje servera',
    ],
    services: ['izrada-web-stranica', 'web-developeri'],
    publishedAt: '2026-11-02',
    pinned: 2,
    author: 'Cenner',
    content: `Cenner, kao i svaki projekt koji ima korisnike, radi na serverima, i netko ih mora održavati. Iz tog posla nastao je [Stenvakt](https://stenvakt.com), Mac aplikacija koja pregledava, nadzire i ažurira Linux servere koje sami vodite, preko SSH-a. Evo kako je nastala i što smo naučili. Bez recepata i detalja: priča je važnija.

## Problem koji smo imali

Održavanje servera ručno je dosadno i opasno u isto vrijeme. Dosadno jer se isti koraci ponavljaju: ažuriranja, vatrozid, pristup, sigurnosne kopije. Opasno jer jedna pogrešna naredba može zaključati tebe izvan tvog servera. Svatko tko to radi zna taj trenutak kad pritisneš Enter i moliš se da se veza ne prekine.

Alati koji to rješavaju ili su preteški (agenti i paneli koje treba instalirati na svaki server) ili prelaki (skripta iz tutorijala koju slijepo pokreneš). Htjeli smo nešto između: jednostavnu aplikaciju koja ništa ne instalira na servere, pokazuje što je loše i mijenja samo ono što odobriš.

## Ideja koja je sve odredila: promjena se mora moći poništiti

Cijeli dizajn proizašao je iz jednog pitanja: što ako nešto pođe po zlu? Izmjene vatrozida i SSH-a, koje su najopasnije za zaključavanje, stoga imaju sigurnosnu mrežu: server prije izmjene postavlja mjerač vremena za povratak, a promjena se zadržava tek kad se aplikacija uspije ponovno prijaviti novom vezom. Ako ne uspije, server se vraća na prethodno stanje sam, bez ičije intervencije. Najveći strah administratora tako postaje običan korak u postupku.

Tek kad je to radilo, imalo je smisla dodavati ostalo: pregled s ocjenama i popisom što riješiti prvo, praćenje neobične aktivnosti i ažuriranje programa s provjerom prije i poslije.

![Stenvakt, zaslon Review: ocjene sigurnosti i zdravlja servera i popis što treba popraviti](/blog/stenvakt-review.webp)

*Zaslon Review: ocjene i popis što riješiti prvo. Prikaz s izmišljenim serverima i adresama za primjer.*

![Stenvakt, zaslon Watch: tko se spaja na server i odakle](/blog/stenvakt-watch.webp)

*Zaslon Watch: što je stiglo do servera u zadnji sat. Također izmišljeni podaci.*

## Pametni pomoćnici, ali s pravilima

Danas se sve više radi uz AI asistente, pa smo omogućili da i oni čitaju izvještaje i predlažu izmjene. Pravilo je jednostavno: asistent predlaže, čovjek odobrava. Asistent nikad ne dobiva lozinke ni ključeve, ne može isključiti sigurnosni način, a sve što dolazi sa servera smatra se nepouzdanim tekstom. Iz toga smo naučili nešto korisno i za druge projekte: kad u sustav pustiš automatiku, najprije odluči što joj je zabranjeno, tek onda što smije.

## Na čemu radimo sada: čišćenje servera u jednom prolazu

Posljednja stvar na kojoj radimo zove se Polish, a nastala je iz našeg vlastitog posla: nakon ručnog čišćenja servera ostao je dugačak lanac koraka koje nitko ne želi voditi napamet. Sigurnosna kopija baze i provjera da se može pročitati, osvježavanje zastarjelih slika kontejnera, zatvaranje portova koji ne trebaju biti vani, prijava samo ključem, ažuriranja. Svaki korak ima uvjet prije, provjeru poslije i povratak na staro ako provjera padne. Ponovno pokretanje servera uvijek pita tebe.

Isto pravilo kao i s asistentima vrijedi i tu: asistent smije pratiti tijek, dodati bilješku, pauzirati ili prekinuti, ali nastaviti može samo čovjek. Za sada je isprobano na probnom serveru, još nije objavljeno i dio je plana Autopilot, koji se još ne prodaje.

## Što smo naučili usput

**Ime je teže nego što izgleda.** Većina riječi i elegantnih izmišljotina već je zauzeta. Završili smo s izmišljenom riječju, jer ime koje je moguće steći i zadržati vrijedi više od zgodnog imena koje ti nikad neće pripadati.

**Inspiracija nije kopiranje.** Prvi dizajn aplikacije bio je preblizu jednom uzoru koji smo gledali. Primijetili smo to na vrijeme i uklonili baš ona mjesta koja su bila preuzeta, a ostavili ono što radi: raspored, boje i način rada su naši. Pouka za svakog klijenta koji kaže "želim kao kod njih": uzori su dobri za smjer, ali konačan izgled mora biti vlastiti.

**Jedan problem, jedna stranica.** Web stranica ima vodiče, svaki odgovara na jedno konkretno pitanje koje smo i sami googlali dok smo održavali servere. To je ista lekcija kao kod svakog sadržaja: ljudi ne traže tvoj proizvod, traže rješenje svog problema.

**Dovrši, pa objavi.** Aplikacija je dugo bila "skoro gotova". Pravu kvalitetu dobila je tek kad smo je pustili svima i počeli ispravljati ono što stvarni korisnici pronađu. Prvo javno izdanje objavljeno je početkom studenog 2026, a besplatna verzija radi bez računa i bez ograničenja broja servera.

## Što to znači za tvoj projekt

1. **Najprije osmisli što se događa kad nešto pođe po zlu**, tek onda što se događa kad sve radi.
2. **Automatiku ograniči prije nego joj daš moć.**
3. **Uzori određuju smjer, ne izgled.**
4. **Sadržaj piši oko pitanja koja ljudi postavljaju**, ne oko onoga što ti želiš reći.
5. **Objavi prije nego što bude savršeno**, ali nikad prije nego što je sigurno.

Ako želiš web stranicu ili aplikaciju od tima koji svoje proizvode gradi na isti način, pogledaj [izradu web stranica](/usluge/izrada-web-stranica) ili [usluge Cenner tima](/services). Stenvakt možeš pogledati na [stenvakt.com](https://stenvakt.com), a priču o našem drugom proizvodu pročitaj u članku [Kako smo izradili ranwhat](/blog/kako-smo-izradili-ranwhat).
`,
  },
  {
    slug: 'ai-agent-na-serveru-odobri-pa-provjeri',
    title: 'AI agent na tvom serveru: odobri prije, provjeri poslije',
    seoTitle: 'AI agent na serveru: odobri prije, provjeri poslije',
    description:
      'Kako pustiti AI agenta (Claude Code, Codex, Cursor) do Linux servera bez straha: promjene idu preko odobrenja, a poslije provjeriš što je agent zaista pokrenuo.',
    excerpt:
      'Dva alata koja smo sami napravili, Stenvakt i ranwhat, pokrivaju dva trenutka rada s AI agentom na serveru: prije promjene i poslije nje.',
    keywords: [
      'AI agent server sigurnost',
      'Claude Code server',
      'održavanje servera',
      'izrada web aplikacije',
      'razvoj softvera po mjeri',
    ],
    services: ['izrada-web-stranica', 'web-developeri'],
    publishedAt: '2026-11-04',
    author: 'Cenner',
    content: `Svi koji danas održavaju server pitaju se isto: smijem li agentu dati pristup? Dok sami radimo s agentima svaki dan, na vlastitim serverima, naučili smo da odgovor nije "da" ni "ne", nego "uz dvije provjere". Obje smo pretvorili u alate: [Stenvakt](https://stenvakt.com) i [ranwhat](https://ranwhat.com). Ovo je kratka priča o tome kako rade zajedno.

## Najgori način je i najčešći

Zalijepiš SSH naredbu u razgovor i agent radi. Od tog trenutka drži tvoj ključ, tvoju ljusku i tvoj server, a jedini zapis o tome što je napravio je povijest razgovora. Ako nešto pođe po zlu, ne znaš ni što je pokrenuto ni kada.

## Prije promjene: agent predlaže, čovjek odobrava

Većina onoga što tražiš od agenta na serveru je čitanje: koji su portovi otvoreni, čekaju li ažuriranja, tko se prijavljivao. Čitanje ništa ne mijenja, pa može teći bez pitanja. Svaka promjena je drugačija. U Stenvaktu agent promjenu samo predlaže, ti vidiš naredbe koje bi se pokrenule i odobriš ih, a rizični koraci (vatrozid, SSH) imaju sigurnosnu mrežu: ako nakon promjene ne možeš ući, server se sam vraća na staro. Agent pritom nikad ne dobiva lozinke ni ključeve, jer vezu drži aplikacija na tvom računalu.

## Poslije: pročitaj što je agent stvarno napravio

Odobravanje pokriva samo ono što je prošlo kroz odobravanje. Agent koji ima i ljusku može pokrenuti naredbe mimo toga. Zato smo napravili ranwhat: čita zapise koje agenti već spremaju na tvoje računalo i izdvaja radnje koje vrijedi pogledati, poput brisanja, čitanja ključeva ili objave paketa. Radi lokalno, bez računa i bez slanja podataka. Jedna naredba, uvx ranwhat check, dovoljna je za početak.

## Rutina od pet minuta

1. Prije rada napravi sigurnosnu kopiju ili snimku servera.
2. Pusti agenta da čita i predlaže, a naredbe u svakom prijedlogu pročitaj prije odobrenja.
3. Sigurnosnu mrežu ostavi uključenu.
4. Kad sesija završi, pregledaj što je agent pokrenuo.
5. Na serveru provjeri zapis prijava ima li nepoznatih.

Detaljan vodič, s naredbama, nalazi se na [stenvakt.com](https://stenvakt.com/guides/ai-agent-on-your-server).

## Što smo iz toga naučili za tvoj projekt

Isto razmišljanje vrijedi za bilo koji sustav u koji pustiš automatiku: odluči što smije čitati, što smije mijenjati samo uz odobrenje, i kako ćeš poslije provjeriti što je napravila. Ako želiš aplikaciju ili web stranicu od tima koji svoje proizvode gradi na isti način, pogledaj [izradu web stranica](/usluge/izrada-web-stranica) ili [usluge Cenner tima](/services). Priče o samim alatima pročitaj u člancima [Kako smo izradili Stenvakt](/blog/kako-smo-izradili-stenvakt) i [Kako smo izradili ranwhat](/blog/kako-smo-izradili-ranwhat).
`,
  },
  {
    slug: 'honorarni-posao-online',
    title: 'Honorarni posao online: kad ti treba obrt, a kad ne',
    seoTitle: 'Honorarni posao online: kad ti treba obrt, a kad ne',
    description:
      'Za povremeni honorarni posao online dovoljan je ugovor o djelu, za redovne klijente treba obrt. Koji se poslovi traže i kako prepoznati prevaru?',
    excerpt:
      'Koji se honorarni poslovi online stvarno traže, kako ih naplatiti (ugovor o djelu, studentski ugovor ili obrt) i po čemu prepoznati ponudu koja je prevara.',
    keywords: [
      'honorarni posao online',
      'honorarni posao',
      'honorarni poslovi online',
      'posao od kuće',
      'honorarni posao uz stalni posao',
      'honorarni posao student',
    ],
    services: [],
    publishedAt: '2026-11-16',
    author: 'Cenner',
    content: `Oglasi za honorarni posao online obećavaju zaradu od kuće, a pola ih traži da prvo nešto platiš, instaliraš ili "samo lajkaš". Druga polovica su pravi poslovi, ali rijetko piše kako ćeš ih naplatiti i što s porezom.

Ovaj vodič razdvaja jedno od drugog: koji se honorarni poslovi online stvarno traže, kako se zakonito naplaćuju ovisno o tome tko si, i kako prepoznati prevaru prije nego što potrošiš vrijeme.

## Što je honorarni posao online?

Honorarni posao online je posao koji radiš na daljinu, za honorar umjesto plaće, a rezultat predaješ kao datoteku, poveznicu ili uslugu preko interneta. Radiš ga povremeno ili uz stalni posao, a klijent te plaća po projektu ili po satu.

Od "posla od kuće" iz oglasa razlikuje ga jedna stvar: plaćaš se za konkretan rezultat koji klijent treba, a ne za kliktanje, preprodaju ili dovođenje novih ljudi.

## Koji se honorarni poslovi online najčešće traže?

Najviše se traže poslovi koji se mogu isporučiti bez dolaska na lokaciju: web stranice, dizajn, programiranje, marketing, pisanje i prijevodi. To su ujedno i kategorije za koje klijenti na Cenneru najčešće traže izvođače:

- **Izrada web stranica**: predstavljajuće stranice za obrte i male firme, WordPress stranice, web shopovi. Pogledaj što klijenti očekuju na stranici [izrada web stranica](/usluge/izrada-web-stranica).
- **Grafički dizajn**: logo, vizualni identitet, grafike za društvene mreže i oglase ([dizajn loga](/usluge/dizajn-loga)).
- **Programiranje**: web aplikacije, integracije, automatizacije i skripte ([usluge programiranja](/usluge/programiranje)).
- **Digitalni marketing**: Google i Meta oglasi, društvene mreže, e-mail marketing ([digitalni marketing](/usluge/digitalni-marketing)).
- **Pisanje i prijevodi**: tekstovi za web stranice, objave, opisi proizvoda, prijevodi.

Koliko klijenti za koju vrstu posla obično plaćaju, s rasponima po kategorijama, složili smo u vodiču [freelance poslovi u Hrvatskoj](/blog/freelance-poslovi-hrvatska).

## Kako naplatiti honorarni posao online?

Ovisi o tome koliko često radiš i za koga: za jedan posao dovoljan je ugovor, za redovne klijente treba ti obrt ili tvrtka.

### Ako imaš stalni posao i radiš povremeno

Za jednokratan posao za firmu najjednostavniji je **ugovor o djelu** ili **autorski ugovor** (za autorska djela, npr. tekst, dizajn, fotografiju). Firma ti isplaćuje honorar i pritom obračunava porez i doprinose, pa ti ne izdaješ račun. Prije nego što kreneš, provjeri ugovor o radu: radnik bez odobrenja poslodavca ne smije za svoj račun raditi u istoj djelatnosti kojom se bavi poslodavac.

### Ako si student

Student s pravom na studentski ugovor može raditi preko studentskog centra ili servisa, uz pravila koja oni objavljuju. To je dobar put za prve poslove kod firmi, ali ne i za vlastite klijente kojima trebaš izdati račun.

### Ako ti je honorarni posao glavni izvor prihoda

Kad radiš redovno, za više klijenata ili za klijente iz inozemstva, treba ti registrirana djelatnost: najčešće **paušalni obrt**, a kad posao naraste j.d.o.o. ili d.o.o. Tada sam izdaješ račune i sam plaćaš porez i doprinose. Što početnike iznenadi kod paušala, opisali smo u vodiču [freelance u Hrvatskoj](/blog/freelance-u-hrvatskoj).

Iznose poreza, doprinosa i pragova uvijek provjeri na stranicama Porezne uprave ili kod knjigovođe, jer se mijenjaju.

## Kako pronaći prvi honorarni posao online, korak po korak?

Kreni od jedne usluge koju znaš napraviti dobro i složi je kao paket s cijenom i rokom:

1. **Odaberi jednu uslugu.** "Logo i vizitka za obrt" lakše se prodaje od "radim dizajn".
2. **Napravi dva ili tri primjera.** Ako nemaš klijentske radove, napravi projekt za sebe, prijatelja ili udrugu i pokaži ga.
3. **Odredi cijenu s porezom.** Računaj koliko ti ostaje nakon poreza, doprinosa i vremena koje ne naplaćuješ.
4. **Objavi ponudu ondje gdje klijenti već traže.** Freelance platforme, LinkedIn i lokalne firme koje trebaju baš tu uslugu.
5. **Odgovaraj isti dan.** Brz i jasan odgovor često dobije posao prije jeftinije ponude.

## Kako prepoznati prevaru s honorarnim poslom online?

Prevaru najčešće prepoznaješ po tome što ti trebaš platiti, a ne klijent. Budi oprezan kad:

- traže "ulaznu naknadu", tečaj, materijal ili opremu prije prvog posla;
- posao je lajkanje, pisanje recenzija za proizvode koje nisi koristio ili "testiranje" aplikacija za nagradu;
- netko ti nudi da novac primiš na svoj račun i proslijediš dalje;
- komunikacija odmah ide na WhatsApp ili Telegram, bez imena firme i pisanog dogovora;
- zarada je nerealno visoka za posao koji ne traži nikakvo znanje.

Pravi klijent zna što treba, pristaje na pisani dogovor o opsegu i roku i ne traži od tebe novac.

## Može li se honorarni posao online raditi preko Cennera?

Može, ako imaš registriranu djelatnost: Cenner zaradu isplaćuje samo registriranim poreznim obveznicima (obrt, paušalni obrt ili tvrtka), jer bez toga ne možeš izdati račun. Studenti i oni koji rade samo preko ugovora o djelu zato zaradu preko Cennera ne mogu podići.

Ako imaš obrt ili tvrtku, otvaranje profila je besplatno. Objaviš paket s opisom, fiksnom cijenom i rokom ili odgovaraš na projekte klijenata. Klijent plaća unaprijed, novac se drži na platformi i isplaćuje ti se kad je posao isporučen, pa ne moraš juriti uplate. Identitet se potvrđuje KYC provjerom, što klijentima daje razlog da izaberu baš tebe.

## Tražiš nekoga za honorarni posao?

Ako si firma ili obrt i trebaš nekoga za jedan posao, na [Marketplaceu](/marketplace) pregledaš gotove pakete ili objaviš projekt i usporediš ponude. Freelanceri po gradovima: [Zagreb](/freelanceri/zagreb), [Split](/freelanceri/split), [Rijeka](/freelanceri/rijeka), [Osijek](/freelanceri/osijek).
`,
    faq: [
      {
        q: 'Je li honorarni posao online legalan?',
        a: 'Jest, ako je prijavljen: preko ugovora o djelu, autorskog ugovora, studentskog ugovora ili računa vlastitog obrta ili tvrtke. Neprijavljen rad nije zakonit, a klijent ti ne može ni izdati ni platiti račun.',
      },
      {
        q: 'Trebam li obrt za honorarni posao online?',
        a: 'Za jedan povremeni posao za firmu ne: dovoljan je ugovor o djelu ili autorski ugovor. Za redovan rad za više klijenata ili za klijente iz inozemstva treba ti obrt ili tvrtka.',
      },
      {
        q: 'Mogu li raditi honorarni posao uz stalni posao?',
        a: 'Možeš, ali provjeri ugovor o radu: bez odobrenja poslodavca ne smiješ za svoj račun raditi u istoj djelatnosti kojom se bavi poslodavac.',
      },
      {
        q: 'Može li student raditi honorarni posao online?',
        a: 'Može, preko studentskog ugovora kod firme koja ga zapošljava. Za vlastite klijente kojima treba račun i za isplatu preko platformi poput Cennera treba registrirana djelatnost.',
      },
      {
        q: 'Kako prepoznati prevaru s honorarnim poslom?',
        a: 'Prevara je gotovo uvijek kad ti trebaš platiti: ulaznu naknadu, tečaj, materijal ili opremu. Pravi klijent ne traži novac od tebe i pristaje na pisani dogovor.',
      },
    ],
  },
  {
    slug: 'freelance-poslovi-hrvatska',
    title: 'Freelance poslovi u Hrvatskoj: što se traži i koliko klijenti plaćaju',
    seoTitle: 'Freelance poslovi Hrvatska: koliko klijenti plaćaju',
    description:
      'Najviše se traže web stranice, dizajn, programiranje i marketing. Evo raspona cijena za svaku vrstu posla i što koji grad najviše traži.',
    excerpt:
      'Koje freelance poslove klijenti u Hrvatskoj najčešće naručuju, koliko za njih obično plaćaju i kako doći do prvog posla, s razlikama po gradovima.',
    keywords: [
      'freelance poslovi hrvatska',
      'freelance poslovi',
      'freelancer poslovi',
      'freelance posao',
      'freelance cijene',
      'najplaćeniji freelance poslovi',
    ],
    services: ['web-developeri', 'dizajn-loga'],
    publishedAt: '2026-11-16',
    author: 'Cenner',
    content: `Otvoriš profil, staviš cijenu odokativno i onda ne znaš je li problem u cijeni, u profilu ili u tome što nudiš posao koji nitko ne traži. Najbrži izlaz je pogledati s druge strane: što klijenti u Hrvatskoj stvarno naručuju i koliko su spremni platiti.

Rasponi u ovom vodiču su oni koje Cenner objavljuje klijentima na svojim stranicama usluga, pa ih klijent vidi i prije nego što dobije tvoju ponudu.

## Koji se freelance poslovi najviše traže u Hrvatskoj?

Najviše se traže izrada web stranica, grafički dizajn, programiranje i digitalni marketing, jer ih male firme i obrti trebaju, a rijetko imaju nekoga u kući. Unutar svake kategorije klijenti najčešće traže ovo:

- **Web stranice**: predstavljajuća stranica od 5 do 8 podstranica za obrt ili malu firmu, WordPress stranica koju klijent sam uređuje, web shop, a u turizmu stranice s upitima i rezervacijama.
- **Dizajn**: logo, cijeli vizualni identitet (boje, pisma, pravila primjene) i grafike za društvene mreže.
- **Programiranje**: web aplikacije, integracije plaćanja i drugih sustava, automatizacije i održavanje postojećeg koda.
- **Marketing**: vođenje Google i Meta oglasa, društvenih mreža i e-mail kampanja, uz mjesečni honorar.

## Koliko klijenti plaćaju freelance poslove?

Klijenti u Hrvatskoj za većinu freelance poslova plaćaju fiksnu cijenu po projektu, a za programiranje i marketing često i po satu ili mjesečno. Ovo su rasponi koje Cenner objavljuje na stranicama usluga:

| Posao | Uobičajeni raspon |
| --- | --- |
| Predstavljajuća web stranica obrta ili male firme | 300 € do 800 € |
| Korporativna stranica s više podstranica i CMS-om | 800 € do 2.500 € |
| WordPress stranica s gotovom temom i prilagodbom | 250 € do 700 € |
| Jednostavan logo s par revizija | 80 € do 250 € |
| Kompletan vizualni identitet | 300 € do 1.200 € |
| Satnica iskusnog web developera ili programera | 25 € do 70 € po satu |
| Manji programerski projekt (integracija, automatizacija) | 500 € do 2.000 € |
| Vođenje marketinških kampanja (honorar, bez budžeta za oglase) | 200 € do 800 € mjesečno |

Što to znači za tebe: ako si na početku, ne moraš biti najjeftiniji, ali cijena izvan raspona traži dobar razlog u portfoliju. Ako si iskusan, gornji dio raspona opravdavaš živim radovima i ocjenama, ne opisom.

## Koji su najplaćeniji freelance poslovi?

Po rasponima iz tablice najviše se plaća programiranje: satnica ide do 70 €, a kompletne web ili mobilne aplikacije kreću od 3.000 € naviše. Slijede veće web stranice, web shopovi i cijeli vizualni identiteti. Najplaćeniji posao ipak nije onaj s najvećom satnicom, nego onaj za koji imaš dokaze: klijent plaća više kad vidi da si isti problem već riješio drugima.

## Kakvi su freelance poslovi po gradovima?

Posao se vodi online, ali klijenti iz pojedinih gradova traže različite stvari:

- **[Zagreb](/freelanceri/zagreb)**: najjači u tech sektoru (web razvoj, mobilne aplikacije), kreativnim industrijama (UX/UI, branding) i digitalnom marketingu. Mnogi zagrebački freelanceri rade i za inozemne klijente.
- **[Split](/freelanceri/split)**: puno posla vezanog uz turizam: booking stranice, marketing za hotele i privatni smještaj, višejezični SEO.
- **[Rijeka](/freelanceri/rijeka)**: jako tehničko sveučilište, pa su jaki backend razvoj, embedded sustavi i industrijski softver.
- **[Osijek](/freelanceri/osijek)**: aktivna IT zajednica i cijene koje su često konkurentnije od zagrebačkih.

## Kako doći do prvog freelance posla?

Najbrže tako da ponudiš jednu jasnu uslugu kao paket, s cijenom i rokom, ondje gdje klijenti već traže. Konkretno:

1. **Izaberi kategoriju iz popisa gore** u kojoj imaš barem dva ili tri rada koja možeš pokazati.
2. **Složi paket**: što je uključeno, rok isporuke, broj izmjena i cijena unutar raspona iz tablice.
3. **Registriraj djelatnost** prije prvog računa. Za većinu je to paušalni obrt, a što te kod njega može iznenaditi, piše u vodiču [freelance u Hrvatskoj](/blog/freelance-u-hrvatskoj).
4. **Odgovaraj na projekte** koje objavljuju klijenti, s kratkom ponudom napisanom baš za taj projekt.

Ako freelance radiš povremeno uz stalni posao, pogledaj i vodič [honorarni posao online](/blog/honorarni-posao-online).

## Kako izgledaju freelance poslovi na Cenneru?

Na Cenneru freelanceri nude gotove pakete s opisom, fiksnom cijenom i rokom isporuke i odgovaraju na projekte koje objavljuju klijenti. Otvaranje profila je besplatno, identitet se potvrđuje KYC provjerom, a klijent plaća unaprijed: novac se drži na platformi i isplaćuje ti se kad je posao isporučen.

Zaradu Cenner isplaćuje samo registriranim poreznim obveznicima (obrt, paušalni obrt ili tvrtka). Provizija je 15 % na besplatnom planu, 10 % na Pro (${P('plan-pro')}), 5 % na Ultra (${P('plan-ultra')}) i 0 % na Enterprise (${P('plan-enterprise')}). Sve je na stranici [planova i cijena](/subscription).

## Tražiš freelancera za posao?

Ako si klijent, ista tablica ti pomaže da prepoznaš realnu ponudu. Na [Marketplaceu](/marketplace) pregledaš pakete ili objaviš projekt i usporediš ponude, a kako odabrati izvođača pročitaj u vodiču [kako odabrati web developera](/blog/kako-odabrati-web-developera).
`,
    faq: [
      {
        q: 'Koji se freelance poslovi najviše traže u Hrvatskoj?',
        a: 'Izrada web stranica, grafički dizajn (logo i vizualni identitet), programiranje i digitalni marketing. Male firme i obrti ih trebaju, a rijetko imaju nekoga u kući.',
      },
      {
        q: 'Koliko se plaća izrada web stranice kao freelance posao?',
        a: 'Predstavljajuća stranica obrta ili male firme obično 300 € do 800 €, korporativna stranica s CMS-om 800 € do 2.500 €, a WordPress stranica s gotovom temom 250 € do 700 €.',
      },
      {
        q: 'Koji je najplaćeniji freelance posao?',
        a: 'Po rasponima koje Cenner objavljuje, programiranje: satnica iskusnog developera ide od 25 € do 70 €, a kompletne aplikacije kreću od 3.000 €.',
      },
      {
        q: 'Mogu li raditi freelance poslove za klijente iz inozemstva?',
        a: 'Možeš, ali trebaš registriranu djelatnost (najčešće paušalni obrt ili tvrtku) da bi izdavao račune.',
      },
      {
        q: 'Treba li mi iskustvo za prvi freelance posao?',
        a: 'Ne treba ti dugogodišnje iskustvo, ali trebaju ti dva ili tri rada koja možeš pokazati. Ako ih nemaš, napravi projekt za sebe ili udrugu.',
      },
    ],
  },
  {
    slug: 'web-stranica-za-tvrtku-obvezni-podaci',
    title: 'Web stranica za tvrtku: obvezni podaci za d.o.o. i što kupci provjeravaju',
    seoTitle: 'Web stranica za tvrtku (d.o.o.): obvezni podaci',
    description:
      'Što web stranica d.o.o.-a ili j.d.o.o.-a mora prikazati (MBS, sud, temeljni kapital, uprava), što poslovni kupci provjere prije upita i koliko izrada košta.',
    excerpt:
      'Podaci koje trgovačko društvo mora imati na web stranici, što poslovni kupac provjeri prije nego što pošalje upit i koliko košta izrada web stranice za tvrtku.',
    keywords: [
      'izrada web stranica za tvrtke',
      'izrada web stranica za poduzeća',
      'izrada web stranica za male tvrtke',
      'izrada web stranice za firmu',
      'web stranica za d.o.o.',
      'obvezni podaci na web stranici',
      'web razvoj za tvrtke',
    ],
    services: ['izrada-web-stranica', 'web-stranice-za-proizvodace'],
    publishedAt: '2026-12-18',
    author: 'Cenner',
    content: `**Kratki odgovor:** web stranica trgovačkog društva (d.o.o., j.d.o.o.) uz ponudu i kontakt mora prikazati i podatke o društvu: tvrtku i sjedište, sud i broj upisa u sudski registar (MBS), iznos temeljnog kapitala, članove uprave te banku i račun. Većina stranica ih stavlja u podnožje ili na stranicu "Impressum". Izrada takve stranice u Hrvatskoj najčešće košta između 800 € i 2.500 €.

Ostatak vodiča prolazi popis podataka, razliku prema obrtu, ono što poslovni kupci stvarno gledaju i cijene.

## Koje podatke d.o.o. mora imati na web stranici?

Zakon o trgovačkim društvima (članak 21.) propisuje podatke koje društvo navodi na poslovnom papiru i, ako je ima, na svojoj web stranici:

- **tvrtka i sjedište** društva, onako kako su upisani u registar;
- **sud kod kojeg je društvo upisano** i broj upisa (MBS);
- **iznos temeljnog kapitala** i je li uplaćen u cijelosti;
- **članovi uprave** (ime i prezime);
- **banka kod koje društvo ima račun** i broj računa (IBAN).

U praksi se uz to navodi i **OIB**, a obveznici PDV-a dodaju PDV identifikacijski broj (HR + OIB), jer ga poslovni kupci iz EU-a traže prije prve narudžbe.

Ako preko stranice nešto nudiš ili prodaješ, Zakon o elektroničkoj trgovini traži još i da kupac lako nađe **adresu e-pošte ili drugi izravan kontakt**. Web trgovina uz to treba uvjete prodaje, cijene s PDV-om, troškove dostave i obavijest o pravu na jednostrani raskid ugovora.

Ovo je pregled, a ne pravni savjet: točan popis za svoje društvo provjeri s knjigovođom ili odvjetnikom, pogotovo ako prodaješ potrošačima.

## Gdje se ti podaci stavljaju?

Najčešće u podnožje svake stranice ili na zasebnu stranicu "Impressum" ili "Podaci o društvu" na koju vodi poveznica iz podnožja. Bitno je da su napisani kao tekst, a ne kao slika: tako ih kupac može kopirati, a tražilice i AI asistenti pročitati.

Primjer retka u podnožju: *Primjer d.o.o., Ulica 1, 10000 Zagreb · Trgovački sud u Zagrebu, MBS 080000000 · OIB 00000000000 · Temeljni kapital 2.500,00 €, uplaćen u cijelosti · Uprava: Ime Prezime · IBAN HR00 0000 0000 0000 0000 0 kod Primjer banke d.d.*

## Po čemu se web stranica tvrtke razlikuje od stranice obrta?

Tehnički se ne razlikuje, razlikuje se po podacima i po tome tko je čita. Obrt navodi naziv obrta, vlasnika, sjedište i OIB i najčešće prodaje lokalnim kupcima, kojima trebaju telefon, radno vrijeme i slike radova. Što sve treba stranici obrta opisali smo u vodiču [izrada web stranice za firmu i obrt](/blog/izrada-web-stranice-za-firmu-i-obrt).

Tvrtka češće prodaje drugim tvrtkama. Takav kupac prije upita želi provjeriti s kim posluje, pa stranica mora odgovoriti na pitanja koja obrtu rijetko postavljaju.

## Što poslovni kupac provjeri prije nego što pošalje upit?

Poslovni kupac u nekoliko minuta traži pet stvari:

1. **Tko ste.** Podaci o društvu, adresa, ljudi s imenom i prezimenom, godina osnivanja.
2. **Što točno radite.** Usluge ili proizvodi opisani konkretno, s tehničkim podacima, a ne "cjelovita rješenja".
3. **Za koga ste već radili.** Reference, studije slučaja ili barem djelatnosti klijenata.
4. **Kako naručiti.** Obrazac za upit koji traži samo ono što vam treba za ponudu i jasna kontakt osoba.
5. **Možete li isporučiti.** Kapaciteti, rokovi, certifikati i jezici na kojima radite.

Proizvođačima i tvrtkama koje izvoze uz to treba katalog, specifikacije za preuzimanje i stranica na engleskom ili njemačkom. Više o tome: [web stranice za proizvođače i industriju](/usluge/web-stranice-za-proizvodace).

## Koje stranice treba imati web stranica male tvrtke?

Maloj tvrtki dovoljno je šest do osam stranica:

- **Početna**: što radite, za koga i jedan jasan poziv na upit.
- **Usluge ili proizvodi**: po jedna stranica za svaku važnu uslugu, jer se tako i traže na Googleu.
- **O nama**: tim, povijest, podaci o društvu.
- **Reference**: tri do pet primjera s opisom problema i rezultata.
- **Kontakt**: obrazac, telefon, e-pošta, adresa i karta.
- **Pravne stranice**: podaci o društvu, pravila privatnosti i obavijest o kolačićima.

Blog ili vodiči imaju smisla tek ako ih netko stvarno piše. Prazna rubrika "Novosti" s jednom objavom od prije tri godine šteti više nego da je nema.

## Koliko košta izrada web stranice za tvrtku?

| Vrsta stranice | Okvirna cijena |
|---|---|
| Predstavljajuća stranica male tvrtke (do 8 stranica) | 800 € do 2.500 € |
| Stranica s katalogom, više jezika ili obrascima po mjeri | 2.000 € do 5.000 € |
| Web shop ili web aplikacija | 2.000 € do 10.000 € i više |
| Cenner tim: jednostavna web stranica | od ${C('studio-web-stranice')} |
| Cenner tim: web stranica ili web aplikacija s više stranica i obrascima | od ${C('studio-web-aplikacija')} |

Na cijenu najviše utječu broj stranica, broj jezika, tko piše tekstove i treba li povezivanje s drugim sustavima (CRM, skladište, rezervacije). Uz izradu računaj domenu i hosting te, ako ga želiš, održavanje.

## Što provjeriti u ponudi prije potpisa?

- **Vlasništvo.** Domena i hosting glase na tvrtku, a ne na izvođača, i dobivaš sve pristupne podatke.
- **Opseg.** Popis stranica, broj krugova izmjena i što se smatra dodatnim poslom.
- **Sadržaj.** Tko piše tekstove i tko osigurava fotografije.
- **Rok i plaćanje.** Faze s datumima i plaćanje po fazama.
- **Nakon objave.** Tko radi nadogradnje i sigurnosne kopije i koliko to košta mjesečno.

Deset pitanja koja vrijedi postaviti izvođaču složili smo u vodiču [kako odabrati web developera](/blog/kako-odabrati-web-developera).

## Kako naručiti izradu preko Cennera?

Na [Marketplaceu](/marketplace) pregledaš pakete freelancera s fiksnom cijenom ili objaviš projekt i usporediš ponude. Plaćaš pri narudžbi, a freelancer dobiva novac tek kad prihvatiš isporuku. Ako želiš da cijeli posao vodi jedan tim, pogledaj [usluge Cenner tima](/services) ili stranicu [izrada web stranica](/usluge/izrada-web-stranica).
`,
    faq: [
      {
        q: 'Mora li d.o.o. imati web stranicu?',
        a: 'Ne mora. Ali ako je ima, na njoj mora navesti propisane podatke o društvu: tvrtku, sjedište, sud i broj upisa u registar, temeljni kapital, članove uprave te banku i račun.',
      },
      {
        q: 'Vrijede li ista pravila za j.d.o.o.?',
        a: 'Da. J.d.o.o. je trgovačko društvo, pa navodi iste podatke kao d.o.o., uključujući iznos temeljnog kapitala.',
      },
      {
        q: 'Mora li obrt na web stranici imati iste podatke kao d.o.o.?',
        a: 'Ne. Obrt nema temeljni kapital ni upravu. Navodi naziv obrta, ime vlasnika, sjedište i OIB, a ako nešto prodaje preko stranice i izravan kontakt.',
      },
      {
        q: 'Je li dovoljno podatke o društvu staviti na stranicu Kontakt?',
        a: 'Dovoljno je da su na stranici i da ih je lako naći. Najsigurnije je staviti ih u podnožje ili na stranicu Impressum na koju podnožje vodi sa svake stranice.',
      },
      {
        q: 'Koliko traje izrada web stranice za tvrtku?',
        a: 'Predstavljajuća stranica male tvrtke obično je gotova za tri do šest tjedana. Najčešće se čeka na tekstove i fotografije, pa ih vrijedi pripremiti prije početka.',
      },
    ],
  },
  {
    slug: 'izrada-web-stranica-po-mjeri',
    title: 'Izrada web stranica po mjeri ili gotov predložak: što se kad isplati',
    seoTitle: 'Izrada web stranica po mjeri: kad se isplati?',
    description:
      'Izrada web stranice po mjeri isplati se kad predložak ne može ono što posao traži: rezervacije, kalkulator, povezivanje sa sustavima. Cijene i kako odlučiti.',
    excerpt:
      'Što znači web stranica po mjeri, kad je gotov predložak sasvim dovoljan, koliko koja opcija košta i šest pitanja koja odluku čine jednostavnom.',
    keywords: [
      'izrada web stranica po mjeri',
      'izrada naprednih web stranica po mjeri',
      'web stranica po mjeri',
      'profesionalna izrada web stranica',
      'profesionalna izrada web stranice',
      'web dizajn po mjeri',
      'napredne web stranice',
    ],
    services: ['izrada-web-stranica', 'programiranje', 'wordpress-izrada'],
    publishedAt: '2026-12-18',
    author: 'Cenner',
    content: `**Kratki odgovor:** web stranica po mjeri isplati se kad stranica mora raditi nešto što gotov predložak ne zna (rezervacije, izračun cijene, povezivanje s tvojim sustavima) ili kad je izgled dio onoga što prodaješ. Za predstavljanje obrta ili male tvrtke dobro složen predložak obično je dovoljan i košta nekoliko puta manje.

| Opcija | Okvirna cijena | Rok |
|---|---|---|
| Gotov predložak (WordPress tema) prilagođen tvom sadržaju | 300 € do 800 € | 1 do 3 tjedna |
| Dizajn po mjeri na WordPressu ili sličnom sustavu | 1.500 € do 4.000 € | 4 do 8 tjedana |
| Napredna web stranica po mjeri s vlastitim funkcijama | 3.000 € do 10.000 € i više | 2 do 4 mjeseca |
| Cenner tim: WordPress stranica | od ${C('studio-wordpress')} | |
| Cenner tim: web stranica s dizajnom po mjeri | od ${C('studio-web-dizajn')} | |

## Što znači izrada web stranice po mjeri?

"Po mjeri" se koristi za dvije različite stvari, i ponude se zato teško uspoređuju:

- **Dizajn po mjeri.** Izgled se crta za tebe, od rasporeda do tipografije, umjesto da se uzme gotova tema. Ispod i dalje može biti WordPress.
- **Razvoj po mjeri.** Programiraju se funkcije kojih u gotovim dodacima nema: konfigurator proizvoda, izračun cijene, korisnički portal, povezivanje sa skladištem ili računovodstvom.

Kad tražiš ponudu, pitaj na koje se od toga dvoje odnosi. "Stranica po mjeri" za 600 € gotovo je uvijek predložak s tvojim bojama.

## Kad je gotov predložak sasvim dovoljan?

Predložak je dovoljan kad stranica služi tome da te ljudi nađu, vide što radiš i jave ti se. To vrijedi za većinu obrta, ordinacija, ureda i malih tvrtki:

- imaš do desetak stranica sa standardnim sadržajem (usluge, o nama, reference, kontakt);
- ne trebaš ništa osim obrasca za upit, karte i galerije;
- važnije ti je da stranica bude gotova za dva tjedna nego da izgleda drukčije od svih.

Dobar predložak s pravim fotografijama i jasnim tekstom izgleda bolje od loše izvedenog dizajna po mjeri. Što takvoj stranici treba, opisali smo u vodiču [izrada web stranice za firmu i obrt](/blog/izrada-web-stranice-za-firmu-i-obrt).

## Kad se isplati izrada napredne web stranice po mjeri?

Isplati se kad barem jedno od ovoga vrijedi:

- **Stranica obavlja posao umjesto tebe.** Rezervacije termina s plaćanjem, izračun cijene prema unosu kupca, ponuda koja se sama sastavi, praćenje narudžbe.
- **Mora razgovarati s drugim sustavima.** Skladište, računovodstvo, fiskalizacija, CRM ili sustav za rezervacije koji već koristiš.
- **Sadržaja je puno i ima strukturu.** Katalog s tisućama artikala, nekretnine s filtrima, više jezika i tržišta.
- **Izgled je dio proizvoda.** Dizajnerski studio, arhitekt, hotel ili brend kojem predložak "kao kod svih" ruši dojam.
- **Brzina i sigurnost su kritične.** Stranice s velikim prometom ili osjetljivim podacima, gdje hrpa dodataka postaje rizik.

Ako nijedno ne vrijedi, razvoj po mjeri najčešće je skup način da dobiješ ono što predložak već ima.

## Koliko košta web stranica po mjeri i od čega se cijena sastoji?

Cijenu ne određuje broj stranica nego broj stvari koje treba osmisliti i isprogramirati:

- **Dizajn**: koliko se jedinstvenih rasporeda crta (početna, usluga, katalog, članak) i za koliko veličina ekrana.
- **Funkcije**: svaka funkcija koje nema u gotovim dodacima računa se u danima rada.
- **Povezivanja**: svaki vanjski sustav znači dogovor s trećom stranom, testiranje i održavanje.
- **Sadržaj i jezici**: unos kataloga, prijevodi, selidba sa stare stranice.
- **Održavanje**: kod po mjeri netko mora i održavati. Pitaj koliko to košta mjesečno prije nego što potpišeš.

Za usporedbu, na Cenneru održavanje web stranice počinje od ${C('studio-odrzavanje')}.

## Šest pitanja koja odluku čine jednostavnom

1. Što stranica mora moći, a predložak s dodacima ne može? Ako ne znaš nabrojati, ne trebaš razvoj po mjeri.
2. Koliko bi te ručni posao koštao godišnje ako tu funkciju ne napraviš?
3. Hoće li se ponuda ili način rada promijeniti u sljedećih godinu dana?
4. Tko će unositi sadržaj i može li to raditi bez developera?
5. Čiji je kod i može li stranicu preuzeti netko drugi ako se raziđeš s izvođačem?
6. Postoji li jeftiniji prvi korak: predložak sada, a funkcija po mjeri kad se pokaže da je trebaš?

## Može li se krenuti s predloškom pa kasnije prijeći na izradu po mjeri?

Može, i često je to najrazumniji put. Stranica na predlošku pokaže što kupci stvarno traže i koje ih stranice dovode do upita, pa kasnije plaćaš razvoj samo za ono što se pokazalo potrebnim. Uvjet je da od početka imaš svoju domenu, svoj hosting i pristup svemu, tako da selidba ne ovisi o prvom izvođaču.

## Kako naručiti izradu po mjeri?

Napiši kratak opis: što stranica mora moći, tri primjera stranica koje ti se sviđaju i okvirni budžet. S tim na [Marketplaceu](/marketplace) objaviš projekt i usporediš ponude freelancera ili zatražiš ponudu od [Cenner tima](/services). Developere koji rade funkcije po mjeri naći ćeš i na stranici [usluge programiranja](/usluge/programiranje), a prije odluke pročitaj [kako odabrati web developera](/blog/kako-odabrati-web-developera).
`,
    faq: [
      {
        q: 'Je li WordPress stranica "po mjeri"?',
        a: 'Može biti. WordPress s kupljenom temom je predložak, a WordPress s temom nacrtanom i isprogramiranom za tebe je dizajn po mjeri. Pitaj izvođača koje od toga nudi.',
      },
      {
        q: 'Koliko košta izrada web stranice po mjeri?',
        a: 'Dizajn po mjeri najčešće košta između 1.500 € i 4.000 €, a napredna stranica s vlastitim funkcijama od 3.000 € do 10.000 € i više, ovisno o funkcijama i povezivanjima.',
      },
      {
        q: 'Koliko traje izrada web stranice po mjeri?',
        a: 'Dizajn po mjeri obično traje četiri do osam tjedana, a napredna stranica s vlastitim funkcijama dva do četiri mjeseca. Predložak se može složiti za jedan do tri tjedna.',
      },
      {
        q: 'Je li stranica po mjeri bolja za SEO?',
        a: 'Ne sama po sebi. Za SEO su važni brzina, struktura i sadržaj, a to se može postići i s predloškom. Stranica po mjeri pomaže kad predložak s puno dodataka postane spor.',
      },
      {
        q: 'Tko je vlasnik koda web stranice po mjeri?',
        a: 'Ovisi o ugovoru, pa to dogovori pisano prije početka: da po plaćanju dobivaš izvorni kod, pristupe i pravo da stranicu dalje razvija netko drugi.',
      },
    ],
  },
  {
    slug: 'fina-certifikat-za-fiskalizaciju-nase-iskustvo',
    title: 'Fina certifikat za fiskalizaciju: sedam tjedana, jedan potpis i što bismo napravili drugačije',
    seoTitle: 'Fina certifikat za fiskalizaciju: naše iskustvo',
    description:
      'Kako je paušalni obrt koji prodaje online došao do Fina certifikata za fiskalizaciju: što nas je usporilo, koliko je koštalo i kojim redom to napraviti brže.',
    excerpt:
      'Softver za fiskalizaciju bio je gotov u jednom danu. Papiri su trajali sedam tjedana. Evo gdje smo zapeli s Finom i Poreznom i kojim redom bismo to danas napravili.',
    keywords: [
      'fina certifikat za fiskalizaciju',
      'aplikacijski certifikat fina',
      'fiskalizacija paušalni obrt',
      'fiskalizacija online prodaja',
      'prijava poslovnog prostora eporezna',
      'fiskalizacija 2.0 obrt',
    ],
    services: ['freelance-platforma-pausalni-obrt', 'programiranje'],
    publishedAt: '2026-12-18',
    author: 'Cenner',
    content: `**Kratki odgovor:** aplikacijski certifikat za fiskalizaciju kod Fine može se dobiti za nekoliko dana, ali samo ako zahtjev i ugovor predaš potpisane kako Fina traži. Nama je od prve odluke do rada na pravom sustavu Porezne prošlo sedam tjedana. Softver je bio gotov prvi dan. Ostalo su bili papiri, čekanje odgovora i jedan potpis koji je nedostajao.

Ovo je naše iskustvo iz jeseni 2026, a ne porezni savjet. Pravila se mijenjaju, pa svoj slučaj provjeri s knjigovođom ili Poreznom upravom.

## Što smo zapravo htjeli napraviti?

Cenner vodi paušalni obrt izvan sustava PDV-a. Uz platformu radimo i vlastite proizvode koji se prodaju online, karticom. Od 1. siječnja 2026. fiskaliziraju se i računi građanima koji nisu plaćeni gotovinom, pa tako i kartična plaćanja na webu i uplate na račun. Za prodaju u kojoj je obrt prodavatelj to znači: svaki račun mora dobiti JIR od Porezne.

Htjeli smo jedno rješenje za sve naše proizvode, a ne pretplatu na tuđi program za svaki posebno. Zato smo napravili vlastiti mali servis koji prima podatke o prodaji, potpisuje račun, šalje ga Poreznoj i kupcu daje stranicu s računom i QR kodom.

Taj dio bio je gotov u jednom danu. Onda je došao dio koji se ne može isprogramirati.

## Što sve treba prije prvog fiskaliziranog računa?

Poreznoj smo poslali pitanja krajem listopada. Odgovor je stigao 10. prosinca, a popis je bio jasan:

1. **Aplikacijski certifikat za fiskalizaciju**, od Fine ili Certilije.
2. **Potpisan interni akt**: kako se računi numeriraju, koji su poslovni prostori i naplatni uređaji i koliki je blagajnički maksimum.
3. **Poslovni prostor prijavljen u ePoreznoj**, s oznakom koju si sam odabrao.
4. **Obavijest o obvezi izdavanja računa** istaknuta tamo gdje prodaješ.
5. **Točna napomena o PDV-u na računu.** Za obrt izvan PDV-a to je oslobođenje prema članku 90. stavku 1. Zakona o PDV-u. Mi smo u nacrtu imali stavak 2, i to bismo izdavali da nismo pitali.

Ništa od toga nije teško. Problem je što jedno čeka drugo, a mi smo krenuli od kraja.

## Gdje smo izgubili vrijeme?

### Čekali smo odgovor prije nego što smo išta pokrenuli

Mjesec dana nismo imali odgovor Porezne, pa smo certifikat stavili na čekanje. To je bila pogreška: certifikat treba u svakom slučaju, a odgovor ga nije mijenjao. Mogli smo ga imati u studenom.

### Uplatili smo naknadu i mislili da je to to

Uplata naknade nije zahtjev. Fina traži ispunjen zahtjev za certifikat i ugovor, uz dokaz o uplati i presliku osobne iskaznice. U zahtjevu se lako previdi nekoliko polja: vrsta i broj osobnog dokumenta, broj mobitela na koji stiže aktivacijski kod i lozinka za opoziv certifikata, koju smišljaš sam i trebaš je sačuvati.

Nama je naknada u prosincu 2026. bila 49,78 €, a registracija u Fininom sustavu naplaćuje se posebno, naknadno. Aktualne iznose provjeri u Fininom cjeniku.

### Predali smo dokumente online, bez potpisa

Zahtjev smo predali preko Finina online sustava u subotu navečer. U ponedjeljak je vraćen sa statusom "Nepotpun ili greška". Razlog: dokumenti nisu bili potpisani.

Online predaja traži **kvalificirani elektronički potpis** na oba dokumenta. To znači potpis certifikatom s osobne iskaznice (eOI), Certilije ili Fine. Prijava u e-Građane preko banke nije potpis i ne može ga zamijeniti. Mi taj potpis nismo imali.

Druga je mogućnost poslovnica: zahtjev u jednom primjerku, ugovor u dva, osobna iskaznica s preslikom obje strane i dokaz o uplati, sve potpisano rukom. To smo na kraju i napravili. Certifikat je bio izdan nekoliko dana kasnije: poveznica za preuzimanje stigla je e-poštom, a kod za preuzimanje SMS-om.

### Prijava poslovnog prostora nije se htjela otvoriti

U ePoreznoj se obrazac za prijavu poslovnog prostora u dva preglednika samo osvježavao i vraćao na početak. U trećem se otvorio odmah. Najvjerojatniji je uzrok blokiran novi prozor, ali to nismo dokazali. Ako ti se dogodi isto, prvo probaj drugi preglednik, a za tehničke probleme postoji adresa fiskalizacija.help@apis-it.hr.

Dvije stvari u samom obrascu vrijedi znati unaprijed. Datum otvaranja prostora ne može biti u prošlosti, a u budućnosti najviše 45 dana. Oznaku prostora odabireš sam, kratka je i pojavljuje se u broju svakog računa, pa je odaberi tako da ti za godinu dana još ima smisla.

### Produkcijski certifikat ne radi na testnom sustavu

Porezna ima testnu okolinu, ali ona prihvaća samo demo certifikate. Mi smo demo certifikat preskočili da uštedimo vrijeme, pa pravi potpis nismo mogli isprobati prije prelaska na produkciju. Tko piše vlastiti softver, neka zatraži i demo certifikat. Tko koristi gotov program, to ga se ne tiče.

Još jedna tehnička sitnica za programere: poslužitelj Porezne koristi Finin certifikat koji javne platforme ne poznaju, pa veza s nekih hosting usluga neće proći dok Finin korijenski certifikat ne dodaš sam.

## Što smo radili dok certifikata nije bilo?

Prodaju nismo zaustavili, ali je obrt prestao biti prodavatelj pretplata. Naplatu smo prebacili na model u kojem pružatelj plaćanja prodaje kao trgovac (engleski: merchant of record). On kupcu izdaje račun i obračunava porez, a nama isplaćuje ostatak.

To ima cijenu: veću proviziju i stranicu za plaćanje koja izgleda kao njihova, a ne naša. Ali je čisto. Lošija bi mogućnost bila prodavati kao obrt i izdavati račune bez JIR-a "dok se ne riješi".

Tražili smo i uslugu koja bi fiskalizirala umjesto nas, bez našeg certifikata. Nismo je našli: svaki program koji smo pogledali treba certifikat prodavatelja.

## Kojim bismo redom to napravili danas?

1. **Odmah zatraži certifikat.** Ne čekaj odgovore na ostala pitanja. Ako nemaš kvalificirani elektronički potpis, idi ravno u poslovnicu s ispisanim i potpisanim papirima.
2. **Isti dan pošalji pitanja Poreznoj**, pisano, da imaš odgovor na koji se možeš pozvati. Pitaj konkretno: napomena o PDV-u, što se fiskalizira, što ne.
3. **Dok čekaš, napiši interni akt.** Numeriranje, oznake prostora i uređaja, blagajnički maksimum. Potpiši ga prije prvog računa.
4. **Prijavi poslovni prostor** kad znaš datum od kojeg stvarno izdaješ račune.
5. **Stavi obavijest o obvezi izdavanja računa** na stranicu na kojoj prodaješ.
6. **Tek tada prebaci prodaju na obrt** i izdaj prvi račun na mali iznos, da vidiš da je JIR stigao.
7. **Imaj plan za dan kad sustav ne radi.** Naš je plan tada pauzirati naplatu, umjesto da izdajemo račune koje ne možemo fiskalizirati.

Tim redom cijeli posao stane u dva do tri tjedna, a većina toga je čekanje.

## Gdje smo sada?

Certifikat je učitan, interni akt potpisan, a prvi poslovni prostor prijavljen. Servis je od 17. prosinca 2026. spojen na pravi sustav Porezne. Web stranice prelaze na njega tek kad prijavimo i prostor za online prodaju; do tada pretplate i dalje prodaje pružatelj plaćanja.

Jedna stvar za sljedeću godinu: prema objavama Porezne, obrti izvan PDV-a od 1. siječnja 2027. moraju i tvrtkama izdavati eRačune. Za to postoji besplatna Poreznina aplikacija MIKROeRAČUN, za koju certifikat ne treba. Provjeri to prije Nove godine, a ne poslije.

Ako prodaješ usluge preko weba i treba ti naplata, računi ili vlastita aplikacija složena tako da ovo radi od prvog dana, pogledaj [programiranje i izradu web aplikacija](/usluge/programiranje) ili [usluge Cenner tima](/services). Ako tek otvaraš obrt, kreni od vodiča [freelance platforma za paušalni obrt](/usluge/freelance-platforma-pausalni-obrt).
`,
    faq: [
      {
        q: 'Koliko košta Fina certifikat za fiskalizaciju?',
        a: 'Nama je u prosincu 2026. naknada za aplikacijski certifikat bila 49,78 €, uz registraciju u Fininom sustavu koja se naplaćuje posebno. Iznosi se mijenjaju, pa provjeri aktualni cjenik na Fininim stranicama. Certifikat koji smo dobili vrijedi pet godina.',
      },
      {
        q: 'Koliko se čeka Fina certifikat?',
        a: 'Kad su zahtjev i ugovor ispravno potpisani i predani, nama je certifikat bio izdan za nekoliko dana. Vrijeme se gubi prije toga: na nepotpunom zahtjevu, potpisu koji nedostaje ili čekanju na vlastitu odluku.',
      },
      {
        q: 'Mogu li zahtjev za Fina certifikat predati online?',
        a: 'Možeš, ali oba dokumenta moraju imati kvalificirani elektronički potpis, na primjer certifikatom s osobne iskaznice ili Certilije. Prijava preko banke nije potpis. Bez njega je brže otići u poslovnicu s potpisanim papirima.',
      },
      {
        q: 'Mora li paušalni obrt fiskalizirati online prodaju?',
        a: 'Od 1. siječnja 2026. fiskaliziraju se i računi građanima plaćeni karticom ili uplatom na račun, a ne samo gotovina. Iznimke postoje, pa svoj slučaj provjeri s knjigovođom ili Poreznom upravom.',
      },
      {
        q: 'Može li netko drugi fiskalizirati račune umjesto mene, bez mog certifikata?',
        a: 'Mi takvu uslugu nismo našli: programi za izdavanje računa trebaju certifikat prodavatelja. Druga je stvar prodaja preko pružatelja plaćanja koji sam nastupa kao trgovac. Tada račun kupcu izdaje on, a ne ti.',
      },
    ],
  },
  {
    slug: 'lazna-stranica-hrvatske-autoceste-cestarina',
    title: 'Neplaćena cestarina 0,80 €: kako radi lažna stranica Hrvatskih autocesta',
    seoTitle: 'Neplaćena cestarina 0,80 €: lažna stranica HAC-a',
    description:
      'Stigla ti je poruka o neplaćenoj cestarini? Pregledali smo lažnu stranicu Hrvatskih autocesta: što traži, kako je prepoznati i što napraviti ako si upisao karticu.',
    excerpt:
      'Upisali smo izmišljenu registraciju i svejedno dobili dug od 0,80 €. Evo kako prijevara radi, po čemu se prepoznaje i što napraviti ako si već upisao karticu.',
    keywords: [
      'neplaćena cestarina poruka',
      'nepodmirena cestarina sms',
      'hrvatske autoceste lažna poruka',
      'hac prijevara sms',
      'lažna stranica hrvatske autoceste',
      'phishing cestarina',
      'upisao sam karticu na lažnoj stranici',
    ],
    services: [],
    publishedAt: '2026-12-23',
    author: 'Cenner',
    content: `**Kratki odgovor:** stranica **hrvatske-autoceste[.]com** je lažna i služi za krađu podataka s bankovnih kartica. Prava stranica Hrvatskih autocesta je [hac.hr](https://www.hac.hr/hr). Ako si na lažnoj upisao podatke s kartice, odmah nazovi banku i blokiraj karticu, pa tek onda čitaj dalje.

Poznanik je 23. prosinca 2026. dobio SMS o nepodmirenoj cestarini, s poveznicom na tu stranicu. Pregledali smo je isti dan i prošli kroz nju s izmišljenim podacima, do obrasca za karticu. U njega nismo upisali ništa.

Hrvatske autoceste s ovim nemaju veze. Netko koristi njihovo ime.

## Što piše u lažnoj poruci?

Poruka tvrdi da za tvoje vozilo postoji nepodmirena cestarina i šalje te na "službeni kanal", koji to nije:

> Utvrđeno je postojanje nepodmirene cestarine vezane uz vaše vozilo. Provjerite status i podmirite eventualni dug putem službenih kanala. Pogledajte ovdje: hrvatske-autoceste[.]com

![Snimka SMS-a o nepodmirenoj cestarini s poveznicom na lažnu stranicu, označena natpisom LAŽNA PORUKA](/blog/lazna-hac-poruka.webp)

Napisana je pristojno i bez pravopisnih grešaka, pa savjet "traži loš hrvatski" ovdje ne pomaže. Više govori ono čega nema: registracije, iznosa, datuma i mjesta prolaska. Takva poruka može otići bilo kome, i onome tko nema auto.

## Kako izgleda lažna stranica?

Stranica te vodi kroz tri koraka, a stvarne podatke o cestarini nema ni u jednom.

![Tri zaslona lažne stranice, označena natpisom LAŽNA STRANICA: prijava e-mailom i registracijom, dug od 0,80 € i obrazac za podatke s kartice](/blog/lazna-hac-stranica.webp)

1. **Lažna prijava.** Stranica traži e-mail i registraciju vozila. Lozinku ne traži, iako ispod piše "Zaboravljena lozinka?".
2. **Izmišljeni dug.** Upisali smo registraciju koja ne postoji i svejedno dobili "neplaćenu cestarinu" od 0,80 € s brojem računa.
3. **Obrazac za karticu.** Gumb za plaćanje vodi na obrazac koji traži broj kartice, ime, datum isteka i CVV. Internet bankarstvo je prikazano, ali se ne može odabrati.

## Zašto samo 0,80 €?

Zato što zbog osamdeset centi malo tko provjerava. To je naša pretpostavka, ali iznos ionako nije bitan: tko upiše broj kartice, datum isteka i CVV, prevarantima je dao podatke kojima mogu pokušati naplatiti puno više.

## Po čemu se vidi da je stranica lažna?

Izgled ti neće pomoći, jer se boje, logotip i lokot u pregledniku lako kopiraju ili dobiju besplatno. Ovo su stvari koje su nju odale:

- **Adresa.** Hrvatske autoceste su na hac.hr. Domena s punim imenom tvrtke, crticom i nastavkom .com zvuči uvjerljivo, ali registrirati je može bilo tko.
- **Starost domene.** Registrirana je 14. prosinca 2026., devet dana prije našeg pregleda. Domena hac.hr registrirana je 2011.
- **Mrtve poveznice.** Izbornik, "Registrirajte se", "Pomoć" i "Privatnost" ne vode nikamo. Radi samo put do kartice.
- **Prihvaća bilo što.** Prava usluga ne bi pronašla dug za registraciju koja ne postoji.
- **Sitna slova.** U podnožju stranice s dugom i obrasca za karticu piše "Demonstracijski prikaz".
- **Poslužitelj.** Stranica je smještena kod pružatelja u Moldaviji.

U kodu smo našli još nešto: čim se stranica otvori, IP adresa posjetitelja i naziv njegova internetskog pružatelja šalju se u Telegram razgovor. Zato takve stranice nemoj otvarati ni iz znatiželje.

## Kako sam provjeriti sumnjivu poruku?

Ne otvaraj poveznicu iz poruke, nego do usluge dođi sam. To vrijedi za cestarinu, paket, banku i poreznu.

1. **Upiši adresu ručno** ili otvori službenu aplikaciju i ondje provjeri duguješ li što.
2. **Pročitaj domenu zdesna.** Bitno je što stoji neposredno prije zadnjeg nastavka: u *hac.nesto-drugo.com* vlasnik je *nesto-drugo.com*, a ne HAC.
3. **Provjeri starost domene.** Upiši je u bilo koji WHOIS servis i pogledaj datum registracije. Stara domena nije dokaz poštenja, ali domena od prije tjedan dana koja traži karticu gotovo je sigurno prijevara.
4. **Nazovi.** Broj uzmi sa službene stranice, ne iz poruke.

## Što napraviti ako si već kliknuo?

Ovisi o tome dokle si došao.

**Samo si otvorio stranicu.** Prevaranti su vidjeli tvoju IP adresu. Rizik je malen: zatvori stranicu i blokiraj pošiljatelja.

**Upisao si e-mail i registraciju.** Očekuj nove poruke, možda i uvjerljivije, jer sad znaju kojim se autom voziš.

**Upisao si podatke s kartice.** Ovim redom:

1. Nazovi banku na broj s poleđine kartice i blokiraj karticu.
2. Ne odobravaj zahtjeve u bankarskoj aplikaciji koje nisi sam pokrenuo i nikome ne govori kodove iz SMS-a.
3. Pregledaj promet i ospori naplate koje nisu tvoje.
4. Prijavi slučaj policiji.

Prije brisanja poruke napravi snimku zaslona na kojoj se vide pošiljatelj i poveznica. Trebat će ti za prijavu.

## Gdje prijaviti lažnu stranicu?

- **Nacionalni CERT**: incident@cert.hr, uz adresu stranice i snimku poruke. Upute su na [gov.hr](https://www.gov.hr/hr/racunalno-sigurnosni-incidenti/2567).
- **Policija**: policija@mup.hr ili najbliža postaja, pogotovo ako je nastala šteta.
- **Google**: [obrazac za prijavu phishinga](https://safebrowsing.google.com/safebrowsing/report_phish/), kako bi preglednici počeli upozoravati posjetitelje.

Ovu smo stranicu 23. prosinca prijavili CERT-u i registraru preko kojeg je domena kupljena. Dok je ne ugase, može i dalje raditi, a slična se može pojaviti na drugoj adresi.

**Ako si dobio istu poruku, savjetujemo da je prijaviš i ti**, čak i ako nisi ništa upisao.

**Cenner te nikad neće tražiti podatke s kartice, lozinku ili kod iz SMS-a porukom, e-poštom ili telefonom.** Karticu upisuješ samo kad sam pokreneš plaćanje na cenner.hr, a naplatu obrađuje Stripe. Ako dobiješ poruku u naše ime koja traži nešto drugo, nije od nas.

## Ako imaš firmu: može li netko ovako kopirati tebe?

Može. Ne možeš spriječiti da netko registrira sličnu domenu, ali kupcima možeš olakšati provjeru: koristi jednu domenu svugdje, istu i za e-mail, i na stranici jasno navedi podatke o tvrtki. Što točno treba pisati, popisali smo u vodiču [web stranica za tvrtku: obvezni podaci](/blog/web-stranica-za-tvrtku-obvezni-podaci).

Ovaj članak pošalji nekome tko bi osamdeset centi platio bez razmišljanja.
`,
    faq: [
      {
        q: 'Je li hrvatske-autoceste[.]com službena stranica?',
        a: 'Nije. Službena stranica Hrvatskih autocesta je hac.hr. Domena hrvatske-autoceste[.]com registrirana je 14. prosinca 2026. i na njoj je stranica koja krade podatke s kartica.',
      },
      {
        q: 'Dobio sam poruku o neplaćenoj cestarini. Je li stvarna?',
        a: 'Ako vodi na hrvatske-autoceste[.]com, lažna je. Za druge poruke to ne možeš znati iz samog teksta, zato ne otvaraj poveznicu. Upiši hac.hr ručno i provjeri tamo ili nazovi broj sa službene stranice.',
      },
      {
        q: 'Upisao sam karticu na lažnoj stranici. Što sad?',
        a: 'Odmah nazovi banku i blokiraj karticu, i ako još nema sumnjivih naplata. Ne odobravaj zahtjeve u aplikaciji i ne govori kodove iz SMS-a. Zatim prijavi slučaj policiji.',
      },
      {
        q: 'Znači li lokot u pregledniku da je stranica sigurna?',
        a: 'Ne. Lokot znači samo da je veza šifrirana. I ova je lažna stranica imala valjan certifikat, koji se može dobiti besplatno.',
      },
    ],
  },
];

// Posts with a `faq` get it appended to their text as a "Česta pitanja" section, so every
// renderer (prerender, pages/BlogPost.tsx, the .md twins) shows it; `faqJsonLd` gives the
// matching FAQPage JSON-LD.
const stripMd = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
for (const p of BLOG_POSTS) {
  if (p.faq?.length) {
    p.content = `${p.content.trimEnd()}\n\n## Česta pitanja\n\n${p.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}\n`;
  }
}
export const faqJsonLd = (post) =>
  post?.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: stripMd(f.a) },
        })),
      }
    : null;

/** Pinned posts first (1 is the very first), then newest first, as the blog index lists them. */
export const sortedBlogPosts = () =>
  [...BLOG_POSTS].sort(
    (a, b) =>
      (a.pinned || 99) - (b.pinned || 99) ||
      (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0),
  );

export const findBlogPost = (slug) => BLOG_POSTS.find((p) => p.slug === slug) || null;
