'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from './Providers';
import { products, waLink } from '@/lib/site';
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon, WhatsAppIcon } from './Icons';

const byId = Object.fromEntries(products.map((p) => [p.id, p]));

export function orderLines(items) {
  return Object.entries(items)
    .filter(([id]) => byId[id])
    .map(([id, q], i) => `${i + 1}. ${byId[id].name} x ${q}`);
}

export default function CartDrawer() {
  const { items, count, setQty, clear, open, setOpen } = useCart();
  const closeRef = useRef(null);
  const entries = Object.entries(items).filter(([id]) => byId[id]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const message =
    'Hello R A Industries, I would like to order:\n' +
    orderLines(items).join('\n') +
    '\n\nPlease share prices and delivery details. Thank you!';

  return (
    <AnimatePresence>
      {open && (
        <div key="cart-drawer" className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your order list"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-leaf/10 px-5 py-4">
              <div>
                <h2 className="text-xl font-bold text-leaf">Your order list</h2>
                <p className="text-sm text-ink/60">
                  {count} item{count === 1 ? '' : 's'}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-white text-leaf ring-1 ring-leaf/10 transition hover:bg-leaf hover:text-white"
                aria-label="Close order list"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {entries.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white text-leaf ring-1 ring-leaf/10">
                      <BagIcon width={32} height={32} />
                    </span>
                    <p className="mt-4 font-semibold">Your order list is empty</p>
                    <p className="mt-1 text-sm text-ink/60">Add products to send us one combined order.</p>
                    <a
                      href="#products"
                      onClick={() => setOpen(false)}
                      className="mt-5 inline-block rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-white"
                    >
                      Browse products
                    </a>
                  </div>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {entries.map(([id, q]) => {
                      const p = byId[id];
                      return (
                        <motion.li
                          key={id}
                          layout
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
                          className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-leaf/10"
                        >
                          <img
                            src={p.image}
                            alt=""
                            className={'h-20 w-20 shrink-0 rounded-xl bg-mist ' + (p.wide ? 'object-contain' : 'object-cover')}
                          />
                          <div className="flex min-w-0 flex-1 flex-col">
                            <p className="truncate font-semibold">{p.name}</p>
                            <p className="text-xs text-ink/55">{p.pack}</p>
                            <div className="mt-auto flex items-center justify-between">
                              <div className="flex items-center rounded-full bg-cream ring-1 ring-leaf/10">
                                <button
                                  type="button"
                                  onClick={() => setQty(id, q - 1)}
                                  className="grid h-8 w-8 place-items-center text-leaf"
                                  aria-label={`Decrease ${p.name}`}
                                >
                                  <MinusIcon width={14} height={14} />
                                </button>
                                <span className="w-7 text-center text-sm font-bold tabular-nums">{q}</span>
                                <button
                                  type="button"
                                  onClick={() => setQty(id, q + 1)}
                                  className="grid h-8 w-8 place-items-center text-leaf"
                                  aria-label={`Increase ${p.name}`}
                                >
                                  <PlusIcon width={14} height={14} />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => setQty(id, 0)}
                                className="grid h-8 w-8 place-items-center rounded-full text-ink/50 transition hover:bg-berry/10 hover:text-berry"
                                aria-label={`Remove ${p.name}`}
                              >
                                <TrashIcon width={16} height={16} />
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {entries.length > 0 && (
              <div className="space-y-3 border-t border-leaf/10 bg-white px-5 py-5">
                <p className="text-xs text-ink/60">
                  Prices depend on quantity and pack size. We confirm the total and delivery on WhatsApp.
                </p>
                <a
                  href={waLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1fa855] px-6 py-4 font-semibold text-white shadow-lg shadow-[#1fa855]/30 transition hover:-translate-y-0.5"
                >
                  <WhatsAppIcon /> Send order on WhatsApp
                </a>
                <div className="flex gap-2">
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full bg-cream py-3 text-center text-sm font-semibold text-leaf ring-1 ring-leaf/10"
                  >
                    Add delivery details
                  </a>
                  <button
                    type="button"
                    onClick={clear}
                    className="rounded-full px-4 py-3 text-sm font-semibold text-ink/60 hover:text-berry"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
