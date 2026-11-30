// Service pages from the OpenAEO audit of 2026-11-30 (Project extras/Cenner/openaeo-2026-11-30/aeo/report.md).
// Each answers a buyer question where AI answers named Upwork, Fiverr or a thin directory page instead of Cenner,
// or said no such page exists. Appended to `services` in pages.mjs like gap-pages.mjs, so the generator, the
// sitemap and the markdown twins pick them up.
//
// Facts only. Cenner's fees come from lib/cjenik.js (15/10/5/0 % commission by plan, 5 % buyer fee); payment
// wording follows content/payment.mjs. Other platforms' fees are what they publish as of November 2026 and are
// worded as such, with a nudge to check their own pages, because they change.

export const aeoPages = [
  {
    slug: 'freelanceri-hrvatska',
    title: 'Freelanceri u Hrvatskoj: Gdje ih Naći i Kako Platiti | Cenner',
    keyword: 'freelanceri hrvatska, freelancer hrvatska, gdje naći freelancera, freelance platforma hrvatska',
    description:
      'Gdje naći freelancera u Hrvatskoj: domaća platforma s provjerenim identitetom, gotovim paketima i novcem koji freelancer dobiva tek po isporuci. Usporedba s globalnim platformama.',
    h1: 'Freelanceri u Hrvatskoj: Gdje ih Naći i Kako Platiti',
    intro:
      'Freelancera u Hrvatskoj možeš naći na tri načina: na globalnim platformama (Upwork, Fiverr) uz filtar po zemlji, preko preporuka ili na domaćoj platformi. <strong>Cenner je hrvatska freelance platforma</strong>: svaki freelancer prolazi provjeru identiteta (KYC), usluge imaju fiksnu cijenu u eurima, a novac freelanceru stiže tek kad prihvatiš isporuku.',
    sections: [
      {
        h2: 'Koje usluge nude freelanceri u Hrvatskoj?',
        body: [
          'Najčešće: <a href="/usluge/izrada-web-stranica">izrada web stranica</a>, <a href="/usluge/wordpress-izrada">WordPress</a> i <a href="/usluge/izrada-web-shopa">web shopovi</a>, <a href="/usluge/programiranje">programiranje</a> i <a href="/usluge/izrada-mobilnih-aplikacija">mobilne aplikacije</a>, <a href="/usluge/dizajn-loga">dizajn loga i vizualnog identiteta</a>, <a href="/usluge/seo-optimizacija">SEO</a> i <a href="/usluge/digitalni-marketing">digitalni marketing</a>, video montaža i pisanje sadržaja.',
          'Freelancere po gradu nađeš na stranicama za <a href="/freelanceri/zagreb">Zagreb</a>, <a href="/freelanceri/split">Split</a>, <a href="/freelanceri/rijeka">Rijeku</a> i <a href="/freelanceri/osijek">Osijek</a>, a sve aktualne usluge na <a href="/marketplace">Marketplaceu</a>.',
        ],
      },
      {
        h2: 'Domaća platforma ili Upwork i Fiverr?',
        body: [
          '<strong>Globalne platforme</strong> imaju najveći izbor, ali komunikacija je na engleskom, cijene su u dolarima, a račun stiže od strane tvrtke. <strong>Domaća platforma</strong> znači hrvatski jezik, cijene u eurima, freelancere koji poznaju hrvatske propise (fiskalizacija, PDV, GDPR) i mogućnost da se vidite uživo.',
          'Detaljnu usporedbu naknada i zaštite plaćanja imaš na stranici <a href="/usluge/alternativa-upwork-fiverr">hrvatska alternativa za Upwork i Fiverr</a>.',
        ],
      },
      {
        h2: 'Kako sigurno platiti freelanceru kojeg ne poznaješ?',
        body: [
          'Na Cenneru novac ne ide freelanceru kad platiš: <strong>Cenner ga čuva dok posao nije gotov</strong>. Plaćaš karticom preko Stripea. Prije nego što freelancer preda posao, narudžbu možeš otkazati i dobiti cijeli iznos natrag.',
          'Kod ugovora s fazama svaka se faza uplaćuje prije nego što rad na njoj počne, a nakon predaje imaš <strong>72 sata</strong> da je prihvatiš ili otvoriš spor. Ako otvoriš spor, novac ostaje kod nas, a član Cennerovog tima pregleda obje strane i odluči. Sve detalje imaš na stranici <a href="/sigurno-placanje">kako funkcionira plaćanje</a>.',
        ],
      },
      {
        h2: 'Koliko to košta?',
        body: [
          'Za kupca Cenner naplaćuje <strong>naknadu za uslugu od 5 %</strong> pri plaćanju. Cijenu posla određuje freelancer u paketu ili ponudi. Okvirne cijene po vrsti posla imaš na stranicama usluga, primjerice jednostavna poslovna web stranica kod freelancera najčešće je od 300 € do 800 €.',
          'Za freelancera je profil besplatan, a Cennerova provizija po isporučenom projektu je 15 % na planu Free, 10 % na Pro, 5 % na Ultra i 0 % na Enterprise. Sve cijene su u <a href="/cjenik">cjeniku</a>.',
        ],
      },
    ],
    faq: [
      {
        q: 'Postoji li hrvatska freelance platforma?',
        a: 'Da. Cenner je hrvatska freelance platforma iz Zagreba: freelanceri s provjerenim identitetom nude usluge s fiksnom cijenom u eurima, a novac im se isplaćuje tek kad klijent prihvati posao.',
      },
      {
        q: 'Jesu li freelanceri na Cenneru provjereni?',
        a: 'Svaki freelancer prolazi KYC provjeru identiteta prije nego što može primati plaćanja. Kvalitetu rada procijeni po portfoliju, ocjenama i opisu paketa.',
      },
      {
        q: 'Mogu li angažirati freelancera bez obrta?',
        a: 'Kao klijent ne trebaš ništa osim kartice. Freelancer koji izdaje račune u Hrvatskoj najčešće radi kao paušalni obrt; vodič je na stranici za početak rada.',
      },
    ],
    related: ['alternativa-upwork-fiverr', 'web-developeri', 'izrada-web-stranica'],
  },
  {
    slug: 'alternativa-upwork-fiverr',
    title: 'Hrvatska Alternativa za Upwork i Fiverr: Naknade i Plaćanje | Cenner',
    keyword: 'alternativa za upwork, alternativa za fiverr, upwork hrvatska, fiverr hrvatska, freelance platforma hrvatska',
    description:
      'Hrvatska alternativa za Upwork i Fiverr: usporedba naknada za kupca i freelancera, zaštite plaćanja i jezika. Cenner: 5 % za kupca, 0–15 % provizije, novac tek po isporuci.',
    h1: 'Hrvatska Alternativa za Upwork i Fiverr',
    intro:
      'Upwork i Fiverr su najveće freelance platforme na svijetu i hrvatski freelanceri ih koriste. Ako tražiš freelancera iz Hrvatske ili radiš za domaće klijente, <strong>Cenner je domaća alternativa</strong>: hrvatski jezik, cijene u eurima, freelanceri s provjerenim identitetom i novac koji freelancer dobiva tek po isporuci. Ispod je poštena usporedba, s naknadama kakve platforme objavljuju u studenom 2026.',
    sections: [
      {
        h2: 'Usporedba naknada',
        body: [
          '<strong>Upwork:</strong> freelancer od svibnja 2025. plaća promjenjivu naknadu od 0 % do 15 % po ugovoru (vidi je prije prihvaćanja posla), plus plaćene Connects za slanje ponuda. Klijent plaća zasebnu naknadu za uslugu, ovisno o planu.',
          '<strong>Fiverr:</strong> freelancer daje 20 % od svake narudžbe. Kupac plaća 5,5 % naknade za uslugu, a na manje narudžbe i dodatnu naknadu za malu narudžbu.',
          '<strong>Cenner:</strong> kupac plaća 5 % naknade za uslugu. Freelancer plaća proviziju po isporučenom projektu: 15 % na besplatnom planu Free, 10 % na Pro (19 € mjesečno), 5 % na Ultra (59 € mjesečno) i 0 % na Enterprise (99 € mjesečno). Nema plaćanja za slanje ponuda. Sve je u <a href="/cjenik">cjeniku</a>.',
          'Naknade drugih platformi se mijenjaju, pa ih prije odluke provjeri na njihovim stranicama.',
        ],
      },
      {
        h2: 'Zaštita plaćanja',
        body: [
          'Sve tri platforme drže novac dok posao nije gotov. Na Cenneru se svaka faza ugovora uplaćuje prije početka rada, nakon predaje imaš 72 sata za pregled, a spor rješava Cennerov tim. Prije isporuke narudžbu možeš otkazati i dobiti cijeli iznos natrag. Detalji: <a href="/sigurno-placanje">kako funkcionira plaćanje</a>.',
        ],
      },
      {
        h2: 'Kada je bolji Upwork ili Fiverr, a kada Cenner?',
        body: [
          '<strong>Upwork ili Fiverr</strong> ako ti treba vrlo uska specijalnost koje u Hrvatskoj nema, rad na engleskom za strane klijente ili najveći mogući izbor.',
          '<strong>Cenner</strong> ako želiš freelancera iz Hrvatske, dogovor na hrvatskom, cijenu u eurima i nekoga tko zna što hrvatski obrt ili tvrtka trebaju na stranici (OIB i podaci o obrtu, fiskalizacija, GDPR, kolačići). Cenner je mlađa i manja platforma od globalnih, pa pogledaj koliko usluga ima u tvojoj kategoriji na <a href="/marketplace">Marketplaceu</a>.',
        ],
      },
      {
        h2: 'Za freelancere: zašto domaća platforma',
        body: [
          'Hrvatski klijenti traže na hrvatskom, a cijenu u eurima lakše usporede. Profil na Cenneru je besplatan, nema kupovine Connectsa, a novac klijenta je uplaćen prije nego što počneš raditi. Ako tek počinješ, pročitaj <a href="/onboarding">kako otvoriti paušalni obrt</a>.',
        ],
      },
    ],
    faq: [
      {
        q: 'Postoji li hrvatski Fiverr?',
        a: 'Cenner radi slično Fiverru: freelanceri nude gotove pakete s fiksnom cijenom, a kupac plaća preko platforme. Razlika je što su freelanceri iz Hrvatske s provjerenim identitetom, cijene su u eurima, a novac im se isplaćuje tek kad prihvatiš posao.',
      },
      {
        q: 'Koliku proviziju uzima Cenner?',
        a: 'Od freelancera 15 % na besplatnom planu, 10 % na Pro, 5 % na Ultra i 0 % na Enterprise. Kupac plaća 5 % naknade za uslugu.',
      },
      {
        q: 'Je li Cenner bolji od Upworka?',
        a: 'Ovisi što trebaš. Upwork ima puno veći izbor i strane klijente. Cenner je bolji izbor kad želiš freelancera iz Hrvatske, dogovor na hrvatskom i cijene u eurima.',
      },
    ],
    related: ['freelanceri-hrvatska', 'web-developeri', 'programiranje'],
  },
  {
    slug: 'freelance-platforma-pausalni-obrt',
    title: 'Freelance Platforma za Paušalni Obrt u Hrvatskoj | Cenner',
    keyword: 'freelance platforma paušalni obrt, paušalni obrt freelance, posao za paušaliste, freelance hrvatska',
    description:
      'Freelance platforma za paušalni obrt: klijenti iz Hrvatske, cijene u eurima, novac uplaćen prije početka rada i isplata po isporuci. Što paušalist mora znati o računima i limitu.',
    h1: 'Freelance Platforma za Paušalni Obrt',
    intro:
      'Većina hrvatskih freelancera radi kao <strong>paušalni obrt</strong>. Cenner je napravljen za njih: klijenti su iz Hrvatske i EU, cijene su u eurima, klijent uplaćuje novac Cenneru prije nego što počneš raditi, a isplata ti stiže kad on prihvati isporuku.',
    sections: [
      {
        h2: 'Kako paušalist radi preko Cennera',
        body: [
          'Otvoriš besplatan profil, prođeš provjeru identiteta (KYC) i ponudiš gotove pakete s fiksnom cijenom ili se javiš na projekte koje objavljuju klijenti. Klijent plaća preko Stripea, Cenner čuva novac, a tebi se isplaćuje po prihvaćenoj isporuci, ili automatski 72 sata nakon predaje faze ako se klijent ne javi.',
        ],
      },
      {
        h2: 'Što paušalist mora znati',
        body: [
          'Paušalni obrt vrijedi do <strong>60.000 € godišnjih primitaka</strong> i nije u sustavu PDV-a. Porez se plaća tromjesečno prema razredu, a doprinosi ne ovise o prihodu. Za klijente iz EU koji su tvrtke vrijedi prijenos porezne obveze. Iznose i rokove provjeri kod Porezne uprave ili računovođe, jer se mijenjaju.',
          'Korak po korak, od odabira djelatnosti do prvog računa, imaš u vodiču <a href="/onboarding">početak rada: otvaranje paušalnog obrta</a> i na blogu <a href="/blog/freelance-u-hrvatskoj">freelance u Hrvatskoj</a>.',
        ],
      },
      {
        h2: 'Koliko košta',
        body: [
          'Profil je besplatan. Cennerova provizija po isporučenom projektu je 15 % na planu Free, 10 % na Pro (19 € mjesečno), 5 % na Ultra (59 € mjesečno) i 0 % na Enterprise (99 € mjesečno). Kod plana s mjesečnom pretplatom isplati se računati: na Pro se pretplata vrati već kod oko 380 € isporučenih poslova mjesečno. Sve je u <a href="/cjenik">cjeniku</a>.',
        ],
      },
    ],
    faq: [
      {
        q: 'Mogu li raditi preko Cennera bez obrta?',
        a: 'Za povremeni rad postoji ugovor o djelu, ali za redovni rad i izdavanje računa najčešće treba obrt. Vodič za paušalni obrt je na stranici za početak rada.',
      },
      {
        q: 'Kada dobivam novac?',
        a: 'Kad klijent prihvati isporuku. Ako se ne javi, isplata ide automatski 72 sata nakon predaje faze ugovora, odnosno 3 dana nakon roka isporuke gotove usluge.',
      },
    ],
    related: ['freelanceri-hrvatska', 'alternativa-upwork-fiverr', 'programiranje'],
  },
];
