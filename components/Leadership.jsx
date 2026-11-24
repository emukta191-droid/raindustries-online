'use client';

import { useEffect, useRef } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Reveal, { SectionLabel, ease } from './Reveal';
import { CheckIcon, PinIcon } from './Icons';
import { company, leadership } from '@/lib/site';

/* Static class maps so Tailwind can see every class at build time */
const toneStyles = {
  berry: {
    ring: 'from-berry to-sun',
    avatar: 'bg-berry text-white',
    chip: 'bg-berry/8 text-berry ring-berry/15',
    bar: 'bg-berry',
  },
  grass: {
    ring: 'from-grass to-sky',
    avatar: 'bg-grass text-white',
    chip: 'bg-grass/8 text-grass ring-grass/15',
    bar: 'bg-grass',
  },
};

const initials = (name) =>
  name
    .replace(/^Dr\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

function Stat({ value, suffix = '', plain = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (plain || !inView || !ref.current) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, plain]);

  // "Established 2020" should read as a year, not count up from 0
  if (plain) return <span>{value}</span>;
  return (
<span ref={ref}>0{suffix}</span>
  );
}

function LeaderCard({ person, index }) {
  const t = toneStyles[person.tone] ?? toneStyles.berry;

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, ease, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-7 ring-1 ring-leaf/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-leaf/10 sm:p-9"
    >
      <span aria-hidden className={'absolute inset-x-0 top-0 h-1.5 ' + t.bar} />

      <header className="flex items-center gap-5">
        <span className={'relative shrink-0 rounded-full bg-gradient-to-br p-[3px] ' + t.ring}>
          <span
            className={
              'grid h-20 w-20 place-items-center rounded-full border-4 border-white font-display text-2xl font-bold tracking-wide transition-transform duration-500 group-hover:scale-105 ' +
              t.avatar
            }
            aria-hidden
          >
            {initials(person.name)}
          </span>
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">{person.title}</p>
          <h3 className="mt-1 text-2xl font-bold leading-tight text-leaf sm:text-[1.7rem]">{person.name}</h3>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-ink/60">
            <PinIcon width={15} height={15} />
            {person.origin}, Bangladesh
          </p>
        </div>
      </header>

      <p className="mt-6 flex-1 leading-relaxed text-ink/70">{person.bio}</p>

      <div className="mt-7 border-t border-leaf/10 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">Leads</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {person.focus.map((f) => (
            <li
              key={f}
              className={'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ' + t.chip}
            >
              <CheckIcon width={14} height={14} />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function Leadership() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-title"
      className="relative overflow-hidden bg-cream py-20 md:py-28"
    >
      <div aria-hidden className="dots pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-sun/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* ---------- Company profile ---------- */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel>Company profile</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="leadership-title" className="mt-5 text-3xl font-bold leading-tight text-leaf sm:text-4xl lg:text-5xl">
                About <span className="text-berry">R A Industries</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">{company.overview}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 border-l-4 border-sun pl-4 text-base font-medium italic text-leaf sm:text-lg">
                {company.mission}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Sectors">
                {company.sectors.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-leaf ring-1 ring-leaf/10"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* brands card */}
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-leaf p-7 text-white shadow-2xl shadow-leaf/20 sm:p-8">
              <div aria-hidden className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-white/5" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sun">Our brands</p>
              <h3 className="mt-2 text-2xl font-bold">Trusted names, one family</h3>
              <ul className="relative mt-6 space-y-3">
                {company.brands.map((b, i) => (
                  <motion.li
                    key={b.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: 0.25 + i * 0.1 }}
                    className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10 transition-colors hover:bg-white/[0.12]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sun font-display text-lg font-bold text-leaf">
                      {b.name[0]}
                    </span>
                    <span>
                      <span className="block font-display text-lg font-bold leading-tight">{b.name}</span>
                      <span className="block text-sm text-white/70">{b.note}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ---------- Key figures ---------- */}
        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-leaf/10 ring-1 ring-leaf/10 lg:grid-cols-4">
            {company.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse bg-white px-5 py-7 text-center">
                <dt className="mt-1 text-xs font-medium text-ink/60 sm:text-sm">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-leaf sm:text-4xl">
                  <Stat value={s.value} suffix={s.suffix} plain={s.plain} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* ---------- Board of Directors ---------- */}
        <div className="mt-24 lg:mt-28">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <SectionLabel>Leadership</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-leaf sm:text-4xl lg:text-5xl">
                Our Board of <span className="text-berry">Directors</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-ink/70 sm:text-lg">
                The people who steer R A Industries, from the factory floor to every market we serve.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {leadership.map((person, i) => (
              <LeaderCard key={person.name} person={person} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
