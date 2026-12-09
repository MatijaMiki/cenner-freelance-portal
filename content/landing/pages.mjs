// The copy of the /usluge/* and /freelanceri/* landing pages. scripts/generate-landing-pages.mjs
// turns it into the static HTML; lib/md/pages/landing.ts into the markdown versions. Body strings
// may carry inline <strong>, <em> and <a>. Optional `faq` ({ q, a }) renders as a "Česta pitanja"
// section plus FAQPage JSON-LD.
//
// Plain .mjs so the Node build script can import it without a TypeScript step.

import { seoRegions } from './seo-regions.mjs';
import { gapPages } from './gap-pages.mjs';
import { aeoPages } from './aeo-pages.mjs';

// ---- service landing pages ----
export const services = [
  {
    slug: 'izrada-web-stranica',
    title: 'Profesionalna Izrada Web Stranica u Hrvatskoj | Cenner',
    keyword: 'izrada web stranica, profesionalna izrada web stranica, web dizajn hrvatska, izrada internet stranica',
    description:
      'Profesionalna izrada web stranica i web dizajn za firme i obrte u cijeloj Hrvatskoj. Provjereni developeri, više ponuda i cijene od 300 €.',
    h1: 'Profesionalna Izrada Web Stranica u Hrvatskoj',
    intro:
      'Tražiš profesionalnu izradu web stranice ili internet stranice za svoju firmu po pristupačnoj cijeni? Cenner povezuje hrvatske tvrtke, obrte i poduzetnike s provjerenim web developerima koji rade brzo, kvalitetno i bez skupih agencijskih marži.',
    sections: [
      {
        h2: 'Izrada web stranica za male firme i obrtnike',
        body: [
          'Mala firma ili obrt rijetko treba kompliciran sustav. Najčešće je dovoljna <strong>responzivna web stranica od 5 do 8 podstranica</strong>: početna, usluge, o nama, reference i kontakt, uz osnovnu SEO postavku i Google Business profil. Takva izrada web stranice obično staje u <strong>300 € do 800 €</strong> i gotova je za 1 do 3 tjedna.',
          'Za ugostitelje, agencije za nekretnine, obrtnike i servise freelanceri na Cenneru rade i stranice s <strong>upitnicima, rezervacijama i prikazom ponude</strong> (npr. oglasi za nekretnine), a po potrebi i <a href="/usluge/izrada-web-shopa">web shop s online plaćanjem</a>. Za agencije i proizvođače imamo i posebne vodiče: <a href="/usluge/web-stranice-za-nekretnine">web stranice za nekretnine</a> i <a href="/usluge/web-stranice-za-proizvodace">web stranice za proizvođače i B2B</a>.',
        ],
      },
      {
        h2: 'Koliko košta izrada web stranice u Hrvatskoj?',
        body: [
          'Cijena izrade web stranice u Hrvatskoj ovisi o složenosti projekta. Jednostavna landing stranica ili predstavljajuća web stranica obrta kreće od <strong>300 € do 800 €</strong>. Korporativne web stranice s više podstranica i CMS-om kreću se od <strong>800 € do 2.500 €</strong>. Web shopovi i složenije aplikacije idu od <strong>2.000 € pa do 10.000 €</strong> i više.',
          'Na Cenneru možeš dobiti <strong>više ponuda</strong> od različitih freelancera i odabrati onu koja najbolje odgovara tvom proračunu i očekivanjima. Sve cijene su transparentne, bez skrivenih troškova.',
        ],
      },
      {
        h2: 'Što sve uključuje izrada web stranice?',
        body: [
          'Profesionalna izrada web stranice obično uključuje: <strong>dizajn</strong> (Figma macke i finalni mockup-ovi), <strong>responsive HTML/CSS implementaciju</strong>, <strong>integraciju s CMS-om</strong> (najčešće WordPress, Webflow ili custom rješenje), <strong>SEO osnovu</strong> (meta tagovi, sitemap, brzina), <strong>postavljanje na hosting</strong> i <strong>jamstvo na rad</strong>.',
          'Naši freelanceri rade s modernim tehnologijama poput Reacta, Next.jsa, Astra i Vuea, ali i s WordPressom, Shopifyem i Webflowom kad je to bolji izbor za projekt.',
        ],
      },
      {
        h2: 'Zašto angažirati freelancera umjesto agencije?',
        body: [
          'Agencija u Hrvatskoj za istu web stranicu naplaćuje <strong>2x do 3x više</strong> jer pokriva fiksne režije (uredi, account manageri, marketing). Freelancer ti dolazi izravno: niža cijena, brža komunikacija, jednako kvalitetan rezultat.',
          'Na Cenneru su svi freelanceri prošli <strong>KYC verifikaciju</strong>. Plaćaš pri narudžbi, a freelancer dobiva novac tek kad prihvatiš isporuku.',
        ],
      },
      {
        h2: 'Web dizajn za cijelu Hrvatsku: Zagreb, Split, Trogir i manja mjesta',
        body: [
          'Freelanceri na Cenneru rade iz Zagreba, Splita, Rijeke, Osijeka i drugih gradova, a cijeli posao vodi se online: objava projekta, ponude, poruke i plaćanje kroz platformu. Zato je izrada web stranica online jednako dobra opcija za firmu u Zagrebu kao i za apartmane u Trogiru ili obrt u manjem mjestu. Web dizajnera biraš po portfoliju i ocjenama, a ne po tome koliko je blizu.',
        ],
      },
      {
        h2: 'Izrada po mjeri ili programi za izradu web stranica (Wix, WordPress…)?',
        body: [
          'Programi za izradu web stranica poput <strong>Wixa, Squarespacea ili WordPressa s gotovom temom</strong> imaju smisla za jednostavnu stranicu koju želiš složiti sam i brzo: plaćaš mjesečnu pretplatu, biraš predložak i sam unosiš sadržaj. Ograničenja dođu kasnije: teže je prilagoditi dizajn, brzina i SEO ovise o platformi, a selidba na drugo rješenje često znači izradu ispočetka.',
          'Izrada web stranice po mjeri znači da developer gradi dizajn i funkcije oko tvog posla: upite, rezervacije, višejezičnost, integracije ili korisničke račune. To je pravi izbor kad ti treba <strong>izrada naprednih web stranica po mjeri</strong>, kad je brzina važna ili kad stranica mora rasti s poslom. WordPress je često sredina: freelancer ga postavi i prilagodi, a ti sam uređuješ sadržaj (više na stranici <a href="/usluge/wordpress-izrada">WordPress izrada</a>).',
        ],
      },
      {
        h2: 'Redizajn postojeće web stranice',
        body: [
          'Ako stranica već postoji, ali je spora, zastarjela ili ne donosi upite, <strong>redizajn</strong> je često jeftiniji od izrade iz nule: sadržaj, domena i dio strukture ostaju. Važno je da developer pri redizajnu <strong>zadrži adrese stranica ili postavi preusmjeravanja (301)</strong>, inače se gube pozicije na Googleu koje si već imao.',
        ],
      },
      {
        h2: 'Kako pronaći pravog web developera?',
        body: [
          'Klikni na "Pronađi freelancera" ispod, pregledaj ponude po kategoriji i odaberi freelancera po portfoliju, ocjenama i prethodnim projektima. Možeš i objaviti projekt pa usporediti ponude koje stignu.',
        ],
      },
      {
        h2: 'Želiš da Cenner tim napravi projekt umjesto tebe?',
        body: [
          'Uz marketplace s nezavisnim freelancerima, Cenner tim i sam izrađuje web stranice po fiksnoj cijeni. Ako ne želiš uspoređivati ponude, <a href="/services">pogledaj što Cenner tim radi</a> i javi se izravno.',
        ],
      },
    ],
    faq: [
      {
        q: 'Što uključuje profesionalna izrada web stranica?',
        a: 'Dizajn, responzivnu izradu koja radi na svim ekranima, CMS ako ga trebaš, SEO osnovu (naslovi, opisi, sitemap, brzina), postavljanje na hosting i jamstvo na rad. Točan opseg uvijek piše u ponudi, pa ponude usporedi stavku po stavku.',
      },
      {
        q: 'Može li se izrada web stranice odraditi online, ako nismo u Zagrebu?',
        a: 'Može. Na Cenneru se projekt objavljuje, dogovara i plaća online, pa lokacija firme ne igra ulogu. Freelanceri rade za klijente iz cijele Hrvatske.',
      },
      {
        q: 'Koliko traje izrada web stranice?',
        a: 'Predstavljajuća stranica male firme ili obrta obično je gotova za 1 do 3 tjedna. Web shopovi i stranice s posebnim funkcijama traju dulje, ovisno o opsegu.',
      },
      {
        q: 'Tko je vlasnik domene?',
        a: 'Onaj na koga je domena registrirana. Zato je registriraj na svoju firmu ili obrt, ili traži od developera da to napravi u tvoje ime, i zadrži pristup računu kod registrara. Postojeća domena se može zadržati: developer samo usmjeri njezine DNS zapise na novu stranicu.',
      },
      {
        q: 'Što web stranica mora imati zbog GDPR-a?',
        a: 'Politiku privatnosti koja kaže koje podatke prikupljaš i zašto, a ako koristiš analitiku ili oglasne kolačiće, i obavijest o kolačićima s mogućnošću pristanka. Obrasci za upit trebaju tražiti samo podatke koji ti stvarno trebaju.',
      },
      {
        q: 'Može li se izrada web stranice platiti u ratama?',
        a: 'Na Cenneru možeš dogovoriti ugovor s fazama, na primjer dizajn, izrada i objava. Svaka faza se uplaćuje prije početka rada na njoj, a novac čuvamo dok fazu ne prihvatiš. Za poticaje za digitalizaciju provjeri aktualne natječaje, primjerice na strukturnifondovi.hr.',
      },
      {
        q: 'Je li bolje koristiti program za izradu web stranica ili angažirati developera?',
        a: 'Za jednostavnu stranicu koju želiš održavati sam, program poput Wixa može biti dovoljan. Ako trebaš vlastiti dizajn, posebne funkcije, brzinu ili bolju poziciju na Googleu, isplati se izrada po mjeri.',
      },
    ],
    related: ['web-developeri', 'wordpress-izrada', 'dizajn-loga'],
  },
  {
    slug: 'dizajn-loga',
    title: 'Dizajn Loga i Izrada Vizualnog Identiteta | Cenner',
    keyword: 'dizajn loga, izrada loga, izrada vizualnog identiteta, vizualni identitet',
    description:
      'Dizajn loga i izrada vizualnog identiteta u Hrvatskoj: provjereni grafički dizajneri, više ponuda, cijene od 80 €. Logo, boje, tipografija i brand guide.',
    h1: 'Dizajn Loga i Izrada Vizualnog Identiteta',
    intro:
      'Tvoj brend zaslužuje logo koji ostaje u sjećanju. Cenner povezuje hrvatske tvrtke s grafičkim dizajnerima za izradu loga, cijeli vizualni identitet (boje, tipografija, pravila primjene) i branding pakete po fer cijenama.',
    sections: [
      {
        h2: 'Koliko košta dizajn loga u Hrvatskoj?',
        body: [
          'Cijena dizajna loga ovisi o iskustvu dizajnera i opsegu posla. Jednostavan logo s par revizija kreće od <strong>80 € do 250 €</strong>. Kompletan vizualni identitet (logo, paleta boja, tipografija, mockup-ovi) ide od <strong>300 € do 1.200 €</strong>. Brending paket s brand guideom, social media template-ima i print materijalima kreće od <strong>800 € pa naviše</strong>.',
        ],
      },
      {
        h2: 'Što ulazi u kvalitetan vizualni identitet?',
        body: [
          'Profesionalan brending uključuje: <strong>logo u svim formatima</strong> (vektor, raster, transparentna i monokromatska verzija), <strong>brand guide</strong> s pravilima korištenja, <strong>paletu boja s HEX i CMYK kodovima</strong>, <strong>tipografski sustav</strong>, te <strong>mockup-ove primjene</strong> na vizitkama, web stranici, društvenim mrežama i print materijalima.',
        ],
      },
      {
        h2: 'Što je brandbook i treba li ti?',
        body: [
          '<strong>Brandbook</strong> (brand guide) je dokument s pravilima korištenja vizualnog identiteta: koje verzije loga postoje i kada se koja koristi, minimalna veličina i razmak oko loga, boje s HEX, RGB i CMYK kodovima, fontovi i primjeri dobre i loše primjene. Treba ti čim logo koristi više ljudi ili dobavljača, na primjer tiskara, web developer i netko tko vodi društvene mreže, kako bi svi radili isto.',
        ],
      },
      {
        h2: 'Kako odabrati pravog dizajnera?',
        body: [
          'Pogledaj portfolio. Dobar dizajner pokazuje raznoliku stilsku paletu i jasno objašnjava razmišljanje iza svakog projekta. Na Cenneru svi profili sadrže ocjene prijašnjih klijenata, vrijeme isporuke i postotak zadovoljstva.',
        ],
      },
    ],
    related: ['izrada-web-stranica', 'digitalni-marketing', 'wordpress-izrada'],
  },
  {
    slug: 'seo-optimizacija',
    title: 'SEO Usluge: Usluge SEO Optimizacije u Hrvatskoj | Cenner',
    keyword: 'seo usluge, usluge seo optimizacije, seo savjetovanje',
    description:
      'SEO usluge u Hrvatskoj: tehnički audit, on-page, lokalni SEO, sadržaj i SEO savjetovanje. Provjereni SEO stručnjaci, više ponuda, zaštićeno plaćanje.',
    h1: 'SEO Usluge i SEO Optimizacija u Hrvatskoj',
    intro:
      'Ako te kupci ne mogu pronaći na Googleu, ne postojiš. Cenner te povezuje sa SEO stručnjacima koji nude usluge SEO optimizacije od tehničkog audita do sadržaja i lokalnog SEO-a, i znaju kako postaviti web stranicu da rangira za prave ključne riječi.',
    sections: [
      {
        h2: 'Koje SEO usluge možeš naručiti?',
        body: [
          'SEO stručnjaci na Cenneru rade <strong>jednokratne SEO audite</strong> s preporukama, <strong>mjesečne pakete optimizacije</strong> za stranice koje žele rasti iz mjeseca u mjesec, te <strong>projekte s jasnim krajem</strong>: migraciju na novu stranicu bez gubitka pozicija, optimizaciju web shopa ili postavljanje strukturiranih podataka. Usluge možeš kombinirati prema tome što tvoja stranica treba.',
          'Koliko što košta i o čemu ovisi cijena, s okvirnim rasponima za audit i mjesečne pakete, objasnili smo u vodiču <a href="/blog/koliko-kosta-seo-optimizacija">cijena SEO optimizacije</a>. Za ponudu za tvoju stranicu objavi projekt i usporedi ponude više freelancera.',
          'Za razliku od plaćenih oglasa, SEO daje <strong>dugoročne rezultate</strong>. Jednom kad rangiraš, dolazi besplatan promet mjesecima.',
        ],
      },
      {
        h2: 'SEO savjetovanje: kad ti ne treba cijeli paket',
        body: [
          'Ako imaš developera ili nekoga u firmi tko će provesti izmjene, često je dovoljno <strong>SEO savjetovanje</strong>: stručnjak pregleda stranicu i Search Console, odgovori na pitanja tvog tima i složi redoslijed što popraviti prvo. Takvu konzultaciju objaviš kao manji projekt s jasnim opsegom, a plaćanje se oslobađa kad je posao isporučen. Što pokriva i kako se pripremiti, pročitaj na stranici <a href="/usluge/seo-konzultant">SEO konzultant</a>.',
        ],
      },
      {
        h2: 'Lokalni SEO za tvrtke koje prodaju u jednom gradu',
        body: [
          'Lokalna SEO optimizacija radi za tvrtke koje prodaju u jednom gradu ili regiji: <strong>Google Business profil</strong>, NAP podaci, lokalne ključne riječi, recenzije i lokalni linkovi. U manjim mjestima konkurencija je obično slabija, pa se rezultati vide brže.',
          'SEO se radi na daljinu, pa biraš stručnjaka po rezultatima, a ne po adresi. Uz optimizaciju same stranice možeš dogovoriti i sadržaj, Google Business profil i mjesečno izvještavanje, uz cijenu koju dogovoriš unaprijed.',
        ],
      },
      {
        h2: 'SEO optimizacija po regijama',
        body: [
          'Lokalni SEO izgleda drukčije u Zagrebu nego u Istri ili Slavoniji. Za svoju regiju pogledaj: <a href="/usluge/seo-optimizacija-zagreb">SEO optimizacija Zagreb</a> (uz Sesvete, Veliku Goricu, Samobor i Zaprešić), <a href="/usluge/seo-optimizacija-split-dalmacija">Split i Dalmacija</a> (Kaštela, Trogir, Makarska, Šibenik, Zadar, Dubrovnik), <a href="/usluge/seo-optimizacija-istra">Istra</a> (Pula, Poreč, Rovinj, Umag), <a href="/usluge/seo-optimizacija-rijeka-kvarner">Rijeka i Kvarner</a>, <a href="/usluge/seo-optimizacija-osijek-slavonija">Osijek i Slavonija</a> te <a href="/usluge/seo-optimizacija-sredisnja-hrvatska">Sisak, Bjelovar, Koprivnica i Daruvar</a>.',
        ],
      },
      {
        h2: 'Što uključuje SEO optimizacija?',
        body: [
          'Profesionalna SEO usluga obuhvaća: <strong>tehnički audit</strong> (brzina, indeksabilnost, struktura), <strong>keyword research</strong> za hrvatsko tržište, <strong>on-page optimizaciju</strong> (title, meta, headings, internal linking), <strong>strukturirane podatke</strong> (Schema.org), <strong>link building</strong> i <strong>kontinuirano izvještavanje</strong> kroz Google Search Console i Analytics.',
        ],
      },
      {
        h2: 'Koliko brzo se vide rezultati?',
        body: [
          'Realističan vremenski okvir za prve značajne pomake je <strong>3–6 mjeseci</strong>. Mali popravci (brzina, meta opisi) mogu pokazati učinak za 2–4 tjedna, ali stabilno rangiranje za konkurentne pojmove zahtijeva strpljenje i konzistentan rad.',
        ],
      },
    ],
    faq: [
      {
        q: 'Što uključuju usluge SEO optimizacije?',
        a: 'Tehnički audit (brzina, indeksiranje, struktura), istraživanje ključnih riječi za hrvatsko tržište, on-page optimizaciju, strukturirane podatke, lokalni SEO i redovito izvještavanje iz Google Search Consolea i Analyticsa. Što je točno uključeno piše u ponudi svakog stručnjaka.',
      },
      {
        q: 'Što je SEO savjetovanje?',
        a: 'Konzultacija u kojoj SEO stručnjak pregleda tvoju stranicu i podatke, odgovori na pitanja i preporuči što napraviti i kojim redom. Izmjene zatim provodi tvoj tim ili developer.',
      },
      {
        q: 'Koliko košta SEO optimizacija?',
        a: 'Ovisi o veličini stranice, konkurenciji i opsegu posla. Okvirne raspone i što ulazi u koji model naplate opisali smo u vodiču o cijeni SEO optimizacije na blogu.',
      },
    ],
    related: ['izrada-web-stranica', 'digitalni-marketing', 'wordpress-izrada'],
  },
  {
    slug: 'digitalni-marketing',
    title: 'Digitalni Marketing Freelance: Oglasi, SEO, Mreže | Cenner',
    keyword: 'digitalni marketing, digitalni marketing freelance, freelance marketing stručnjak',
    description:
      'Digitalni marketing freelance: Google Ads, Meta oglasi, SEO i društvene mreže. Provjereni hrvatski stručnjaci, više ponuda i zaštićeno plaćanje.',
    h1: 'Digitalni Marketing: Freelance Stručnjaci',
    intro:
      'Treba ti više kvalificiranih leadova, povratnih kupaca ili pratitelja na društvenim mrežama? Cenner povezuje hrvatske tvrtke s marketinškim freelancerima koji znaju što rade, bez gubljenja proračuna na neučinkovite kampanje.',
    sections: [
      {
        h2: 'Koje marketing usluge možeš pronaći?',
        body: [
          'Na Cenneru pronalaziš stručnjake za: <strong>Google Ads i Performance Max</strong>, <strong>Meta oglase</strong> (Facebook i Instagram), <strong>TikTok Ads</strong>, <strong>SEO i sadržajni marketing</strong>, <strong>email marketing</strong> (Klaviyo, Mailchimp), <strong>upravljanje društvenim mrežama</strong>, <strong>influencer outreach</strong> i <strong>marketinšku strategiju</strong>.',
        ],
      },
      {
        h2: 'Koliko izdvojiti za digitalni marketing?',
        body: [
          'Za male tvrtke i obrte, mjesečni proračun za oglase trebao bi biti minimalno <strong>500 € do 1.500 €</strong> da bi se vidjeli rezultati. Honorar freelancera za upravljanje kampanjama dodatno kreće od <strong>200 € do 800 € mjesečno</strong>, ovisno o opsegu. Sadržajni marketing (blog članci, objave, newsletter) najčešće se naplaćuje po komadu ili kao mjesečni paket s dogovorenim brojem objava, pa u projektu navedi koliko sadržaja mjesečno trebaš.',
          'Pravilo: <strong>20% proračuna na honorar, 80% na sam media spend.</strong> Ako agencija traži obrnuto, bježi.',
        ],
      },
      {
        h2: 'Agencija ili freelancer?',
        body: [
          'Za male i srednje tvrtke u Hrvatskoj, dobar freelancer daje <strong>jednako kvalitetan rad uz upola manju cijenu</strong>. Direktna komunikacija, brže odluke, niži troškovi. Agencije imaju smisla samo kad ti treba paralelno više stručnjaka i veliki tim.',
        ],
      },
    ],
    related: ['dizajn-loga', 'izrada-web-stranica', 'seo-optimizacija'],
  },
  {
    slug: 'wordpress-izrada',
    title: 'WordPress Izrada: Freelanceri u Hrvatskoj | Cenner',
    keyword: 'wordpress izrada',
    description:
      'Trebaš WordPress web stranicu? Pronađi WordPress developera u Hrvatskoj. Tema, plugin, WooCommerce, optimizacija. Cijene od 250 €.',
    h1: 'WordPress Izrada: Freelance Developeri',
    intro:
      'WordPress pokreće više od 40% svih web stranica na svijetu i ostaje najpouzdaniji izbor za blogove, korporativne stranice i web shopove. Cenner ti pomaže pronaći WordPress developera koji izrađuje brze, sigurne i SEO-prijateljske stranice.',
    sections: [
      {
        h2: 'Koliko košta WordPress web stranica u Hrvatskoj?',
        body: [
          'WordPress stranica s gotovom temom i osnovnom prilagodbom kreće od <strong>250 € do 700 €</strong>. Custom tema rađena od nule s jedinstvenim dizajnom ide od <strong>800 € do 2.500 €</strong>. WooCommerce shop s katalogom, plaćanjem i dostavom kreće od <strong>1.200 € pa naviše</strong>.',
        ],
      },
      {
        h2: 'Što naši WordPress developeri rade?',
        body: [
          'Naši freelanceri pokrivaju cijeli WordPress stack: <strong>custom teme</strong> (PHP, ACF, Gutenberg blokovi), <strong>WooCommerce</strong> i e-commerce, <strong>plugin razvoj</strong>, <strong>migracije i performance optimizacija</strong>, <strong>sigurnosnu reviziju</strong>, te <strong>kontinuirano održavanje</strong>.',
        ],
      },
      {
        h2: 'SEO optimizacija WordPress stranice',
        body: [
          'WordPress je dobra osnova za SEO, ali ne radi sam. Developer treba postaviti <strong>SEO plugin</strong> (Yoast ili Rank Math) za naslove, opise i sitemap, <strong>čiste adrese stranica</strong>, brzinu (keširanje, optimizirane slike, što manje teških plugina) i <strong>strukturirane podatke</strong>. Za sadržaj i ključne riječi pogledaj <a href="/usluge/seo-optimizacija">SEO usluge</a> ili <a href="/usluge/seo-konzultant">SEO konzultanta</a>.',
        ],
      },
      {
        h2: 'WordPress ili Webflow / custom?',
        body: [
          'Ako trebaš stranicu koju će klijent moći sam ažurirati i kojoj treba bogat ekosustav plugina (npr. WooCommerce, formular, booking), <strong>WordPress je najbolji izbor</strong>. Za pure marketing stranice s naprednim animacijama često je bolji Webflow ili Astro. Za složene aplikacije: custom (Next.js, Remix).',
        ],
      },
      {
        h2: 'Želiš da Cenner tim napravi projekt umjesto tebe?',
        body: [
          'Uz marketplace s nezavisnim WordPress developerima, Cenner tim i sam izrađuje WordPress stranice po fiksnoj cijeni. Ako ne želiš uspoređivati ponude, <a href="/services">pogledaj što Cenner tim radi</a> i javi se izravno.',
        ],
      },
    ],
    related: ['izrada-web-stranica', 'web-developeri', 'dizajn-loga'],
  },
  {
    slug: 'web-developeri',
    title: 'Najbolji web developeri u Hrvatskoj: 5 stvari za provjeru',
    keyword: 'najbolji web developeri u hrvatskoj, usluge profesionalnih web developera, web developer hrvatska',
    description:
      'Najboljeg web developera prepoznaješ po živim radovima, ocjenama i jasnoj ponudi. Evo 5 provjera prije nego što platiš i koliko developer stoji.',
    h1: 'Najbolji Web Developeri u Hrvatskoj',
    intro:
      'Najskuplji developer nije onaj s najvećom satnicom, nego onaj koji kasni mjesecima ili nestane s pola plaćenog projekta. Zato kod usluga profesionalnih web developera prvo provjeri pet stvari opisanih ispod. Na Cenneru su svi developeri prošli <strong>KYC provjeru identiteta</strong>, profili prikazuju ocjene i prethodne projekte, a za svoj projekt dobivaš <strong>više ponuda</strong>. Plaćaš pri narudžbi, a developer dobiva novac tek kad prihvatiš isporuku.',
    sections: [
      {
        h2: 'Koje usluge nude profesionalni web developeri?',
        body: [
          'Profesionalni web developeri rade front-end, back-end, WordPress, web shopove i održavanje postojećih stranica. Naši web developeri pokrivaju cijeli razvoj web stranica: <strong>front-end</strong> (React, Next.js, Vue, Astro, responzivni UI), <strong>back-end</strong> (Node.js, PHP, Python, baze podataka i API-ji), <strong>WordPress i WooCommerce</strong>, <strong>web shopove i integracije plaćanja</strong>, <strong>performance i SEO tehničku optimizaciju</strong> te <strong>održavanje i nadogradnju postojećih stranica</strong>.',
        ],
      },
      {
        h2: 'Koliko košta web developer u Hrvatskoj?',
        body: [
          'Web developer u Hrvatskoj stoji od 25 € do 70 € po satu. Satnica iskusnog web developera u Hrvatskoj kreće se od <strong>25 € do 70 € po satu</strong>, ovisno o tehnologiji i seniornosti. Fiksne cijene projekata: prezentacijska stranica od <strong>300 €</strong>, korporativna stranica s CMS-om od <strong>800 €</strong>, web shop ili aplikacija od <strong>2.000 €</strong> pa naviše.',
          'Na Cenneru objaviš projekt, dobiješ <strong>više ponuda</strong> i sam biraš. Plaćaš pri narudžbi, a freelancer dobiva novac tek kad prihvatiš isporuku.',
        ],
      },
      {
        h2: 'Kako prepoznati najboljeg web developera u Hrvatskoj?',
        body: [
          'Najbolji web developeri u Hrvatskoj prepoznaju se po pet stvari koje možeš provjeriti za pet minuta: <strong>1. portfolio sa živim stranicama</strong> koje možeš otvoriti, <strong>2. ocjene prijašnjih klijenata</strong>, <strong>3. jasan opseg i rok u ponudi</strong>, <strong>4. brzina učitavanja</strong> njihovih stranica (Core Web Vitals) i <strong>5. spremnost da tehničke odluke objasne jednostavnim jezikom</strong>. Na Cenneru su svi developeri prošli <strong>KYC verifikaciju</strong>, a profili prikazuju ocjene, vrijeme isporuke i prethodne projekte.',
        ],
      },
      {
        h2: 'Je li bolji freelance web developer ili agencija?',
        body: [
          'Za većinu malih i srednjih projekata bolji je freelancer, a agencija kad ti treba cijeli tim pod jednim ugovorom. Za većinu malih i srednjih projekata freelance web developer daje <strong>jednaku kvalitetu uz 2 do 3 puta nižu cijenu</strong> jer nema fiksnih režija agencije. Agencija ima smisla kad ti paralelno treba dizajn, razvoj, copywriting i marketing pod jednim ugovorom, a i to često možeš složiti na Cenneru iz više freelancera.',
        ],
      },
      {
        h2: 'Želiš da Cenner tim napravi projekt umjesto tebe?',
        body: [
          'Uz marketplace s nezavisnim developerima, Cenner tim i sam razvija web stranice, aplikacije i automatizacije po fiksnoj cijeni. Ako ne želiš uspoređivati ponude, <a href="/services">pogledaj što Cenner tim radi</a> i javi se izravno.',
        ],
      },
    ],
    faq: [
      {
        q: 'Tko su najbolji web developeri u Hrvatskoj?',
        a: 'Ne postoji jedna lista: najbolji je developer koji ima žive radove slične tvom projektu, dobre ocjene prijašnjih klijenata i jasnu ponudu s opsegom i rokom. Na Cenneru to sve vidiš na profilu prije nego što ikome platiš, a kako ih usporediti opisali smo u vodiču <a href="/blog/kako-odabrati-web-developera">kako odabrati web developera</a>.',
      },
      {
        q: 'Koliko košta usluga profesionalnog web developera?',
        a: 'Satnica iskusnog web developera u Hrvatskoj kreće se od 25 € do 70 € po satu. Prezentacijska stranica kreće od 300 €, korporativna stranica s CMS-om od 800 €, a web shop ili aplikacija od 2.000 €.',
      },
      {
        q: 'Kako znam da je developer provjeren?',
        a: 'Svi developeri na Cenneru prošli su KYC provjeru identiteta, a profil prikazuje ocjene, vrijeme isporuke i prethodne projekte. Plaćanje ide kroz platformu i oslobađa se tek po isporuci.',
      },
    ],
    related: ['izrada-web-stranica', 'wordpress-izrada', 'programiranje'],
  },
  {
    slug: 'programiranje',
    title: 'Usluge Programiranja: Programeri po Projektu od 500 € | Cenner',
    keyword: 'usluge programiranja',
    description:
      'Usluge programiranja od 500 €: freelance programeri za web, mobilne aplikacije i API integracije. Više ponuda, plaćanje tek po prihvaćenoj isporuci, bez agencijskih marži.',
    h1: 'Usluge Programiranja: Freelance Developeri',
    intro:
      'Od web aplikacija i API integracija do mobilnih aplikacija i automatizacije, Cenner te povezuje s provjerenim hrvatskim programerima koji rade s modernim tehnologijama. Profesionalno programiranje po transparentnim cijenama, bez skupih agencijskih marži.',
    sections: [
      {
        h2: 'Koje usluge programiranja možeš pronaći?',
        body: [
          'Na Cenneru pronalaziš profesionalne developere za: <strong>web aplikacije</strong> (React, Next.js, Vue, Angular), <strong>backend i API razvoj</strong> (Node.js, Python, PHP, .NET, Java), <strong>mobilne aplikacije</strong> (React Native, Flutter, iOS, Android), <strong>e-commerce i integracije plaćanja</strong>, <strong>automatizaciju i skripte</strong>, <strong>bazu podataka i DevOps</strong>, te <strong>održavanje i nadogradnju postojećeg koda</strong>.',
        ],
      },
      {
        h2: 'Koliko koštaju usluge programiranja u Hrvatskoj?',
        body: [
          'Satnica iskusnog freelance developera u Hrvatskoj kreće se od <strong>25 € do 70 € po satu</strong>, ovisno o tehnologiji i seniornosti. Manji projekti (landing aplikacija, integracija, automatizacija) kreću od <strong>500 € do 2.000 €</strong>. Kompletne web ili mobilne aplikacije idu od <strong>3.000 € pa naviše</strong>, ovisno o opsegu.',
          'Na Cenneru dobivaš <strong>više ponuda</strong> od različitih programera i biraš onu koja odgovara tvom proračunu. Plaćaš pri narudžbi, a freelancer dobiva novac tek kad prihvatiš isporuku.',
        ],
      },
      {
        h2: 'Zašto freelance programer umjesto agencije?',
        body: [
          'Za većinu projekata dobar freelance developer isporučuje <strong>jednaku kvalitetu uz 2–3x nižu cijenu</strong> od agencije. Direktna komunikacija s osobom koja piše kod znači brže odluke, manje nesporazuma i transparentniji napredak.',
          'Svi programeri na Cenneru prošli su <strong>KYC verifikaciju</strong>, a njihovi profili sadrže portfolio, ocjene prijašnjih klijenata i tehnologije kojima vladaju.',
        ],
      },
      {
        h2: 'Kako pronaći pravog programera?',
        body: [
          'Klikni na "Pronađi freelancera", pregledaj developere po kategoriji, portfoliju i referencama, ili objavi projekt sa svojim tehničkim zahtjevom i usporedi ponude koje stignu. Zatraži ponudu i kreni.',
        ],
      },
      {
        h2: 'Želiš da Cenner tim napravi projekt umjesto tebe?',
        body: [
          'Uz marketplace s nezavisnim programerima, Cenner tim i sam preuzima razvoj web aplikacija i automatizacija po fiksnoj cijeni. Ako ne želiš uspoređivati ponude, <a href="/services">pogledaj što Cenner tim radi</a> i javi se izravno.',
        ],
      },
    ],
    related: ['izrada-web-stranica', 'wordpress-izrada', 'web-developeri'],
  },
  // Regional SEO pages (content/landing/seo-regions.mjs).
  ...seoRegions,
  ...gapPages,
  ...aeoPages,
];

// ---- city landing pages ----
export const cities = [
  {
    slug: 'zagreb',
    name: 'Zagreb',
    loc: 'Zagrebu',   // u ...
    gen: 'Zagreba',   // iz ...
    acc: 'Zagreb',   // Što čini ...
    title: 'Freelanceri Zagreb: freelance jobs i honorarni posao | Cenner',
    description:
      'Freelance jobs u Zagrebu: otvori besplatan profil, objavi paket s cijenom i javljaj se na projekte klijenata. Tražiš freelancera? Ovdje su provjereni.',
    h1: 'Freelanceri i freelance jobs u Zagrebu',
    jobCta: 'Nađi freelance posao',
    intro:
      'Tražiš freelance jobs u Zagrebu? Na Cenneru otvoriš besplatan profil, objaviš paket s cijenom i rokom i javljaš se na projekte klijenata, a novac za posao čeka na platformi dok ga ne isporučiš. Trebaš freelancera? Zagreb je freelance metropola Hrvatske: više od 60% registriranih freelancera na Cenneru radi iz glavnog grada, od web developera i grafičkih dizajnera do marketinških stručnjaka.',
    extra:
      'Zagreb je posebno jak u <strong>tech sektoru</strong> (web razvoj, mobile aplikacije, AI/ML), <strong>kreativnim industrijama</strong> (UX/UI, branding, motion design) i <strong>digitalnom marketingu</strong>. Mnogi naši zagrebački freelanceri rade za inozemne klijente, što jamči visoku razinu kvalitete i komunikacijskih vještina.',
    faq: [
      {
        q: "Kako pronaći freelancera u Zagrebu?",
        a: "Na <a href=\"/marketplace\">Marketplaceu</a> pregledaš gotove pakete s fiksnom cijenom ili objaviš projekt i usporediš ponude. Novac se drži na platformi i freelanceru se isplaćuje tek kad je posao isporučen, a svaki freelancer prošao je KYC provjeru identiteta.",
      },
      {
        q: "Koje freelancere u Zagrebu klijenti najčešće traže?",
        a: "Najčešće web developere, UX/UI i brand dizajnere te stručnjake za digitalni marketing. Zagreb je najjači u tech sektoru i kreativnim industrijama.",
      },
      {
        q: "Kako naći freelance posao u Zagrebu?",
        a: "Otvori besplatan profil, objavi paket s jasnom cijenom i rokom i odgovaraj na projekte klijenata. Vodič <a href=\"/blog/freelance-poslovi-hrvatska\">freelance poslovi u Hrvatskoj</a> pokazuje što se traži i koliko klijenti plaćaju.",
      },
    ],
  },
  {
    slug: 'split',
    name: 'Split',
    loc: 'Splitu',   // u ...
    gen: 'Splita',   // iz ...
    acc: 'Split',   // Što čini ...
    title: 'Freelanceri Split: Honorarni Posao u Splitu | Cenner',
    description:
      'Pronađi vrhunske freelancere u Splitu i Dalmaciji. Web razvoj, dizajn, marketing, prijevodi. Provjereni stručnjaci, sigurno plaćanje.',
    h1: 'Freelanceri u Splitu',
    intro:
      'Split i Dalmacija imaju brzorastuću freelance scenu, posebno u području web razvoja, turizma, hospitalityja i digitalnog marketinga. Cenner te povezuje s provjerenim splitskim freelancerima za honorarni posao u svim ključnim industrijama.',
    extra:
      'Mnogi splitski freelanceri specijalizirani su za <strong>turistički sektor</strong>: izradu booking stranica, marketing za hotele i privatne smještaje, multilingual SEO. Drugi rade s globalnim klijentima u tech-u i dizajnu, koristeći prednost mediteranskog načina života.',
    faq: [
      {
        q: "Kako pronaći freelancera u Splitu?",
        a: "Na <a href=\"/marketplace\">Marketplaceu</a> pregledaš pakete splitskih i ostalih freelancera ili objaviš projekt i usporediš ponude. Novac se drži na platformi i freelanceru se isplaćuje tek kad je posao isporučen, a svaki freelancer prošao je KYC provjeru identiteta.",
      },
      {
        q: "Tko radi booking stranice i marketing za apartmane u Splitu?",
        a: "Dio splitskih freelancera specijaliziran je za turizam: booking stranice, marketing za hotele i privatni smještaj i višejezični SEO. Pogledaj i <a href=\"/usluge/izrada-web-stranica\">izradu web stranica</a>.",
      },
      {
        q: "Može li freelancer iz drugog grada raditi za firmu iz Splita?",
        a: "Može. Cijeli posao na Cenneru vodi se online, od ponude do plaćanja, pa biraš po portfoliju i ocjenama, a ne po adresi.",
      },
    ],
  },
  {
    slug: 'rijeka',
    name: 'Rijeka',
    loc: 'Rijeci',   // u ...
    gen: 'Rijeke',   // iz ...
    acc: 'Rijeku',   // Što čini ...
    title: 'Freelanceri Rijeka: Honorarni Posao u Rijeci | Cenner',
    description:
      'Pronađi freelancere u Rijeci i Primorsko-goranskoj županiji. Web izrada, dizajn, marketing, copywriting. Provjereni freelanceri, plaćanje tek po isporuci.',
    h1: 'Freelanceri u Rijeci',
    intro:
      'Rijeka je važno sveučilišno i tech središte sjeverne Hrvatske s rastućom freelance zajednicom. Na Cenneru pronalaziš riječke web developere, dizajnere, marketinške stručnjake i copywritere s referencama iz hrvatskih i međunarodnih projekata.',
    extra:
      'Rijeka ima jako tehničko sveučilište što znači <strong>stalan priljev mladih, kvalificiranih developera i inženjera</strong>. Posebno snažna kategorija su backend razvoj, embedded sustavi i industrijski softver.',
    faq: [
      {
        q: "Kako pronaći freelancera u Rijeci?",
        a: "Na <a href=\"/marketplace\">Marketplaceu</a> pregledaš pakete ili objaviš projekt i usporediš ponude riječkih i ostalih freelancera. Novac se drži na platformi i freelanceru se isplaćuje tek kad je posao isporučen, a svaki freelancer prošao je KYC provjeru identiteta.",
      },
      {
        q: "Za koje poslove su riječki freelanceri najjači?",
        a: "Za backend razvoj, embedded sustave i industrijski softver, uz web izradu, dizajn i marketing. Rijeka ima jako tehničko sveučilište i stalan priljev mladih developera.",
      },
      {
        q: "Kako početi raditi kao freelancer u Rijeci?",
        a: "Registriraj djelatnost (najčešće paušalni obrt), otvori besplatan profil i objavi prvi paket. Korake opisuje vodič <a href=\"/blog/freelance-u-hrvatskoj\">freelance u Hrvatskoj</a>.",
      },
    ],
  },
  {
    slug: 'osijek',
    name: 'Osijek',
    loc: 'Osijeku',   // u ...
    gen: 'Osijeka',   // iz ...
    acc: 'Osijek',   // Što čini ...
    title: 'Freelanceri Osijek: Honorarni Posao u Slavoniji | Cenner',
    description:
      'Pronađi freelancere u Osijeku i Slavoniji. Web izrada, dizajn, marketing, prijevodi. Profesionalni rad po pristupačnim cijenama.',
    h1: 'Freelanceri u Osijeku',
    intro:
      'Osijek ima izuzetno aktivnu IT i kreativnu zajednicu, posebno povezanu s FERIT-om i Osječkim softverskim klubom. Na Cenneru pronalaziš osječke freelancere koji nude profesionalan rad po vrlo konkurentnim cijenama u odnosu na zagrebačko tržište.',
    extra:
      'Slavonski freelanceri poznati su po <strong>jakoj radnoj etici i fer cijenama</strong>. Mnogi rade i za inozemne klijente, što znači visoku razinu profesionalizma uz lokalnu dostupnost i razumijevanje hrvatskog tržišta.',
    faq: [
      {
        q: "Kako pronaći freelancera u Osijeku?",
        a: "Na <a href=\"/marketplace\">Marketplaceu</a> pregledaš pakete ili objaviš projekt i usporediš ponude osječkih i ostalih freelancera. Novac se drži na platformi i freelanceru se isplaćuje tek kad je posao isporučen, a svaki freelancer prošao je KYC provjeru identiteta.",
      },
      {
        q: "Jesu li freelanceri u Osijeku jeftiniji nego u Zagrebu?",
        a: "Osječki freelanceri često nude vrlo konkurentne cijene u odnosu na zagrebačko tržište, a mnogi rade i za inozemne klijente. Cijenu uvijek usporedi s opsegom u ponudi.",
      },
      {
        q: "Kako naći honorarni posao online iz Osijeka?",
        a: "Isto kao iz bilo kojeg grada: profil, paket i odgovori na projekte. Vodič <a href=\"/blog/honorarni-posao-online\">honorarni posao online</a> objašnjava kad ti treba obrt, a kad ne.",
      },
    ],
  },
];
