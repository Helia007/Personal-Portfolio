/* ═══════════════════════════════════════════════════════════════════════
   main.js — reads content.js and builds the page.
   You should not need to edit this. All your text lives in content.js
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  if (!D) { console.error('content.js did not load — check it sits next to index.html'); return; }

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  var has  = function (v) { return v != null && String(v).trim() !== ''; };
  var list = function (v) { return Array.isArray(v) ? v.filter(has) : []; };
  var set  = function (id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; return el; };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var P = D.profile || {};

  /* line icons: used for journey milestones and projects without a photo */
  var ICONS = {
    spark:  '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/><circle cx="12" cy="12" r="2.2"/>',
    gear:   '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M5.5 18.5l1.9-1.9M16.6 7.4l1.9-1.9"/><circle cx="12" cy="12" r="6.6"/>',
    hand:   '<path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11M10 11V4.5a1.5 1.5 0 0 1 3 0V11M13 11V5.5a1.5 1.5 0 0 1 3 0V12M16 12V8.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 6 17.5L4 14a1.5 1.5 0 0 1 2.6-1.5L7 13"/>',
    cap:    '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    brain:  '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/><path d="M12 9h2.5M12 14h3"/>',
    dna:    '<path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12s10 6 10 6"/><path d="M8.5 7h7M8.5 17h7M10 12h4"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4v3h-4z"/>',
    chip:   '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10" y="10" width="4" height="4"/><path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
    laser:  '<path d="M3 17h5l3-3"/><rect x="2" y="15" width="6" height="4" rx="1"/><path d="M11 14l9-9M16 5h4v4"/><circle cx="20.5" cy="18.5" r="1.5"/><path d="M14 14.5l5.4 3.3"/>',
    medal:  '<path d="M8 3l3 6M16 3l-3 6M8 3h8"/><circle cx="12" cy="15" r="5.5"/><path d="M12 12.3l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>',
    robot:  '<rect x="5" y="8" width="14" height="10" rx="2.5"/><path d="M12 4v4M9 21v-3M15 21v-3M2.5 13H5M19 13h2.5"/><circle cx="9.3" cy="12.5" r="1.1"/><circle cx="14.7" cy="12.5" r="1.1"/><circle cx="12" cy="3.5" r=".8"/>',
    bulb:   '<path d="M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.8.6-1 1.4-1 2.5h-5c0-1.1-.2-1.9-1-2.5z"/><path d="M12 6.5v2M9.2 9l1.4 1M14.8 9l-1.4 1"/>',
    globe:  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    flag:   '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    code:   '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
    star:   '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'
  };
  function iconSVG(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.flag) + '</svg>';
  }


  /* ── 1. NAV, WORDMARK, RÉSUMÉ ──────────────────────────────────────── */
  set('wordmark', esc(P.name || ''));
  if (has(P.name)) document.title = P.name;

  ['navResume', 'contactResume'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (has(P.resume)) el.setAttribute('href', P.resume);
    else el.remove();
  });

  /* ── 2. OPENER ─────────────────────────────────────────────────────── */
  var O = D.opener || {};
  set('openerIndex', esc(O.index || ''));
  set('openerName',  esc(P.name || ''));
  set('openerLine',  esc(O.line || ''));
  set('openerMeta', list(O.meta).map(function (m) {
    return '<div><dt>' + esc(m.label) + '</dt><dd>' + esc(m.value) + '</dd></div>';
  }).join(''));

  /* ── 4. WORK — a numbered index with a preview that follows it ────── */
  var projects = list(D.projects).filter(function (p) { return has(p.title); });
  /* featured projects are hung first; every tile is the same size */
  projects = projects.filter(function (p) { return p.featured; })
              .concat(projects.filter(function (p) { return !p.featured; }));
  var indexEl   = document.getElementById('workIndex');
  var previewEl = document.getElementById('workPreview');

  function coverHTML(p) {
    return '<div class="cover"><span>' + esc(p.category || 'Project') + '</span></div>';
  }
  function mediaHTML(p) {
    if (!has(p.image) && has(p.icon)) return '<div class="glyph-cover jglyph">' + iconSVG(p.icon) + '</div>';
    if (!has(p.image)) return coverHTML(p);
    return '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" data-fallback="cover">';
  }
  /* a wrong filename falls back to the drawn cover rather than breaking */
  function wireFallbacks(root, project) {
    $$('img[data-fallback]', root).forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.getAttribute('data-fallback') === 'cover') img.outerHTML = coverHTML(project || {});
        else img.remove();
      }, { once: true });
    });
  }

  var countEl = document.getElementById('workCount');
  if (countEl) countEl.textContent = projects.length + (projects.length === 1 ? ' project' : ' projects');

  var gallery = document.getElementById('gallery');
  if (gallery) {
    function tileHTML(p, i) {
      return '<article class="tile reveal" data-i="' + i + '">' +
        '<button class="tile-btn" aria-haspopup="dialog">' +
          '<span class="tile-media">' +
            (has(p.status) ? '<span class="tile-badge">' + esc(p.status) + '</span>' : '') +
            mediaHTML(p) +
          '</span>' +
          '<span class="tile-body">' +
            '<span class="tile-title">' + esc(p.title) + '</span>' +
            (has(p.year) ? '<span class="tile-cat">' + esc(p.year) + '</span>' : '') +
          '</span>' +
        '</button></article>';
    }
    /* grouped: student teams, challenges & collaborations, projects (order from content.js) */
    var order = list(D.workGroups);
    projects.forEach(function (p) {
      var g = has(p.group) ? p.group : 'Projects';
      if (order.indexOf(g) === -1) order.push(g);
    });
    gallery.classList.add('grouped');
    gallery.innerHTML = order.map(function (g) {
      var tiles = projects.map(function (p, i) {
        return (has(p.group) ? p.group : 'Projects') === g ? tileHTML(p, i) : '';
      }).join('');
      if (!tiles) return '';
      return '<section class="work-group">' +
        '<h3 class="work-group-title reveal">' + esc(g) + '</h3>' +
        '<div class="work-grid">' + tiles + '</div></section>';
    }).join('');
    $$('.tile', gallery).forEach(function (el) {
      wireFallbacks(el, projects[parseInt(el.getAttribute('data-i'), 10)]);
    });
    gallery.addEventListener('click', function (e) {
      var t = e.target.closest('.tile');
      if (t) openProject(parseInt(t.getAttribute('data-i'), 10));
    });
  }

  /* filters, built from whatever categories you actually use */
  var filterBar = document.getElementById('filters');
  var emptyEl   = document.getElementById('emptyNote');
  if (filterBar && gallery) {
    var cats = [];
    projects.forEach(function (p) {
      var c = has(p.category) ? p.category : 'Other';
      if (cats.indexOf(c) === -1) cats.push(c);
    });

    if (cats.length > 1 && projects.length > 6) {   /* filters only help once there are many projects */
      filterBar.innerHTML = ['<button class="filter is-on" data-f="all">All</button>']
        .concat(cats.map(function (c) {
          return '<button class="filter" data-f="' + esc(c) + '">' + esc(c) + '</button>';
        })).join('');

      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter');
        if (!btn) return;
        $$('.filter', filterBar).forEach(function (b) { b.classList.remove('is-on'); });
        btn.classList.add('is-on');
        var f = btn.getAttribute('data-f'), shown = 0;
        $$('.tile', gallery).forEach(function (tile) {
          var p = projects[parseInt(tile.getAttribute('data-i'), 10)] || {};
          var ok = f === 'all' || (has(p.category) ? p.category : 'Other') === f;
          tile.hidden = !ok;
          if (ok) shown++;
        });
        if (emptyEl) emptyEl.hidden = shown > 0;
      });
    } else {
      filterBar.remove();          /* few projects or one category: no filter needed */
    }
  }

  /* ── 5. PROJECT DIALOG ─────────────────────────────────────────────── */
  var modal = document.getElementById('modal');
  var modalBody = document.getElementById('modalBody');
  var lastFocus = null;

  function openProject(i) {
    var p = projects[i];
    if (!p || !modal) return;

    var meta = [];
    ['category', 'year', 'role', 'status'].forEach(function (k) {
      if (has(p[k])) meta.push('<span>' + esc(p[k]) + '</span>');
    });

    var html = '<div class="m-media">' + mediaHTML(p) + '</div><div class="m-body">' +
      (meta.length ? '<div class="m-meta">' + meta.join('') + '</div>' : '') +
      '<h2 class="m-title" id="modalTitle">' + esc(p.title) + '</h2>' +
      (has(p.summary) ? '<p class="m-summary">' + esc(p.summary) + '</p>' : '');

    if (list(p.highlights).length) {
      html += '<p class="m-sub">What I did</p><ul class="m-list">' +
        list(p.highlights).map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>';
    }
    if (list(p.tags).length) {
      html += '<p class="m-sub">Skills</p><div class="m-tags">' +
        list(p.tags).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    if (list(p.gallery).length) {
      html += '<p class="m-sub">Gallery</p><div class="m-gallery">' +
        list(p.gallery).map(function (g) {
          return '<img src="' + esc(g) + '" alt="' + esc(p.title) + '" loading="lazy" data-fallback="drop">';
        }).join('') + '</div>';
    }
    if (list(p.links).length) {
      html += '<div class="m-links">' + list(p.links).map(function (l) {
        return '<a class="m-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
               esc(l.label || 'Open') + '</a>';
      }).join('') + '</div>';
    }
    html += '</div>';

    modalBody.innerHTML = html;
    wireFallbacks(modalBody, p);
    modal.hidden = false;
    document.body.classList.add('locked');
    lastFocus = document.activeElement;
    var close = document.getElementById('modalClose');
    if (close) close.focus();
  }

  function closeProject() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modalBody.innerHTML = '';
    document.body.classList.remove('locked');
    if (lastFocus) lastFocus.focus();
  }

  if (modal) modal.addEventListener('click', function (e) {
    if (e.target.hasAttribute('data-close') || e.target.closest('#modalClose')) closeProject();
  });

  /* ── 5b. SKILLS — datasheet rows ───────────────────────────────────── */
  set('caps', list(D.skills).map(function (g) {
    return '<div class="cap reveal">' +
      '<h3 class="cap-title">' + esc(g.group) + '</h3>' +
      '<ul class="cap-list">' +
        list(g.items).map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') +
      '</ul></div>';
  }).join(''));

  /* ── 6. ABOUT ──────────────────────────────────────────────────────── */
  var A = D.about || {};
  var portrait = document.getElementById('portrait');
  if (portrait) {
    var fb = '<div class="portrait-fallback">' + esc(P.initials || '') + '</div>';
    if (has(A.photo)) {
      portrait.innerHTML = '<img src="' + esc(A.photo) + '" alt="' + esc(A.photoAlt || P.name || '') + '">';
      portrait.querySelector('img')
        .addEventListener('error', function () { portrait.innerHTML = fb; }, { once: true });
    } else {
      portrait.innerHTML = fb;
    }
  }
  set('aboutLead', esc(A.lead || ''));
  set('aboutText', list(A.text).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''));
  set('credentials', list(A.credentials).map(function (c) {
    var inner = (has(c.date) ? '<span class="cred-date">' + esc(c.date) + '</span>' : '') +
      '<span class="cred-title">' + esc(c.title) + '</span>' +
      (has(c.org) ? '<span class="cred-org">' + esc(c.org) + '</span>' : '') +
      (has(c.url) ? '<span class="cred-view">View certificate →</span>' : '');
    return has(c.url)
      ? '<a class="cred cred-link reveal" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + inner + '</a>'
      : '<div class="cred reveal">' + inner + '</div>';
  }).join(''));

  /* ── 7. CONTACT ────────────────────────────────────────────────────── */
  var C = D.contact || {};
  set('contactLine', esc(C.line || ''));
  set('contactNote', esc(C.note || ''));

  var mail = document.getElementById('contactMail');
  if (mail) {
    if (has(P.email)) { mail.textContent = P.email; mail.setAttribute('href', 'mailto:' + P.email); }
    else mail.remove();
  }

  set('socials', list(P.socials).map(function (s) {
    return '<a class="social" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
      esc(s.label) + '</a>';
  }).join(''));

  set('colophon', '© ' + new Date().getFullYear() + ' ' + esc(P.name || '') +
    (has(D.footer && D.footer.note) ? ' · ' + esc(D.footer.note) : ''));

  /* ── 8. THEME ──────────────────────────────────────────────────────── */
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  /* ── 9. MENU ───────────────────────────────────────────────────────── */
  var burger = document.getElementById('burger');
  var menu   = document.getElementById('navMenu');
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('open');
    if (burger) { burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeProject(); closeMenu(); }
    if (e.key === 'Tab' && modal && !modal.hidden) {
      var f = $$('a[href], button', modal).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ── 10. SCROLL ────────────────────────────────────────────────────── */
  var nav      = document.getElementById('nav');
  var opener   = document.getElementById('opener');
  var navLinks = $$('.nav-link').filter(function (l) { return (l.getAttribute('href') || '').indexOf('#') === 0; });
  var targets  = navLinks.map(function (l) { return document.querySelector(l.getAttribute('href')); });
  var lastY = 0, ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var past = opener ? y > opener.offsetHeight - 90 : y > 400;

    if (nav) {
      nav.classList.toggle('solid', past);
      nav.classList.toggle('on-dark', !past);
      nav.classList.toggle('up', y > lastY && y > 600 && !(menu && menu.classList.contains('open')));
    }
    var active = -1;
    targets.forEach(function (t, i) { if (t && !t.hidden && y >= t.offsetTop - 160) active = i; });
    navLinks.forEach(function (l, i) { l.classList.toggle('active', i === active); });

    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ── 11. REVEAL ────────────────────────────────────────────────────── */
  var io = ('IntersectionObserver' in window && !reduceMotion) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var siblings = $$('.reveal', en.target.parentElement);
      en.target.style.transitionDelay = Math.min(siblings.indexOf(en.target), 4) * 90 + 'ms';
      en.target.classList.add('in');
      io.unobserve(en.target);
    });
  }, { threshold: .06, rootMargin: '0px 0px -60px 0px' }) : null;
  function reveal(root) {
    $$('.reveal:not(.in)', root).forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  }
  reveal(document);

  /* ── 12. DATA FILES — edited online with Pages CMS (see .pages.yml) ── */
  function loadJSON(path) {
    return fetch(path + '?v=' + Date.now()).then(function (r) {
      if (!r.ok) throw new Error(path + ' ' + r.status);
      return r.json();
    });
  }
  function projectIndex(title) {
    if (!has(title)) return -1;
    for (var i = 0; i < projects.length; i++) if (projects[i].title === title) return i;
    return -1;
  }
  var MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function parseDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function fmtDate(d, withDay) {
    return (withDay ? d.getDate() + ' ' : '') + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  /* NOW & NEXT */
  var nowSection = document.getElementById('now');
  loadJSON('data/updates.json').then(function (items) {
    items = list(items).filter(function (u) { return u && has(u.title); });
    if (!items.length || !nowSection) return;
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var upcoming = [], latest = [];
    items.forEach(function (u) {
      var d = parseDate(u.date);
      var isNext = u.kind === 'upcoming' && d && d >= today;
      (isNext ? upcoming : latest).push({ u: u, d: d, next: isNext });
    });
    upcoming.sort(function (a, b) { return a.d - b.d; });
    latest.sort(function (a, b) { return (b.d || 0) - (a.d || 0); });
    set('nowGrid', upcoming.concat(latest).slice(0, 6).map(function (x) {
      var u = x.u;
      var when = x.d ? fmtDate(x.d, x.next) : '';
      return '<article class="now-card reveal' + (x.next ? ' is-next' : '') + '">' +
        '<div class="now-top"><span class="now-kind">' + (x.next ? 'Coming up' : 'News') + '</span>' +
        (when ? '<span class="now-date">' + esc(when) + '</span>' : '') + '</div>' +
        '<h3 class="now-title">' + esc(u.title) + '</h3>' +
        (has(u.text) ? '<p class="now-text">' + esc(u.text) + '</p>' : '') +
        (has(u.link) ? '<a class="now-link" href="' + esc(u.link) + '" target="_blank" rel="noopener">Read more →</a>' : '') +
        '</article>';
    }).join(''));
    nowSection.hidden = false;
    reveal(nowSection);
    onScroll();
  }).catch(function () { /* opened as a local file, or no data yet: the section stays hidden */ });

  /* JOURNEY MAP */
  var journey = document.getElementById('journey');
  var jmap = document.getElementById('jmap');
  loadJSON('data/journey.json').then(function (steps) {
    steps = list(steps).filter(function (s) { return s && has(s.title); });
    if (!steps.length || !journey || !jmap) return;
    /* newest first: sorted by the month and year written in "when" */
    var MON = 'janfebmaraprmayjunjulaugsepoctnovdec';
    function key(s) {
      var w = String(s.when || '').toLowerCase();
      var ys = w.match(/\d{4}/g) || ['0'], y = +ys[ys.length - 1];
      var mo = w.match(/[a-z]{3}/g) || [], m = 0;
      mo.forEach(function (t) { var k = MON.indexOf(t); if (k > -1 && k % 3 === 0) m = k / 3 + 1; });
      return y * 13 + m;
    }
    steps = steps.map(function (s, i) { return { s: s, i: i }; })
      .sort(function (a, b) { return key(b.s) - key(a.s) || b.i - a.i; })
      .map(function (x) { return x.s; });
    var lastYear = '';
    var html = steps.map(function (s, i) {
      var year = (String(s.when || '').match(/\d{4}/) || [''])[0];
      var marker = year && year !== lastYear ? '<li class="jyear reveal"><span>' + esc(year) + '</span></li>' : '';
      if (year) lastYear = year;
      var pi = projectIndex(s.project);
      var media = has(s.image)
        ? '<span class="jmedia"><img src="' + esc(s.image) + '" alt="" loading="lazy" data-fallback="drop"></span>'
        : '<span class="jmedia jglyph">' + iconSVG(s.icon) + '<span class="jglyph-when">' + esc(year) + '</span></span>';
      var inner = media +
        '<span class="jbody">' +
          '<span class="jwhen">' + esc(s.when || '') + '</span>' +
          '<span class="jtitle">' + esc(s.title) + '</span>' +
          (has(s.place) ? '<span class="jplace">' + esc(s.place) + '</span>' : '') +
          (has(s.text) ? '<span class="jtext">' + esc(s.text) + '</span>' : '') +
          (pi > -1 ? '<span class="jopen">Open project →</span>' : '') +
        '</span>';
      return marker + '<li class="jstep reveal' + (i % 2 ? ' is-right' : '') + (s.highlight ? ' is-key' : '') + '">' +
        '<span class="jnode" aria-hidden="true">' + (s.highlight ? iconSVG('star') : '') + '</span>' +
        (pi > -1 ? '<button class="jcard" data-p="' + pi + '">' + inner + '</button>' : '<div class="jcard">' + inner + '</div>') +
        '</li>';
    }).join('');
    jmap.insertAdjacentHTML('beforeend', html);
    $$('img[data-fallback]', jmap).forEach(function (img) {
      img.addEventListener('error', function () {
        var m = img.closest('.jmedia'); if (m) m.remove();
      }, { once: true });
    });
    jmap.addEventListener('click', function (e) {
      var b = e.target.closest('.jcard[data-p]');
      if (b) openProject(parseInt(b.getAttribute('data-p'), 10));
    });
    journey.hidden = false;
    reveal(journey);
    onScroll();

    /* the trace lights up as you scroll down it */
    var fill = document.getElementById('jspineFill');
    var nodes = $$('.jstep', jmap);
    var jTick = false;
    function onJourneyScroll() {
      jTick = false;
      var r = jmap.getBoundingClientRect(), mid = window.innerHeight * 0.62;
      var p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      if (fill) fill.style.height = (p * 100).toFixed(2) + '%';
      nodes.forEach(function (n) { n.classList.toggle('lit', n.getBoundingClientRect().top + 24 < mid); });
    }
    window.addEventListener('scroll', function () {
      if (!jTick) { jTick = true; requestAnimationFrame(onJourneyScroll); }
    }, { passive: true });
    window.addEventListener('resize', onJourneyScroll);
    onJourneyScroll();
  }).catch(function () { /* opened as a local file, or no data yet: the section stays hidden */ });

})();
