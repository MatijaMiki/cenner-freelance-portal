/**
 * The first-byte HTML text of a page, built from its markdown version (lib/md/pages/*).
 *
 * WHY: the site is a React SPA, so crawlers and AI fetchers that don't run JavaScript used to get
 * the same ~1,150 characters of homepage shell copy on /, /subscription, /services, /cjenik, every
 * /service/:id and /freelancer/:id (OpenAEO audit, 2026-11-30). The markdown renderers already hold
 * each page's real copy and prices, read from the same i18n and price list the React pages use, so
 * the HTML text and the page can't drift. scripts/prerender-static-routes.mjs bakes this into the
 * static shells at build time; api/render.js uses it for listings and profiles at request time.
 * React replaces it once the app boots (same mechanism as the blog posts' prerendered text).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { COMPANY, companyAddress } from '../company';
import { clean, type MdPage } from './format';
import { renderMarkdownPath } from './registry';
import { SITE, keyFacts } from './site-files';

const esc = (s: string): string =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Absolute links back to site paths, so the HTML stays on the HTML pages. */
const relativize = (html: string): string => html.replace(/href="https:\/\/cenner\.hr(\/[^"]*)?"/g, (_m, p) => `href="${p || '/'}"`);

const mdToHtml = (md: string): string =>
  relativize(renderToStaticMarkup(createElement(ReactMarkdown, { remarkPlugins: [remarkGfm] }, md)));

const CSS = `<style>
.cp{max-width:820px;font-size:18px;line-height:1.7;color:#1d2026}
.cp h2{font-size:30px;font-weight:800;line-height:1.15;margin:48px 0 14px;color:#0b0c0e}
.cp h3{font-size:22px;font-weight:800;margin:32px 0 10px;color:#0b0c0e}
.cp p{margin:0 0 18px}.cp ul,.cp ol{margin:0 0 18px;padding-left:24px}.cp li{margin:0 0 6px}
.cp a{color:#002ca5}.cp strong{color:#0b0c0e}
.cp table{border-collapse:collapse;margin:0 0 24px;font-size:16px}.cp th,.cp td{border:1px solid #d6d9de;padding:8px 12px;text-align:left}
</style>`;

const NAV_HR: [string, string][] = [
  ['/marketplace', 'Marketplace'], ['/services', 'Usluge'], ['/subscription', 'Cijene'], ['/cjenik', 'Cjenik'],
  ['/sigurno-placanje', 'Kako funkcionira plaćanje'], ['/blog', 'Blog'], ['/about', 'O nama i kontakt'], ['/en', 'English'],
];
const NAV_EN: [string, string][] = [
  ['/en/marketplace', 'Marketplace'], ['/en/services', 'Services'], ['/en/subscription', 'Pricing'],
  ['/en/about', 'About and contact'], ['/', 'Hrvatski'],
];

/** Who runs the site, on every page: the obrt, its numbers and contact (lib/company.ts). */
function companyFooter(lang: 'HR' | 'EN'): string {
  const nav = (lang === 'EN' ? NAV_EN : NAV_HR)
    .map(([href, text]) => `<a href="${href}" style="color:#5d6470;margin-right:16px;">${esc(text)}</a>`)
    .join('');
  return `<footer style="margin-top:72px;border-top:2px solid #0b0c0e;padding-top:20px;font-size:14px;line-height:1.7;color:#5d6470;">
          <nav aria-label="${lang === 'EN' ? 'Main navigation' : 'Glavna navigacija'}" style="margin:0 0 16px;">${nav}</nav>
          <p style="margin:0;">${esc(COMPANY.legalName)}<br />${esc(companyAddress)}, ${lang === 'EN' ? 'Croatia' : esc(COMPANY.country)} · OIB ${COMPANY.oib} · MB ${COMPANY.mb}<br /><a href="mailto:${COMPANY.email}" style="color:#5d6470;">${COMPANY.email}</a> · <a href="${COMPANY.phoneHref}" style="color:#5d6470;">${esc(COMPANY.phone)}</a></p>
        </footer>`;
}

/** An MdPage laid out as the page's <main>. Starts with the same tag the shell's <main> does, so it swaps in place. */
export function pageToHtml(page: MdPage): string {
  const related = (page.related || []).filter((r) => r.href);
  return `<main style="max-width:1100px;margin:0 auto;padding:72px 24px;font-family:Inter,sans-serif;color:#0b0c0e;">
        ${CSS}
        <h1 style="font-size:48px;font-weight:800;line-height:1.05;margin:0 0 20px;max-width:960px;">${esc(clean(page.title))}</h1>
        <p style="font-size:20px;line-height:1.55;color:#5d6470;max-width:760px;margin:0 0 40px;">${esc(clean(page.summary))}</p>
        ${page.lastUpdated ? `<p style="font-size:14px;color:#5d6470;margin:-24px 0 32px;">Ažurirano: <time datetime="${page.lastUpdated}">${page.lastUpdated}</time></p>` : ''}
        <div class="cp">${mdToHtml(page.body)}</div>
        ${related.length ? `<aside class="cp" style="margin-top:48px;"><h2>Povezano</h2><ul>${related.map((r) => `<li><a href="${esc(r.href.replace(/^https:\/\/cenner\.hr/, '') || '/')}">${esc(r.text)}</a></li>`).join('')}</ul></aside>` : ''}
        ${companyFooter('HR')}
      </main>`;
}

/** The HTML text for a Croatian path, or null when it has no markdown version (or the entity is gone). */
export async function htmlBodyFor(path: string): Promise<string | null> {
  const page = await renderMarkdownPath(path);
  return page ? pageToHtml(page) : null;
}

/**
 * The English pages (/en/...) have no markdown version of their own, so they carry the English
 * description of Cenner (the same one llms.txt opens with) and the key facts, prices included.
 */
export function englishBodyFor(title: string, description: string): string {
  return `<main style="max-width:1100px;margin:0 auto;padding:72px 24px;font-family:Inter,sans-serif;color:#0b0c0e;">
        ${CSS}
        <h1 style="font-size:48px;font-weight:800;line-height:1.05;margin:0 0 20px;">${esc(title.replace(/ \| Cenner$/, ''))}</h1>
        <p style="font-size:20px;line-height:1.55;color:#5d6470;max-width:760px;margin:0 0 40px;">${esc(description)}</p>
        <div class="cp">
          <p>${esc(SITE.description)}</p>
          <h2>Key facts</h2>
          <p>${esc(keyFacts())}</p>
          <h2>How payment works</h2>
          <p>The buyer pays through Cenner (Stripe). Cenner holds the money and releases it to the freelancer only after the buyer accepts the delivery; milestone contracts get 72 hours to review each stage, and disputes are handled by the Cenner team. Full details in Croatian: <a href="/sigurno-placanje">Kako funkcionira plaćanje</a>.</p>
          <p><a href="/en/marketplace">Browse the marketplace</a> · <a href="/en/services">See our services</a> · <a href="/en/freelancers-croatia">Freelancers in Croatia</a> · <a href="/cjenik">Price list (HR)</a></p>
        </div>
        ${companyFooter('EN')}
      </main>`;
}
