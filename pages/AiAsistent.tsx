import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';
import AnchorPrice, { formatPrice } from '../components/AnchorPrice';
import { useLanguage } from '../i18n';
import { COMPANY } from '../lib/company';
import { track } from '../lib/track';
import { priceItem } from '../lib/cjenik.js';

/*
 * /ai-asistent: the AI phone + booking assistant Cenner installs for businesses that take
 * appointments (the Salon asistent product, ~/Documents/Projects/Salon-demo). Sold as a monthly
 * plan plus a one-off setup whose price depends on what the business already uses (owner,
 * 2026-12-11: from 200 €, more when there is nothing to build on).
 *
 * Prices come from the price list in force (lib/cjenik.js, ids studio-ai-asistent and
 * studio-ai-postavljanje), each with its bazna cijena beside it (NN 132/2026). Never type a price.
 * Only claim what the product does today (Salon-demo SPEC.md); calls and SMS are billed at cost.
 * Needs its entry in scripts/prerender-static-routes.mjs and scripts/generate-sitemap.mjs.
 */

const DOES = [
  { title: 'Javlja se na telefon', desc: 'Kad vi ne možete. Kupac kaže što treba, asistentica nađe slobodan termin i upiše ga.' },
  { title: 'Vodi rokovnik', desc: 'Pozivi, online rezervacije i termini koje upišete sami završe na istom mjestu.' },
  { title: 'Podsjeća kupce', desc: 'SMS-om, e-mailom ili pozivom, kako kupac odabere. Manje praznih termina.' },
  { title: 'Kupac sam premješta termin', desc: 'U poruci dobije link: vidi termin, premjesti ga ili otkaže, bez zvanja.' },
];

const FOR = ['Frizerski saloni', 'Kozmetički saloni', 'Fizioterapija i masaže', 'Stomatološke ordinacije', 'Auto servisi', 'Obrtnici koji rade po terminima'];

const STEPS = [
  { title: 'Razgovor od 20 minuta', desc: 'Kažete kako danas primate termine. Bez obveze.' },
  { title: 'Pregled onoga što imate', desc: 'Broj telefona, kalendar, stranica. Što već postoji, koristimo, pa je postavljanje jeftinije.' },
  { title: 'Postavljanje', desc: 'Unosimo cjenik, radno vrijeme i pravila, preusmjeravamo vaš broj i sve isprobamo.' },
  { title: 'Obuka i rad', desc: 'Pokažemo vam rokovnik i ostajemo dostupni. Mjesečna pretplata kreće tek tada.' },
];

const AiAsistent: React.FC = () => {
  const { lang, t } = useLanguage();
  const price = (id: string) => { const it = priceItem(id); return formatPrice(it.price, it.unit, t, lang); };
  const subjects = ['Upit: AI asistent, zakažite razgovor', 'Upit: AI asistent, imam pitanje'];

  const h2 = 'font-display text-[clamp(2rem,1.3rem+2.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em]';
  const toForm = 'inline-flex items-center gap-2.5 bg-sky px-7 py-4 font-display text-[15px] font-bold text-white transition-colors hover:bg-ink focus-visible:bg-ink focus-visible:outline-none';

  const faq = [
    { q: 'O čemu ovisi cijena postavljanja?', a: `O tome što već imate. Ako imate broj, kalendar ili stranicu na koje se možemo spojiti, postavljanje kreće ${price('studio-ai-postavljanje')}. Ako krećemo od nule, cijena je viša. Točan iznos piše u ponudi, prije početka.` },
    { q: 'Koliko koštaju pozivi i SMS poruke?', a: 'Plaćate ih po stvarnom trošku operatera, bez naše marže, uz mjesečni pregled. Nisu uključeni u pretplatu jer ovise o tome koliko termina imate.' },
    { q: 'Zadržavam li svoj broj?', a: 'Da. Vaš broj se preusmjeri na asistenticu kad se ne javite, a kupci zovu kao i prije.' },
    { q: 'Znaju li kupci da razgovaraju s AI-jem?', a: 'Da. Na početku poziva asistentica kaže da je automatska, kako traži europski Zakon o umjetnoj inteligenciji.' },
    { q: 'Gdje su podaci?', a: 'Na poslužiteljima u Europskoj uniji. Pamtimo samo ono što treba za termin: ime, broj telefona, usluge i povijest posjeta. Razgovori se ne snimaju.' },
  ];

  return (
    <div className="font-text text-ink">
      <SEO
        title={`AI asistent za pozive i termine · ${price('studio-ai-asistent')}`}
        canonical="/ai-asistent"
        description="AI asistent koji se javlja na telefon, upisuje termine u rokovnik i podsjeća kupce. Postavljamo ga za salone, ordinacije i servise. Mjesečna pretplata, postavljanje prema onome što već imate."
      />

      {/* First screen */}
      <section className="px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:pt-4">
            <p className="font-display text-[15px] font-bold text-sky">Cenner tim · {COMPANY.city}</p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,1.6rem+5vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
              AI asistent za pozive i termine
            </h1>
            <p className="mt-6 max-w-[36ch] text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-[1.5]">
              Javlja se na telefon kad vi ne možete, upisuje termine i podsjeća kupce. Mi ga postavimo, vi radite.
            </p>
            <dl className="mt-8 grid max-w-[34rem] grid-cols-2 border-2 border-ink bg-white">
              <div className="border-r-2 border-ink p-4">
                <dt className="text-[0.95rem] text-slate">Pretplata</dt>
                <dd className="mt-1 font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.02em]">{price('studio-ai-asistent')}</dd>
              </div>
              <div className="p-4">
                <dt className="text-[0.95rem] text-slate">Postavljanje</dt>
                <dd className="mt-1 font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.02em]">{price('studio-ai-postavljanje')}</dd>
              </div>
            </dl>
            <AnchorPrice ids={[['studio-ai-asistent', 'Pretplata'], ['studio-ai-postavljanje', 'Postavljanje']]} className="mt-2 text-slate" />
            <a href="#razgovor" className={`${toForm} mt-7 lg:hidden`}>Zakažite razgovor <ArrowRight size={17} /></a>
            <p className="mt-8 text-[1rem] text-slate">
              Radije pišete izravno?{' '}
              <a href={`mailto:${COMPANY.email}`} onClick={() => track('contact_click', { method: 'email', page: 'ai-asistent' })} className="font-bold text-ink underline underline-offset-2 hover:text-sky">{COMPANY.email}</a>
            </p>
          </div>

          <div id="razgovor" className="scroll-mt-24 lg:col-span-6">
            <div className="border-2 border-ink bg-white p-6 shadow-[8px_8px_0_#0b0c0e] md:p-8">
              <h2 className="font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em]">Zakažite razgovor</h2>
              <p className="mb-6 mt-2 text-[1rem] text-slate">Napišite čime se bavite i kako danas primate termine. Javimo se e-mailom i dogovorimo 20 minuta.</p>
              <ContactForm
                idPrefix="razgovor"
                leadSource="ai_asistent"
                subjects={subjects}
                messagePlaceholder="Npr. frizerski salon, 3 frizerke, termine primamo telefonom i u bilježnicu. Imamo Instagram, nemamo stranicu."
              />
            </div>
          </div>
        </div>
      </section>

      {/* What it does, with an example call */}
      <section aria-labelledby="radi-title" className="border-t-2 border-ink px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="radi-title" className={h2}>Što radi</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {DOES.map(d => (
                <li key={d.title} className="border-t-2 border-ink pt-4">
                  <span className="block font-display text-[1.25rem] font-extrabold leading-tight">{d.title}</span>
                  <span className="mt-2 block text-[1rem] leading-relaxed text-slate">{d.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="lg:col-span-5">
            <figcaption className="font-display text-[15px] font-bold text-sky">Primjer poziva</figcaption>
            <ol className="mt-4 space-y-3 text-[1rem] leading-snug">
              <li className="max-w-[85%] bg-ink px-4 py-3 text-paper">Salon Škarice, dobar dan. Ovdje automatska asistentica. Kako vam mogu pomoći?</li>
              <li className="ml-auto max-w-[85%] border-2 border-ink bg-white px-4 py-3">Trebala bih šišanje i bojanje, može u četvrtak popodne?</li>
              <li className="max-w-[85%] bg-ink px-4 py-3 text-paper">U četvrtak je slobodno u 15:30 kod Ivane, traje dva sata. Da upišem?</li>
              <li className="ml-auto max-w-[85%] border-2 border-ink bg-white px-4 py-3">Može.</li>
              <li className="max-w-[85%] bg-ink px-4 py-3 text-paper">Upisano. Poslat ću vam poruku s terminom i linkom ako ga trebate premjestiti.</li>
            </ol>
          </figure>
        </div>
      </section>

      {/* Who it is for */}
      <section aria-labelledby="za-koga-title" className="bg-ink px-4 py-16 text-paper md:px-8 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <h2 id="za-koga-title" className={h2}>Za koga je</h2>
          <p className="mt-4 max-w-[48ch] text-[1.0625rem] opacity-80">Za svakoga tko radi po terminima, a telefon zvoni dok radi s kupcem.</p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FOR.map(f => (
              <li key={f} className="flex items-center gap-3 border-2 border-paper/25 px-5 py-4 font-display text-[1.125rem] font-extrabold">
                <Check size={18} strokeWidth={3} className="shrink-0 text-brand-green" />{f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we set it up + questions */}
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={h2}>Kako postavljamo</h2>
            <ol className="mt-10 space-y-7">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-4">
                  <span className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-brand-green font-display text-[1.125rem] font-extrabold">{i + 1}</span>
                  <span>
                    <span className="block font-display text-[1.25rem] font-extrabold leading-tight">{s.title}</span>
                    <span className="mt-1 block text-[1rem] text-slate">{s.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className={h2}>Pitanja</h2>
            <dl className="mt-10 space-y-7">
              {faq.map(f => (
                <div key={f.q} className="border-t-2 border-ink pt-4">
                  <dt className="font-display text-[1.25rem] font-extrabold leading-tight">{f.q}</dt>
                  <dd className="mt-2 text-[1rem] leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Last call */}
      <section className="bg-brand-green px-4 py-16 md:px-8 md:py-20">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-8">
          <p className="max-w-[22ch] font-display text-[clamp(1.75rem,1.2rem+2vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">Recite nam kako danas primate termine.</p>
          <a href="#razgovor" className={toForm}>Zakažite razgovor <ArrowRight size={17} /></a>
        </div>
      </section>
    </div>
  );
};

export default AiAsistent;
