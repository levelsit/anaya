# Anaya Therapy website

Static website for Anaya Therapy (allied health: OT, speech pathology, behaviour support, psychology, physiotherapy, exercise physiology and more).

## How it's put together

- `index.html` + `images/` – the **homepage**, hand-built. Edit it directly.
- `site/` – source for **every other page** (Next.js, design and content based on the Allied X site, rebranded to Anaya colours, logo and contact details).
- `services/`, `programs/`, `careers/`, `blogs/`, `contact-us/`, `faqs/`, `how-it-works/`, `refer-now/`, `privacy-policy/`, `_next/` – the built pages. Don't edit these by hand; run the build.

## Rebuilding the inner pages

Needs Node 20+.

```bash
./build.sh
```

This builds `site/` and copies the output to the repo root, leaving the homepage untouched.

## Hosting

Live preview: https://levelsit.github.io/anaya/ (GitHub Pages, from `main`). Pages are built for the `/anaya/` path. When moving to a custom domain, run `BASE_PATH= ./build.sh` and change the homepage links from `/anaya/...` to `/...`. `.nojekyll` is included so GitHub Pages serves the `_next/` folder.

## Still to do before launch

- Phone `1300 555 000` and the `@anayatherapy.com.au` emails are placeholders carried over from the homepage.
- Social links in the footer point to `#`.
- Some photos still show Allied X staff wearing Allied X-branded shirts – swap for Anaya photos.
- Copy that says Anaya is a "registered NDIS provider" needs confirming.
- Forms (contact, careers, email sign-up) and the blog, careers and programs lists relied on the Allied X backend, so they don't submit or load data yet. Referrals go to the homepage referral form (`/#refer`).
- Removed because they were specific to Allied X: Team, Locations, Availabilities, Our Community, client testimonials, the chat widget, analytics.

Homepage photos are free photos from [Pexels](https://www.pexels.com).
