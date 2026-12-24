/* ==========================================================================
   Ronghao Lin — academic homepage
   Vanilla JS, progressive enhancement. No runtime dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --- Theme -------------------------------------------------------------- */
  var toggle = document.getElementById('theme-toggle');
  function syncToggleLabel() {
    if (!toggle) return;
    var dark = document.documentElement.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (toggle) {
    syncToggleLabel();
    toggle.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('rh-theme', next); } catch (e) { /* storage unavailable */ }
      syncToggleLabel();
    });
  }

  /* --- Navigation --------------------------------------------------------- */
  var nav = document.getElementById('primary-nav');
  var navToggle = document.getElementById('nav-toggle');
  var moreBtn = document.getElementById('nav-more-btn');
  var moreMenu = document.getElementById('nav-more-menu');

  function setMenu(button, menu, open) {
    if (!button || !menu) return;
    button.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }
  function closeAll() {
    if (nav && navToggle) {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation');
    }
    setMenu(moreBtn, moreMenu, false);
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      if (!open) setMenu(moreBtn, moreMenu, false);
    });
  }
  if (moreBtn && moreMenu) {
    moreBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(moreBtn, moreMenu, moreMenu.hidden);
    });
  }
  document.addEventListener('click', function (e) {
    if (moreMenu && !moreMenu.hidden && !moreMenu.contains(e.target) && e.target !== moreBtn) {
      setMenu(moreBtn, moreMenu, false);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); if (navToggle) navToggle.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 899 && nav) { nav.classList.remove('is-open'); if (navToggle) navToggle.setAttribute('aria-expanded', 'false'); }
  });

  /* Highlight the current page even when the URL has a trailing slash or hash. */
  var path = window.location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || '/';
  document.querySelectorAll('[data-nav-path]').forEach(function (link) {
    var target = link.getAttribute('data-nav-path').replace(/\/$/, '') || '/';
    if (target === path) link.setAttribute('aria-current', 'page');
  });

  /* --- Restrained entrance transitions ------------------------------------ */
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.section, .aside-block, .pub-group-title');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    targets.forEach(function (el) { el.classList.add('reveal'); observer.observe(el); });
  }

  /* --- Deferred visitor map ------------------------------------------------ */
  var mapHost = document.querySelector('[data-clustrmaps]');
  if (mapHost) {
    var loadMap = function () {
      if (mapHost.dataset.loaded) return;
      mapHost.dataset.loaded = '1';
      var s = document.createElement('script');
      s.id = 'clustrmaps';
      s.src = mapHost.dataset.src;
      s.async = true;
      mapHost.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var mo = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { loadMap(); mo.disconnect(); }
      }, { rootMargin: '300px' });
      mo.observe(mapHost);
    } else { loadMap(); }
  }

  /* --- Clipboard ---------------------------------------------------------- */
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy failed')); }
      catch (e) { reject(e); }
      finally { document.body.removeChild(ta); }
    });
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function feedback(button, label) {
    var original = button.dataset.label || button.textContent.trim();
    button.dataset.label = original;
    button.classList.add('is-copied');
    var text = button.querySelector('.action-label');
    if (text) { text.textContent = label; }
    else { button.textContent = label; }
    window.setTimeout(function () {
      button.classList.remove('is-copied');
      if (text) { text.textContent = button.dataset.label; }
      else { button.textContent = button.dataset.label; }
    }, 1600);
  }

  /* --- BibTeX ------------------------------------------------------------- */
  function bibKey(pub) {
    var authors = pub.querySelector('.pub-authors');
    var first = authors ? authors.textContent.trim().split(/[,\s]/)[0] : 'lin';
    var firstWord = (pub.dataset.title || 'paper').toLowerCase().split(/[^a-z0-9]+/).filter(function (w) {
      return w.length > 3 && !/^(the|and|for|with|from|via|building|toward|towards)$/.test(w);
    })[0] || 'paper';
    return (first + (pub.dataset.year || '') + firstWord).toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  function bibEscape(s) {
    return (s || '').replace(/&/g, '\\&').replace(/%/g, '\\%').replace(/_/g, '\\_').replace(/[{}]/g, '');
  }
  function bibtexFor(pub) {
    if (pub.dataset.bibtex) return pub.dataset.bibtex;
    var override = pub.querySelector('.bibtex-override');
    if (override && override.textContent.trim()) return override.textContent.trim();

    var authorsEl = pub.querySelector('.pub-authors');
    var authors = authorsEl ? authorsEl.textContent.replace(/\s+/g, ' ').trim() : '';
    authors = authors.split(',').map(function (a) {
      return a.trim().replace(/^and\s+/i, '').replace(/\s*[*#]$/, '');
    }).filter(Boolean).join(' and ');

    var type = pub.dataset.type;
    var venue = pub.dataset.venue || '';
    var venueFull = pub.dataset.venueFull || '';
    var note = pub.dataset.venueNote || '';
    var year = pub.dataset.year || '';
    var url = pub.dataset.url || '';
    var kind = 'misc', fields = [];

    if (type === 'journal') {
      kind = 'article';
      fields.push('  journal    = {' + bibEscape(venueFull || venue) + '}');
    } else if (type === 'conference' || type === 'benchmark') {
      kind = 'inproceedings';
      fields.push('  booktitle  = {' + bibEscape(venue) + (note ? ' (' + note + ')' : '') + '}');
    } else if (type === 'preprint') {
      kind = 'misc';
      fields.push('  howpublished = {arXiv preprint}');
      if (venue) fields.push('  note      = {' + bibEscape(venue) + '}');
    } else if (type === 'survey') {
      kind = 'article';
      fields.push('  journal    = {' + bibEscape(venue || 'Survey') + '}');
    } else {
      kind = 'misc';
      if (venue) fields.push('  howpublished = {' + bibEscape(venue) + '}');
    }
    if (note && (type === 'journal' || type === 'survey')) fields.push('  note      = {' + bibEscape(note) + '}');

    var lines = ['@' + kind + '{' + bibKey(pub) + ',',
      '  title     = {' + bibEscape(pub.dataset.title) + '},',
      '  author    = {' + bibEscape(authors) + '}'];
    lines = lines.concat(fields);
    lines.push('  year      = {' + year + '}');
    if (url) lines.push('  url       = {' + url + '}');
    if (pub.dataset.doi) lines.push('  doi       = {' + pub.dataset.doi + '}');
    lines.push('}');
    return lines.join('\n');
  }

  /* --- Publications ------------------------------------------------------- */
  var pubs = Array.prototype.slice.call(document.querySelectorAll('.pub'));
  if (pubs.length) {
    var groups = Array.prototype.slice.call(document.querySelectorAll('.pub-group'));
    var countEl = document.querySelector('[data-pub-count]');
    var emptyEl = document.querySelector('.pub-empty');
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.pub-tab'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('.filter-chip'));
    var state = { view: 'all', year: 'all', topic: 'all', type: 'all' };

    /* Year chips are derived from the rendered data, so adding an entry to a
       _data/pub_*.yml file automatically adds its year to the filter. */
    var yearGroup = document.querySelector('[data-filter-group="year"]');
    if (yearGroup) {
      var years = Array.from(new Set(pubs.map(function (p) { return p.dataset.year; }).filter(Boolean))).sort().reverse();
      years.forEach(function (y) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip';
        b.dataset.filter = 'year';
        b.dataset.value = y;
        b.textContent = y;
        yearGroup.appendChild(b);
        chips.push(b);
      });
    }

    function apply() {
      var shown = 0;
      pubs.forEach(function (pub) {
        var topics = (pub.dataset.topics || '').split(/\s+/);
        var ok = (state.view === 'all' || pub.dataset.selected === 'true')
          && (state.year === 'all' || pub.dataset.year === state.year)
          && (state.topic === 'all' || topics.indexOf(state.topic) !== -1)
          && (state.type === 'all' || pub.dataset.type === state.type);
        pub.hidden = !ok;
        if (ok) shown++;
      });
      groups.forEach(function (g) {
        var visible = g.querySelectorAll('.pub:not([hidden])').length;
        g.hidden = visible === 0;
        var c = g.querySelector('.pub-group-count');
        if (c) c.textContent = String(visible);
      });
      if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + pubs.length;
      if (emptyEl) emptyEl.hidden = shown > 0;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.view = tab.dataset.view;
        tabs.forEach(function (t) { t.setAttribute('aria-pressed', String(t === tab)); });
        apply();
      });
    });
    document.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('.filter-chip') : null;
      if (!chip || !document.querySelector('.pub-filters').contains(chip)) return;
      var key = chip.dataset.filter;
      state[key] = chip.dataset.value;
      chips.forEach(function (c) {
        if (c.dataset.filter === key) {
          c.classList.toggle('is-active', c === chip);
          c.setAttribute('aria-pressed', String(c === chip));
        }
      });
      apply();
    });

    /* Details / abstract disclosure and BibTeX actions. */
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-pub-details], [data-copy-bibtex], .copy-bibtex') : null;
      if (!btn) return;
      var pub = btn.closest('.pub');
      if (!pub) return;

      if (btn.hasAttribute('data-pub-details')) {
        var detail = pub.querySelector('.pub-detail');
        if (!detail) return;
        var open = detail.hidden;
        detail.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        var label = btn.querySelector('.action-label');
        if (label) label.textContent = open ? 'less' : 'details';
        var code = detail.querySelector('.bibtex-code');
        if (code && open && !code.textContent) code.textContent = bibtexFor(pub);
      } else {
        var text = bibtexFor(pub);
        var code = pub.querySelector('.bibtex-code');
        if (code) code.textContent = text;
        copyText(text).then(function () {
          feedback(btn, btn.classList.contains('copy-bibtex') ? 'Copied' : 'copied ✓');
        }).catch(function () {
          var detail = pub.querySelector('.pub-detail');
          if (detail) detail.hidden = false;
        });
      }
    });
  }
})();
