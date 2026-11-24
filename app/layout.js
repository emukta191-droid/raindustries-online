import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/site';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'R A Industries | Pure & Nutritious Food Products – Importer, Manufacturer & Supplier',
    template: '%s | R A Industries',
  },
  description:
    'R A Industries imports, manufactures and supplies 100% pure food and personal care products in Bangladesh: Sunrise mustard oil, glycerine, baking powder, corn flour, MSG and more. Wholesale & retail.',
  keywords: [
    'R A Industries',
    'Sunrise mustard oil',
    'glycerine Bangladesh',
    'baking powder',
    'corn flour',
    'MSG supplier Bangladesh',
    'food manufacturer Gazipur',
    'wholesale food supplier',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.name,
    title: 'R A Industries | Pure & Nutritious Food Products',
    description: 'Your trusted food manufacturing partner. Importer, Manufacturer & Supplier.',
    images: [{ url: '/img/og.jpg', width: 1200, height: 630, alt: 'R A Industries products' }],
  },
  twitter: { card: 'summary_large_image', images: ['/img/og.jpg'] },
};

export const viewport = {
  themeColor: '#14532d',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: `${site.url}/img/logo.png`,
  email: site.email,
  telephone: site.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kapatia Para, Mawna',
    addressLocality: 'Sreepur, Gazipur',
    postalCode: '1740',
    addressCountry: 'BD',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
