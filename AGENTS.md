# Site editing guide (for the editing agent)

This repo is a static site served by GitHub Pages from `main` (root folder).
Live: https://shashkist.github.io/snow-tour-italy/

Edits are requested in Russian by the tour organisers (Anna, Ilia) through a Telegram bot.
Each request runs on its own branch. The person sees a preview and approves it before anything reaches `main`.

## Layout

```
index.html              CURRENT tour: Snow Tour Italy Edition, 14–19 March 2027 (Russian)
he/index.html           the same page in Hebrew
img/                    photos of the current tour
img/past-france.jpg     picture of the France card in #past
assets/css/site.css     tokens and base blocks for ALL pages
assets/css/tour.css     look of the current landing (<body class="v2">), loaded after site.css
assets/js/site.js       lightbox, countdown, the pinned WhatsApp button on phones
tools/check.py          validator: run it after every edit, it must print OK
DESIGN.md               design system + web-designer rules: READ IT for any visual change
```

The past France tour is a **separate site**, https://shashkist.github.io/snow-tour-france/ (repo `snow-tour-france`). It can't be edited from here: if asked, say so and suggest writing to Ilia.

"The site", "the page", "the tour" without a name always means the current tour: `index.html` + `he/index.html`.

## Facts of the current tour that must never contradict each other

- **Hot tub (купель) is NOT included**, it is a paid extra booked in advance. **SPA is included every day.**
- Every practice, game and evening is **included and voluntary**.
- Flights, dinners and equipment rental are not included. Flight cards show only times, airports and the stop in Rome: no total duration, no ticket price.
- The four texts in `#memories` are real messages: never rewrite the Russian originals.
- Main WhatsApp buttons use the plain link `https://wa.me/972529266411`. The two room buttons (`#rooms`) add `?text=…` with the chosen room; there are no prices in that text, so a price change doesn't touch it.
- Don't use photos from France or Bansko outside `#memories` and `#past`.

## Golden rules

1. **Change only what was asked.** Don't rewrite text, restyle or "improve" anything nobody mentioned.
2. **Keep facts consistent across the page.** The same fact usually appears in several places. Update every one of them:
   - **Dates:** `<title>`, `description` and `og:` tags in `<head>`, `.when` on the first screen, the days in `#program`, `#flights`, the footer.
   - **Prices:** `.from` on the first screen (= the cheapest room), `description` and `og:description` in `<head>`, both room cards in `#rooms` (Twin = Double + the surcharge written under its price), the single supplement (`.sum`), the deposit in `#book`. Every ₪ price that has a `<span class="eur">≈ … €</span>` next to it gets a new euro amount too: ₪ ÷ 3.6, rounded to 10. **Recalculate every total** and say in your summary which numbers you changed.
   - **Contacts:** every `wa.me` link (first screen, both rooms, `#anna`, `#contacts`, the pinned `.stick` button) and the visible number in `#anna`.
   - **Included / extra:** `#incl`, `#spa`, `#practice`, the lead of `#rooms`, `#flights`.
3. **Russian text, existing tone** (Hebrew on `he/index.html`, see below). Short sentences. Use «ёлочки» for quotes, `₪`/`€` after the number, and a non-breaking-space style thousands separator `4 500`.
4. **Never** add tracking scripts, external JS/CSS, forms that collect data, or links you weren't given.
5. Don't touch `assets/` unless the request is about design that should apply to every tour.

## Hebrew version (he/index.html)

The current tour has a Hebrew copy at `he/index.html` (`lang="he" dir="rtl"`, URL `…/snow-tour-italy/he/`). The yellow `<a class="lang">` button switches between the two languages.
- **Every change to `index.html` must also go into `he/index.html`:** text, prices, dates, photos, sections. Do both in the same request. `tools/check.py` fails if the prices of the two pages differ.
- Hebrew style:
  - natural, correct Hebrew, addressing the reader in the plural (כתבו, בחרו), not in the masculine singular;
  - numbers with a comma, `4,550 ₪`, `1,260 €`;
  - keep Latin place names as they are (Alpe d’Huez, Pic Blanc);
  - Anna is «אנה מלגורסקי»;
  - a range of numbers or a Latin name that ends with a digit or `*` goes into `<bdi dir="ltr">…</bdi>`, otherwise its parts swap places.
- Paths in `he/` go one level up: `../img/…`, `../assets/…`.
- Only on request: other tours get no translation.

## Big edits
Never write a whole page in one `write_file` call: a long answer gets cut off and the edit is lost. Create the file with its first part, then add the rest with `edit_file`, one or two sections per call.

## Photos

- Incoming photos are saved by the bot as `img/new-….jpg`. **Look at them with `view_photos` first**, choose by what is on them, then give the used ones a name like their neighbours (`hotel-09.jpg`) with `copy_file` + `delete_file`.
- Prefixes: `hero`, `ski-`, `night-`, `hotel-`, `spa-`, `double-`, `twin-`, `memory-`, `anna-`, `evening-`, `cards-`; `share.jpg` is the picture in WhatsApp link previews.
- One photo is used in one section only. If a requested section has no suitable photo, say so instead of using a wrong one. Not on the page yet because nobody sent them: Twin beds, sauna, steam room, hot tub, Turin.
- Insert them with the existing gallery markup:
  `<img data-g loading="lazy" decoding="async" src="img/<file>.jpg" alt="<short Russian description>">`
- Galleries are `<div class="strip">…</div>`. To remove a photo, delete its `<img>` tag. Delete the file too if nothing else uses it.
- The hero photo is set inline on `<header class="hero" style="background-image:url(img/hero.jpg)">`; the last block `#contacts` works the same way.

## Building blocks (reuse them, don't invent new CSS)

Current landing (`v2`, styles in `tour.css`):

| Block | Markup |
|---|---|
| Text beside a photo | `<div class="split"><div>…</div><img class="pic" …></div>` |
| Photo mosaic (first one is big) | `<div class="mosaic"><img …>×5</div>` |
| Short features in a row | `<ul class="perks"><li><b>…</b>…</li></ul>` |
| Room card | `<article class="card room"><img class="cover" …><div class="in">…</div></article>` in `<div class="rooms">` |
| Program day | `<li class="day ski"><div class="date">…</div><div class="what">…<p class="eve"><b>Вечер</b> …</p></div></li>` (`ski` = a skiing day) |
| Practice with photo | `<figure><img …><figcaption><b>…</b>…</figcaption></figure>` in `<div class="acts">` |
| Flight | `<div class="card fl">` with `<div class="leg">` |
| Paid extra on dark | `<div class="extra"><b>…</b>…</div>` |
| Review | `<blockquote class="card">…</blockquote>` in `<div class="revs">` |
| Past tour card | `<a class="past" href="…">` in `#past` |
| Glowing WhatsApp button | `class="btn wa glow"` (first screen and `#contacts` only) |

Base blocks (work on every page):

| Block | Markup |
|---|---|
| Section | `<section id="…"><div class="wrap">…</div></section>`; add `class="band"` for a tinted background, alternating |
| Card grid | `<div class="grid"><div class="card">…</div></div>` |
| Big number card | `<div class="card"><div class="big">250 км</div><div>описание</div></div>` |
| Included / not included | `<ul class="ok"><li>…</li></ul>` / `<ul class="no">` |
| Highlight note | `<div class="warn">…</div>` |
| Feature chips | `<div class="fe"><span>🛏 1 спальня</span>…</div>` |
| Price line | `<div class="price">750 ₪ <small>с человека</small></div>` |
| Price table | `<table class="rows"><tr><td>…</td><td>…</td></tr></table>` |
| Extra activity row | `<div class="ex"><div><b style="color:var(--ink)">…</b><br><span style="color:var(--muted)">…</span></div><b>60 €</b></div>` |
| Numbered steps | `<ol class="steps"><li>…</li></ol>` |
| Buttons | `<a class="btn" href="…">…</a>`, secondary: `class="btn alt"` |
| Countdown | `<p class="cd" data-deadline="2026-11-25T23:59" data-text="… {d} дн. …"></p>` (hidden after the deadline) |

## Adding a new tour

A new tour that **replaces** the current one: only when asked in so many words. Move the current pages and their photos into a folder (e.g. `italy-2027/`), add the `.pastbar` banner, put a card into `#past`, then build the new page at the root.

A tour **beside** the current one:
1. Create `<tour-slug>/index.html` with a short latin slug, e.g. `georgia-2027`, modelled on the root page.
2. Fix the asset paths for the subfolder: `../assets/css/site.css`, `../assets/css/tour.css`, `../assets/js/site.js`. Photos go in `<tour-slug>/img/` and are referenced as `img/…`.
3. Replace all the content. Remove sections that don't apply instead of leaving placeholder text.
4. Keep the `<div id="lb"><img alt=""></div>` element before the script (the lightbox needs it).
5. Its URL will be `https://shashkist.github.io/snow-tour-italy/<tour-slug>/`.
6. Only link it from other tours if you're asked to.

## Before you finish

Run `python tools/check.py` and fix everything it reports. End with a short summary **in Russian**, for a non-technical reader: what changed and where, plus every price/date you recalculated.
