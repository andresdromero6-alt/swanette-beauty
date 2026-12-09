/* Swanette Beauty — interacciones
   Para cambiar el número de WhatsApp, edita WHATSAPP aquí y los enlaces wa.me de index.html. */
(() => {
  'use strict';

  const WHATSAPP = '573243823310';
  const STORE_KEY = 'swanette-pedido';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => '$' + new Intl.NumberFormat('es-CO').format(n);
  const svg = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------- Telón ---------- */
  const curtain = $('.curtain');
  if (curtain) {
    const done = () => curtain.classList.add('is-done');
    $('.curtain__panel', curtain).addEventListener('animationend', done, { once: true });
    setTimeout(done, 3200); // por si la animación no llega a correr
  }

  /* ---------- Brillos que caen ---------- */
  const drift = $('.drift');
  if (drift && !calm) {
    const kinds = ['i-heart', 'i-spark', 'i-heart', 'i-spark', 'i-bow'];
    const tints = ['#F3A6BF', '#FFFFFF', '#E889AA', '#F8CFDB', '#F3A6BF'];
    const total = innerWidth < 700 ? 9 : 16;
    const r = (a, b) => a + Math.random() * (b - a);
    let html = '';
    for (let i = 0; i < total; i++) {
      const k = i % kinds.length;
      html += `<svg style="--x:${r(0, 100).toFixed(1)}%;--s:${r(10, 22).toFixed(0)}px;--c:${tints[k]};--o:${r(.35, .8).toFixed(2)};--t:${r(14, 28).toFixed(1)}s;--dl:-${r(0, 28).toFixed(1)}s;--sway:${r(-90, 90).toFixed(0)}px;--r:${r(-360, 360).toFixed(0)}deg"><use href="#${kinds[k]}"/></svg>`;
    }
    drift.innerHTML = html;
  }

  /* ---------- Cabecera ---------- */
  const top = $('#top');
  const onScroll = () => top.classList.toggle('is-stuck', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Aparición al hacer scroll ---------- */
  // Las fotos empiezan recortadas a cero, así que se observa la ficha completa del producto.
  const targets = $$('.reveal, .product');
  const show = (el) => {
    if (!el.classList.contains('product')) return el.classList.add('is-in');
    const media = $('.product__media', el);
    media.classList.add('is-in');
    setTimeout(() => media.classList.add('is-settled'), 1300);
  };
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        show(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach(show);
  }

  /* ---------- Portada: los adornos siguen al cursor ---------- */
  const hero = $('.hero');
  if (hero && finePointer && !calm) {
    const floats = $$('.f', hero);
    hero.addEventListener('pointermove', (e) => {
      const b = hero.getBoundingClientRect();
      const dx = (e.clientX - b.left) / b.width - 0.5;
      const dy = (e.clientY - b.top) / b.height - 0.5;
      floats.forEach((f) => {
        const d = +f.dataset.depth;
        f.style.translate = `${(dx * d).toFixed(1)}px ${(dy * d).toFixed(1)}px`;
      });
    });
  }

  /* ---------- Fotos: inclinación 3D y reflejo ---------- */
  if (finePointer && !calm) {
    $$('.product__media').forEach((m) => {
      m.addEventListener('pointermove', (e) => {
        const b = m.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width;
        const py = (e.clientY - b.top) / b.height;
        m.classList.add('is-live');
        m.style.setProperty('--ry', ((px - 0.5) * 14).toFixed(2) + 'deg');
        m.style.setProperty('--rx', ((0.5 - py) * 14).toFixed(2) + 'deg');
        m.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        m.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
      m.addEventListener('pointerleave', () => {
        m.classList.remove('is-live');
        m.style.setProperty('--rx', '0deg');
        m.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Estela de brillos del cursor ---------- */
  if (finePointer && !calm) {
    let last = 0;
    addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - last < 55) return;
      last = now;
      const s = document.createElement('span');
      s.className = 'fx';
      s.innerHTML = svg('i-spark');
      const size = 8 + Math.random() * 10;
      s.style.cssText = `width:${size}px;height:${size}px;color:${Math.random() > 0.5 ? '#fff' : '#F3A6BF'};filter:drop-shadow(0 0 4px #E889AA)`;
      s.firstChild.style.cssText = 'width:100%;height:100%;display:block';
      document.body.appendChild(s);
      const x = e.clientX - size / 2, y = e.clientY - size / 2;
      s.animate([
        { transform: `translate(${x}px, ${y}px) scale(1) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + (Math.random() - 0.5) * 30}px, ${y + 26}px) scale(0) rotate(120deg)`, opacity: 0 },
      ], { duration: 750, easing: 'ease-out' }).onfinish = () => s.remove();
    }, { passive: true });
  }

  /* corazones que saltan al agregar un producto */
  const burst = (el) => {
    if (calm) return;
    const b = el.getBoundingClientRect();
    const ox = b.left + b.width / 2, oy = b.top + b.height / 2;
    for (let i = 0; i < 10; i++) {
      const h = document.createElement('span');
      h.className = 'fx';
      h.innerHTML = svg(i % 3 ? 'i-heart' : 'i-spark');
      const size = 10 + Math.random() * 12;
      h.style.cssText = `width:${size}px;height:${size}px;color:${['#E889AA', '#B52E69', '#F3A6BF'][i % 3]}`;
      h.firstChild.style.cssText = 'width:100%;height:100%;display:block';
      document.body.appendChild(h);
      const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
      const dist = 50 + Math.random() * 60;
      h.animate([
        { transform: `translate(${ox}px, ${oy}px) scale(.3)`, opacity: 1 },
        { transform: `translate(${ox + Math.cos(a) * dist}px, ${oy + Math.sin(a) * dist - 30}px) scale(1) rotate(${(Math.random() - 0.5) * 90}deg)`, opacity: 0 },
      ], { duration: 800 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => h.remove();
    }
  };

  /* ---------- Mi pedido ---------- */
  const products = $$('.product').map((el) => ({
    id: el.dataset.id,
    name: el.dataset.name,
    price: +el.dataset.price,
    stock: Math.max(0, parseInt(el.dataset.stock, 10) || 0), // unidades disponibles: se cambia en data-stock de index.html
    el,
    stockLabel: $('.product__stock', el),
    img: $('img', el).getAttribute('src'),
    button: $('.add', el),
  }));
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));

  let order = {};
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    for (const id in saved) if (byId[id] && byId[id].stock > 0 && saved[id] > 0) order[id] = Math.min(byId[id].stock, saved[id] | 0);
  } catch (_) { /* sin almacenamiento: el pedido vive solo en esta visita */ }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(order)); } catch (_) {} };

  const drawer = $('#order');
  const list = $('#order-list');
  const empty = $('#order-empty');
  const foot = $('#order-foot');
  const totalEl = $('#order-total');
  const send = $('#order-send');
  const bag = $('#open-order');
  const count = $('#bag-count');
  const toast = $('#toast');

  let toastTimer;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };

  const render = (animateId) => {
    const ids = Object.keys(order);
    const units = ids.reduce((n, id) => n + order[id], 0);
    const total = ids.reduce((n, id) => n + order[id] * byId[id].price, 0);

    count.textContent = units;
    count.hidden = units === 0;
    bag.setAttribute('aria-label', units ? `Mi pedido, ${units} ${units === 1 ? 'producto' : 'productos'}` : 'Mi pedido, vacío');

    products.forEach((p) => {
      const q = order[p.id] || 0;
      const full = q >= p.stock;
      p.button.disabled = full;
      p.button.textContent = p.stock === 0 ? 'Agotado'
        : full ? (p.stock === 1 ? 'Ya está en tu pedido' : `Ya llevas las ${p.stock} disponibles`)
        : q ? `Agregar otro (llevas ${q})` : 'Agregar a mi pedido';
      p.button.classList.toggle('is-added', q > 0);
      p.el.classList.toggle('is-out', p.stock === 0);
      if (p.stockLabel) {
        p.stockLabel.textContent = p.stock === 0 ? 'Agotado' : p.stock === 1 ? '1 disponible' : `${p.stock} disponibles`;
        p.stockLabel.classList.toggle('is-out', p.stock === 0);
        p.stockLabel.classList.toggle('is-last', p.stock === 1);
      }
    });

    empty.hidden = units > 0;
    foot.hidden = units === 0;
    list.innerHTML = ids.map((id) => {
      const p = byId[id];
      return `<li class="item" data-id="${id}"${id === animateId ? '' : ' style="animation:none"'}>
        <img src="${p.img}" alt="">
        <span class="item__name">${p.name}</span>
        <span class="item__price">${money(p.price * order[id])}</span>
        <span class="qty">
          <button type="button" data-act="less" aria-label="Quitar una unidad de ${p.name}">−</button>
          <span aria-label="Cantidad">${order[id]}</span>
          <button type="button" data-act="more" aria-label="Agregar una unidad de ${p.name}"${order[id] >= p.stock ? ' disabled' : ''}>+</button>
        </span>
        <button class="item__remove" type="button" data-act="remove">Quitar</button>
      </li>`;
    }).join('');
    totalEl.textContent = money(total);

    const lines = ids.map((id) => `• ${order[id]} × ${byId[id].name} — ${money(byId[id].price * order[id])}`);
    const text = `¡Hola, Swanette Beauty! 🎀 Quiero hacer este pedido:\n\n${lines.join('\n')}\n\nTotal: ${money(total)}`;
    send.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  };

  products.forEach((p) => {
    p.button.addEventListener('click', () => {
      if ((order[p.id] || 0) >= p.stock) return;
      order[p.id] = (order[p.id] || 0) + 1;
      save();
      render(p.id);
      burst(p.button);
      bag.classList.remove('is-bump');
      void bag.offsetWidth;
      bag.classList.add('is-bump');
      say('Agregado a tu pedido');
    });
  });

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const id = btn.closest('.item').dataset.id;
    const act = btn.dataset.act;
    if (act === 'more') order[id] = Math.min(byId[id].stock, order[id] + 1);
    if (act === 'less') order[id] -= 1;
    if (act === 'remove' || order[id] <= 0) delete order[id];
    save();
    render();
  });

  $('#order-clear').addEventListener('click', () => {
    order = {};
    save();
    render();
    say('Pedido vaciado');
  });

  const openDrawer = () => {
    if (drawer.open) return;
    drawer.showModal();
    requestAnimationFrame(() => drawer.classList.add('is-open'));
  };
  const closeDrawer = () => {
    if (!drawer.open) return;
    drawer.classList.remove('is-open');
    const finish = () => drawer.open && drawer.close();
    if (calm) return finish();
    drawer.addEventListener('transitionend', finish, { once: true });
    setTimeout(finish, 600);
  };
  bag.addEventListener('click', openDrawer);
  $('#close-order').addEventListener('click', closeDrawer);
  $('#order-browse').addEventListener('click', closeDrawer);
  drawer.addEventListener('cancel', (e) => { e.preventDefault(); closeDrawer(); });
  drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });

  render();

  /* ---------- Foto ampliada ---------- */
  const zoom = $('#zoom');
  const zoomImg = $('img', zoom);
  $$('.product__media').forEach((m) => {
    m.addEventListener('click', () => {
      const img = $('img', m);
      zoomImg.src = img.currentSrc || img.src;
      zoomImg.alt = img.alt;
      zoom.showModal();
    });
  });
  zoom.addEventListener('click', (e) => { if (e.target !== zoomImg) zoom.close(); });
})();
