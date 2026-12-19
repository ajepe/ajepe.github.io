# Babatope Ajepe — Odoo Engineering Notes

A learning-led Jekyll site about building and running Odoo: field notes on database migration, custom APIs, PostgreSQL and OWL, plus a consultancy practice for teams that need the work done. Live at [babatopeajepe.com](https://babatopeajepe.com).

## Overview

- **Home**: a plain, flat 2013-style landing page with a reading path, four topic trails, recent notes, migration services, FAQ and an RSS call to action
- **Learn** (`/blog/`): a searchable library with topic filter tabs, a featured latest note and a card grid
- **Blog posts**: a classic personal-blog layout — single centred column, Georgia serif body, centred title, “Posted by” byline, Filed under / Labels / Share footer, author box, text-only prev/next links and a “You might also like” list
- **Pages**: About, Projects (case studies), Contact, 404
- **Posting**: one command creates a post; reading time, excerpts, topic filters, related notes, RSS and sitemap update automatically
- **SEO**: manual Open Graph/Twitter tags, JSON-LD (Person, WebSite, Service, BlogPosting, FAQPage), `sitemap.xml`, RSS feed and `robots.txt`

## Design

- **Palette**: white and light grey (`#ffffff` / `#f5f6f7`), dark slate ink (`#2c3e50`), flat blue (`#2a7ab0`) and small accents of coral, teal and amber
- **2013-style restraint**: thin 1px borders, solid flat buttons, 3–4px radii, no gradients, no shadows, no decorative blobs or floating cards
- **Blog post typography**: Georgia serif for the post title, deck, byline, body, labels and related links; the rest of the site uses Open Sans
- **Code**: Source Code Pro with Monokai-inspired syntax highlighting in dark code blocks and Bootstrap-3-style pink inline code
- **Dark mode**: every colour is a CSS custom property; the toggle remembers the choice in `localStorage` and respects the system preference by default
- **Blog post details**: no table of contents or reading-progress bar, no sidebar; previous/next links are plain text
- **Accessibility**: skip link, focus-visible rings, semantic landmarks, `prefers-reduced-motion` support, accessible theme toggle and mobile menu

## Stack

- Jekyll `~> 4.2.0`
- Plugins installed: `jekyll-feed`, `jekyll-sitemap`, `jekyll-seo-tag` (metadata is hand-written in `_layouts/default.html`)
- SCSS modules, HTML5, vanilla ES6+
- Hosting: GitHub Pages; custom domain via `CNAME` (`babatopeajepe.com`)

## Structure

```
├── _config.yml            # site metadata, author, defaults, exclusions
├── _includes/
│   └── post-card.html     # post card used on the homepage and library grid
├── _layouts/
│   ├── default.html       # head, theme boot, header, footer, JSON-LD
│   ├── blog.html          # searchable learning library
│   ├── post.html          # classic blog article, labels, author, prev/next, related
│   ├── simple-page.html   # About / Contact / Projects shell + aside
│   ├── page.html          # generic page shell
│   └── project.html       # case-study layout
├── _sass/
│   ├── _variables.scss    # CSS custom properties + type/spacing tokens
│   ├── _base.scss         # reset, typography, buttons, shared primitives
│   ├── _layout.scss       # header, navigation, footer
│   ├── _components.scss   # hero, reading path, cards, library, prose, article
│   └── _syntax.scss       # Monokai-inspired Rouge theme
├── _posts/                # published notes (YYYY-MM-DD-title.md)
├── _drafts/               # unpublished drafts
├── bin/new-post           # one-command post generator
├── assets/
│   ├── css/main.scss
│   ├── js/main.js         # mobile nav, theme, search/filter, copy link/code
│   └── images/            # favicon.svg, og-image.png
├── POSTING.md             # authoring guide
├── QUICK_START.md         # local setup
├── README.md
├── index.md               # learning-first home
├── about.md / blog.md / projects.md / contact.md / 404.md
├── feed.xml / sitemap.xml / robots.txt / CNAME
└── Gemfile / Dockerfile / docker-compose.yml
```

## Blog post anatomy

The article layout lives in `_layouts/post.html` and its styles are scoped under `.post-content.prose` and the `.post-*` components in `_sass/_components.scss`.

- Header: “← All notes” link, centred Georgia serif title, italic excerpt, italic byline (`Posted by … on … · N min read`)
- Body: single 720px column of Georgia serif prose; `h2` headings get a thin bottom rule; links are underlined; pictures get a 4px mat and 1px border; code is dark Monokai
- After the post: `Filed under:`, `Labels:`, `Share: Copy link`
- Author box: short bio plus About, GitHub, LinkedIn, Contact links
- Navigation: text-only `← Previous post` / `Next post →`
- Service note: small light-blue “Need help with an Odoo migration?” box
- Related notes: simple “You might also like” list of up to three posts with dates
- There is intentionally no table of contents, reading-progress bar or sidebar on posts

## Write a post

```bash
./bin/new-post "Upgrading Odoo 17 to 18" "Migration"
# edit _posts/YYYY-MM-DD-upgrading-odoo-17-to-18.md
docker compose up
# → http://localhost:4000
```

For a draft that should not publish yet:

```bash
./bin/new-post --draft "Half an idea about OWL services" "OWL"
```

The second argument is the topic. It becomes a filter tab in the library and in
the post's “You might also like” fallback; existing topics are `Migration`, `API`,
`PostgreSQL` and `OWL`. The newest post is featured automatically. See
[POSTING.md](POSTING.md) for drafts, images and house style.

Front matter is intentionally small:

```yaml
---
layout: post
title: "Upgrading Odoo 17 to 18"
date: 2026-11-10 09:00:00 +0000
categories: [Odoo Dev, Migration]
tags: [odoo, migration, upgrade]
description: "One or two sentences for search results and social cards."
---
```

- `categories`: the first category (`Odoo Dev`) is hidden; the second is the topic/track shown on cards and filter tabs.
- `description` is optional — if omitted, the post's first paragraph is used for the card preview, meta description and search snippet.
- Reading time and excerpts are computed from the post body. Don't add `reading_time` or `excerpt` unless you need to override them.

## Design tokens

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#ffffff` | `#1f1f1f` |
| `--bg-soft` | `#f5f6f7` | `#262626` |
| `--surface` | `#ffffff` | `#252525` |
| `--ink` | `#2c3e50` | `#eaeaea` |
| `--text` | `#444444` | `#cccccc` |
| `--primary` | `#2a7ab0` | `#6cb6e8` |
| `--btn-bg` | `#2a7ab0` | `#2a7ab0` |
| `--coral` | `#c0611b` | `#e59a64` |
| `--teal` | `#168f7c` | `#5fd0bd` |
| `--amber` | `#a86a10` | `#e9b65a` |
| `--code-bg` | `#272822` | `#272822` |
| `--footer-bg` | `#2c3e50` | `#171717` |
| Site / body font | Open Sans | |
| Blog post font | Georgia | |
| Code font | Source Code Pro | |

All tokens are defined in `_sass/_variables.scss` under `:root` and `[data-theme="dark"]`.

## Run locally

With Ruby:

```bash
bundle install
bundle exec jekyll serve --livereload
# → http://localhost:4000
```

Or with Docker:

```bash
docker compose up --build
# → http://localhost:4000
```

Build only:

```bash
bundle exec jekyll build          # output in _site/
docker compose run --rm jekyll bundle exec jekyll build
```

Build drafts too:

```bash
docker compose run --rm jekyll bundle exec jekyll serve --host 0.0.0.0 --drafts
```

## Deploy

Push to `main` — GitHub Pages builds automatically. The custom domain is pinned via
`CNAME` (`babatopeajepe.com`); keep the DNS CNAME `www → <user>.github.io`.

## Customise

- Colours and dark mode: `_sass/_variables.scss` (`:root` and `[data-theme="dark"]`)
- Type, buttons, tags and shared primitives: `_sass/_base.scss`
- Header, nav, mobile menu and footer: `_layouts/default.html` + `_sass/_layout.scss`
- Homepage sections: `index.md`
- Library and article layouts: `_layouts/blog.html` / `_layouts/post.html`
- Article typography and classic-blog footer: `.post-content.prose` and `.post-entry-footer` in `_sass/_components.scss`
- Search, filters and theme toggle: `assets/js/main.js`
- Favicon: `assets/images/favicon.svg`
- Social card: replace `assets/images/og-image.png` (1200×630)

## Notes and gotchas

- `index.md` sections are raw HTML (kramdown does not parse Markdown inside block HTML) — edit the markup directly.
- Post URLs use Jekyll's default date permalink. Don't change the permalink scheme unless you're ready to break existing links.
- Topic filters are generated from each post's second category (the learning track); the first category (`Odoo Dev`) is intentionally hidden.
- `projects.md` is a static page of case studies, not a collection loop.
- `robots.txt` is processed by Jekyll (front matter + Liquid) so its sitemap URL renders.
- Blog posts use Georgia serif in `.post-content.prose`; the rest of the site stays Open Sans. Posts have no TOC or reading-progress bar.
- The theme choice is set by a tiny inline script in `<head>` before paint to avoid a flash; Google Fonts load non-blockingly via `preload` + `onload` with a `<noscript>` fallback.

## Troubleshooting

```bash
bundle exec jekyll doctor              # config/front-matter issues
bundle exec jekyll build --verbose     # SCSS/asset errors
bundle exec jekyll clean               # stale cache
lsof -ti:4000 | xargs kill -9          # stuck server
```

No Ruby locally? Use `docker compose up` (see [QUICK_START.md](QUICK_START.md)).

## License

MIT — feel free to fork the theme; attribution appreciated.
