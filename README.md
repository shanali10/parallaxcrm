# ParallaxRCM website

Marketing site for a medical billing and revenue cycle company. Next.js (App Router), JavaScript, hand written CSS, no Tailwind.

## Run it

```bash
npm install
cp .env.example .env.local     # then add your GEMINI_API_KEY
npm run dev                    # http://localhost:3000
npm run build && npm start     # production
```

## What is inside

- 55 pages: home, about, services, blog, contact, legal, 11 service pages, 23 specialty pages, 13 blog posts and a Nevada page. Every URL matches the sitemap you supplied.
- `app/sitemap.js` and `app/robots.js` generate `/sitemap.xml` and `/robots.txt`.
- Chat assistant: floating button at the bottom right of the home page. The browser calls `/api/chat`, which calls Gemini on the server so the key never reaches the client. Model id is `gemini-3.5-flash-lite` and can be changed with `GEMINI_MODEL`.
- Contact is email only, shown on the home page and the contact page. There is no form.
- Logo files are in `public/` (`logo.png`, `favicon.png`, `apple-touch-icon.png`).

## Edit content

| What | Where |
| --- | --- |
| Email, chat pages, commitments | `lib/site.js` |
| Service pages | `lib/services.js` and `lib/serviceExtras.js` |
| Specialty pages | `lib/specialties.js` |
| Blog posts | `lib/blog.js` |
| Home FAQs and lists | `lib/faqs.js` |
| Client feedback (optional) | `lib/testimonials.js` |
| Nevada page | `lib/local.js` |
| Colors, fonts, spacing | `:root` in `app/globals.css` |

## Before launch

1. Review the four commitment figures in `lib/site.js` and keep only claims you can support.
2. Add real client testimonials in `lib/testimonials.js` if you have them.
3. Have a lawyer review the privacy policy and terms.
4. Review the Nevada page, or delete `lib/local.js` and its entries.
5. Add a shared rate limit store for `/api/chat` if you run more than one server instance.

## The no dash rule

No em dashes or en dashes appear in the site code or content. The chat route also strips them from model replies.
