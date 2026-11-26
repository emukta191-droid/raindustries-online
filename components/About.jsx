'use client';

import { useEffect, useRef } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Reveal, { SectionLabel, ease } from './Reveal';
import { FactoryIcon, GlobeIcon, PinIcon, TruckIcon } from './Icons';
import { site } from '@/lib/site';

const pillars = [
  {
    icon: GlobeIcon,
    title: 'Import',
    text: 'We source quality ingredients and products such as MSG and milk powder from trusted international manufacturers.',
    tone: 'bg-sky/10 text-sky',
  },
  {
    icon: FactoryIcon,
    title: 'Manufacture',
    text: 'Our two factories produce and pack the Sunrise range with careful hygiene and clean , honest packaging, Mustard oil, Tasting salt, Bit salt, Atta, Flour, Baking powder, Corn flour and  Glycerin etc.',
    tone: 'bg-grass/10 text-grass',
  },
  {
    icon: TruckIcon,
    title: 'Supply',
    text: 'Shops, distributors, bakeries and restaurants get dependable stock at wholesale rates, delivered nationwide.',
    tone: 'bg-berry/10 text-berry',
  },
];

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        {/* image collage */}
        <div className="relative order-2 lg:order-1">
          <Reveal x={-30} y={0} className="relative">
            <img
              src="/img/oils.jpg"
              alt="Sunrise mustard oil in three bottle sizes, beet lobon and glycerine"
              width={900}
              height={675}
              loading="lazy"
              className="aspect-[4/3] w-[85%] rounded-[2rem] object-cover shadow-2xl shadow-leaf/15"
            />
          </Reveal>
          <Reveal delay={0.2} className="absolute -bottom-10 right-0 w-[52%]">
            <img
              src="/img/msg.jpg"
              alt="Shanghai-Moto monosodium glutamate packs"
              width={900}
              height={675}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[1.5rem] border-[6px] border-white object-cover shadow-2xl shadow-leaf/20"
            />
          </Reveal>
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.4 }}
            className="absolute -top-6 right-6 grid h-28 w-28 place-items-center rounded-full bg-sun text-center text-leaf shadow-xl sm:right-14"
          >
            <span className="font-display leading-none">
              <span className="block text-3xl font-extrabold">100%</span>
              <span className="text-xs font-bold uppercase tracking-wider">Pure</span>
            </span>
          </motion.div>
        </div>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionLabel>About us</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-leaf sm:text-4xl lg:text-5xl">
              Made in our own factories. <span className="text-berry">Trusted</span> in every kitchen.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base text-ink/70 sm:text-lg">
              R A Industries does all three: we import, we manufacture and we supply. Our Sunrise brand
              covers everyday essentials, from mustard oil and beet lobon to baking powder, corn flour and
              glycerine. Every pack is made with pure ingredients so your customers can buy with
              confidence.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 grid grid-cols-3 divide-x divide-leaf/10 rounded-3xl bg-cream p-5 ring-1 ring-leaf/10">
              <div className="px-2 text-center">
                <p className="font-display text-3xl font-bold text-leaf sm:text-4xl">
                  <Counter to={2} />
                </p>
                <p className="mt-1 text-xs font-medium text-ink/60 sm:text-sm">Factories</p>
              </div>
              <div className="px-2 text-center">
                <p className="font-display text-3xl font-bold text-leaf sm:text-4xl">
                  <Counter to={10} suffix="+" />
                </p>
                <p className="mt-1 text-xs font-medium text-ink/60 sm:text-sm">Product lines</p>
              </div>
              <div className="px-2 text-center">
                <p className="font-display text-3xl font-bold text-leaf sm:text-4xl">
                  <Counter to={100} suffix="%" />
                </p>
                <p className="mt-1 text-xs font-medium text-ink/60 sm:text-sm">Pure ingredients</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* three pillars */}
      <div className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:mt-32">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="grid gap-5 md:grid-cols-3"
        >
          {pillars.map(({ icon: Icon, title, text, tone }) => (
            <motion.article
              key={title}
              variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-cream p-7 ring-1 ring-leaf/10 transition-shadow hover:shadow-xl hover:shadow-leaf/10"
            >
              <span className={'grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-6 ' + tone}>
                <Icon width={26} height={26} />
              </span>
              <h3 className="mt-5 text-2xl font-bold text-leaf">{title}</h3>
              <p className="mt-2 text-ink/70">{text}</p>
            </motion.article>
          ))}
        </motion.div>

        {/* factories */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {site.factories.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1}>
              <div className="flex items-start gap-4 rounded-3xl bg-leaf p-6 text-white">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-sun">
                  <PinIcon />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{f.name}</h3>
                  <p className="mt-1 text-white/75">{f.address}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
