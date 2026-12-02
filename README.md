# Redhead Sassy Nails Mobile Nail Tech LLC

Single-page marketing site for Nikki's mobile nail business serving clients across Arizona.
Vanilla HTML/CSS/JS — no build step, no dependencies. Deploy the directory as static files.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The entire site (entry point) |
| `styles.css` | Design system and all layout |
| `script.js` | Form submit/validation, `_page` field, footer year |
| `favicon.svg` | Favicon placeholder |

## Conversion design

One primary action site-wide: **"Request your appointment"**, which targets `#booking`.
It appears in the header, hero, hero card, after the services list, in the closing band,
in the footer, and in a sticky mobile bottom bar. Secondary links are visually quieter.

No phone number, email address, postal address or opening hours were supplied for this
business, so none are shown — the request form is the single contact path. If a real
phone number becomes available, add it as a `tel:` link in the header and in the mobile bar.

## Form

Posts to LeadrVision:

```
POST https://vision.leadrai.com/api/forms/3844c031bb780dad050beb7160d5eb4d
```

- Works with no JavaScript via a native POST; the visitor returns to `?submitted=1` and
  sees the "Thanks, your message was sent" confirmation.
- With JavaScript, `script.js` POSTs JSON to the same URL and shows the same confirmation
  inline on `{"ok": true}`. A network error falls back to the native POST so a lead is never lost.
- Hidden fields: `_form` (`Appointment request`), `_page` (set to `window.location.href`),
  and a `_gotcha` honeypot.
- Fields use human-readable names, with exactly `name`, `email` and `phone` for those three.

## Content integrity

All copy describes only what was supplied: the business name, Nikki as sole operator,
the Arizona service area, and standard nail-tech services. There are deliberately **no**
testimonials, reviews, ratings, year counts, licence claims, awards or guarantees, because
none were provided. Pricing is never stated — the site says Nikki confirms it on enquiry.

The "Leave us a review" link in the footer and contact section points to `/review`, which is
provided by the hosting platform. Do not add a `/review` page or redirect to this repo.

## Accessibility & performance

- One `<h1>`; semantic `header`/`main`/`footer`/`nav`/`section` landmarks; skip link.
- All 32 text/background colour pairs verified at WCAG AA (lowest 4.95:1).
- 17px body text, 44px+ tap targets, no horizontal scroll, visible focus states.
- `prefers-reduced-motion` honoured. No images and no JS framework, so the page is very light.
