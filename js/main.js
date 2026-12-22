/* BONJOUR, FRANCE. — shared bootstrap.
   Loads the navbar/footer fragments, marks the active menu item, runs the
   mobile menu, the scroll-reveal system and the page intro. Every init is
   idempotent (dataset flags) and safe after a bfcache restore. */
(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 900px)');

  /* ---------------------------------------------------------------- components */

  const MOUNTS = [
    ['#site-header', 'components/navbar.html'],
    ['#site-footer', 'components/footer.html'],
  ];

  async function loadComponents() {
    await Promise.all(MOUNTS.map(async ([selector, file]) => {
      const host = doc.querySelector(selector);
      if (!host || host.dataset.loaded) return;
      try {
        const res = await fetch(file);
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${file}`);
        host.innerHTML = await res.text();
        host.dataset.loaded = 'true';
      } catch (err) {
        console.error(`[bonjour, france.] could not load ${file} — run the site over HTTP, not file://`, err);
        const note = doc.createElement('p');
        note.className = 'component-fallback';
        const link = doc.createElement('a');
        link.href = 'index.html';
        link.textContent = 'bonjour, france.';
        note.append('Navigation could not be loaded. ', link);
        host.innerHTML = '';
        host.append(note);
      }
    }));
  }

  /* ------------------------------------------------------- active menu item */

  function markActiveLink() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    doc.querySelectorAll('#site-menu a[href]').forEach((a) => {
      const href = (a.getAttribute('href') || '').toLowerCase();
      const active = href === file || (file === 'index.html' && href === './');
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  /* ---------------------------------------------------------- mobile menu */

  function initMenu() {
    const header = doc.getElementById('site-header');
    const toggle = header && header.querySelector('.nav__toggle');
    const menu = header && header.querySelector('#site-menu');
    if (!header || !toggle || !menu || header.dataset.menuBound) return;
    header.dataset.menuBound = 'true';

    const main = doc.getElementById('main');
    const footer = doc.getElementById('site-footer');
    const links = () => Array.from(menu.querySelectorAll('a'));
    let openState = false;

    function setOpen(open, restoreFocus) {
      openState = open;
      root.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      menu.inert = !open && !desktop.matches;   // closed overlay is out of tab order
      if (main) main.inert = open;              // focus and touch stay in the menu
      if (footer) footer.inert = open;
      if (!open && restoreFocus) toggle.focus();
      if (open) links()[0].focus();
    }

    toggle.addEventListener('click', () => setOpen(!openState, false));

    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && openState) { setOpen(false, true); return; }
      // keep Tab cycling between the toggle and the menu while it is open
      if (e.key === 'Tab' && openState) {
        const stop = [toggle, ...links()];
        const i = stop.indexOf(doc.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); stop[stop.length - 1].focus(); }
        else if (!e.shiftKey && i === stop.length - 1) { e.preventDefault(); stop[0].focus(); }
      }
    });

    // choosing an item closes the menu (navigation then proceeds normally)
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false, false);
    });

    // crossing the breakpoint while open closes it without animation; on
    // first load the closed overlay is taken out of tab order on mobile
    const syncBreakpoint = () => {
      if (openState && desktop.matches) setOpen(false, false);
      else if (!openState) menu.inert = !desktop.matches;
    };
    desktop.addEventListener('change', syncBreakpoint);
    syncBreakpoint();
  }

  /* -------------------------------------------------------- scroll reveals */

  function initReveals() {
    if (root.dataset.revealsBound) return;
    root.dataset.revealsBound = 'true';

    const show = (el) => {
      el.classList.add('rv-in');
      // The element is about to be seen: make sure its photographs actually load.
      // Chrome's native lazy loader can miss images inside clip-path-hidden frames
      // (their intersection reports empty until the reveal opens), so reveal time
      // is the moment to stop deferring.
      el.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
    };

    if (reduced.matches || !('IntersectionObserver' in window)) {
      doc.querySelectorAll('.reveal').forEach(show);
      return;
    }

    const CLIPPED = /\b(clip-up|clip-down|clip-left|clip-right|wipe)\b/;
    const waiting = new Map();   // observed proxy -> reveal elements behind it

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        waiting.get(entry.target).forEach(show);
        waiting.delete(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    // [data-intro] elements belong to the page intro, not the observer.
    // A clip-path-hidden element never reports an intersection in Chrome
    // (and its lazy image never loads), so clipped figures are observed
    // through their unclipped parent — that parent must be a tight wrapper,
    // not the section grid.
    doc.querySelectorAll('.reveal:not([data-intro])').forEach((el) => {
      const proxy = CLIPPED.test(el.className) && el.parentElement ? el.parentElement : el;
      if (!waiting.has(proxy)) {
        waiting.set(proxy, [el]);
        io.observe(proxy);
      } else {
        waiting.get(proxy).push(el);
      }
    });
  }

  /* ------------------------------------------------------------ page intro */

  function playIntro() {
    if (root.dataset.introPlayed) return;
    root.dataset.introPlayed = 'true';

    const cast = doc.querySelectorAll('[data-intro]');
    if (!cast.length) return;

    if (reduced.matches) {
      cast.forEach((el) => el.classList.add('rv-in'));
      return;
    }

    // each element carries its own delay in ms (headline lines stagger
    // through --i in CSS); the order is headline → frame → copy
    cast.forEach((el) => {
      const at = parseInt(el.dataset.intro, 10) || 0;
      setTimeout(() => el.classList.add('rv-in'), at);
    });
  }

  // If the navigation used a view transition, wait for it to finish; the
  // timeout covers the first load in browsers without the pagereveal event.
  let revealed = false;
  const revealNow = () => { if (!revealed) { revealed = true; playIntro(); } };

  window.addEventListener('pagereveal', (e) => {
    const vt = e.viewTransition;
    if (vt && vt.finished) vt.finished.then(revealNow);
    else revealNow();
  });
  setTimeout(revealNow, 600);

  /* ------------------------------------------------------------ small bits */

  function initYear() {
    const year = String(new Date().getFullYear());
    doc.querySelectorAll('[data-year]').forEach((el) => { el.textContent = year; });
  }

  /* ------------------------------------------------------ packing checklist */

  // Behaviour for the packing list on guide.html: native checkboxes whose state
  // persists in localStorage on this device, a live "n of m" progress line and a
  // reset button. Markup contract: <fieldset data-checklist> with labelled
  // checkboxes (each with a value), [data-checklist-progress] and [data-checklist-reset].
  function initChecklist() {
    doc.querySelectorAll('[data-checklist]').forEach((box) => {
      if (box.dataset.checklistBound) return;
      box.dataset.checklistBound = 'true';
      const key = 'bonjour-france:packing';
      const boxes = Array.from(box.querySelectorAll('input[type="checkbox"]'));
      const progress = box.querySelector('[data-checklist-progress]');
      const reset = box.querySelector('[data-checklist-reset]');
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch { saved = {}; }
      boxes.forEach((cb) => { cb.checked = !!saved[cb.value]; });
      const render = () => {
        if (progress) progress.textContent = `${boxes.filter((cb) => cb.checked).length} of ${boxes.length} packed`;
      };
      const store = () => {
        const state = {};
        boxes.forEach((cb) => { state[cb.value] = cb.checked; });
        try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* storage unavailable: the list still works, it just forgets */ }
        render();
      };
      boxes.forEach((cb) => cb.addEventListener('change', store));
      if (reset) reset.addEventListener('click', () => {
        boxes.forEach((cb) => { cb.checked = false; });
        try { localStorage.removeItem(key); } catch { /* nothing to clear */ }
        render();
      });
      render();
    });
  }

  /* ----------------------------------------------------------------- boot */

  initReveals();
  initYear();
  initChecklist();

  loadComponents().then(() => {
    markActiveLink();
    initMenu();
  });

  // bfcache restore: components and flags survive, but clear any menu state
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    root.classList.remove('menu-open');
    const main = doc.getElementById('main');
    const footer = doc.getElementById('site-footer');
    const menu = doc.getElementById('site-menu');
    if (main) main.inert = false;
    if (footer) footer.inert = false;
    if (menu) menu.inert = !desktop.matches;
    const toggle = doc.querySelector('.nav__toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    markActiveLink();
  });
})();
