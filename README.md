# 📝 WordCounter – Next.js Word Counter Website

A production-ready, SEO-optimized Word Counter website built with Next.js 14, TypeScript, and Tailwind CSS. Designed to rank on Google and monetize through Google AdSense.

## ✨ Features

- **Real-time counting**: Words, characters (with/without spaces), sentences, paragraphs
- **Reading & speaking time** estimator
- **Keyword density analysis** with filterable stop words
- **Lexical density** & vocabulary richness metrics
- **Google AdSense** integration (top banner, sidebar, in-content, footer)
- **Full SEO**: meta tags, Open Graph, Twitter cards, JSON-LD structured data
- **Sitemap.xml** & **robots.txt** auto-generated
- **FAQ page** with FAQPage schema (Google rich results)
- **Privacy Policy** page (required by Google AdSense)
- **Privacy-first**: all processing in browser, zero server-side text storage

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

---

## 🔧 Configuration Checklist

Before going live, update these placeholders:

### Domain
Search & replace `https://yourwordcounter.com` with your actual domain in:
- `app/layout.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- All page `metadata.alternates.canonical` fields

### Google AdSense
1. Apply at [https://adsense.google.com](https://adsense.google.com)
2. Once approved, replace `ca-pub-XXXXXXXXXXXXXXXX` with your **Publisher ID** in:
   - `app/layout.tsx`
   - `components/AdBanner.tsx`
3. Create ad units in your AdSense dashboard and replace slot IDs in `components/AdBanner.tsx`:
   ```ts
   const AD_SLOT_IDS = {
     'top-banner':   'YOUR_SLOT_ID',
     'sidebar-top':  'YOUR_SLOT_ID',
     'sidebar-mid':  'YOUR_SLOT_ID',
     'in-content':   'YOUR_SLOT_ID',
     'bottom-footer':'YOUR_SLOT_ID',
   };
   ```

### Google Search Console
1. Go to [https://search.google.com/search-console](https://search.google.com/search-console)
2. Add your property and get the verification token
3. Replace `YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN` in `app/layout.tsx`

### Contact Form
1. Sign up at [https://formspree.io](https://formspree.io) (free tier available)
2. Create a form and replace `YOUR_FORM_ID` in `app/contact/page.tsx`

---

## 📁 Project Structure

```
wordcounter/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata & AdSense
│   ├── page.tsx            # Home page (main word counter)
│   ├── globals.css         # Global styles
│   ├── sitemap.ts          # Auto-generated sitemap.xml
│   ├── robots.ts           # Auto-generated robots.txt
│   ├── faq/page.tsx        # FAQ page (FAQPage schema for rich results)
│   ├── about/page.tsx      # About page
│   ├── privacy/page.tsx    # Privacy Policy (required for AdSense)
│   └── contact/page.tsx    # Contact form
├── components/
│   ├── WordCounterTool.tsx # Main interactive tool (client component)
│   ├── Header.tsx          # Sticky navigation header
│   ├── Footer.tsx          # Footer with links
│   ├── AdBanner.tsx        # Google AdSense ad slots
│   └── GoogleAdsense.tsx   # AdSense script loader
└── public/
    └── og-image.png        # (Add your own 1200×630 OG image)
```

---

## 💰 Monetization Tips

1. **Apply for AdSense** once you have some content and traffic (50+ daily visitors helps)
2. **Best ad placements**: Top leaderboard (728×90) + sidebar rectangles (300×250) + in-content
3. **Target keywords**: "word counter", "character counter", "word count tool" — high commercial value
4. **Build backlinks**: Submit to tool directories, reach out to writing blogs
5. **Content**: Add more pages (e.g., "Essay Word Counter", "Twitter Character Counter") to capture long-tail traffic

---

## 🌐 Deployment

### Vercel (Recommended – free tier)
```bash
npm i -g vercel
vercel
```

### Other options
- Netlify
- Railway
- Self-hosted with `npm run build && npm start`

---

## 📊 SEO Features Included

| Feature | Status |
|---|---|
| Meta title & description | ✅ |
| Open Graph tags | ✅ |
| Twitter Card | ✅ |
| JSON-LD WebApplication schema | ✅ |
| JSON-LD FAQPage schema | ✅ |
| Auto sitemap.xml | ✅ |
| Auto robots.txt | ✅ |
| Canonical URLs | ✅ |
| Google Search Console verification | ✅ (needs token) |
| Next.js Image Optimization | ✅ |
| Security headers | ✅ |

---

## 📝 License
MIT
