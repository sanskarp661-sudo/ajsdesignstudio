# AJ's Design Studio — Website

Website for **AJ's Design Studio** (Ajay Choudhary, Architect | Interior), Sonkatch, Dist. Dewas, Madhya Pradesh.

A fast, single-page static site: plain HTML, CSS and JavaScript. No build step, no framework, no server needed.

## What's inside

```
index.html        Homepage (hero, services, process, works, why us, contact, footer)
404.html          Not-found page
css/style.css     All styles, animations and mobile layout
js/main.js        Menu, scroll animations, counters, project lightbox, slider, enquiry form
assets/img/       Logo, portrait, project photos, favicons
robots.txt        Search engine rules
sitemap.xml       Sitemap for Google
```

## Features

- Fully responsive, from phones to large desktops
- Animated hero, scroll reveals, count-up numbers, scrolling services strip and a scroll progress bar
- Project gallery with a full-screen photo viewer
- "Why clients choose AJ's" slider with swipe support and autoplay
- Enquiry form that opens WhatsApp with the visitor's message ready to send, so no backend or database is needed
- Floating WhatsApp button, click-to-call and click-to-email links
- SEO basics: meta description, Open Graph tags, LocalBusiness structured data, sitemap
- Respects the visitor's "reduce motion" setting

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish with GitHub Pages

1. In this repository go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. The site will be live at `https://sanskarp661-sudo.github.io/ajsdesignstudio/` within a minute or two.

To use the **ajsdesignstudio.in** domain, add it under **Settings → Pages → Custom domain**, then point the domain's DNS to GitHub Pages (see GitHub's "Managing a custom domain" guide). Do this only when you're ready to replace the current WordPress site.

The site also works on Netlify, Vercel, Hostinger or any shared hosting: upload the files as they are.

## Updating content

- **Phone, email, address:** search `index.html` for `96690 55073`, `info@ajsdesignstudio.in` and `Sonkatch`.
- **Project photos:** replace files in `assets/img/` (keep the same names), or add a new `<button class="wk">` block in the Works section of `index.html`.
- **Numbers (40+):** change the `data-count="40"` values in `index.html`.

The project photos currently come from the old website's Projects page. Replace them with photos of Ajay's own completed work before launch.
