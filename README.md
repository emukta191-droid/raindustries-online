# R A Industries — raindustries.online

English e-commerce landing page (Home · About · Product · Contact).
Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion · JavaScript only · static export.

## চালানোর নিয়ম

```bash
npm install          # Node 20.9 বা নতুন ভার্সন লাগবে
npm run dev          # http://localhost:3000 এ দেখুন
npm run build        # /out ফোল্ডারে স্ট্যাটিক সাইট তৈরি হবে
```

`out/` ফোল্ডারের সব ফাইল যেকোনো হোস্টিংয়ে (cPanel public_html, Netlify, Vercel, Cloudflare Pages) আপলোড করলেই সাইট চালু।

## কোথায় কী বদলাবেন

| কী | ফাইল |
|---|---|
| ফোন, হোয়াটসঅ্যাপ, ইমেইল, ফ্যাক্টরির ঠিকানা | `lib/site.js` → `site` |
| পণ্যের নাম, বিবরণ, ছবি, ক্যাটাগরি | `lib/site.js` → `products` |
| রং (brand colors) | `app/globals.css` → `@theme` |
| SEO টাইটেল / বিবরণ | `app/layout.js` → `metadata` |
| ছবি | `public/img/` |

নতুন পণ্য যোগ করতে `products` লিস্টে একটা অবজেক্ট যোগ করুন এবং ছবি `public/img/` এ রাখুন।
`wide: true` দিলে কার্ডটা দুই কলাম চওড়া হবে।

## অর্ডার যেভাবে কাজ করে

সাইটটা স্ট্যাটিক (কোনো সার্ভার/ডাটাবেস নেই)। গ্রাহক পণ্য "Add to order" করলে অর্ডার লিস্টে জমা হয়
(ব্রাউজারে সেভ থাকে), তারপর এক ক্লিকে পুরো লিস্ট হোয়াটসঅ্যাপে আপনার নাম্বারে চলে যায়।
Contact ফর্মও নাম, নাম্বার, ঠিকানা আর অর্ডার লিস্টসহ হোয়াটসঅ্যাপ মেসেজ তৈরি করে।
