const items = [
  'Halal certified',
  '100% pure & natural',
  'Two own factories',
  'Wholesale & retail',
  'Delivery across Bangladesh',
  'Importer · Manufacturer · Supplier',
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden bg-leaf py-4 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.18em] sm:text-base">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="text-sun">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
