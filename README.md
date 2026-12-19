# Babatope Ajepe — Odoo Engineering Notes

A learning-led Jekyll site about building and running Odoo: field notes on database migration, custom APIs, PostgreSQL and OWL, plus a consultancy practice for teams that need the work done. Live at [babatopeajepe.com](https://babatopeajepe.com).

## Overview

- **Home**: a plain, flat learning-first landing page with a reading path, four topic trails, recent notes, migration services, FAQ and an RSS call to action
- **Learn** (`/blog/`): a searchable library with topic filters, a featured note and a card grid
- **Articles**: a classic personal-blog layout — single centred column, Georgia serif body, “Posted by” byline, Filed under / Labels / Share footer, author box, plain previous/next links and a “You might also like” list
- **Pages**: About, Projects (case studies), Contact, 404
- **Posting**: one command creates a post; reading time, excerpts, filters, related notes, RSS and sitemap update automatically
- **SEO**: Open Graph/Twitter cards, JSON-LD (Person, WebSite, Service, BlogPosting, FAQPage), sitemap, RSS and robots

## Design

- **Palette**: white and light grey (`#ffffff` / `#f5f6f7`), dark slate ink (`#2c3e50`), flat blue (`#2a7ab0`) and small accents of coral, teal and amber
- **2013-style restraint**: thin 1px borders, solid flat buttons, 3–4px radii, no gradients, no shadows, no floating decorative cards, and plain left-aligned sections
- **Dark mode**: every colour is a CSS custom property; the toggle remembers the choice in `localStorage` and respects the system preference by default
- **Typography**: Open Sans for the site, Georgia serif for blog-post reading, Source Code Pro for code, with Monokai-inspired syntax highlighting
- **Blog post details**: centred title and byline, plain labels, no table of contents or reading-progress bar, text-only prev/next links
- **Accessibility**: skip link, focus-visible rings, semantic landmarks, reduced-motion support, accessible theme toggle and mobile menu

## Stack

- Jekyll `~> 4.2.0` + `jekyll-feed`, `jekyll-sitemap`, `jekyll-seo-tag`
- SCSS modules, HTML5, vanilla ES6+
- Hosting: GitHub Pages, custom domain via `CNAME` (`babatopeajepe.com`)

## Structure

```
├── _config.yml            # site metadata, author, collections, defaults
├── _includes/
│   └── post-card.html     # one card used on home + library + related notes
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
│   ├── _components.scss   # hero, learning path, cards, library, article, prose
│   └── _syntax.scss       # Monokai-inspired Rouge theme
├── _posts/                # published notes (YYYY-MM-DD-title.md)
├── _drafts/               # unpublished drafts
├── bin/new-post           # one-command post generator
├── assets/
│   ├── css/main.scss
│   ├── js/main.js         # nav, theme, search/filter, copy link/code
│   └── images/
├── POSTING.md             # authoring guide
├── QUICK_START.md         # local setup
├── index.md               # learning-first home
├── about.md / blog.md / projects.md / contact.md / 404.md
├── feed.xml / sitemap.xml / robots.txt / CNAME
└── Gemfile / Dockerfile / docker-compose.yml
```

## Write a post

```bash
./bin/new-post "Upgrading Odoo 17 to 18" "Migration"
# edit _posts/YYYY-MM-DD-upgrading-odoo-17-to-18.md
docker compose up
# → http://localhost:4000
```

The second argument is the topic. It becomes a filter in the library; existing
topics are `Migration`, `API`, `PostgreSQL` and `OWL`. The newest post is featured
automatically. See [POSTING.md](POSTING.md) for drafts, images and house style.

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

Reading time and excerpts are computed from the post body. Don't add
`reading_time` or `excerpt` unless you need to override them.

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
| Display font | Open Sans | |
| Body font | Open Sans | |
| Mono font | Source Code Pro | |

## Run locally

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
bundle exec jekyll build   # output in _site/
```

## Deploy

Push to `main` — GitHub Pages builds automatically. The custom domain is pinned via
`CNAME` (`babatopeajepe.com`); keep the DNS CNAME `www → <user>.github.io`.

## Customise

- Colours and dark mode: `_sass/_variables.scss` (`:root` and `[data-theme="dark"]`)
- Type, buttons, shared primitives: `_sass/_base.scss`
- Header, nav and footer: `_layouts/default.html` + `_sass/_layout.scss`
- Homepage sections: `index.md`
- Library and article layouts: `_layouts/blog.html` / `_layouts/post.html`
- Search, filters and theme toggle: `assets/js/main.js`
- OG image: replace `assets/images/og-image.png` (1200×630) if branding changes
- Favicon: `assets/images/favicon.svg`

## Notes and gotchas

- `index.md` sections are raw HTML (kramdown does not parse Markdown inside block HTML) — edit the markup directly.
- Post URLs use Jekyll's default date permalink. Don't change the permalink scheme unless you're ready to break existing links.
- Topic filters are generated from each post's second category (the learning track); the first category (`Odoo Dev`) is intentionally hidden.
- `projects.md` is a static page of case studies, not a collection loop.
- Blog posts use Georgia serif in `.post-content.prose`; the rest of the site stays Open Sans. Posts have no TOC or reading-progress bar.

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
