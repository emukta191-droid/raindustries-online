'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks } from '@/lib/site';
import { useCart } from './Providers';
import { BagIcon, CloseIcon, MenuIcon, PhoneIcon } from './Icons';
import { site } from '@/lib/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setOpen, bump } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // scroll-spy: highlight the section currently in view
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ' +
        (scrolled || menuOpen
          ? 'bg-cream/85 shadow-[0_8px_30px_-12px_rgb(20_83_45/0.25)] backdrop-blur-xl'
          : 'bg-transparent')
      }
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20">
        <a href="#home" className="group flex items-center gap-2.5" aria-label="R A Industries, back to top">
          <motion.img
            src="/img/logo.png"
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 md:h-11 md:w-11"
            whileHover={{ rotate: -12, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14 }}
          />
          <span className="leading-none">
            <span className="block font-display text-lg font-bold text-leaf md:text-xl">R A Industries</span>
            <span className="hidden text-[11px] font-medium tracking-wide text-ink/55 sm:block">
              Importer · Manufacturer · Supplier
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full bg-white/70 p-1.5 ring-1 ring-leaf/10 backdrop-blur">
            {navLinks.map((l) => (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'page' : undefined}
                  className={
                    'relative z-10 block rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ' +
                    (active === l.id ? 'text-white' : 'text-ink/70 hover:text-leaf')
                  }
                >
                  {l.label}
                </a>
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-leaf"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phone}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-leaf transition hover:bg-white lg:flex"
          >
            <PhoneIcon width={18} height={18} /> {site.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-white text-leaf ring-1 ring-leaf/10 transition hover:bg-leaf hover:text-white"
            aria-label={`Open order list, ${count} item${count === 1 ? '' : 's'}`}
          >
            <motion.span key={bump} initial={{ scale: 1 }} animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.4 }}>
              <BagIcon />
            </motion.span>
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 text-[11px] font-bold text-white"
                >
                  {count > 99 ? '99+' : count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-leaf text-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'x' : 'm'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-leaf/10 md:hidden"
          >
            <motion.ul
              className="space-y-1 px-4 py-4"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
            >
              {navLinks.map((l) => (
                <motion.li key={l.id} variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={
                      'flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg font-semibold uppercase tracking-wide ' +
                      (active === l.id ? 'bg-leaf text-white' : 'text-ink hover:bg-white')
                    }
                  >
                    {l.label}
                    <span aria-hidden="true">→</span>
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}>
                <a
                  href={`tel:${site.phone}`}
                  className="mt-2 flex items-center gap-2 rounded-2xl bg-white px-4 py-3.5 font-semibold text-leaf"
                >
                  <PhoneIcon /> {site.phoneDisplay}
                </a>
              </motion.li>
            </motion.ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
