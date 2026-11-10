// Progressive enhancement only — the site works without this file.
// The `js` class on <html> is set inline in <head> to avoid a flash.
// This file is loaded at the end of <body>, so the DOM is ready here.

(function () {
  var root = document.documentElement;

  // ---------- Mobile navigation ----------
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    function closeNav() {
      mainNav.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation');
      document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('nav-open')) {
        closeNav();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && mainNav.classList.contains('nav-open')) {
        closeNav();
      }
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  // ---------- Theme toggle ----------
  var themeToggle = document.getElementById('themeToggle');

  function syncThemeLabel() {
    if (!themeToggle) return;
    var isDark = root.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  if (themeToggle) {
    syncThemeLabel();

    themeToggle.addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') === 'dark';

      if (isDark) {
        root.removeAttribute('data-theme');
      } else {
        root.setAttribute('data-theme', 'dark');
      }

      try {
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
      } catch (e) {}

      syncThemeLabel();
    });

    var media = window.matchMedia('(prefers-color-scheme: dark)');
    if (media.addEventListener) {
      media.addEventListener('change', function (event) {
        var stored = null;
        try { stored = localStorage.getItem('theme'); } catch (e) {}
        if (!stored) {
          if (event.matches) {
            root.setAttribute('data-theme', 'dark');
          } else {
            root.removeAttribute('data-theme');
          }
          syncThemeLabel();
        }
      });
    }
  }

  // ---------- Header shadow on scroll ----------
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---------- Smooth scroll for in-page anchors ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        var target = document.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // ---------- Reading progress ----------
  var readingProgress = document.getElementById('readingProgress');
  var articleBody = document.querySelector('.post-content');

  if (readingProgress && articleBody) {
    var updateProgress = function () {
      var rect = articleBody.getBoundingClientRect();
      var top = rect.top + window.scrollY;
      var height = articleBody.offsetHeight;
      var available = Math.max(height - window.innerHeight * 0.55, 1);
      var value = Math.min(Math.max((window.scrollY - top + window.innerHeight * 0.28) / available, 0), 1);
      readingProgress.style.transform = 'scaleX(' + value + ')';
    };

    var progressTicking = false;
    window.addEventListener('scroll', function () {
      if (!progressTicking) {
        window.requestAnimationFrame(function () {
          updateProgress();
          progressTicking = false;
        });
        progressTicking = true;
      }
    }, { passive: true });
    updateProgress();
  }

  // ---------- Table of contents ----------
  var tocList = document.getElementById('tocList');
  var tocCard = document.getElementById('tocCard');

  if (tocList && articleBody) {
    var headings = Array.prototype.slice.call(articleBody.querySelectorAll('h2, h3'));

    if (headings.length < 2) {
      if (tocCard) tocCard.classList.add('is-empty');
    } else {
      headings.forEach(function (heading, index) {
        if (!heading.id) heading.id = 'section-' + (index + 1);

        var text = heading.textContent.trim();
        var link = document.createElement('a');
        link.href = '#' + heading.id;
        link.textContent = text;
        link.dataset.target = heading.id;
        if (heading.tagName === 'H3') link.classList.add('toc-link--h3');
        tocList.appendChild(link);

        var anchor = document.createElement('a');
        anchor.className = 'heading-anchor';
        anchor.href = '#' + heading.id;
        anchor.setAttribute('aria-label', 'Link to ' + text);
        anchor.textContent = '#';
        heading.appendChild(anchor);
      });

      var tocLinks = Array.prototype.slice.call(tocList.querySelectorAll('a'));

      var setActiveToc = function () {
        var current = headings[0];
        headings.forEach(function (heading) {
          if (heading.getBoundingClientRect().top <= 150) current = heading;
        });
        var activeLink = null;
        tocLinks.forEach(function (link) {
          var isActive = link.dataset.target === current.id;
          link.classList.toggle('is-active', isActive);
          if (isActive) activeLink = link;
        });

        if (activeLink && tocCard) {
          var cardBox = tocCard.getBoundingClientRect();
          var linkBox = activeLink.getBoundingClientRect();
          if (linkBox.top < cardBox.top || linkBox.bottom > cardBox.bottom) {
            activeLink.scrollIntoView({ block: 'nearest' });
          }
        }
      };

      var tocTicking = false;
      window.addEventListener('scroll', function () {
        if (!tocTicking) {
          window.requestAnimationFrame(function () {
            setActiveToc();
            tocTicking = false;
          });
          tocTicking = true;
        }
      }, { passive: true });
      setActiveToc();
    }
  }

  // ---------- Library search + topic filters ----------
  var grid = document.getElementById('postGrid');
  var searchInput = document.getElementById('postSearch');
  var resultCount = document.getElementById('resultCount');
  var noResults = document.getElementById('noResults');
  var featured = document.querySelector('[data-featured]');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.filter-chip'));

  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.post-card'));
    var activeFilter = 'all';

    var setActiveChip = function () {
      chips.forEach(function (chip) {
        var isActive = chip.dataset.filter === activeFilter;
        chip.classList.toggle('is-active', isActive);
        chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    };

    var applyFilters = function () {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visible = 0;

      cards.forEach(function (card) {
        var categories = (card.dataset.categories || '').split('|');
        var matchesTopic = activeFilter === 'all' || categories.indexOf(activeFilter) !== -1;
        var matchesSearch = !query || (card.dataset.search || '').indexOf(query) !== -1;
        var show = matchesTopic && matchesSearch;

        card.hidden = !show;
        if (show) visible++;
      });

      var featuredVisible = false;
      if (featured) {
        var featuredCategories = (featured.dataset.categories || '').split('|');
        var featuredTopic = activeFilter === 'all' || featuredCategories.indexOf(activeFilter) !== -1;
        var featuredSearch = !query || (featured.dataset.search || '').indexOf(query) !== -1;
        featuredVisible = featuredTopic && featuredSearch;
        featured.hidden = !featuredVisible;
      }

      var totalVisible = visible + (featuredVisible ? 1 : 0);

      if (noResults) noResults.hidden = totalVisible !== 0;
      if (resultCount) {
        resultCount.textContent = (query || activeFilter !== 'all')
          ? totalVisible + (totalVisible === 1 ? ' note found' : ' notes found')
          : cards.length + ' more notes in the library';
      }

      var url = window.location.pathname;
      if (activeFilter !== 'all') {
        url += '?topic=' + encodeURIComponent(activeFilter);
      }
      try {
        window.history.replaceState(null, '', url);
      } catch (e) {}
    };

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeFilter = chip.dataset.filter || 'all';
        setActiveChip();
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    var params = new URLSearchParams(window.location.search);
    var requestedTopic = (params.get('topic') || '').toLowerCase();
    if (requestedTopic) {
      var matchingChip = chips.filter(function (chip) {
        return chip.dataset.filter === requestedTopic;
      })[0];
      if (matchingChip) activeFilter = requestedTopic;
    }

    setActiveChip();
    applyFilters();
  }

  // ---------- Code copy buttons ----------
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise(function (resolve, reject) {
      var field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (error) {
        reject(error);
      } finally {
        field.remove();
      }
    });
  }

  document.querySelectorAll('.post-content pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code) return;

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy';
    button.textContent = 'Copy';
    pre.appendChild(button);

    button.addEventListener('click', function () {
      copyText(code.innerText).then(function () {
        button.textContent = 'Copied';
        window.setTimeout(function () { button.textContent = 'Copy'; }, 1600);
      }).catch(function () {
        button.textContent = 'Select';
        window.setTimeout(function () { button.textContent = 'Copy'; }, 1600);
      });
    });
  });

  // ---------- Share / copy link ----------
  document.querySelectorAll('[data-share]').forEach(function (button) {
    button.addEventListener('click', function () {
      var label = button.querySelector('[data-share-label]');
      copyText(window.location.href).then(function () {
        button.classList.add('is-copied');
        if (label) label.textContent = 'Link copied';
        window.setTimeout(function () {
          button.classList.remove('is-copied');
          if (label) label.textContent = 'Copy link';
        }, 2000);
      }).catch(function () {});
    });
  });
})();
