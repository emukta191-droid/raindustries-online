'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { SectionLabel, ease } from './Reveal';
import { useCart } from './Providers';
import { categories, products, waLink } from '@/lib/site';
import { ArrowIcon, BagIcon, CheckIcon, MinusIcon, PlusIcon, WhatsAppIcon } from './Icons';

const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));
const catTone = {
  food: 'bg-grass text-white',
  bakery: 'bg-sky text-white',
  care: 'bg-berry text-white',
};

// React 19: `ref` is a normal prop. AnimatePresence popLayout needs it on the DOM node.
function ProductCard({ p, index, ref }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add(p.id, qty);
    setAdded(true);
    setQty(1);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, ease, delay: Math.min(index, 8) * 0.04 }}
      className={
        'group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-leaf/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-leaf/15 ' +
        (p.wide ? 'sm:col-span-2' : '')
      }
    >
      <div className={'relative overflow-hidden ' + (p.wide ? 'bg-white' : 'bg-gradient-to-b from-mist to-white')}>
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className={
            'h-60 w-full transition-transform duration-700 ease-out group-hover:scale-[1.06] ' +
            (p.wide ? 'object-contain p-3' : 'object-cover object-center')
          }
        />
        <span className={'absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold ' + catTone[p.category]}>
          {catLabel[p.category]}
        </span>
        {p.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-leaf shadow-sm">
            {p.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-ink">{p.name}</h3>
        <p className="mt-1.5 flex-1 text-sm text-ink/65">{p.desc}</p>

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="rounded-full bg-cream px-3 py-1 font-medium text-ink/70 ring-1 ring-leaf/10">{p.pack}</span>
          <span className="font-semibold text-berry">Price on request</span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center rounded-full bg-cream ring-1 ring-leaf/10">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid h-10 w-10 place-items-center rounded-full text-leaf transition hover:bg-white disabled:opacity-40"
              aria-label={`Decrease quantity of ${p.name}`}
              disabled={qty <= 1}
            >
              <MinusIcon width={16} height={16} />
            </button>
            <span className="w-7 text-center text-sm font-bold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(999, q + 1))}
              className="grid h-10 w-10 place-items-center rounded-full text-leaf transition hover:bg-white"
              aria-label={`Increase quantity of ${p.name}`}
            >
              <PlusIcon width={16} height={16} />
            </button>
          </div>

          <motion.button
            type="button"
            onClick={onAdd}
            whileTap={{ scale: 0.95 }}
            className={
              'relative flex h-10 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-semibold text-white transition-colors ' +
              (added ? 'bg-grass' : 'bg-leaf hover:bg-berry')
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span
                  key="ok"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <CheckIcon width={18} height={18} /> Added
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <BagIcon width={18} height={18} /> Add to order
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Products() {
  const [cat, setCat] = useState('all');
  const list = cat === 'all' ? products : products.filter((p) => p.category === cat);

  return (
    <section id="products" className="relative bg-cream py-20 md:py-28">
      <div className="dots pointer-events-none absolute inset-x-0 top-0 h-72 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>Our products</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-leaf sm:text-4xl lg:text-5xl">
                From the kitchen shelf to the dressing table
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-ink/70 sm:text-lg">
                Add what you need to your order list, then send it to us on WhatsApp. We reply quickly with
                today&apos;s prices, pack sizes and delivery details.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="w-full lg:w-auto">
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            >
              <div className="flex gap-1 rounded-full bg-white p-1.5 ring-1 ring-leaf/10">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={cat === c.id}
                    onClick={() => setCat(c.id)}
                    className={
                      'relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ' +
                      (cat === c.id ? 'text-white' : 'text-ink/65 hover:text-leaf')
                    }
                  >
                    {cat === c.id && (
                      <motion.span
                        layoutId="cat-pill"
                        className="absolute inset-0 rounded-full bg-leaf"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* wholesale CTA */}
        <Reveal className="mt-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-berry to-berry-dark p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-24 right-32 h-56 w-56 rounded-full bg-sun/20" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="text-2xl font-bold sm:text-3xl">Retailer, distributor or bakery?</h3>
                <p className="mt-2 max-w-xl text-white/80">
                  Ask for our wholesale price list and become a Sunrise distributor in your area.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={waLink('Hello R A Industries, please send me your wholesale price list.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-berry transition hover:-translate-y-0.5"
                >
                  <WhatsAppIcon /> Get price list
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10"
                >
                  Contact us <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
