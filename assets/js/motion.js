/* =========================================================
   Gold Protection — animações fluidas (GSAP + ScrollTrigger + SplitText)
   - Rolagem suave com inércia (mouse/trackpad no computador)
   - Imagens que se abrem e "respiram" acompanhando a rolagem
   - Títulos que sobem linha a linha com curva suave
   - Cortina curta entre páginas, sem travar a navegação
   Sem brilho, partículas ou efeitos chamativos (regras da marca).
   ========================================================= */
(function () {
  'use strict';
  const html = document.documentElement;
  const release = () => html.classList.remove('curtain');

  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) { release(); return; }

  try {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    html.classList.add('has-gsap');
    window.__gpMotion = true;

    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];
    const EASE = 'power4.out';
    const SOFT = 'power3.inOut';
    const fine = matchMedia('(pointer: fine)').matches;
    const small = matchMedia('(max-width: 640px)').matches;
    const handled = new Set();
    const mark = (els) => els.forEach((e) => handled.add(e));
    const resetVar = (prop) => function () { this.targets().forEach((t) => t.style.removeProperty(prop)); };
    // Chegou pelo botão Voltar/Avançar? Então tudo entra no sentido contrário.
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const BACK = !!nav && nav.type === 'back_forward';
    const D = BACK ? -1 : 1;
    const OPEN = 'inset(0% 0% 0% 0% round 18px)';
    const CLOSED = 'inset(9% 7% 9% 7% round 18px)';

    gsap.defaults({ ease: EASE, duration: 1.4 });
    ScrollTrigger.config({ ignoreMobileResize: true });

    const fontsReady = Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 500))
    ]);

    /* ---------- Rolagem suave com inércia ---------- */
    function smoothScroll() {
      if (!fine) return; // celular e tablet mantêm a rolagem nativa (já é fluida)
      html.style.scrollBehavior = 'auto';
      let target = scrollY, current = scrollY, active = false;
      const max = () => document.documentElement.scrollHeight - innerHeight;
      const nativeZone = (el) => {
        if (!(el instanceof Element)) return false;
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          if (n.matches && n.matches('.drawer, .mobile-menu, .search-panel, select')) return true;
          const oy = getComputedStyle(n).overflowY;
          if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) return true;
        }
        return false;
      };
      const go = (y) => { if (!active) current = scrollY; target = Math.max(0, Math.min(max(), y)); active = true; };

      addEventListener('wheel', (e) => {
        if (e.ctrlKey || document.body.style.overflow === 'hidden') return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || nativeZone(e.target)) return;
        e.preventDefault();
        const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
        go((active ? target : scrollY) + d);
      }, { passive: false });

      // links internos (#cadastro, #maquina…) deslizam até a seção
      document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href^="#"]');
        if (!a || a.getAttribute('href').length < 2) return;
        const el = document.querySelector(a.getAttribute('href'));
        if (!el) return;
        e.preventDefault();
        go(el.getBoundingClientRect().top + scrollY - 24);
      });

      // teclado, barra de rolagem ou toque assumem o controle
      ['keydown', 'mousedown', 'touchstart'].forEach((ev) => addEventListener(ev, () => { active = false; }, { passive: true }));
      addEventListener('scroll', () => { if (!active) target = current = scrollY; }, { passive: true });

      gsap.ticker.add((time, dt) => {
        if (!active) return;
        const k = 1 - Math.pow(1 - 0.13, dt / 16.667); // mesma sensação a 60 ou 144 Hz
        current += (target - current) * k;
        if (Math.abs(target - current) < 0.4) { current = target; active = false; }
        window.scrollTo(0, current);
      });
    }

    /* ---------- Títulos em linhas mascaradas ---------- */
    function splitLines(el) {
      if (!window.SplitText) return null;
      const s = new SplitText(el, { type: 'lines', linesClass: 'sl' });
      s.lines.forEach((l) => { const w = document.createElement('div'); w.className = 'sl-mask'; l.parentNode.insertBefore(w, l); w.appendChild(l); });
      return s;
    }

    /* d = 1 sobe de baixo; d = -1 desce de cima (chegada pelo Voltar).
       keep = true mantém o estado para poder reverter ao rolar para cima. */
    function addItem(tl, el, at, d = 1, keep = false) {
      if (el.matches('h1, h2, .h1, .h2, .display')) {
        const s = splitLines(el);
        if (s) tl.from(s.lines, { yPercent: 105 * d, rotate: 1.5 * d, transformOrigin: d > 0 ? '0% 0%' : '0% 100%', duration: 1.6, stagger: 0.12, onComplete: keep ? null : () => s.revert() }, at);
        else tl.from(el, { y: 30 * d, autoAlpha: 0 }, at);
      } else if (el.classList.contains('eyebrow')) {
        tl.fromTo(el, { clipPath: d > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)', autoAlpha: 1 }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.4, ease: SOFT, clearProps: keep ? '' : 'clipPath' }, at);
      } else if (el.matches('ul, ol')) {
        tl.from(el.children, { y: 14 * d, autoAlpha: 0, stagger: 0.07, duration: 1.2 }, at + 0.15);
      } else if (el.querySelector(':scope > .btn, :scope > .bracket-price')) {
        tl.from(el.children, { y: 18 * d, autoAlpha: 0, stagger: 0.1, duration: 1.3 }, at + 0.15);
      } else {
        tl.from(el, { y: 20 * d, autoAlpha: 0, duration: 1.4 }, at + 0.1);
      }
    }

    /* Liga uma animação à rolagem: toca ao entrar, volta (mais rápido) ao subir */
    function reversible(anim, trigger, start = 'top 88%') {
      anim.pause(0);
      ScrollTrigger.create({
        trigger, start, end: 'max',
        onEnter: () => anim.timeScale(1).play(),
        onLeaveBack: () => anim.timeScale(2.2).reverse()
      });
      return anim;
    }

    const flatten = (block) => [...block.children].flatMap((c) => (c.classList.contains('stack') ? [...c.children] : [c]));

    /* Imagem que se abre das bordas para fora enquanto o zoom assenta */
    function openUp(tl, box, at) {
      tl.fromTo(box, { clipPath: CLOSED, autoAlpha: 0 }, { clipPath: OPEN, autoAlpha: 1, duration: 1.8, clearProps: 'clipPath' }, at);
      const imgs = $$('img', box);
      if (imgs.length) tl.fromTo(imgs, { '--rs': 1.18 }, { '--rs': 1, duration: 2.2, stagger: 0.1, onComplete: resetVar('--rs') }, at);
    }

    function counter(el) {
      const to = parseFloat(el.dataset.count);
      const from = parseFloat(el.dataset.from || 0);
      const dec = Number(el.dataset.dec || 0);
      const o = { v: from };
      const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      el.textContent = fmt(from);
      return gsap.to(o, { v: to, duration: 2.4, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v); } });
    }

    /* ---------- 1. Abertura ---------- */
    function intro() {
      const tl = gsap.timeline({ delay: 0.12 });
      const root = $('.hero') || $('.page-hero');

      if (root) {
        const copy = $('.hero-copy', root) || $('.wrap', root);
        [...copy.children].filter((c) => !c.classList.contains('hero-grid')).forEach((el, i) => addItem(tl, el, i * 0.1, D));
        $$('.hero-stage > .studio, .hero-grid > .studio', root).forEach((v, i) => {
          openUp(tl, v, 0.2 + i * 0.14);
          const tag = $('.tag', v);
          if (tag) tl.from(tag, { y: 10 * D, autoAlpha: 0, duration: 1.2 }, 0.9 + i * 0.14);
        });
        const cells = $$('.proof-row > div, .kpis > div', root);
        if (cells.length) tl.from(cells, { y: 24 * D, autoAlpha: 0, stagger: 0.12, duration: 1.5 }, 0.6);
        $$('[data-count]', root).forEach((c) => tl.add(counter(c), 0.7));
        mark([root, ...$$('.reveal', root)]);
      }

      const pdp = $('#pdp');
      if (pdp && pdp.children.length) {
        const gal = $('.gallery', pdp);
        openUp(tl, $('.main', gal), 0.05);
        const thumbs = $$('.thumbs button', gal);
        if (thumbs.length) tl.from(thumbs, { y: 14, autoAlpha: 0, stagger: 0.08, duration: 1.2 }, 0.7);
        const items = [...$('.pdp-info', pdp).children].flatMap((c) => (c.classList.contains('title') ? [...c.children] : [c]));
        items.forEach((el, i) => addItem(tl, el, 0.1 + i * 0.07, D));
        const br = $('.bracket-price', pdp);
        if (br) tl.fromTo(br, { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.5, ease: SOFT, clearProps: 'clipPath' }, 0.4);
        const crumbs = $('#crumbs');
        if (crumbs) tl.from(crumbs, { autoAlpha: 0, y: 8, duration: 1.2 }, 0);
      }
    }

    /* ---------- 2. Textos ao rolar ---------- */
    function textBlocks() {
      $$('.section-head, .feature-copy, .finder > div:first-child, .b2b-band .copy, .newsletter > div:first-child').forEach((block) => {
        if (handled.has(block) || block.closest('.hero, .page-hero')) return;
        const tl = gsap.timeline();
        flatten(block).forEach((el, i) => addItem(tl, el, i * 0.09, 1, true));
        reversible(tl, block);
        mark([block, ...$$('.reveal', block)]);
      });
      $$('.bracket-price').forEach((br) => {
        if (br.closest('#pdp')) return;
        reversible(gsap.fromTo(br, { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.6, ease: SOFT }), br, 'top 92%');
      });
    }

    /* ---------- 3. Imagens que acompanham a rolagem ---------- */
    function scrubMedia() {
      const boxes = $$('.cat-card, .feature > .studio, .feature > div > .studio, .b2b-band > .studio, .finder')
        .filter((b) => !b.closest('.hero, .page-hero'));
      mark(boxes);
      boxes.forEach((box) => {
        const st = { trigger: box, start: 'top 98%', end: 'top 50%', scrub: 0.9 };
        gsap.fromTo(box, { clipPath: CLOSED }, { clipPath: OPEN, ease: 'none', scrollTrigger: st });
        const img = box.matches('.finder') ? null : $('.studio img', box) || $('img', box);
        if (img) gsap.fromTo(img, { '--rs': 1.16 }, { '--rs': 1, ease: 'none', scrollTrigger: { ...st } });
      });
      // parallax leve nas imagens grandes
      if (!small) $$('.feature .studio img, .b2b-band .studio img').forEach((img) => {
        gsap.fromTo(img, { '--py': '-4%' }, { '--py': '4%', ease: 'none', scrollTrigger: { trigger: img.closest('.studio'), start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
      });
    }

    /* ---------- 4. Grupos em sequência suave ---------- */
    function batchIn(selector, y = 46) {
      const els = $$(selector).filter((e) => !handled.has(e) && !e.closest('.hero, .page-hero'));
      if (!els.length) return;
      mark(els);
      gsap.set(els, { autoAlpha: 0, y });
      ScrollTrigger.batch(els, {
        start: 'top 94%', end: 'max',
        onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 1.6, stagger: 0.11, overwrite: true }),
        onLeaveBack: (b) => gsap.to(b, { autoAlpha: 0, y, duration: 0.7, stagger: 0.04, ease: 'power2.in', overwrite: true })
      });
    }

    function groups() {
      batchIn('.card');
      batchIn('.film');
      batchIn('.quote', 34);
      batchIn('.step', 34);
      batchIn('.box-card', 26);
      batchIn('.compare tbody tr', 16);
      $$('.reveal').filter((e) => !handled.has(e) && !e.closest('.hero, .page-hero') && ![...handled].some((h) => h !== e && h.contains && h.contains(e))).forEach((el) => {
        if (el.matches('.feature > .studio, .b2b-band')) return;
        reversible(gsap.from(el, { y: 30, autoAlpha: 0, duration: 1.6 }), el, 'top 92%');
      });
      $$('[data-count]').filter((c) => !c.closest('.hero, .page-hero')).forEach((c) => reversible(counter(c), c, 'top 94%'));
    }

    /* ---------- 5. Topo que se despede devagar ---------- */
    function heroExit() {
      const hero = $('.hero') || $('.page-hero');
      if (!hero) return;
      const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 };
      const sm = $('.shield-mark', hero);
      if (sm) gsap.to(sm, { y: 140, rotate: -5, ease: 'none', scrollTrigger: { ...st } });
      if (small) return;
      const copy = $('.hero-copy', hero);
      if (copy) gsap.to(copy, { yPercent: -10, opacity: 0.35, ease: 'none', scrollTrigger: { ...st } });
      $$('.hero-stage > .studio', hero).forEach((t, i) => gsap.to(t, { y: i ? -40 * i : 0, scale: i ? 1 : 0.97, ease: 'none', scrollTrigger: { ...st } }));
    }

    /* ---------- 6. Faixa contínua com inércia ---------- */
    function ticker() {
      const track = $('.ticker-track');
      if (!track) return;
      const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 46, repeat: -1 });
      loop.totalTime(46 * 500);
      let dir = 1, ts = 1, boost = 1;
      ScrollTrigger.create({
        trigger: track, start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => { dir = self.direction; boost = Math.min(5, 1 + Math.abs(self.getVelocity()) / 320); }
      });
      gsap.ticker.add(() => {
        boost += (1 - boost) * 0.04;               // velocidade extra se dissipa aos poucos
        ts += (dir * boost - ts) * 0.06;           // virada de sentido passa suavemente pelo zero
        loop.timeScale(ts);
      });
    }

    /* ---------- 7. Botões magnéticos (retorno macio) ---------- */
    function magnetic() {
      if (!fine) return;
      $$('.btn-gold, .btn-light, .wa-float').forEach((b) => {
        const xTo = gsap.quickTo(b, 'x', { duration: 0.9, ease: 'power3.out' });
        const yTo = gsap.quickTo(b, 'y', { duration: 0.9, ease: 'power3.out' });
        b.addEventListener('mousemove', (e) => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.18); yTo((e.clientY - r.top - r.height / 2) * 0.26); });
        b.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
      });
    }

    /* ---------- 8. Cabeçalho ---------- */
    function headerOnScroll() {
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: (self) => {
          const open = $('#search-panel.open') || $('.drawer.open') || $('.mobile-menu.open');
          html.classList.toggle('header-hidden', self.direction === 1 && self.scroll() > 500 && !open);
        }
      });
    }

    /* ---------- 9. Sacola ---------- */
    function bagMotion() {
      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-bag]')) {
          const items = $$('#bag-body > *');
          if (items.length) gsap.fromTo(items, { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.2, stagger: 0.07, delay: 0.1, overwrite: true });
        }
        if (e.target.closest('[data-add]')) {
          const icon = $('[data-open-bag] svg');
          if (icon) gsap.fromTo(icon, { y: -4, scale: 1.12 }, { y: 0, scale: 1, duration: 0.9, ease: 'power3.out' });
        }
      });
    }

    /* ---------- 10. Loja: cards novos ao filtrar ---------- */
    document.addEventListener('gp:render', (e) => {
      const cards = $$('.card', e.detail);
      mark(cards);
      gsap.fromTo(cards.slice(0, 12), { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.06, overwrite: true });
      gsap.set(cards.slice(12), { autoAlpha: 1, y: 0 });
      ScrollTrigger.refresh();
    });

    /* ---------- 11. Cortina curta entre páginas ---------- */
    // Normal: a cortina sobe. Voltando pelo histórico: ela desce (sentido reverso).
    function curtainOut(back = BACK) {
      gsap.fromTo(html, { '--curtain': '0%' }, { '--curtain': back ? '101%' : '-101%', duration: 0.8, ease: SOFT, onComplete: release });
    }
    function curtainLinks() {
      document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if ((a.target && a.target !== '_self') || a.hasAttribute('download') || a.getAttribute('href').startsWith('#')) return;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || !/(\.html|\/)$/.test(url.pathname)) return;
        if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
        e.preventDefault();
        html.style.setProperty('--curtain', '101%');
        html.classList.add('curtain');
        gsap.to(html, { '--curtain': '0%', duration: 0.5, ease: 'power3.in', onComplete: () => { location.href = url.href; } });
      });
      // Página restaurada do cache ao voltar: a cortina que ficou cobrindo desce e revela
      window.addEventListener('pageshow', (e) => {
        if (!e.persisted) return;
        gsap.killTweensOf(html);
        html.classList.add('curtain');
        curtainOut(true);
      });
    }

    /* ---------- Início ---------- */
    fontsReady.then(() => {
      try {
        smoothScroll();
        intro();
        textBlocks();
        scrubMedia();
        groups();
        heroExit();
        ticker();
        magnetic();
        headerOnScroll();
        bagMotion();
        curtainLinks();
      } catch (err) {
        console.error('[motion]', err);
      }
      curtainOut();
      window.addEventListener('load', () => ScrollTrigger.refresh());
    });
  } catch (err) {
    console.error('[motion]', err);
    release();
  }
})();
