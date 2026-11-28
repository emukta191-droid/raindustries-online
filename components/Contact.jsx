'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { SectionLabel } from './Reveal';
import { useCart } from './Providers';
import { orderLines } from './CartDrawer';
import { site, waLink } from '@/lib/site';
import { CheckIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon, WeChatIcon } from './Icons';

const customerTypes = ['Home customer', 'Shop / Retailer', 'Distributor / Dealer', 'Bakery / Restaurant'];

const contacts = [
  { icon: PhoneIcon, label: 'Call us', value: site.phoneDisplay, href: `tel:${site.phone}` },
  { icon: WhatsAppIcon, label: 'WhatsApp', value: site.phoneDisplay, href: waLink('Hello R A Industries!'), external: true },
  { icon: WeChatIcon, label: 'WeChat', value: site.wechat, href: `weixin://dl/chat?${site.wechat.replace(/[\s-]/g, '')}` },
  { icon: MailIcon, label: 'Email', value: site.email, href: `mailto:${site.email}` },
];

const field =
  'w-full rounded-2xl border border-leaf/15 bg-white px-4 py-3.5 text-ink placeholder:text-ink/35 outline-none transition focus:border-leaf focus:ring-4 focus:ring-leaf/10';

export default function Contact() {
  const { items, count } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', type: customerTypes[0], address: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const phone = form.phone.replace(/[\s-]/g, '');
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone)) {
      setError('Please enter a valid Bangladeshi mobile number, e.g. 01712158608');
      return;
    }
    setError('');
    const lines = orderLines(items);
    const text = [
      'Hello R A Industries,',
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      `Customer type: ${form.type}`,
      form.address && `Address: ${form.address}`,
      lines.length ? `\nOrder list:\n${lines.join('\n')}` : '',
      form.message && `\nMessage: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-leaf sm:text-4xl lg:text-5xl">
              Let&apos;s get your order moving
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-ink/70 sm:text-lg">
              Fill in the form and it opens WhatsApp with your details and order list ready to send. Prefer to
              talk? Call us any day.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* info column */}
          <div className="space-y-4">
            {contacts.map(({ icon: Icon, label, value, href, external }, i) => (
              <Reveal key={label} delay={i * 0.08} x={-24} y={0}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-3xl bg-cream p-5 ring-1 ring-leaf/10 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-leaf/10"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-leaf text-white transition group-hover:bg-berry">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-ink/50">{label}</span>
                    <span className="block truncate font-display text-lg font-semibold text-leaf">{value}</span>
                  </span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.25} x={-24} y={0}>
              <div className="rounded-3xl bg-cream p-5 ring-1 ring-leaf/10">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-leaf text-white">
                    <PinIcon />
                  </span>
                  <div className="space-y-3">
                    {site.factories.map((f) => (
                      <p key={f.name} className="text-sm text-ink/70">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-ink/50">{f.name}</span>
                        {f.address}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-leaf/10">
                  <iframe
                    title="Map: Kapatia Para, Mawna, Sreepur, Gazipur"
                    src="https://www.google.com/maps?q=Mawna,+Sreepur,+Gazipur,+Bangladesh&output=embed"
                    className="h-56 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={submit}
              noValidate
              className="relative rounded-[2rem] bg-gradient-to-br from-leaf to-leaf-dark p-6 text-white shadow-2xl shadow-leaf/25 sm:p-9"
            >
              <h3 className="text-2xl font-bold">Send an order or enquiry</h3>
              <p className="mt-1 text-sm text-white/70">We usually reply within a few hours.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">
                  Your name
                  <input required autoComplete="name" className={field} value={form.name} onChange={set('name')} placeholder="Full name" />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Mobile number
                  <input
                    required
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={field}
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="01XXXXXXXXX"
                    aria-invalid={!!error}
                    aria-describedby={error ? 'phone-error' : undefined}
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                  I am a
                  <select className={field} value={form.type} onChange={set('type')}>
                    {customerTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                  Delivery address
                  <input autoComplete="street-address" className={field} value={form.address} onChange={set('address')} placeholder="Area, upazila, district" />
                </label>
                <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                  Message <span className="font-normal text-white/60">(optional)</span>
                  <textarea rows={3} className={field} value={form.message} onChange={set('message')} placeholder="Products, quantities or any question" />
                </label>
              </div>

              <AnimatePresence>
                {count > 0 && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden rounded-2xl bg-white/10 px-4 py-3 text-sm ring-1 ring-white/15"
                  >
                    ✓ Your order list ({count} item{count === 1 ? '' : 's'}) will be included.
                  </motion.p>
                )}
              </AnimatePresence>

              {error && (
                <p id="phone-error" role="alert" className="mt-4 text-sm font-medium text-sun">
                  {error}
                </p>
              )}

              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                disabled={!form.name.trim() || !form.phone.trim()}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-leaf transition hover:bg-sun disabled:cursor-not-allowed disabled:opacity-60"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {sent ? (
                    <motion.span key="s" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <CheckIcon /> WhatsApp opened, just press send
                    </motion.span>
                  ) : (
                    <motion.span key="n" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <WhatsAppIcon className="text-[#1fa855]" /> Send via WhatsApp
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
