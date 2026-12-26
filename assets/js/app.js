/* LITAL | LIVE MUSIC · app
   Plain JS, no dependencies. Sections:
   util · i18n · links · header/menu/dock · reveal · carousels · library · about · videos · extras · boot
   One script for all three pages. <body data-page="home|weddings|live"> says which page this is;
   every module skips quietly when its part of the page is not there. */
(() => {
  'use strict';

  const S = window.SITE, D = window.I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smooth = reduceMotion ? 'auto' : 'smooth';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
  };
  const page = document.body.dataset.page || 'home';
  const icon = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------------- i18n ---------------- */
  let lang = 'he';
  const t = (k, vars) => {
    let s = (D[lang] && D[lang][k]) ?? D.he[k] ?? k;
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
    return s;
  };
  const pick = v => (v && typeof v === 'object') ? (v[lang] ?? v.he ?? '') : (v ?? '');

  function applyLang(next) {
    lang = D[next] ? next : 'he';
    root.lang = lang;
    root.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.title = t(`meta.${page}.title`);
    $('meta[name="description"]')?.setAttribute('content', t(`meta.${page}.desc`));
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    /* our own dictionary only, and only <em> for typographic emphasis */
    $$('[data-i18n-html]').forEach(el => { el.innerHTML = esc(t(el.dataset.i18nHtml)).replace(/&lt;(\/?)em&gt;/g, '<$1em>'); });
    $$('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':');
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    $$('[data-lang-toggle]').forEach(b => b.setAttribute('lang', lang === 'he' ? 'en' : 'he'));
    updateLinks();
    renderSocial();
    renderHints();
    menu.syncLabel();
    library.render();
    about.render();
    photos.render();
    videos.render();
    renderReviews();
    $$('[data-carousel]').forEach(c => c._update?.());
    store.set('lital-lang', lang);
  }

  /* ---------------- contact links ---------------- */
  /* each page has its own ready message: data-wa="wedding" | "live" | "" (general) */
  const waUrl = kind => {
    const m = S.contact.whatsappText;
    return `https://wa.me/${S.contact.whatsappNumber}?text=${encodeURIComponent(pick(m[kind] || m.general))}`;
  };
  function updateLinks() {
    $$('[data-wa]').forEach(a => { a.href = waUrl(a.dataset.wa); });
    $$('[data-tel]').forEach(a => { a.href = S.contact.phoneHref; });
    $$('[data-mail]').forEach(a => { a.href = `mailto:${S.contact.email}`; });
    $$('[data-phone]').forEach(el => { el.textContent = S.contact.phoneDisplay; });
    $$('[data-email]').forEach(el => { el.textContent = S.contact.email; });
    const by = { spotify: 'Spotify', apple: 'Apple Music', youtube: 'YouTube' };
    $$('[data-link]').forEach(a => {
      const s = S.social.find(x => x.name === by[a.dataset.link]);
      if (s) a.href = s.url; else a.hidden = true;
    });
  }
  function renderSocial() {
    const html = S.social.map(s =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}<span class="sr"> ${esc(t('opens.new'))}</span></a>`
    ).join('');
    $$('[data-social]').forEach(el => { el.innerHTML = html; });
  }
  function renderHints() {
    const on = !!S.showContentHints;
    $$('[data-hint]').forEach(el => {
      const key = el.dataset.hint;
      el.hidden = !on;
      el.textContent = t(key);
    });
  }

  /* ---------------- header, menu, dock ---------------- */
  const hd = $('#hd');
  const dock = $('[data-dock]');
  const vis = { hero: true, contact: false };

  function syncDock() {
    const on = !vis.hero && !vis.contact && !menu.isOpen;
    dock.classList.toggle('is-on', on);
    dock.setAttribute('aria-hidden', String(!on));
    $$('a', dock).forEach(a => { a.tabIndex = on ? 0 : -1; });
  }

  const menu = (() => {
    const el = $('#menu'), btn = $('.menu-btn');
    const outside = () => [$('main'), $('.ft'), dock, $('.hd-nav'), $('.hd-mark')];
    let isOpen = false;
    function open() {
      isOpen = true; api.isOpen = true;
      el.hidden = false;
      requestAnimationFrame(() => el.classList.add('is-open'));
      btn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      hd.classList.add('is-solid');
      outside().forEach(n => n && (n.inert = true));
      syncLabel(); syncDock();
      $('a', el)?.focus({ preventScroll: true });
    }
    function close(restore = true) {
      if (!isOpen) return;
      isOpen = false; api.isOpen = false;
      el.classList.remove('is-open'); el.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      outside().forEach(n => n && (n.inert = false));
      onScroll(); syncLabel(); syncDock();
      if (restore) btn.focus({ preventScroll: true });
    }
    function syncLabel() { btn.setAttribute('aria-label', t(isOpen ? 'menu.close' : 'menu.open')); }
    btn.addEventListener('click', () => (isOpen ? close() : open()));
    el.addEventListener('click', e => { if (e.target.closest('a')) close(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) close(); });
    matchMedia('(min-width: 1024px)').addEventListener('change', e => { if (e.matches) close(false); });
    const api = { isOpen: false, close, syncLabel };
    return api;
  })();

  function onScroll() { hd.classList.toggle('is-solid', scrollY > 12 || menu.isOpen); }

  function setupObservers() {
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    hd.classList.add('show-mark');
    if (!('IntersectionObserver' in window)) return;

    /* the mobile booking bar appears once the opening's own buttons have scrolled away */
    const heroObs = new IntersectionObserver(([e]) => {
      vis.hero = e.isIntersecting;
      syncDock();
    }, { rootMargin: '-64px 0px 0px 0px' });
    const heroActions = $('.hero-actions');
    if (heroActions) heroObs.observe(heroActions); else vis.hero = false;

    const contactObs = new IntersectionObserver(([e]) => { vis.contact = e.isIntersecting; syncDock(); });
    if ($('#contact')) contactObs.observe($('#contact'));

    const links = $$('.hd-nav a[href^="#"], .menu-nav a[href^="#"]');
    const navObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => {
          if (a.hash === `#${e.target.id}`) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section[id]').forEach(s => navObs.observe(s));
  }

  /* ---------------- reveal: text and images arrive gently, once ---------------- */
  function setupReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    root.classList.add('js-rv');
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        revealObs.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(el => revealObs.observe(el));
  }

  /* ---------------- carousels: swipe, buttons, keys, mouse drag, position ---------------- */
  function setupCarousel(rootEl) {
    const track = $('.car-track', rootEl);
    const prev = $('[data-car-prev]', rootEl), next = $('[data-car-next]', rootEl);
    const nav = $('.car-nav', rootEl), bar = $('[data-car-progress]', rootEl);
    const sign = () => (getComputedStyle(track).direction === 'rtl' ? -1 : 1);
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const x = Math.abs(track.scrollLeft);
      const overflow = max > 4;
      if (prev) prev.disabled = x <= 4;
      if (next) next.disabled = x >= max - 4;
      nav?.classList.toggle('is-off', !overflow);
      if (bar) {
        bar.classList.toggle('is-off', !overflow);
        const w = track.clientWidth / track.scrollWidth;
        bar.style.setProperty('--w', `${(w * 100).toFixed(2)}%`);
        bar.style.setProperty('--x', `${(max ? (x / max) * (1 - w) * 100 : 0).toFixed(2)}%`);
      }
    };
    const page = dir => track.scrollBy({ left: dir * sign() * track.clientWidth * .8, behavior: smooth });
    prev?.addEventListener('click', () => page(-1));
    next?.addEventListener('click', () => page(1));
    let raf = 0;
    track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });

    /* keyboard: arrows move focus between items, in reading direction */
    track.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const items = $$(':scope > li', track);
      const cur = items.findIndex(li => li.contains(document.activeElement));
      if (cur < 0) return;
      const fwd = (e.key === 'ArrowRight') === (sign() === 1);
      const target = items[Math.min(items.length - 1, Math.max(0, cur + (fwd ? 1 : -1)))];
      const f = target && $('button, a', target);
      if (f) { e.preventDefault(); f.focus({ preventScroll: true }); reveal(target); }
    });

    /* mouse: drag to browse, without breaking clicks */
    let drag = null;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    });
    addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; track.classList.add('is-drag'); }
      if (drag.moved) track.scrollLeft = drag.left - dx;
    });
    addEventListener('pointerup', () => {
      if (!drag) return;
      const moved = drag.moved; drag = null;
      if (moved) {
        track.classList.remove('is-drag');
        const stop = ev => { ev.stopPropagation(); ev.preventDefault(); };
        track.addEventListener('click', stop, { capture: true, once: true });
        setTimeout(() => track.removeEventListener('click', stop, { capture: true }), 0);
      }
    });

    /* bring an item fully into view horizontally, without moving the page */
    function reveal(item) {
      const tr = track.getBoundingClientRect(), cr = item.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(track).paddingInlineStart) || 0;
      if (cr.left < tr.left + pad) track.scrollBy({ left: cr.left - tr.left - pad, behavior: smooth });
      else if (cr.right > tr.right - pad) track.scrollBy({ left: cr.right - tr.right + pad, behavior: smooth });
    }

    const carouselRO = new ResizeObserver(update);
    carouselRO.observe(track);
    rootEl._update = () => requestAnimationFrame(update);
    rootEl._reveal = reveal;
    update();
  }

  /* ---------------- music library: every song opens on Spotify, no player on the site ---------------- */
  const library = (() => {
    const list = $('[data-tracks]');
    const count = $('[data-lib-count]');
    const coverImg = tr => `<img src="${esc(tr.cover)}-640.webp" srcset="${esc(tr.cover)}-320.webp 320w, ${esc(tr.cover)}-640.webp 640w" sizes="(min-width: 900px) 260px, 46vw" alt="" loading="lazy" decoding="async" width="640" height="640">`;
    function coverPh(tr) {
      const hint = S.showContentHints ? `<span class="hint ph-hint">${esc(t('hint.cover'))}</span>` : '';
      return `<span class="cover-ph"><b lang="he">${esc(tr.title.he)}</b>${icon('i-star', '')}</span>${hint}`;
    }
    function render() {
      if (!list) return;
      const n = S.tracks.length;
      count.textContent = t('music.count', { n });
      list.innerHTML = S.tracks.map((tr, i) => {
        const url = `https://open.spotify.com/track/${encodeURIComponent(tr.spotify)}`;
        const sub = lang === 'en' && tr.title.en ? `<span class="t-tr">${esc(tr.title.en)}</span>` : '';
        return `<li>
          <a class="lib-card" href="${url}" target="_blank" rel="noopener" aria-label="${esc(t('music.aria', { title: tr.title.he }))}, ${esc(t('opens.new'))}">
            <span class="t-art">${tr.cover ? coverImg(tr) : coverPh(tr)}<span class="t-go" aria-hidden="true">${icon('i-out')}</span></span>
            <span class="t-meta">
              <span class="t-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
              <span class="t-name" lang="he" dir="rtl">${esc(tr.title.he)}</span>
              ${sub}
              <span class="t-sub">${esc(t('music.open'))}${icon('i-out', 'ic t-arrow')}</span>
            </span>
          </a>
        </li>`;
      }).join('');
      /* a missing or broken cover falls back to the designed placeholder, never to a blank tile */
      $$('.t-art img', list).forEach((img, i) => img.addEventListener('error', () => {
        const art = img.parentElement;
        img.remove();
        art.insertAdjacentHTML('afterbegin', coverPh(S.tracks[i]));
      }, { once: true }));
      $('[data-carousel]', list.closest('.music'))?._update?.();
    }
    return { render };
  })();

  /* ---------------- about: one personal photo ---------------- */
  const about = (() => {
    const fig = $('[data-about-media]'), sec = $('#about');
    function render() {
      if (!fig) return;
      const m = S.aboutMedia;
      if (m) {
        const pos = m.focus ? ` style="object-position:${esc(m.focus)}"` : '';
        fig.innerHTML = `<img src="${esc(m.src)}" alt="${esc(pick(m.alt))}" loading="lazy" decoding="async"${pos}>`;
      } else if (S.showContentHints) {
        fig.innerHTML = `<div class="ph" aria-hidden="true">${icon('i-star', '')}</div><p class="hint">${esc(t('hint.about'))}</p>`;
      } else fig.innerHTML = '';
      fig.hidden = !fig.innerHTML;
      sec.classList.toggle('no-photo', fig.hidden);
    }
    return { render };
  })();

  /* ---------------- photos from the shows ---------------- */
  const photos = (() => {
    const list = $('[data-photos]'), group = $('[data-photos-group]');
    function render() {
      if (!list) return;
      const items = S.livePhotos || [];
      group.hidden = !items.length;
      list.innerHTML = items.map(ph => `<li><figure class="pcard"${ph.ratio ? ` style="aspect-ratio:${esc(ph.ratio)}"` : ''}>
          <img src="${esc(ph.src)}" alt="${esc(pick(ph.alt))}" loading="lazy" decoding="async"${ph.focus ? ` style="object-position:${esc(ph.focus)}"` : ''}>
        </figure></li>`).join('');
      list.closest('[data-carousel]')?._update?.();
    }
    return { render };
  })();

  /* ---------------- videos ---------------- */
  const videos = (() => {
    const list = $('[data-videos]'), chips = $('[data-chips]'), dlg = $('#vdlg'), frame = $('[data-vframe]');
    let cat = 'all';
    const label = c => (c === 'all' ? t('videos.all') : t(`cat.${c}`));
    const poster = v => v.poster || (v.youtube ? `https://i.ytimg.com/vi/${encodeURIComponent(v.youtube)}/hqdefault.jpg` : '');
    const channel = () => S.social.find(s => s.name === 'YouTube').url;

    /* only the videos chosen for this page (SITE.videos[].pages) */
    const mine = () => S.videos.filter(v => !v.pages || v.pages.includes(page));

    function render() {
      if (!list) return;
      const pool = mine();
      /* a filter only appears for a category that actually has videos, and only where the page offers filters */
      const used = S.videoCategories.filter(c => pool.some(v => v.category === c));
      if (!used.includes(cat)) cat = 'all';
      if (chips) {
        chips.hidden = used.length < 2;
        chips.innerHTML = ['all', ...used].map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${esc(label(c))}</button>`).join('');
      }
      const items = pool.filter(v => cat === 'all' || v.category === cat);
      let html = items.map(v => {
        const i = S.videos.indexOf(v), title = pick(v.title), img = poster(v);
        return `<li><button class="vcard" type="button" data-v="${i}" aria-label="${esc(t('videos.watch', { title }))}">
          <span class="v-art">${img ? `<img src="${esc(img)}" alt="" loading="lazy" decoding="async">` : ''}<span class="v-play">${icon('i-play')}</span></span>
          <span class="v-cap"><b>${esc(title)}</b><span>${esc(label(v.category))}</span></span>
        </button></li>`;
      }).join('');
      /* "coming soon" slots are an owner preview only, never shown to visitors */
      if (!items.length && S.showContentHints) {
        html += [0, 1].map(() => `<li><div class="vcard is-soon">
            <div class="v-art">${icon('i-star', '')}<span class="soon">${esc(t('videos.soon'))}</span>
            ${S.showContentHints ? `<span class="hint ph-hint">${esc(t('hint.video'))}</span>` : ''}</div>
            <div class="v-cap"><span>${esc(t('videos.soonText'))}</span></div>
          </div></li>`).join('');
      }
      html += `<li><a class="vcard is-channel" href="${esc(channel())}" target="_blank" rel="noopener">
          <span class="v-art"><b>${esc(t('videos.channel'))}</b>${icon('i-play')}</span>
          <span class="v-cap"><b>YouTube</b><span class="sr">${esc(t('opens.new'))}</span></span></a></li>`;
      list.innerHTML = html;
      list.scrollLeft = 0;
      list.closest('[data-carousel]')?._update?.();
    }

    function open(v) {
      const title = pick(v.title);
      frame.classList.toggle('is-portrait', !!v.portrait);
      if (v.youtube) {
        const f = document.createElement('iframe');
        f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
        f.title = title;
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.allowFullscreen = true;
        frame.replaceChildren(f);
      } else if (v.src) {
        const vid = document.createElement('video');
        vid.src = v.src; vid.controls = true; vid.autoplay = true; vid.playsInline = true;
        if (v.poster) vid.poster = v.poster;
        vid.setAttribute('aria-label', title);
        frame.replaceChildren(vid);
      } else return;
      dlg.showModal();
    }

    chips?.addEventListener('click', e => {
      const b = e.target.closest('[data-cat]'); if (!b || b.dataset.cat === cat) return;
      cat = b.dataset.cat; render();
      $(`[data-cat="${cat}"]`, chips)?.focus({ preventScroll: true });
    });
    list?.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) open(S.videos[+b.dataset.v]); });
    dlg?.addEventListener('close', () => frame.replaceChildren());
    dlg?.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    return { render };
  })();

  /* ---------------- extras: reviews ---------------- */
  function renderReviews() {
    const sec = $('#reviews'), list = S.testimonials || [];
    if (!sec) return;
    sec.hidden = !list.length;
    if (!list.length) return;
    $('[data-reviews]').innerHTML = list.map(r => `<li><blockquote>${esc(pick(r.quote))}</blockquote><p>${esc(r.name)}${r.context ? ` · ${esc(pick(r.context))}` : ''}</p></li>`).join('');
  }

  /* ---------------- boot ---------------- */
  $$('[data-carousel]').forEach(setupCarousel);
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  $$('[data-lang-toggle]').forEach(b => b.addEventListener('click', () => applyLang(lang === 'he' ? 'en' : 'he')));
  const urlLang = new URLSearchParams(location.search).get('lang');
  applyLang(urlLang || store.get('lital-lang') || 'he');
  setupObservers();
  setupReveal();
  syncDock();
})();
