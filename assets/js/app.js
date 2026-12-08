/* =========================================================
   Gold Protection — interface compartilhada
   Cabeçalho, rodapé, sacola, cards e cada página.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Utilidades ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || '';
  const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  const page = document.body.dataset.page;

  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.89.9-2.99-.2-.31a8.2 8.2 0 1 1 6.85 3.74zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.36-2.94c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04c0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.5V4.46A20 20 0 0 0 14.3 4.3c-2.2 0-3.7 1.34-3.7 3.8v2.4H8.1v3h2.5V21h2.9z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.4-3 8.3-7 9.5-4-1.2-7-5.1-7-9.5V6l7-3z"/><path d="M9 12l2 2 4-4" stroke-linecap="round"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5v-9z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/></svg>'
  };

  const studio = (src, alt, cls = '', size = 800) =>
    `<div class="studio ${cls}"><img src="${IMG(src, size)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;

  /* ---------- Cabeçalho ---------- */
  const NAV = [
    { href: 'loja.html', label: 'Loja', key: 'loja' },
    { href: 'peliculas.html', label: 'Películas', key: 'peliculas' },
    { href: 'loja.html?cat=cabos', label: 'Cabos', key: 'cabos' },
    { href: 'loja.html?cat=energia', label: 'Energia', key: 'energia' },
    { href: 'loja.html?cat=smart-home', label: 'Smart Home', key: 'smart-home' }
  ];

  function renderHeader() {
    const params = new URLSearchParams(location.search);
    const activeKey = page === 'loja' && params.get('cat') ? params.get('cat') : page;
    const navHtml = NAV.map((n) => `<a href="${n.href}" ${n.key === activeKey ? 'aria-current="page"' : ''}>${n.label}</a>`).join('');

    const top = document.createElement('div');
    top.className = 'topbar';
    top.innerHTML = `<div class="wrap">
      <div class="tb-msg"><span class="tb-pre">Atendimento humano no </span>WhatsApp <span>·</span> <a href="${waLink('Olá! Vim pelo site da Gold Protection.')}" target="_blank" rel="noopener">${CONFIG.whatsappLabel}</a></div>
      <div class="tb-right"><a href="revenda.html">Seja um revendedor</a><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></div>
    </div>`;

    const h = document.createElement('header');
    h.className = 'site-header';
    h.innerHTML = `<div class="wrap">
        <a class="brand" href="index.html" aria-label="Gold Protection — início"><img src="${CONFIG.logo}" alt="Gold Protection" width="128" height="34"></a>
        <nav class="nav" aria-label="Principal">${navHtml}</nav>
        <div class="header-actions">
          <button class="icon-btn" data-open-search aria-label="Buscar">${I.search}</button>
          <button class="icon-btn" data-open-bag aria-label="Abrir sacola">${I.bag}<span class="bag-count" aria-live="polite"></span></button>
          <a class="btn btn-ghost btn-sm b2b-link" href="revenda.html" ${page === 'revenda' ? 'aria-current="page"' : ''}>Para lojistas</a>
          <button class="icon-btn menu-btn" data-open-menu aria-label="Abrir menu">${I.menu}</button>
        </div>
      </div>
      <div class="search-panel" id="search-panel"><div class="wrap">
        <form action="loja.html" role="search">${I.search}<input name="q" type="search" placeholder="Buscar cabos, carregadores, MagLight…" aria-label="Buscar produtos" autocomplete="off"><button type="button" class="icon-btn" data-close-search aria-label="Fechar busca">${I.close}</button></form>
      </div></div>`;

    const mm = document.createElement('div');
    mm.className = 'mobile-menu';
    mm.setAttribute('aria-hidden', 'true');
    mm.innerHTML = `<div class="mm-top"><a class="brand" href="index.html"><img src="${CONFIG.logo}" alt="Gold Protection"></a><button class="icon-btn" data-close-menu aria-label="Fechar menu">${I.close}</button></div>
      <nav aria-label="Menu">
        ${NAV.map((n) => `<a href="${n.href}">${n.label}<span>${I.arrow}</span></a>`).join('')}
        <a href="revenda.html" class="gold">Para lojistas<span>B2B</span></a>
      </nav>
      <div class="mm-foot"><a class="btn btn-gold btn-block" href="${waLink('Olá! Vim pelo site da Gold Protection.')}" target="_blank" rel="noopener">${I.wa} Falar no WhatsApp</a></div>`;

    document.body.prepend(top, h);
    document.body.append(mm);

    const sp = $('#search-panel');
    $('[data-open-search]').addEventListener('click', () => { sp.classList.toggle('open'); if (sp.classList.contains('open')) setTimeout(() => $('input', sp).focus(), 120); });
    $('[data-close-search]').addEventListener('click', () => sp.classList.remove('open'));
    $('[data-open-menu]').addEventListener('click', () => { mm.classList.add('open'); mm.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; });
    $('[data-close-menu]', mm).addEventListener('click', () => { mm.classList.remove('open'); mm.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; });
  }

  /* ---------- Rodapé ---------- */
  function renderFooter() {
    const f = document.createElement('footer');
    f.className = 'site-footer';
    f.innerHTML = `<div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html"><img src="${CONFIG.logo}" alt="Gold Protection" style="height:38px"></a>
          <p>Somos uma empresa apaixonada por tecnologia. Nossos produtos são fabricados pensando em entregar a mais alta qualidade. Venha ser Gold você também.</p>
          <div class="socials">
            <a href="${CONFIG.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
            <a href="${CONFIG.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>
            <a href="${CONFIG.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${I.yt}</a>
          </div>
        </div>
        <div><h4>Loja</h4><ul>
          ${CATEGORIES.filter((c) => c.id !== 'instalacao').map((c) => `<li><a href="loja.html?cat=${c.id}">${c.name}</a></li>`).join('')}
          <li><a href="peliculas.html">Películas de blindagem</a></li>
        </ul></div>
        <div><h4>Para lojistas</h4><ul>
          <li><a href="revenda.html">Seja um revendedor</a></li>
          <li><a href="revenda.html#maquina">Máquina de blindagem</a></li>
          <li><a href="revenda.html#filmes">Caixas de filmes</a></li>
          <li><a href="loja.html?cat=instalacao">Insumos de instalação</a></li>
        </ul></div>
        <div><h4>Atendimento</h4><ul>
          <li><a href="${waLink('Olá! Vim pelo site da Gold Protection.')}" target="_blank" rel="noopener">WhatsApp ${CONFIG.whatsappLabel}</a></li>
          <li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
          <li class="muted" style="font-size:13.5px">${CONFIG.address}</li>
        </ul></div>
      </div>
      <div class="footer-legal"><span>${CONFIG.company}</span><span>© ${new Date().getFullYear()} Gold Protection. Todos os direitos reservados.</span></div>
    </div>`;
    document.body.append(f);

    const wa = document.createElement('a');
    wa.className = 'wa-float';
    wa.href = waLink('Olá! Vim pelo site da Gold Protection.');
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Falar no WhatsApp');
    wa.innerHTML = I.wa;
    document.body.append(wa);
  }

  /* ---------- Sacola ---------- */
  const BAG_KEY = 'gp_bag_v1';
  const Bag = {
    read() { try { return JSON.parse(localStorage.getItem(BAG_KEY)) || []; } catch (e) { return []; } },
    write(items) { localStorage.setItem(BAG_KEY, JSON.stringify(items)); Bag.render(); },
    add(id, qty = 1) {
      const items = Bag.read();
      const it = items.find((i) => i.id === id);
      if (it) it.qty += qty; else items.push({ id, qty });
      Bag.write(items);
      const p = byId(id);
      toast(`${p.name} adicionado à sacola`);
      const c = $('.bag-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    },
    set(id, qty) { let items = Bag.read(); if (qty <= 0) items = items.filter((i) => i.id !== id); else items.find((i) => i.id === id).qty = qty; Bag.write(items); },
    lines() { return Bag.read().map((i) => ({ ...i, p: byId(i.id) })).filter((l) => l.p); },
    total() { return Bag.lines().reduce((s, l) => s + l.p.price * l.qty, 0); },
    count() { return Bag.lines().reduce((s, l) => s + l.qty, 0); },
    render() {
      const n = Bag.count();
      const c = $('.bag-count');
      if (c) { c.textContent = n; c.classList.toggle('on', n > 0); }
      const body = $('#bag-body');
      if (!body) return;
      const lines = Bag.lines();
      body.innerHTML = lines.length ? lines.map((l) => `
        <div class="bag-item">
          ${studio(l.p.imgs[0], l.p.name, '', 200)}
          <div><div class="t">${esc(l.p.name)}</div><div class="s">${esc(l.p.sub)}</div>
            <div class="qty"><button data-q="${l.id}" data-d="-1" aria-label="Diminuir">−</button><span>${l.qty}</span><button data-q="${l.id}" data-d="1" aria-label="Aumentar">+</button></div>
          </div>
          <div class="p">${brl(l.p.price * l.qty)}<button class="rm" data-rm="${l.id}">Remover</button></div>
        </div>`).join('') : `<div class="drawer-empty"><p style="margin:0">Sua sacola está vazia.</p><a class="link-arrow" href="loja.html">Explorar a loja ${I.arrow}</a></div>`;
      $('#bag-total').textContent = brl(Bag.total());
      $('#bag-checkout').toggleAttribute('disabled', !lines.length);
      $('#bag-checkout').style.opacity = lines.length ? 1 : .4;
    },
    checkoutText() {
      const lines = Bag.lines();
      const rows = lines.map((l) => `• ${l.qty}× ${l.p.name} (${l.p.sub}) — ${brl(l.p.price * l.qty)}`).join('\n');
      return `Olá, Gold Protection! Quero finalizar este pedido pelo site:\n\n${rows}\n\n*Total: ${brl(Bag.total())}*\n\nPode me passar frete e formas de pagamento?`;
    }
  };

  function renderDrawer() {
    const scrim = document.createElement('div');
    scrim.className = 'scrim';
    const d = document.createElement('aside');
    d.className = 'drawer';
    d.setAttribute('aria-label', 'Sacola');
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = `<div class="drawer-head"><h2>Sacola</h2><button class="icon-btn" data-close-bag aria-label="Fechar sacola">${I.close}</button></div>
      <div class="drawer-body" id="bag-body"></div>
      <div class="drawer-foot">
        <div class="totals"><span>Subtotal</span><strong id="bag-total">R$ 0,00</strong></div>
        <button class="btn btn-gold btn-block" id="bag-checkout">${I.wa} Finalizar pelo WhatsApp</button>
        <small>Frete e pagamento são confirmados pelo nosso time no WhatsApp.</small>
      </div>`;
    document.body.append(scrim, d);
    const open = () => { d.classList.add('open'); scrim.classList.add('open'); d.setAttribute('aria-hidden', 'false'); };
    const close = () => { d.classList.remove('open'); scrim.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); };
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-open-bag],[data-close-bag],[data-add],[data-q],[data-rm]');
      if (!t) return;
      if (t.matches('[data-open-bag]')) { e.preventDefault(); open(); }
      if (t.matches('[data-close-bag]')) close();
      if (t.matches('[data-add]')) { e.preventDefault(); Bag.add(t.dataset.add, Number(t.dataset.qty || 1)); }
      if (t.matches('[data-q]')) { const it = Bag.read().find((i) => i.id === t.dataset.q); Bag.set(t.dataset.q, it.qty + Number(t.dataset.d)); }
      if (t.matches('[data-rm]')) Bag.set(t.dataset.rm, 0);
    });
    scrim.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); $('#search-panel')?.classList.remove('open'); } });
    $('#bag-checkout').addEventListener('click', () => { if (Bag.count()) window.open(waLink(Bag.checkoutText()), '_blank', 'noopener'); });
    Bag.render();
  }

  let toastTimer;
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.innerHTML = `${msg} <button data-open-bag style="text-decoration:underline;text-underline-offset:3px;font-weight:600">Ver sacola</button>`;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- Card de produto ---------- */
  function card(p) {
    const line = p.line ? CABLE_LINES[p.line].name : catName(p.cat);
    const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return `<article class="card reveal">
      <div class="media">
        <a href="produto.html?id=${p.id}" aria-label="${esc(p.name)} — ${esc(p.sub)}">${studio(p.imgs[0], `${p.name} — ${p.sub}`)}</a>
        <div class="badges">${off ? `<span class="pill">−${off}%</span>` : ''}</div>
        <button class="quick" data-add="${p.id}" aria-label="Adicionar ${esc(p.name)} à sacola">${I.plus}<span>Adicionar</span></button>
      </div>
      <a class="info" href="produto.html?id=${p.id}">
        <span class="line">${esc(line)}</span>
        <span class="name">${esc(p.name)}</span>
        <span class="sub">${esc(p.sub)}</span>
        <span class="price-row"><span class="price">${brl(p.price)}</span>${p.oldPrice ? `<span class="old">${brl(p.oldPrice)}</span>` : ''}</span>
      </a>
    </article>`;
  }

  /* ---------- Reveal ao rolar ---------- */
  function reveal() {
    const els = $$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Newsletter / formulários ---------- */
  function wireNewsletter() {
    const f = $('#newsletter');
    if (!f) return;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = f.email.value.trim();
      if (CONFIG.newsletterEndpoint) {
        try { await fetch(CONFIG.newsletterEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); f.innerHTML = '<p class="h3">Pronto. Você vai ser o primeiro a saber.</p>'; } catch (err) { toast('Não foi possível cadastrar agora. Tente de novo.'); }
      } else {
        window.open(waLink(`Olá! Quero receber as ofertas exclusivas da Gold Protection. Meu e-mail: ${email}`), '_blank', 'noopener');
      }
    });
  }

  /* =========================================================
     Páginas
     ========================================================= */
  const Pages = {};

  Pages.home = function () {
    const feat = PRODUCTS.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);
    $('#featured').innerHTML = feat.map(card).join('');
    $('#films').innerHTML = FILMS.slice(0, 5).map((f) => `
      <a class="film reveal" href="peliculas.html#${f.id}">
        ${studio(f.img, `Filme de blindagem ${f.name}`, 'flat', 600)}
        <div class="film-body"><span class="h3" style="font-size:18px">${esc(f.name)}</span><p>${esc(f.promise)}</p></div>
      </a>`).join('');
    $('#quotes').innerHTML = TESTIMONIALS.filter((t) => !t.b2b).slice(0, 3).map((t) => `
      <figure class="quote reveal"><blockquote>${esc(t.text)}</blockquote><footer><b>${esc(t.name)}</b><span>${esc(t.city)}</span></footer></figure>`).join('');
  };

  Pages.loja = function () {
    const params = new URLSearchParams(location.search);
    const state = { cat: params.get('cat') || 'todos', q: (params.get('q') || '').trim(), sort: 'rel' };
    const chips = $('#chips');
    const cats = [{ id: 'todos', name: 'Todos' }, ...CATEGORIES];
    chips.innerHTML = cats.map((c) => {
      const n = c.id === 'todos' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length;
      return `<button class="chip" data-cat="${c.id}">${c.name}<span class="n">${n}</span></button>`;
    }).join('');
    const q = $('#q');
    q.value = state.q;

    const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    function draw() {
      $$('.chip', chips).forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === state.cat));
      let list = PRODUCTS.filter((p) => state.cat === 'todos' || p.cat === state.cat);
      if (state.q) {
        const terms = norm(state.q).split(/\s+/);
        list = list.filter((p) => { const hay = norm([p.name, p.sub, catName(p.cat), p.line ? CABLE_LINES[p.line].name : '', p.connector || ''].join(' ')); return terms.every((t) => hay.includes(t)); });
      }
      if (state.sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
      if (state.sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
      const cat = CATEGORIES.find((c) => c.id === state.cat);
      $('#shop-title').textContent = cat ? cat.name : 'Loja';
      $('#shop-lead').textContent = cat ? cat.blurb : 'Cabos, carregadores, energia portátil e smart home — com preço na tela e atendimento humano.';
      $('#meta').textContent = `${list.length} ${list.length === 1 ? 'produto' : 'produtos'}${state.q ? ` para “${state.q}”` : ''}`;
      $('#shop-grid').innerHTML = list.length ? list.map(card).join('') : '';
      $('#empty').hidden = !!list.length;
      const url = new URL(location.href);
      state.cat === 'todos' ? url.searchParams.delete('cat') : url.searchParams.set('cat', state.cat);
      state.q ? url.searchParams.set('q', state.q) : url.searchParams.delete('q');
      history.replaceState(null, '', url);
      document.title = `${cat ? cat.name : 'Loja'} · Gold Protection`;
      reveal();
      document.dispatchEvent(new CustomEvent('gp:render', { detail: $('#shop-grid') }));
    }
    chips.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { state.cat = b.dataset.cat; draw(); } });
    q.addEventListener('input', () => { state.q = q.value.trim(); draw(); });
    $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; draw(); });
    draw();
  };

  Pages.produto = function () {
    const id = new URLSearchParams(location.search).get('id');
    const p = byId(id) || PRODUCTS[0];
    const line = p.line ? CABLE_LINES[p.line] : null;
    const siblings = line ? PRODUCTS.filter((x) => x.line === p.line) : [];
    const highlights = p.highlights || (line ? [line.material, `${line.warranty} de garantia`, 'Chip original', p.sub] : []);
    const specs = [...(p.specs || [])];
    if (line) { specs.unshift(['Linha', `${line.name} · ${line.tag}`]); specs.push(['Material', line.material], ['Garantia', line.warranty]); }
    const story = p.story || (line ? line.story : '');
    const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

    document.title = `${p.name} — ${p.sub} · Gold Protection`;
    $('meta[name="description"]').setAttribute('content', `${p.name} ${p.sub}. ${story}`.slice(0, 155));

    $('#crumbs').innerHTML = `<a href="index.html">Início</a><span>/</span><a href="loja.html">Loja</a><span>/</span><a href="loja.html?cat=${p.cat}">${catName(p.cat)}</a>`;
    $('#pdp').innerHTML = `
      <div class="gallery">
        <div class="main" id="main-img">${studio(p.imgs[0], `${p.name} — ${p.sub}`, '', 1000)}</div>
        ${p.imgs.length > 1 ? `<div class="thumbs">${p.imgs.map((src, i) => `<button data-img="${src}" aria-current="${i === 0}" aria-label="Foto ${i + 1}">${studio(src, '', '', 200)}</button>`).join('')}</div>` : ''}
      </div>
      <div class="pdp-info">
        <div class="title">
          <span class="eyebrow">${esc(line ? `Linha ${line.name}` : catName(p.cat))}</span>
          <h1 class="h1">${esc(p.name)}</h1>
          <p class="lead" style="max-width:none">${esc(p.sub)}</p>
        </div>
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
          <div class="bracket-price"><span class="value"><small>R$</small>${p.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span><span class="unit">${p.oldPrice ? `de <s>${brl(p.oldPrice)}</s> · ${off}% off` : 'por unidade'}</span></div>
        </div>
        ${story ? `<p class="story">${esc(story)}</p>` : ''}
        ${siblings.length > 1 ? `<div class="variants"><span class="label">Conector</span><div class="opts">${siblings.map((s) => { const pd = s.name.match(/PD \d+W/); return `<a href="produto.html?id=${s.id}" aria-current="${s.id === p.id}">${esc(s.connector)}${pd ? ` · ${pd[0]}` : ''}</a>`; }).join('')}</div></div>` : ''}
        <div class="buy-row">
          <div class="qty" aria-label="Quantidade"><button type="button" data-step="-1" aria-label="Diminuir">−</button><span id="qty">1</span><button type="button" data-step="1" aria-label="Aumentar">+</button></div>
          <button class="btn btn-gold" id="add" data-add="${p.id}" data-qty="1">${I.bag} Adicionar à sacola</button>
        </div>
        <a class="btn btn-ghost btn-block" target="_blank" rel="noopener" href="${waLink(`Olá! Tenho interesse no ${p.name} (${p.sub}) — ${brl(p.price)}. Ele está disponível?`)}">${I.wa} Comprar pelo WhatsApp</a>
        <div class="assurances">
          <div>${I.shield}<span><b>${line ? `${line.warranty} de garantia` : 'Produto original'}</b>${line ? 'Direto com a marca' : 'Gold Protection'}</span></div>
          <div>${I.chat}<span><b>Atendimento humano</b>Antes e depois da compra</span></div>
        </div>
        ${p.cat === 'cabos' ? `<p class="note"><b>Leia antes de comprar.</b> ${esc(CABLE_NOTE)}</p>` : ''}
        <div>
          ${highlights.length ? `<details class="acc" open><summary>Destaques</summary><div class="acc-body"><ul class="highlights checks">${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div></details>` : ''}
          ${specs.length ? `<details class="acc"><summary>Especificações</summary><div class="acc-body"><ul class="spec-list">${specs.map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`).join('')}</ul></div></details>` : ''}
          <details class="acc"><summary>Entrega e pagamento</summary><div class="acc-body"><p class="muted" style="margin:0">Ao finalizar, nosso time confirma no WhatsApp o frete para o seu CEP e as formas de pagamento disponíveis.</p></div></details>
        </div>
      </div>`;

    // galeria
    $$('[data-img]').forEach((b) => b.addEventListener('click', () => {
      $('#main-img img').src = IMG(b.dataset.img, 1000);
      $$('[data-img]').forEach((x) => x.setAttribute('aria-current', x === b));
    }));
    // quantidade
    let qty = 1;
    $$('[data-step]').forEach((b) => b.addEventListener('click', () => { qty = Math.max(1, qty + Number(b.dataset.step)); $('#qty').textContent = qty; $('#add').dataset.qty = qty; }));

    // relacionados
    const related = PRODUCTS.filter((x) => x.id !== p.id && (x.cat === p.cat || x.featured)).slice(0, 4);
    $('#related').innerHTML = related.map(card).join('');

    // dados estruturados (Google Shopping / SEO)
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Product', name: `${p.name} ${p.sub}`, brand: { '@type': 'Brand', name: 'Gold Protection' },
      image: p.imgs.map((i) => IMG(i, 1000)), description: story || p.sub, sku: p.id,
      offers: { '@type': 'Offer', priceCurrency: 'BRL', price: p.price.toFixed(2), availability: 'https://schema.org/InStock', url: location.href }
    });
    document.head.append(ld);
  };

  Pages.peliculas = function () {
    $('#film-grid').innerHTML = FILMS.map((f) => `
      <article class="film reveal" id="${f.id}">
        ${studio(f.img, `Filme de blindagem ${f.name}`, 'flat', 600)}
        <div class="film-body">
          <span class="h3" style="font-size:19px">${esc(f.name)}</span>
          <p style="color:var(--text)">${esc(f.promise)}</p>
          <p>${esc(f.text)}</p>
          <div class="film-tags">${f.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        </div>
      </article>`).join('');

    const f = $('#finder');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const film = f.film.value;
      const msg = `Olá! Quero aplicar a película Gold Protection ${film} no meu ${f.device.value.trim()}. Estou em ${f.city.value.trim()}. Qual a loja parceira mais próxima?`;
      window.open(waLink(msg), '_blank', 'noopener');
    });
    f.film.innerHTML = FILMS.map((x) => `<option>${esc(x.name)}</option>`).join('');
  };

  Pages.revenda = function () {
    const m = $('#machine-img');
    $$('[data-machine]').forEach((b) => b.addEventListener('click', () => {
      const mc = MACHINES.find((x) => x.id === b.dataset.machine);
      m.src = IMG(mc.img, 1000); m.alt = mc.name;
      $$('[data-machine]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    }));
    $('#machine-specs').innerHTML = MACHINE_SPECS.map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`).join('');
    $('#machine-includes').innerHTML = MACHINE_INCLUDES.map((x) => `<li>${esc(x)}</li>`).join('');
    $('#boxes').innerHTML = FILMS.map((f) => `
      <div class="box-card reveal">
        ${studio(f.img, `Caixa de filme ${f.name}`, '', 300)}
        <div><h3>${esc(f.name)}</h3><p>${esc(f.box)} · ${esc(f.promise)}</p>
        <a class="link-arrow" style="font-size:13.5px" target="_blank" rel="noopener" href="${waLink(`Olá! Sou lojista e quero a tabela de preços da caixa de filme ${f.name} (${f.box}).`)}">Ver preço de atacado ${I.arrow}</a></div>
      </div>`).join('');
    $('#supplies').innerHTML = PRODUCTS.filter((p) => p.cat === 'instalacao' || p.id === 'camisa-revendedor').map(card).join('');
    $('#b2b-quotes').innerHTML = TESTIMONIALS.filter((t) => t.b2b).map((t) => `
      <figure class="quote reveal"><blockquote>${esc(t.text)}</blockquote><footer><b>${esc(t.name)}</b><span>${esc(t.city)}</span></footer></figure>`).join('');

    const f = $('#lead');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const msg = `Olá! Quero ser revendedor Gold Protection.\n\n*Nome:* ${d.name}\n*Loja:* ${d.store}\n*Cidade/UF:* ${d.city}\n*Interesse:* ${d.interest}`;
      window.open(waLink(msg), '_blank', 'noopener');
    });
  };

  /* ---------- Inicialização ---------- */
  renderHeader();
  renderFooter();
  renderDrawer();
  if (Pages[page]) Pages[page]();
  wireNewsletter();
  // links de WhatsApp declarados no HTML com data-wa="mensagem"
  $$('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-whats-label]').forEach((el) => { el.textContent = CONFIG.whatsappLabel; });
  reveal();
})();
