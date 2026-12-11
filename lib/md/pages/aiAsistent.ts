/** /ai-asistent as markdown. Keep in step with pages/AiAsistent.tsx. Prices from the price list. */
import { blocks, h2, h3, link, type PageModule } from '../format';
import { priceItem } from '../../cjenik.js';

const eur = (id: string) => {
  const it = priceItem(id);
  return `${it.unit === 'from' ? 'od ' : ''}${it.price} €${it.unit === 'month' ? ' mjesečno' : ''} (bazna cijena ${it.anchor.price} €)`;
};

const DOES: [string, string][] = [
  ['Javlja se na telefon', 'Kad vi ne možete. Kupac kaže što treba, asistentica nađe slobodan termin i upiše ga.'],
  ['Vodi rokovnik', 'Pozivi, online rezervacije i termini koje upišete sami završe na istom mjestu.'],
  ['Podsjeća kupce', 'SMS-om, e-mailom ili pozivom, kako kupac odabere.'],
  ['Kupac sam premješta termin', 'U poruci dobije link: vidi termin, premjesti ga ili otkaže, bez zvanja.'],
];

export const render: PageModule['render'] = () => ({
  title: 'AI asistent za pozive i termine',
  summary:
    'AI asistent koji se javlja na telefon, upisuje termine u rokovnik i podsjeća kupce. Cenner ga postavlja za salone, ordinacije, servise i obrtnike koji rade po terminima.',
  path: '/ai-asistent',
  body: blocks(
    `Pretplata: ${eur('studio-ai-asistent')}. Postavljanje: ${eur('studio-ai-postavljanje')}, ovisno o onome što već imate (broj, kalendar, stranica); od nule je skuplje. Pozivi i SMS po stvarnom trošku, bez marže.`,
    h2('Što radi'),
    ...DOES.map(([n, b]) => blocks(h3(n), b)),
    h2('Za koga je'),
    'Frizerski i kozmetički saloni, fizioterapija i masaže, stomatološke ordinacije, auto servisi i svi obrtnici koji rade po terminima.',
    h2('Kako postavljamo'),
    '1. Razgovor od 20 minuta. 2. Pregled onoga što imate. 3. Postavljanje: cjenik, radno vrijeme, pravila, preusmjeravanje broja. 4. Obuka; pretplata kreće tek tada.',
    h2('Podaci i AI'),
    'Asistentica na početku poziva kaže da je automatska (EU Zakon o umjetnoj inteligenciji). Podaci su u EU, pamti se samo ono što treba za termin, razgovori se ne snimaju. Broj telefona ostaje vaš.',
    `Zakažite razgovor: ${link('cenner.hr/ai-asistent', 'https://cenner.hr/ai-asistent')}`,
  ),
  related: [
    { text: 'Cjenik', href: '/cjenik' },
    { text: 'Usluge', href: '/services' },
  ],
});
