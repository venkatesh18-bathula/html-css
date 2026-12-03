# html-css — Kona Digital website recreation

A four-page static website built while learning HTML, CSS and Bootstrap, recreating the layout and
copy of the [Kona Digital](https://kona-digital.com/) company website (home, products, solutions and
services pages). It is an **unofficial practice project** and is not affiliated with Kona Digital.

## Features

- Four pages sharing one header, footer and stylesheet: Home (`index.html`), Products (CRM),
  Solutions (LMS) and Services (digital marketing)
- Responsive layout with the Bootstrap 5 grid and a collapsible mobile navigation menu
- "Start Now" contact form in an accessible native `<dialog>` (also opened by the "Ask for free demo"
  and "Send Message" buttons); keyboard and Esc support, required-field validation.
  There is no backend — submitting simply closes the dialog
- Floating call button that reveals a clickable phone number
- FAQ sections built with the Bootstrap accordion
- Staggered product cards with an image zoom on hover, and an animated decorative line
  (disabled when the user prefers reduced motion)
- Accessibility basics: skip link, landmarks, one `<h1>` per page, labelled controls, visible focus
  outlines and WCAG-AA text contrast

## Tech used

- HTML5
- CSS3 (custom properties, `clamp()`, `isolation`, `prefers-reduced-motion`)
- [Bootstrap 5.3](https://getbootstrap.com/) (loaded from the jsDelivr CDN with SRI hashes)
- Vanilla JavaScript (no jQuery)

## Project structure

```text
html-css/
├── index.html              # Home page
├── kona-website/
│   ├── products.html       # CRM product page
│   ├── solutions.html      # LMS solutions page
│   └── services.html       # Marketing services page
├── css/
│   └── styles.css          # shared styles for all pages
├── js/
│   └── main.js             # contact dialog, call button, missing-image fallback
└── README.md
```

## Run locally

No build step is needed.

```bash
git clone https://github.com/venkatesh18-bathula/html-css.git
cd html-css
# either open index.html in a browser, or serve the folder:
npx serve .
```

## Known limitations

- **Images:** every image was hot-linked from `kona-digital.com/images/…`, and those URLs no
  longer exist (they return 404). `js/main.js` replaces missing images with their alt text, or hides
  them if they are decorative, so the pages stay readable. To restore the visuals, add your own (or
  properly licensed) images to an `images/` folder and update the `src` attributes.
- The decorative line image is loaded from a third-party Vercel deployment and may disappear.
- The FAQ answers on the Products, Services and Solutions pages and some feature descriptions are
  placeholder text, and the contact form is not connected to any backend.

## What I learned

- Building multi-page layouts with the Bootstrap grid, navbar and accordion components
- Recreating a real website's design from scratch
- Opening a modal and toggling a popup with JavaScript event listeners
- Refactoring copy-pasted styles and scripts into shared `css/` and `js/` files

## Possible next steps

- Replace the missing images with local assets
- Write real FAQ answers and feature descriptions for each page
- Connect the contact form to a form service or a small backend
- Publish the site with GitHub Pages
