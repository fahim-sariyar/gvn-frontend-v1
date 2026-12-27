# GVN Consortium public website

Public website for GVN Consortium (Global Visa Network), a visa and overseas employment consultancy in Dhaka. Main focus: Serbia and Slovenia. Audience: Bangladeshi workers and their families, mostly on phones.

## Commands

- Run: `python -m http.server 5500`, then open http://localhost:5500 (or VS Code Live Server)
- Check links and assets: `python tools/check.py`
- Rebuild the one-file preview: `python tools/bundle.py` (writes `dist/gvn-public-website.html`)

There is no build step or package install. Edit the HTML, CSS and JS directly. Never edit `dist/` by hand.

## Rules

- HTML, CSS and vanilla JavaScript only. No frameworks, backend, database, login or dashboards.
- Do not invent facts: licences, approvals, fees, statistics, testimonials, client names or photos. Put missing information in `[square brackets]`; the site styles it as a placeholder.
- Never promise a visa, a job or a processing time.
- Do not set `stats.verified` to `true` or remove the sample-figures caption until the company supplies real numbers.
- The site is in English only. Do not add Bangla text unless asked.
- Keep demo vacancies marked DEMO.
- Forms must keep saying that nothing was sent until a real backend is connected.
- Load analytics only after consent. Never send form contents in events.

## Structure

| File | Role |
|---|---|
| `assets/js/config.js` | Phone, WhatsApp, email, hours, social links, map, tracking IDs, visa success rate |
| `assets/js/data.js` | Services, routes, clients abroad, testimonials, team, jobs, FAQs, chat answers, chart figures |
| `assets/js/layout.js` | Top bar, header, footer, floating buttons, chat window, cookie banner |
| `assets/js/main.js` | Theme, dialogs, contact links, consent, map animation, client circle, lists, chat. Exposes `window.UI` |
| `assets/js/forms.js` | Validation, contact tabs, job application |
| `assets/js/charts.js` | Chart.js charts |
| `assets/js/theme.js` | Sets the theme before first paint. Must stay in `<head>` without `defer` |
| `assets/css/style.css` | Design tokens at the top, then components, then responsive rules |

Script order matters: icons, config, data, layout, main, forms, then Chart.js and charts.

## Conventions

- Text from `config.js` and `data.js` is printed with `tx()`, which escapes it and styles `[placeholders]`. In HTML files write placeholders as `<span class="ph">Text</span>`.
- Icons: `<i data-icon="phone"></i>`. Names are in `assets/icons/icons.js` (Lucide).
- Use the CSS variables for colour. Do not put gold text on white; use `--accent-ink`.
- The map projection in `main.js` must match `assets/images/world-map.svg`.
- `tools/bundle.py` rewrites a few exact strings in the JS (`location.hash`, `document.fonts.ready.then(draw);`). Rebuild and open the preview after changing them.

## After each change

Run `tools/check.py`. Look at the page at 390 px and 1366 px, in light and dark mode, with no console errors.

More detail: `docs/DESIGN.md`, `docs/CONTENT_NEEDED.md`, `docs/DECISIONS.md`. The original request is `docs/ORIGINAL_BRIEF.txt`; where it differs from `DECISIONS.md`, the decisions are newer.
