# Writing a field note

The site is built to make posting boring — in the good way. One command creates a
post, and the template, reading time, excerpts, search, topic filters, related
notes and RSS all update themselves.

## 1. Create the post

```bash
./bin/new-post "Upgrading Odoo 17 to 18" "Migration"
```

That creates `_posts/YYYY-MM-DD-upgrading-odoo-17-to-18.md` with the right front
matter and a skeleton. The second argument is the **topic** — it becomes a filter
button in the learning library automatically. Use any topic you like; existing
ones are `Migration`, `API`, `PostgreSQL` and `OWL`.

For a draft that should not publish yet:

```bash
./bin/new-post --draft "Half an idea about OWL services" "OWL"
```

Drafts live in `_drafts/` and are only built when you pass `--drafts`.

## 2. Write

The front matter is deliberately small:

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

- **`categories`** — the first category (`Odoo Dev`) is hidden from the filters.
  The second is the topic shown on cards and in the library. Extra categories are
  fine and still searchable.
- **`tags`** — free-form and used for search.
- **`description`** — optional. If omitted, the first paragraph becomes the card
  preview and the search snippet.
- **Reading time** — calculated from the post body; add `reading_time: 9` only if
  you want to override the estimate.
- **Excerpt** — generated from the first paragraph; no field to maintain.

Write in Markdown. Code fences need a language for highlighting:

````markdown
```python
class Partner(models.Model):
    _inherit = "res.partner"
```
````

## 3. Preview

With Docker (nothing to install):

```bash
docker compose up
# → http://localhost:4000
```

Or with Ruby:

```bash
bundle exec jekyll serve --livereload
```

Preview drafts too:

```bash
docker compose run --rm jekyll bundle exec jekyll serve --host 0.0.0.0 --drafts
```

## 4. Publish

Push to `main`. GitHub Pages builds and deploys automatically.

```bash
git add _posts/
git commit -m "post: upgrading Odoo 17 to 18"
git push
```

## House style

- Lead with the thing that broke, surprised you, or took a week. The first
  paragraph is doing the selling.
- Use `##` for main sections and `###` for subsections. The table of contents is
  generated from them automatically.
- Keep code blocks copy-pasteable. Remove credentials and customer names.
- Link to related notes with normal Markdown links.
- Images: put files in `assets/images/posts/` and reference them with
  `/assets/images/posts/your-image.png`.

## What updates automatically

- The newest post becomes the featured card on `/blog/`.
- Topic filter buttons and counts come from the second category on each post.
- Related notes at the bottom of an article match the post's topic.
- Reading time, card excerpts, search data and the RSS feed.
- `sitemap.xml` and the `BlogPosting` structured data.

No config edits, no manual lists.
