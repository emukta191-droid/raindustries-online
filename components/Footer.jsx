import { navLinks, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-ink pt-16 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white">
              <img src="/img/logo.png" alt="" width={40} height={40} className="h-10 w-10" />
            </span>
            <span className="font-display text-xl font-bold text-white">R A Industries</span>
          </a>
          <p className="mt-4 max-w-sm text-sm">
            100% pure and nutritious food products. Your trusted food manufacturing partner: importer,
            manufacturer and supplier.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition hover:text-sun">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">Get in touch</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${site.phone}`} className="transition hover:text-sun">{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-sun">{site.email}</a>
            </li>
            <li>{site.factories[0]?.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} R A Industries. All rights reserved.</p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
