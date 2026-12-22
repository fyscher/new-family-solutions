# CLAUDE.md

Guidance for Claude Code (and anyone else) working on the New Family Solutions website.

## The site

Website for New Family Solutions, an Edmonton agency providing in-home, family-centred support for children with autism and other diverse abilities. Routes: `/`, `/about`, `/about-us`, `/our-team` and `/privacy-policy`. Every page opens the same contact-form modal.

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # production build into dist/
npm run lint
npm run preview   # serve the built site locally
```

## Stack

React 19, Vite 7, React Router 7, `motion` for animation, and `react-helmet-async` for per-page SEO and JSON-LD (all in `src/seo.js`). The contact form posts to a PHP mailer on the web host (`public/mail.php`, gitignored; `public/mail.php.example` shows its shape), protected by reCAPTCHA v3 and a honeypot. Secrets stay out of the repo.

## Writing and design rules

- Readers are parents and caregivers who are often stressed and tired: calm, plain and non-clinical, with no pressure to act.
- Sensory-friendly design: a soft palette, predictable layouts, no autoplay or sudden motion, large tap targets, and readable contrast.
- Short sections with clear headings, and practical help over theory.
- Any copy that describes the agency's services is confirmed with the client before it ships.
