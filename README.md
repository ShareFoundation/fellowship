# SHARE Digital Security Fellowship website

Static site for **fellowship.sharefoundation.info**. Plain HTML, CSS and JavaScript. No build step.

## Files

| File | What it is |
|---|---|
| `index.html` | The page |
| `css/style.css` | Colors, fonts, layout, animations |
| `js/data.js` | **All content: years and fellows. Edit this one.** |
| `js/app.js` | Page logic (no need to edit) |
| `404.html` | "Page not found" page. GitHub Pages shows it by itself; another web host may need a setting |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Browser tab and phone icons |
| `images/fellows/` | Put fellow photos here |
| `images/logos/` | Put donor and SHARE logos here |

## Add a new year (e.g. 2027)

1. Open `js/data.js`.
2. At the bottom there is a 2027 block with `comingSoon: true`. That shows a "2027 Coming Soon!" button that can't be clicked.
3. When ready, delete the `comingSoon: true,` line and fill in the fellows. The 2027 button becomes active, and the newest open year opens first.
4. For 2028 and later, copy the 2027 block and change the year.

## Change a fellow

Edit their entry in `js/data.js`. For a photo, save it as `images/fellows/2026/name.jpg` and set `photo: "images/fellows/2026/name.jpg"`. With an empty `photo` the profile shows text only. Cards show name and project only, as in the sketch.

## Logos

In `index.html`, find the `logo-slot` boxes in the footer and replace each with an `<img>` tag (example in the comments next to them).

## Links

- Year list: `/#2026`
- One fellow: `/#2026-fellow-id`

## Test locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and go to http://localhost:8000.

## Publish

Upload the whole folder to the web host for `fellowship.sharefoundation.info`. It also works on GitHub Pages, Netlify or Cloudflare Pages with no settings.

## Social media preview

The picture is `images/og-image.png` (1200 x 630). The text is in the `og:` and `twitter:` lines at the top of `index.html`. They need full addresses, so if the site moves to a new address, replace `https://fellowship.sharefoundation.info/` in those lines.

## After changing CSS or JS

Browsers keep old copies of `css/style.css` and the `js/` files. When you change one of them, also change the `?v=...` number after its name in `index.html` (for example `?v=20261214b` to `?v=20261220a`). Then every visitor gets the new version.
