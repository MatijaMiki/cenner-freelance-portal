import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNotify } from '../contexts/NotifyContext';
import { useLanguage, useT } from '../i18n';
import { API } from '../lib/api';
import type { PointsSummary, PointsWay } from '../lib/api';
import SEO from '../components/SEO';

// What a signed-out visitor sees. The same numbers as the server's rules (cenner-crm,
// server/services/points.js); a signed-in member always gets them from the server.
const DEFAULT_WAYS: PointsWay[] = [
  { kind: 'daily_visit', points: 5, perDay: 1, doneToday: null },
  { kind: 'message', points: 5, perDay: 1, doneToday: null },
  { kind: 'proposal', points: 10, perDay: 3, doneToday: null },
  { kind: 'community_post', points: 10, perDay: 1, doneToday: null },
  { kind: 'community_comment', points: 3, perDay: 3, doneToday: null },
  { kind: 'listing', points: 10, perDay: 1, doneToday: null },
  { kind: 'review_given', points: 10, perDay: 0, doneToday: null },
  { kind: 'review_received', points: 30, perDay: 0, doneToday: null },
  { kind: 'job_done', points: 50, perDay: 0, doneToday: null },
];
const DEFAULT_COSTS = { boost: 400, pro: 2000, streakDays: 7, streakBonus: 25 };

// English is the key; Croatian comes from i18n.
const KIND_LABEL: Record<string, string> = {
  daily_visit: 'Sign in to Cenner',
  message: 'Send a message',
  proposal: 'Send an offer on a job',
  community_post: 'Write a post in Community',
  community_comment: 'Comment in Community',
  listing: 'Publish a listing',
  review_given: 'Leave a review',
  review_received: 'Get a review',
  job_done: 'Finish a paid job',
  streak: '7 days in a row',
  redeem_boost: 'Listing boost, 7 days',
  redeem_pro: 'Month of Pro',
};
const KIND_LINK: Record<string, string> = {
  message: '/messages',
  proposal: '/marketplace',
  community_post: '/community',
  community_comment: '/community',
  listing: '/profile',
};

/** "1 bod, 2 boda, 5 bodova" / "1 point, 2 points". */
function pointsWord(n: number, lang: string): string {
  const abs = Math.abs(n);
  if (lang !== 'HR') return abs === 1 ? 'point' : 'points';
  const d = abs % 10, h = abs % 100;
  if (d === 1 && h !== 11) return 'bod';
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return 'boda';
  return 'bodova';
}

const fmtDate = (iso: string | null | undefined, lang: string) =>
  // Croatian dates end in a full stop ("8. siječnja 2027."); it is dropped so a sentence can end after one.
  iso ? new Date(iso).toLocaleDateString(lang === 'HR' ? 'hr-HR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\.$/, '') : '';

const card = 'bg-white border-2 border-ink';
const label = 'text-xs font-black text-slate uppercase tracking-[0.2em]';
const primaryBtn = 'inline-flex items-center justify-center border-2 border-ink bg-sky px-6 py-3 font-display text-[15px] font-bold text-white transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#0b0c0e] disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:cursor-not-allowed';

/** A bar that fills as the balance nears a reward's cost. */
const Progress: React.FC<{ have: number; cost: number }> = ({ have, cost }) => (
  <div className="h-3 border-2 border-ink bg-paper2" role="progressbar" aria-valuemin={0} aria-valuemax={cost} aria-valuenow={Math.min(have, cost)}>
    <div className="h-full bg-leaf" style={{ width: `${Math.min(100, (have / cost) * 100)}%` }} />
  </div>
);

const Points: React.FC = () => {
  const { user } = useAuth();
  const notify = useNotify();
  const t = useT();
  const { lang } = useLanguage();
  const [data, setData] = useState<PointsSummary | null>(null);
  const [loading, setLoading] = useState(!!user);
  const [failed, setFailed] = useState(false);
  const [listingId, setListingId] = useState('');
  const [busy, setBusy] = useState<'' | 'boost' | 'pro'>('');

  const load = () => API.getPoints().then((d) => { setData(d); setFailed(false); });

  useEffect(() => {
    if (!user) { setData(null); setLoading(false); return; }
    setLoading(true);
    load().catch(() => setFailed(true)).finally(() => setLoading(false));
  }, [user?.id]);

  const balance = data?.balance ?? 0;
  const ways = data?.ways ?? DEFAULT_WAYS;
  const daily = ways.filter((w) => w.perDay > 0);
  const perThing = ways.filter((w) => w.perDay === 0);
  const boostCost = data?.rewards.boost.cost ?? DEFAULT_COSTS.boost;
  const proCost = data?.rewards.pro.cost ?? DEFAULT_COSTS.pro;
  const streakDays = data?.streakDays ?? DEFAULT_COSTS.streakDays;
  const streakBonus = data?.streakBonus ?? DEFAULT_COSTS.streakBonus;
  const streak = data?.streak ?? 0;
  const toBonus = streakDays - (streak % streakDays);
  const pro = data?.rewards.pro;
  const pts = (n: number) => `${n} ${t(pointsWord(n, lang))}`;

  const redeem = async (reward: 'boost' | 'pro') => {
    const cost = reward === 'boost' ? boostCost : proCost;
    const what = reward === 'boost' ? t('a 7-day boost for this listing') : t('a month of Pro');
    const ok = await notify.confirm(`${t('Spend')} ${pts(cost)} ${t('on')} ${what}?`, { confirmLabel: t('Spend points'), cancelLabel: t('Cancel') });
    if (!ok) return;
    setBusy(reward);
    try {
      const res = await API.redeemPoints(reward, reward === 'boost' ? listingId : undefined);
      notify.toast(
        reward === 'boost'
          ? `${t('Listing boosted until')} ${fmtDate(res.boostedUntil, lang)}.`
          : `${t('Pro is on until')} ${fmtDate(res.proUntil, lang)}.`,
        'success',
      );
      await load().catch(() => {});
    } catch {
      notify.toast(t('That did not go through, and no points were taken. Please try again.'), 'error');
    } finally {
      setBusy('');
    }
  };

  const proBlocked = pro && !pro.available
    ? (pro.reason === 'higher_plan' ? t('You are on a higher plan already.') : t('You are on a paid plan already.'))
    : '';

  return (
    <div className="relative min-h-screen pt-12 pb-24 px-4 overflow-hidden">
      <SEO noIndex title={t('Points')} description={t('Collect points for what you do on Cenner every day and spend them on a listing boost or a month of Pro.')} />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* ── Balance ── */}
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="min-w-0">
            <p className="text-[12px] font-black uppercase tracking-[0.3em] text-leaf mb-2">{t('Points')}</p>
            {user ? (
              <>
                <h1 className="text-5xl md:text-7xl font-black text-ink tracking-tighter tabular-nums leading-none mb-3">
                  {loading ? '…' : balance}
                  <span className="ml-3 text-2xl md:text-3xl tracking-tight text-slate">{t(pointsWord(balance, lang))}</span>
                </h1>
                <p className="text-slate font-medium max-w-2xl">
                  {t('Collect points for what you do on Cenner every day and spend them on a listing boost or a month of Pro.')}
                </p>
              </>
            ) : (
              <>
                <h1 className="text-4xl md:text-5xl font-black text-ink tracking-tighter mb-3">{t('Points for what you already do')}</h1>
                <p className="text-slate font-medium max-w-2xl mb-6">
                  {t('Collect points for what you do on Cenner every day and spend them on a listing boost or a month of Pro.')}
                </p>
                <Link to="/auth" state={{ from: '/points' }} className={primaryBtn}>{t('Log in or sign up')}</Link>
              </>
            )}
          </div>

          {user && (
            <div className={`${card} p-5 lg:w-[22rem]`}>
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <span className={label}>{t('Days in a row')}</span>
                <span className="text-2xl font-black text-ink tabular-nums">{streak}</span>
              </div>
              <div className="flex gap-1.5 mb-3" aria-hidden="true">
                {Array.from({ length: streakDays }, (_, i) => (
                  <span key={i} className={`h-3 flex-1 border-2 border-ink ${i < (streak % streakDays || (streak > 0 ? streakDays : 0)) ? 'bg-leaf' : 'bg-paper2'}`} />
                ))}
              </div>
              <p className="text-sm text-slate">
                {streak > 0 && streak % streakDays === 0
                  ? `${t('Bonus collected today:')} +${streakBonus}.`
                  : `${t('Days until the bonus:')} ${toBonus}. ${t('Bonus:')} +${streakBonus}.`}
              </p>
            </div>
          )}
        </div>

        {failed && (
          <p className="mb-10 border-2 border-ink bg-paper2 px-5 py-4 text-sm font-bold text-ink">
            {t('Your points could not be loaded. Refresh the page to try again.')}
          </p>
        )}

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* ── How to earn ── */}
          <section className="min-w-0">
            <h2 className={`${label} mb-5`}>{user ? t('Today') : t('Every day')}</h2>
            <ul className={`${card} divide-y-2 divide-ink`}>
              {daily.map((w) => {
                const done = w.doneToday ?? 0;
                const full = user && done >= w.perDay;
                const name = t(KIND_LABEL[w.kind] || w.kind);
                return (
                  <li key={w.kind} className="flex items-center gap-4 px-5 py-4">
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center border-2 border-ink ${full ? 'bg-leaf text-white' : 'bg-white text-transparent'}`}>
                      <Check size={15} strokeWidth={3} />
                    </span>
                    <span className="min-w-0 flex-1">
                      {KIND_LINK[w.kind] && !full
                        ? <Link to={KIND_LINK[w.kind]} className="font-display text-[15px] font-bold text-ink underline decoration-2 underline-offset-4 hover:text-sky">{name}</Link>
                        : <span className={`font-display text-[15px] font-bold ${full ? 'text-slate' : 'text-ink'}`}>{name}</span>}
                      {w.perDay > 1 && (
                        <span className="block text-[13px] text-slate tabular-nums">
                          {user ? `${done} / ${w.perDay} ${t('today')}` : `${t('up to')} ${w.perDay} ${t('a day')}`}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 font-black text-ink tabular-nums">+{w.points}</span>
                  </li>
                );
              })}
            </ul>

            <h2 className={`${label} mt-10 mb-5`}>{t('Every time')}</h2>
            <ul className={`${card} divide-y-2 divide-ink`}>
              {perThing.map((w) => (
                <li key={w.kind} className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="font-display text-[15px] font-bold text-ink">{t(KIND_LABEL[w.kind] || w.kind)}</span>
                  <span className="shrink-0 font-black text-ink tabular-nums">+{w.points}</span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="font-display text-[15px] font-bold text-ink">{t('7 days in a row')}</span>
                <span className="shrink-0 font-black text-ink tabular-nums">+{streakBonus}</span>
              </li>
            </ul>
          </section>

          {/* ── What to spend on ── */}
          <section className="min-w-0">
            <h2 className={`${label} mb-5`}>{t('Spend points')}</h2>

            <div className={`${card} p-6 mb-6`}>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h3 className="text-xl font-black text-ink tracking-tight">{t('Listing boost, 7 days')}</h3>
                <span className="shrink-0 font-black text-ink tabular-nums">{pts(boostCost)}</span>
              </div>
              <p className="text-sm text-slate mb-4">{t('Your listing is shown as sponsored, ahead of the others, for a week. Boost again and the days are added on.')}</p>
              {user && (
                <>
                  <Progress have={balance} cost={boostCost} />
                  <p className="mt-2 mb-4 text-[13px] text-slate tabular-nums">
                    {balance >= boostCost ? t('You have enough points.') : `${t('Still needed:')} ${pts(boostCost - balance)}`}
                  </p>
                  {data && data.listings.length === 0 ? (
                    <p className="text-sm text-ink">
                      {t('You have no listings yet.')}{' '}
                      <Link to="/profile" className="font-bold underline decoration-2 underline-offset-4 hover:text-sky">{t('Publish a listing')}</Link>
                    </p>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <select
                        value={listingId}
                        onChange={(e) => setListingId(e.target.value)}
                        aria-label={t('Choose a listing')}
                        className="min-w-0 flex-1 bg-white border-2 border-ink px-4 py-3 text-sm text-ink"
                      >
                        <option value="">{t('Choose a listing')}</option>
                        {data?.listings.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.title}{l.boostedUntil ? ` (${t('boosted until')} ${fmtDate(l.boostedUntil, lang)})` : ''}
                          </option>
                        ))}
                      </select>
                      <button onClick={() => redeem('boost')} disabled={!listingId || balance < boostCost || busy !== ''} className={primaryBtn}>
                        {busy === 'boost' ? t('Working…') : t('Boost')}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className={`${card} p-6`}>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h3 className="text-xl font-black text-ink tracking-tight">{t('Month of Pro')}</h3>
                <span className="shrink-0 font-black text-ink tabular-nums">{pts(proCost)}</span>
              </div>
              <p className="text-sm text-slate mb-4">
                {t('The Pro plan for one month: a lower fee on your jobs and 3 boosts a month. No card, and it ends by itself.')}{' '}
                <Link to="/subscription" className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-sky">{t('What Pro includes')}</Link>
              </p>
              {user && (
                <>
                  <Progress have={balance} cost={proCost} />
                  <p className="mt-2 mb-4 text-[13px] text-slate tabular-nums">
                    {proBlocked || (balance >= proCost ? t('You have enough points.') : `${t('Still needed:')} ${pts(proCost - balance)}`)}
                  </p>
                  {data?.proUntil && (
                    <p className="mb-4 text-sm font-bold text-ink">{t('Pro is on until')} {fmtDate(data.proUntil, lang)}. {t('Another month is added on the end.')}</p>
                  )}
                  <button onClick={() => redeem('pro')} disabled={!pro?.available || balance < proCost || busy !== ''} className={primaryBtn}>
                    {busy === 'pro' ? t('Working…') : t('Take a month of Pro')}
                  </button>
                </>
              )}
            </div>

            {/* ── History ── */}
            {user && data && data.history.length > 0 && (
              <>
                <h2 className={`${label} mt-10 mb-5`}>{t('Latest')}</h2>
                <ul className={`${card} divide-y-2 divide-ink`}>
                  {data.history.slice(0, 10).map((h) => (
                    <li key={h.id} className="flex items-center justify-between gap-4 px-5 py-3">
                      <span className="min-w-0">
                        <span className="block truncate font-display text-[14px] font-bold text-ink">{t(KIND_LABEL[h.kind] || h.kind)}</span>
                        <span className="block text-[13px] text-slate">{fmtDate(h.createdAt, lang)}</span>
                      </span>
                      <span className={`shrink-0 font-black tabular-nums ${h.points < 0 ? 'text-slate' : 'text-leaf'}`}>
                        {h.points > 0 ? `+${h.points}` : h.points}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>

        <p className="mt-12 max-w-3xl text-[13px] text-slate">
          {t('Points are earned by accounts with a confirmed email. They are not money: they cannot be paid out, bought, or passed to another account, and they are spent only on the rewards shown here. Cenner can change what earns points and what the rewards cost.')}
        </p>
      </div>
    </div>
  );
};

export default Points;
