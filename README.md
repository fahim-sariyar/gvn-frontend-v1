# GVN Consortium public website

Nine pages in HTML, CSS and vanilla JavaScript. There is no login, dashboard, backend, database or API.

## Run it

1. Unzip and open the `gvn-consortium-claude-code` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**.

To test the WhatsApp and Call buttons, set real numbers and open the site on a phone.

## Continue in Claude Code

1. Open a terminal in this folder.
2. Run `claude`. It reads `CLAUDE.md` for the project rules.
3. Ask for a change, for example: "Read docs/CONTENT_NEEDED.md and add our phone number and address."

`docs/` holds the brief, design notes, decisions and the list of content still needed. `dist/` holds a one-file preview of the whole site.

## Where to edit

| What | Where |
|---|---|
| WhatsApp, phone, email, address, map, GA4 and Meta Pixel IDs | `assets/js/config.js` |
| Services, team, vacancies, FAQs, chat answers, chart figures | `assets/js/data.js` |
| Menu, footer, floating buttons, cookie banner | `assets/js/layout.js` |
| Form validation and success message | `assets/js/forms.js` |
| Colours, fonts, spacing | top of `assets/css/style.css` |
| Page text | the HTML files |

`layout.js` and `theme.js` were added to the requested structure: the first avoids repeating the header and footer on nine pages, the second prevents a flash of the wrong theme. The Google Fonts (Source Serif 4 and Hind Siliguri) are stored in `assets/fonts/`, so the site loads faster and works offline.

Text in `[square brackets]` in the JS files, or in a `ph` span in the HTML, shows on the page in italics with a dotted underline: it is information the company must supply.

Hidden until real content exists: client comments (`testimonials` in `data.js`) and the home page charts (`verified: true` in `stats`).

- **Numbers:** until `config.js` has real numbers, the WhatsApp and Call buttons show a "not yet configured" message.
- **Chart figures:** edit `stats` in `data.js`. Set `verified: true` only when they are real; this removes the sample labels.
- **Team:** set `name`, `photo` and `linkedin`, then `sample: false`.

- **World map routes:** edit `routes` in `data.js`. Each place needs a name, latitude and longitude; `routeSeconds` sets the pace. The map is drawn by the site itself, and its link opens the active place in Google Maps.
- **Clients abroad (rotating photos):** save authorised photos in `assets/images/clients/` and fill in `travellers` in `data.js`. 15 to 20 people look best. The circle turns once a second; change `ringSeconds` to adjust it.

- **Social links, office hours, visa success rate:** in `config.js`. The 90% figure came from the company: fill in `basis` (how many decisions, which period) and keep the records before publishing.

## Forms

Forms validate in the browser and send nothing. The success message says so and offers WhatsApp and phone. Connect them before launch, or every enquiry is lost: replace `demoSent()` in `forms.js` with a request to your API.

## Campaign tracking

Add `ga4Id` and/or `metaPixelId` in `config.js`. They load only after the visitor accepts cookies.

Events: `whatsapp_click`, `call_click`, `consultation_click`, `form_submit_attempt`, `chat_open`. No form contents are sent. Campaign `utm_` parameters stay in the address from page to page.

## Before publishing

- Replace every placeholder, the sample profiles and the demo vacancies.
- Add real licence details, and confirm which licence the company needs to advertise overseas jobs.
- Have the legal pages reviewed by the company and a lawyer.
- Change `og:image` on each page to a full address (https://your-domain/assets/images/hero.jpg) so shared links show a picture.

## Credits

Chart.js (MIT), Lucide icons (ISC), Source Serif 4 and Hind Siliguri (SIL OFL 1.1), Natural Earth map outline (public domain). Illustrations are original placeholders.
