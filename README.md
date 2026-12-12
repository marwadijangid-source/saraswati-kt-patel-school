# Saraswati & K.T. Patel School Website (English + Gujarati)

Static site (HTML, CSS, vanilla JS), no build step. Language toggle (EN / ગુજરાતી) is in the header and remembers the choice.

## Deploy (GitHub Pages)
Upload everything in this folder to a repository → Settings → Pages → Deploy from branch `main` / root. Paths are relative, so sub-folders work.
Before going live replace `https://saraswati-ktpatelschool.com/` with your final domain in `sitemap.xml`, `robots.txt`, and canonical / og:url / JSON-LD in every `.html`.

## Custom domain
Pages → Custom domain → enable Enforce HTTPS. DNS: `A` records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `CNAME` for `www` → `<username>.github.io`.

## Update
- Phone / email / address: search & replace across `.html` files. Enquiry WhatsApp numbers are the `value` of the school dropdown in `admissions.html`.
- Photos: replace files in `assets/images/` (same names, WebP). Gallery: copy a `<button class="gi" ...>` block in `gallery.html`; set `data-cat`, `data-en`, `data-gu`.
- Announcement bar: `ANNOUNCEMENT` at top of `js/main.js`.
- Mobile validation: `pattern="[6-9][0-9]{9}"`, `minlength/maxlength=10`, `required` in the HTML, plus digits-only input in `js/enquiry.js`.

## Must be verified by the school
Gujarati translations, principal's name spelling, principal / Ramesh Sir text, rules & regulations text (drafted), photo captions, award details, statistics, school-bus facility, WhatsApp-enabled numbers. Lighthouse has not been run yet.

## Developed by Amit Sir (AD Sir)
— Std. 12 Commerce (G.M.) student passionate about web development and technology. Also associated with VIDYAPRISM.
