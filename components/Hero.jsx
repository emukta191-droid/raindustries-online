'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ease } from './Reveal';
import { ArrowIcon, LeafIcon, ShieldIcon, WhatsAppIcon } from './Icons';
import { waLink } from '@/lib/site';

const lines = ['100% Pure &', 'Nutritious', 'Food, Personal  and skincare Products'];

const stats = [
  { v: '2', l: 'Own factories' },
  { v: '100%', l: 'Pure & natural' },
  { v: '10+', l: 'Product lines' },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 700], [0, -80]);
  const blobY = useTransform(scrollY, [0, 700], [0, 60]);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-mist via-cream to-[#e3f1f6] pt-24 md:pt-32"
    >
      {/* background decoration */}
      <div className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_60%)]" />
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-grass/25 via-sky/15 to-berry/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 md:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-berry ring-1 ring-berry/15 backdrop-blur"
          >
            <LeafIcon width={16} height={16} /> Importer · Manufacturer & Supplier
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] text-leaf sm:text-6xl xl:text-7xl">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1.5">
                <motion.span
                  className={'block ' + (i === 1 ? 'text-berry' : '')}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, ease, delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.6 }}
            className="mx-auto mt-6 max-w-xl text-base text-ink/70 sm:text-lg lg:mx-0"
          >
            Your trusted food manufacturing partner. From Sunrise mustard oil and glycerine to baking
            powder, corn flour and MSG, every product comes straight from our own factories in Bangladesh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.75 }}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-leaf px-7 py-4 font-semibold text-white shadow-xl shadow-leaf/25 transition hover:-translate-y-0.5 hover:bg-leaf-dark"
            >
              Shop Products
              <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={waLink('Hello R A Industries, I would like to know about your products and prices.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-leaf ring-1 ring-leaf/15 transition hover:-translate-y-0.5 hover:ring-leaf/40"
            >
              <WhatsAppIcon className="text-[#25D366]" /> Order on WhatsApp
            </a>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.95 } } }}
            className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-3 lg:mx-0"
          >
            {stats.map((s) => (
              <motion.div
                key={s.l}
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { ease, duration: 0.6 } } }}
                className="rounded-2xl bg-white/70 px-3 py-4 text-center ring-1 ring-leaf/10 backdrop-blur"
              >
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-2xl font-bold text-leaf sm:text-3xl">{s.v}</dd>
                <dd className="mt-0.5 text-[11px] font-medium text-ink/60 sm:text-xs">{s.l}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        {/* product visual */}
        <motion.div
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.25 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute inset-6 -z-10 rounded-[3rem] bg-gradient-to-tr from-sky/30 via-grass/25 to-berry/25 blur-2xl" />
          <div className="overflow-hidden rounded-[2.5rem] bg-white p-2 shadow-2xl shadow-leaf/20 ring-1 ring-leaf/10">
            <img
              src="/img/hero.jpg"
              alt="Sunrise mustard oil, glycerine, baking powder, beet lobon, detergent, Shanghai-Moto MSG, milk powder and corn flour"
              width={1400}
              height={1129}
              fetchPriority="high"
              className="aspect-[1400/1129] w-full rounded-[2rem] object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6, ease }}
            className="absolute -left-2 bottom-8 sm:-left-8"
          >
            <div className="flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-leaf/10">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-grass/10 text-grass">
                <ShieldIcon />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-sm font-bold text-leaf">Halal certified</span>
                <span className="text-xs text-ink/60">Safe for every kitchen</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.6, ease }}
            className="absolute -right-2 top-8 sm:-right-6"
          >
            <div className="animate-float rounded-2xl bg-berry px-4 py-3 text-white shadow-xl shadow-berry/30 [animation-delay:1.5s]">
              <span className="block font-display text-xl font-bold leading-none">Wholesale</span>
              <span className="text-xs text-white/80">&amp; retail supply</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
