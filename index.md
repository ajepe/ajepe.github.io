---
layout: default
title: Odoo Engineering Notes
description: "Practical Odoo engineering notes from Babatope Ajepe: database migrations, custom APIs, PostgreSQL performance and OWL. Field-tested guides, plus hands-on migration consulting for Odoo 13 through 18."
---

<div class="hero">
  <div class="hero-orb hero-orb--violet" aria-hidden="true"></div>
  <div class="hero-orb hero-orb--coral" aria-hidden="true"></div>
  <div class="hero-grid-pattern" aria-hidden="true"></div>

  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Odoo engineering · field notes</p>
      <h1 class="hero-title">Learn Odoo from the <span class="marker">database up.</span></h1>
      <p class="hero-lead">
        Practical guides on migrations, custom APIs, PostgreSQL and OWL — written
        from real client projects. Read a note, ship a fix, understand why it works.
      </p>
      <div class="hero-actions">
        <a href="#start-here" class="btn btn-primary btn-lg">
          Start with the fundamentals <span class="btn-arrow" aria-hidden="true">→</span>
        </a>
        <a href="{{ "/blog/" | relative_url }}" class="btn btn-ghost btn-lg">Browse the library</a>
      </div>
      <ul class="hero-meta">
        <li>{{ site.posts | size }} field notes</li>
        <li>No sign-up</li>
        <li>Free to read</li>
      </ul>
    </div>

    <aside class="hero-visual" aria-label="Start-here reading list">
      <div class="path-card">
        <div class="path-card-head">
          <div class="path-card-title">
            <span class="mono-label">Start here</span>
            <h2>The Odoo field guide</h2>
          </div>
          <span class="path-badge">{{ site.posts | size }} notes</span>
        </div>

        {% assign path_posts = site.posts | reverse %}
        <ol class="path-steps">
          {% for post in path_posts limit:4 %}
          {% assign path_category = post.categories[1] | default: post.categories[0] %}
          {% assign path_words = post.content | strip_html | number_of_words %}
          {% assign path_minutes = path_words | plus: 199 | divided_by: 200 %}
          {% if post.reading_time %}{% assign path_minutes = post.reading_time %}{% endif %}
          {% if path_minutes < 1 %}{% assign path_minutes = 1 %}{% endif %}
          <li>
            <a class="path-step" href="{{ post.url | relative_url }}">
              <span class="path-step-num">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</span>
              <span class="path-step-body">
                <strong>{{ post.title }}</strong>
                <span>{{ path_category | default: "Notes" }} · {{ path_minutes }} min</span>
              </span>
              <span class="path-step-arrow" aria-hidden="true">→</span>
            </a>
          </li>
          {% endfor %}
        </ol>

        <div class="path-card-foot">
          <a href="{{ "/blog/" | relative_url }}">All notes →</a>
        </div>
      </div>

      <div class="hero-note">
        <span class="hero-note-pin" aria-hidden="true"></span>
        <strong>From the field</strong>
        <p>No fluff — real commands from real projects.</p>
      </div>
      <span class="hero-chip hero-chip--1">Odoo 17</span>
      <span class="hero-chip hero-chip--2">PostgreSQL</span>
    </aside>
  </div>
</div>

{% assign migration_posts = site.posts | where_exp: "p", "p.categories contains 'Migration'" %}
{% assign api_posts = site.posts | where_exp: "p", "p.categories contains 'API'" %}
{% assign pg_posts = site.posts | where_exp: "p", "p.categories contains 'PostgreSQL'" %}
{% assign owl_posts = site.posts | where_exp: "p", "p.categories contains 'OWL'" %}

<section class="section topics" id="topics">
  <div class="container">
    <div class="section-head section-head--row">
      <div class="section-head">
        <p class="eyebrow">Choose a trail</p>
        <h2 class="display">Four tracks. <em>One system.</em></h2>
        <p class="section-lead">
          Every note sits inside a real system: the database, the code, the API layer
          and the interface. Start with the problem you have today.
        </p>
      </div>
      <a class="text-link" href="{{ "/blog/" | relative_url }}">All field notes <span class="arrow" aria-hidden="true">→</span></a>
    </div>

    <div class="topic-grid">
      <a class="topic-card topic-card--coral" href="{{ "/blog/" | relative_url }}?topic=Migration">
        <div class="topic-card-top">
          <span class="topic-icon" aria-hidden="true">M</span>
          <span class="topic-count">{{ migration_posts.size }} {% if migration_posts.size == 1 %}note{% else %}notes{% endif %}</span>
        </div>
        <h3>Migration &amp; upgrades</h3>
        <p>Move between Odoo versions without losing data, custom code or a working Monday.</p>
        <span class="topic-link">Follow the trail <span aria-hidden="true">→</span></span>
      </a>

      <a class="topic-card" href="{{ "/blog/" | relative_url }}?topic=API">
        <div class="topic-card-top">
          <span class="topic-icon" aria-hidden="true">A</span>
          <span class="topic-count">{{ api_posts.size }} {% if api_posts.size == 1 %}note{% else %}notes{% endif %}</span>
        </div>
        <h3>APIs &amp; integrations</h3>
        <p>REST endpoints, auth, rate limits and sync jobs that survive production.</p>
        <span class="topic-link">Follow the trail <span aria-hidden="true">→</span></span>
      </a>

      <a class="topic-card topic-card--teal" href="{{ "/blog/" | relative_url }}?topic=PostgreSQL">
        <div class="topic-card-top">
          <span class="topic-icon" aria-hidden="true">P</span>
          <span class="topic-count">{{ pg_posts.size }} {% if pg_posts.size == 1 %}note{% else %}notes{% endif %}</span>
        </div>
        <h3>PostgreSQL &amp; performance</h3>
        <p>Query plans, indexes and configs that make a slow Odoo feel fast again.</p>
        <span class="topic-link">Follow the trail <span aria-hidden="true">→</span></span>
      </a>

      <a class="topic-card topic-card--amber" href="{{ "/blog/" | relative_url }}?topic=OWL">
        <div class="topic-card-top">
          <span class="topic-icon" aria-hidden="true">O</span>
          <span class="topic-count">{{ owl_posts.size }} {% if owl_posts.size == 1 %}note{% else %}notes{% endif %}</span>
        </div>
        <h3>OWL &amp; frontend</h3>
        <p>Components, templates and services for the Odoo 17 web client.</p>
        <span class="topic-link">Follow the trail <span aria-hidden="true">→</span></span>
      </a>
    </div>
  </div>
</section>

<section class="section start-section" id="start-here">
  <div class="container start-grid">
    <div class="start-copy">
      <p class="eyebrow">The reading path</p>
      <h2 class="display">Start anywhere.<br><em>Understand everything.</em></h2>
      <p class="section-lead">
        These notes form a route through the stack — from a safe migration to the
        frontend that sits on top. Read in order, or jump straight to what's broken.
      </p>
      <div class="start-note">
        <span class="start-note-icon" aria-hidden="true">✦</span>
        <p><strong>New here?</strong> Read top to bottom for the full picture. Each note stands alone if you're in a hurry.</p>
      </div>
    </div>

    {% assign ordered_posts = site.posts | reverse %}
    <ol class="learning-list">
      {% for post in ordered_posts %}
      {% assign lesson_category = post.categories[1] | default: post.categories[0] %}
      {% assign lesson_words = post.content | strip_html | number_of_words %}
      {% assign lesson_minutes = lesson_words | plus: 199 | divided_by: 200 %}
      {% if post.reading_time %}{% assign lesson_minutes = post.reading_time %}{% endif %}
      {% if lesson_minutes < 1 %}{% assign lesson_minutes = 1 %}{% endif %}
      <li>
        <a class="lesson-link" href="{{ post.url | relative_url }}">
          <span class="lesson-num">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</span>
          <span class="lesson-body">
            <span class="lesson-kicker">{{ lesson_category | default: "Notes" }}</span>
            <strong>{{ post.title }}</strong>
            <span class="lesson-excerpt">{{ post.excerpt | strip_html | truncatewords: 20 }}</span>
          </span>
          <span class="lesson-meta">{{ lesson_minutes }} min <span class="lesson-arrow" aria-hidden="true">→</span></span>
        </a>
      </li>
      {% endfor %}
    </ol>
  </div>
</section>

<section class="section section--latest">
  <div class="container">
    <div class="section-head section-head--row">
      <div class="section-head">
        <p class="eyebrow">Fresh from the notebook</p>
        <h2 class="display">Recent <em>field notes.</em></h2>
      </div>
      <a class="text-link" href="{{ "/blog/" | relative_url }}">Browse the library <span class="arrow" aria-hidden="true">→</span></a>
    </div>

    <div class="post-grid">
      {% for post in site.posts limit:3 %}
        {% include post-card.html post=post %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="consult-section" id="services">
  <div class="container">
    <div class="consult-card">
      <div class="consult-copy">
        <p class="eyebrow eyebrow--light">Need it done?</p>
        <h2 class="display display--light">I write about migrations. <em>I also run them.</em></h2>
        <p>
          If your team is planning an upgrade, stuck mid-migration or needs a custom
          module that survives the next version, that's the day job. The notes are free;
          the hands-on work is how I pay for them.
        </p>
        <div class="consult-actions">
          <a href="{{ "/contact/" | relative_url }}" class="btn btn-light">Book an assessment <span class="btn-arrow" aria-hidden="true">→</span></a>
          <a href="{{ "/projects/" | relative_url }}" class="btn btn-outline-light">See the work</a>
        </div>
      </div>

      <div class="consult-side">
        <div class="consult-stats">
          <div><strong>6+</strong><span>years on Odoo</span></div>
          <div><strong>50+</strong><span>projects delivered</span></div>
          <div><strong>5 TB</strong><span>largest migration</span></div>
          <div><strong>100%</strong><span>Upwork job success</span></div>
        </div>
        <ul class="consult-tags">
          <li>Version upgrades</li>
          <li>Module porting</li>
          <li>Data verification</li>
          <li>PostgreSQL tuning</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="faq-section" id="faq">
  <div class="container faq-layout">
    <div class="faq-head">
      <p class="eyebrow">Questions</p>
      <h2 class="display">Before <em>you ask.</em></h2>
      <p>Straight answers to the things that usually decide whether a migration happens.</p>
    </div>

    <div class="faq-list">
      <details class="faq-item">
        <summary>Which Odoo versions do you migrate between?</summary>
        <p>Mostly 13 through 18, Community and Enterprise. Older versions and legacy ERP systems are usually still doable — the assessment tells us for sure.</p>
      </details>
      <details class="faq-item">
        <summary>How long does a migration take?</summary>
        <p>A typical database takes 3–8 weeks from assessment to go-live, depending on custom modules and data volume. Straightforward upgrades with no custom code can be much faster.</p>
      </details>
      <details class="faq-item">
        <summary>Will there be downtime?</summary>
        <p>Cutovers are measured in hours and rehearsed beforehand. Most run over a weekend, so there's no downtime during business hours — and the old system stays available until you're satisfied.</p>
      </details>
      <details class="faq-item">
        <summary>What happens if something goes wrong after go-live?</summary>
        <p>We roll back in minutes and fix it on staging. The old system is untouched until the new one has proven itself — nobody works on a broken system.</p>
      </details>
      <details class="faq-item">
        <summary>Do you migrate custom modules, or only standard Odoo?</summary>
        <p>Both. Custom modules are usually the bulk of the work: deprecated APIs replaced, views and reports rebuilt, and migration scripts where the data model changed.</p>
      </details>
      <details class="faq-item">
        <summary>What does a migration cost?</summary>
        <p>It depends on custom code, data size and integrations, which is why the assessment comes first. You get a fixed quote before any work starts — no hourly surprises.</p>
      </details>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <div class="cta-card">
      <div>
        <p class="eyebrow eyebrow--light">Keep learning</p>
        <h2 class="display">New field notes, <em>straight to your reader.</em></h2>
      </div>
      <div class="cta-side">
        <p>
          No newsletter, no tracking, no drip sequence. Just an RSS feed that updates
          when a new note lands — and a reply within 24 hours if you need the work done.
        </p>
        <div class="cta-actions">
          <a href="{{ "/feed.xml" | relative_url }}" class="btn btn-light">Subscribe via RSS <span class="btn-arrow" aria-hidden="true">→</span></a>
          <a href="{{ "/contact/" | relative_url }}" class="btn btn-outline-light">Work with me</a>
        </div>
        <p class="cta-note">RSS is free · Replies within 24 hours · Remote, worldwide</p>
      </div>
    </div>
  </div>
</section>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which Odoo versions do you migrate between?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Mostly 13 through 18, Community and Enterprise. Older versions and legacy ERP systems are usually still doable — the assessment tells us for sure."
      }
    },
    {
      "@type": "Question",
      "name": "How long does a migration take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A typical database takes 3–8 weeks from assessment to go-live, depending on custom modules and data volume. Straightforward upgrades with no custom code can be much faster."
      }
    },
    {
      "@type": "Question",
      "name": "Will there be downtime?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cutovers are measured in hours and rehearsed beforehand. Most run over a weekend, so there's no downtime during business hours — and the old system stays available until you're satisfied."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if something goes wrong after go-live?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We roll back in minutes and fix it on staging. The old system is untouched until the new one has proven itself — nobody works on a broken system."
      }
    },
    {
      "@type": "Question",
      "name": "Do you migrate custom modules, or only standard Odoo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Both. Custom modules are usually the bulk of the work: deprecated APIs replaced, views and reports rebuilt, and migration scripts where the data model changed."
      }
    },
    {
      "@type": "Question",
      "name": "What does a migration cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on custom code, data size and integrations, which is why the assessment comes first. You get a fixed quote before any work starts — no hourly surprises."
      }
    }
  ]
}
</script>
