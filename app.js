(() => {
  const C = window.BODA;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), C);
  const pending = (v) => !v || /a confirmar/i.test(v);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ── Datos desde config.js ── */
  $$('[data-c]').forEach((el) => { const v = get(el.dataset.c); if (v) el.textContent = v; });
  const L = C.lugar;
  const where = L.nombre + (L.direccion ? ', ' + L.direccion : '');
  $('[data-maps]').href = L.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}`;
  if (C.rsvp.fechaLimite) { const d = $('[data-deadline]'); d.textContent = `Confirmá antes del ${C.rsvp.fechaLimite}.`; d.hidden = false; }

  /* ── Agregar al calendario: Apple (iPhone, iPad, Mac) baja el .ics; el resto va a Google Calendar ── */
  const start = new Date(C.fecha), end = new Date(start.getTime() + C.duracionHoras * 3600e3);
  const z = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const title = `Casamiento ${C.novios}`;
  const cal = $('[data-cal]');
  cal.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${z(start)}/${z(end)}&location=${encodeURIComponent(where)}`;
  if (/iPhone|iPad|Macintosh/.test(navigator.userAgent)) cal.addEventListener('click', (e) => {
    e.preventDefault();
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PauMati//Casamiento//ES', 'BEGIN:VEVENT', `UID:casamiento-${z(start)}@paumati`, `DTSTAMP:${z(new Date())}`,
      `DTSTART:${z(start)}`, `DTEND:${z(end)}`, `SUMMARY:${title}`, `LOCATION:${where}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), download: 'casamiento-pau-y-mati.ics' });
    document.body.append(a); a.click(); a.remove();
  });

  /* ── Ilustraciones de línea (trazo a mano, se dibujan al entrar) ── */
  const COUPE = ['M13 39C27 31 92 30 107 37', 'M12 40C30 47 90 47 108 36', 'M13 41C17 63 41 74 59 75C78 75 101 63 106 39', 'M24 50C42 56 80 56 97 48',
    'M57 75C58 96 57 116 56 135', 'M63 75C62 97 63 117 64 135', 'M56 135C44 136 33 139 33 142C35 147 86 147 88 142C88 138 76 135 64 135',
    'M60 93C50 82 36 85 40 95C43 102 54 99 60 93', 'M60 93C70 81 86 84 82 95C78 102 67 99 60 93', 'M59 95C55 104 49 111 41 119', 'M62 95C67 105 73 112 83 117'];
  const CLINK = ['M125 12v15M117.5 19.5h15', 'M110 36l-6-6', 'M140 36l6-6'];
  const star = (x, y, s) => `M${x} ${y - s}Q${x + s * .18} ${y - s * .18} ${x + s} ${y}Q${x + s * .18} ${y + s * .18} ${x} ${y + s}Q${x - s * .18} ${y + s * .18} ${x - s} ${y}Q${x - s * .18} ${y - s * .18} ${x} ${y - s}Z`;
  const STARS = [star(18, 34, 9), star(232, 14, 7), star(254, 96, 6), star(-4, 100, 5), star(70, 4, 5), star(218, 152, 4)];
  const BOW = ['M64 33C48 21 22 11 12 20C6 30 8 52 14 60C24 66 48 56 64 47', 'M76 33C92 21 118 11 128 20C134 30 132 52 126 60C116 66 92 56 76 47',
    'M64 32C68 29 73 29 77 32C79 38 79 43 77 48C73 51 68 51 64 48C62 43 62 37 64 32', 'M30 26C36 34 38 43 33 55', 'M110 26C104 34 102 43 107 55'];
  const GIFT = ['M19 52C42 51 78 53 101 52C100 72 102 92 101 110C78 111 42 109 19 110C20 92 18 72 19 52Z', 'M12 36C44 35 76 37 108 36C109 41 107 47 108 52C76 53 44 51 12 52C11 47 13 41 12 36Z',
    'M57 37C58 62 56 88 57 110', 'M63 37C62 62 64 88 63 110', 'M60 35C52 24 37 15 33 24C30 32 47 35 60 35', 'M60 35C68 24 83 15 87 24C90 32 73 35 60 35'];
  const ILL = {
    coupe: ['0 0 120 160', [['', COUPE]]],
    toast: ['-12 -8 274 182', [['translate(0 10) rotate(12 60 140)', COUPE], ['translate(130 10) rotate(-12 60 140)', COUPE], ['', CLINK], ['', STARS, 'twk']]],
    bowtie: ['0 0 140 80', [['', BOW]]],
    gift: ['0 0 120 116', [['', GIFT]]],
  };
  const drawIll = (svg) => {
    const [vb, groups] = ILL[svg.dataset.ill]; let i = 0;
    svg.setAttribute('viewBox', vb);
    svg.innerHTML = groups.map(([t, ps, cls]) => { let j = 0; return `<g transform="${t}"${cls ? ` class="${cls}"` : ''}>${ps.map((d) => `<path d="${d}" pathLength="1" style="--i:${cls ? j++ : i++}"/>`).join('')}</g>`; }).join('');
  };
  $$('svg[data-ill]').forEach(drawIll);

  /* ── Aparición al entrar en pantalla ── */
  const reveal = (els, opts = { threshold: 0.25 }) => {
    if (!('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('is-in'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), opts);
    els.forEach((e) => io.observe(e));
  };
  // En cada sección los elementos entran escalonados
  $$('main > *').forEach((sec) => $$('.rv', sec).forEach((el, i) => el.style.setProperty('--d', `${i * 110}ms`)));
  reveal($$('svg.ill[data-ill]:not(.ill--static), .rv, .stk, .vivero'), { threshold: 0.2 });

  /* ── Stickers: flotan apenas al scrollear (cada uno a su velocidad) ── */
  const stickers = $$('.stk[data-depth]');
  let praf = 0;
  const parallax = () => {
    praf = 0;
    for (const s of stickers) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) continue;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      s.style.setProperty('--py', `${(p * +s.dataset.depth).toFixed(1)}px`);
    }
  };
  // capture: también escucha el scroll del contenedor de pantallas (no sólo el de la ventana)
  if (!reduced) { addEventListener('scroll', () => { if (!praf) praf = requestAnimationFrame(parallax); }, { passive: true, capture: true }); parallax(); }

  /* ── Cuenta regresiva (los números caen al cambiar) ── */
  const units = { d: $('[data-u="d"]'), h: $('[data-u="h"]'), m: $('[data-u="m"]'), s: $('[data-u="s"]') };
  const pad = (n) => String(n).padStart(2, '0');
  let timer = 0;
  const tick = () => {
    const t = Math.max(0, start - Date.now());
    if (t === 0) { $('[data-count]').innerHTML = `<p class="place"><b>${Date.now() < end ? '¡Es hoy!' : '¡Ya nos casamos! Gracias por estar.'}</b></p>`; return clearInterval(timer); }
    const v = { d: String(Math.floor(t / 864e5)), h: pad(Math.floor(t / 36e5) % 24), m: pad(Math.floor(t / 6e4) % 60), s: pad(Math.floor(t / 1e3) % 60) };
    for (const k in v) {
      if (units[k].textContent === v[k]) continue;
      units[k].textContent = v[k];
      if (!reduced) { units[k].classList.remove('flip'); void units[k].offsetWidth; units[k].classList.add('flip'); }
    }
  };
  timer = setInterval(tick, 1000); tick();

  /* ── Una sección por gesto: rueda del mouse y teclado (en el celular alcanza con el CSS) ── */
  const scroller = $('main'), screens = [...scroller.children];
  const snapping = () => getComputedStyle(scroller).scrollSnapType.startsWith('y');
  let target = 0, wentAt = -1e4, acc = 0, gesture = false, quietT;
  const here = () => (performance.now() - wentAt < 800 ? target : Math.round(scroller.scrollTop / scroller.clientHeight));
  const go = (i) => {
    target = Math.max(0, Math.min(screens.length - 1, i)); wentAt = performance.now();
    scroller.scrollTo({ top: screens[target].offsetTop, behavior: reduced ? 'auto' : 'smooth' });
  };
  scroller.addEventListener('wheel', (e) => {
    if (!snapping() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const log = e.target.closest('.wa__log');  // el chat scrollea solo hasta sus bordes
    if (log && (e.deltaY < 0 ? log.scrollTop > 0 : log.scrollTop + log.clientHeight < log.scrollHeight - 1)) return;
    e.preventDefault();
    clearTimeout(quietT); quietT = setTimeout(() => { gesture = false; acc = 0; }, 200);
    if (gesture) return;  // la inercia del trackpad no salta dos secciones
    acc += e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    if (Math.abs(acc) >= 30) { gesture = true; go(here() + Math.sign(acc)); acc = 0; }
  }, { passive: false });
  addEventListener('keydown', (e) => {
    if (!snapping() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest('input, textarea, select, dialog, [contenteditable]')) return;
    if (e.key === ' ' && e.target.closest('button, a')) return;
    const d = { PageDown: 1, ArrowDown: 1, PageUp: -1, ArrowUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
    if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); return go(e.key === 'Home' ? 0 : screens.length - 1); }
    if (d) { e.preventDefault(); go(here() + d); }
  });

  /* ── Aviso flotante ── */
  const toastEl = $('[data-toast]'); let toastT;
  const toast = (msg) => { (document.querySelector('dialog[open]') || document.body).append(toastEl); toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 1800); };

  /* ── 4 · Confirmación: un chat con Pau & Mati ── */
  const log = $('[data-log]'), quick = $('[data-quick]'), bar = $('[data-bar]'), inp = $('#wa-in'), skipB = $('[data-skip]'), st = $('[data-st]'), inLabel = $('[data-in-label]');
  const KEY = 'rsvp:general';
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
  const now = () => new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
  const CHECK = '<svg class="msg__ck" viewBox="0 0 16 10" aria-label="enviado"><path d="M1 5.5l3 3L10 1.5M6.5 8.5L13.5 1.5"/></svg>';
  const toBottom = () => log.scrollTo({ top: log.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  const add = (html, who, extra = '') => {
    const li = document.createElement('li');
    li.className = `msg msg--${who} ${extra}`;
    li.innerHTML = `${html}<span class="msg__t">${now()}${who === 'me' ? CHECK : ''}</span>`;
    log.append(li); toBottom();
    li.querySelector('img')?.addEventListener('load', toBottom);
    return li;
  };
  const say = async (html, extra) => {
    st.textContent = 'escribiendo…';
    const t = document.createElement('li'); t.className = 'typing'; t.setAttribute('aria-hidden', 'true'); t.innerHTML = '<i></i><i></i><i></i>';
    log.append(t); toBottom();
    await wait(450 + Math.min(html.replace(/<[^>]+>/g, '').length * 16, 1000));
    t.remove(); st.textContent = 'en línea';
    const li = add(html, 'them', extra);
    await wait(250);
    return li;
  };
  const me = (text) => add(esc(text), 'me');
  let userActed = false;
  const settle = () => { quick.hidden = true; bar.hidden = true; quick.innerHTML = ''; };

  // Pregunta abierta: se responde escribiendo
  const ask = ({ placeholder = 'Escribí acá', label = 'Tu respuesta', optional = false, autocomplete = 'off' }) => new Promise((resolve) => {
    settle(); bar.hidden = false; skipB.hidden = !optional;
    inp.value = ''; inp.placeholder = placeholder; inp.autocomplete = autocomplete; inLabel.textContent = label;
    if (userActed) inp.focus({ preventScroll: true });
    const done = (v) => { bar.onsubmit = null; skipB.onclick = null; settle(); resolve(v); };
    bar.onsubmit = (e) => {
      e.preventDefault(); userActed = true;
      const v = inp.value.trim();
      if (!v && !optional) { bar.classList.remove('shake'); void bar.offsetWidth; bar.classList.add('shake'); inp.focus(); return; }
      done(v);
    };
    skipB.onclick = () => { userActed = true; done(''); };
  });

  // Respuestas rápidas: botones (una opción, o varias con "Listo")
  const choose = (opts, { multi = false } = {}) => new Promise((resolve) => {
    settle(); quick.hidden = false;
    quick.innerHTML = opts.map((o, n) => `<button type="button" class="qr" style="--n:${n}" data-v="${esc(o.v)}"${multi && !o.solo ? ' aria-pressed="false"' : ''}>${esc(o.l || o.v)}</button>`).join('')
      + (multi ? `<button type="button" class="qr qr--go" style="--n:${opts.length}" data-go disabled>Listo</button>` : '');
    const go = $('[data-go]', quick);
    quick.onclick = (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      userActed = true;
      const o = opts.find((x) => x.v === b.dataset.v);
      if (!multi || (o && o.solo)) { quick.onclick = null; settle(); me(o.l || o.v); return resolve(multi ? [o.v] : o.v); }
      if (b === go) {
        const picked = $$('[aria-pressed="true"]', quick).map((x) => opts.find((y) => y.v === x.dataset.v));
        quick.onclick = null; settle(); me(picked.map((p) => p.l || p.v).join(', ')); return resolve(picked.map((p) => p.v));
      }
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      go.disabled = !$('[aria-pressed="true"]', quick);
    };
    if (userActed) $('button', quick)?.focus({ preventScroll: true });
  });

  const cap = (s) => s.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
  const send = async (data) => {
    if (C.rsvp.endpoint) {
      // text/plain evita el preflight CORS de Apps Script; la respuesta es opaca (no-cors)
      await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) });
    } else {
      console.info('[RSVP · modo prueba, no se guardó]', data);
      await new Promise((r) => setTimeout(r, 600));
    }
  };

  const chat = async () => {
    log.innerHTML = '';
    const prev = (() => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } })();
    if (prev && prev.nombre) await say(`Ya tenemos tu respuesta, ${esc(prev.nombre.split(' ')[0])}. Si cambió algo, contestá de nuevo y listo.`);
    else await say('¡Buenas! Sí, es en serio: nos casamos.');
    await say('Primero lo primero: ¿quién sos? <b>Nombre y apellido</b>, porfa.');

    let nombre;
    for (;;) {
      nombre = await ask({ placeholder: 'Nombre y apellido', label: 'Tu nombre y apellido', autocomplete: 'name' });
      me(nombre);
      const parts = nombre.split(/\s+/).filter((p) => p.replace(/[^\p{L}]/gu, '').length >= 2);
      if (parts.length >= 2) break;
      await say(parts.length === 1 ? 'Nos falta el apellido, así no hay confusiones.' : 'Poné tu nombre y apellido, porfa.');
    }
    nombre = cap(nombre.replace(/\s+/g, ' ').trim());
    const first = nombre.split(' ')[0];

    await say(`¡Hola, ${esc(first)}! ¿Venís el <b>sábado 3 de abril</b>?`);
    const asiste = await choose([{ v: 'si', l: '¡Sí, voy!' }, { v: 'no', l: 'No puedo' }]);
    const data = { nombre, asiste: asiste === 'si' ? 'Sí' : 'No', dieta: '', cancion: '', mensaje: '' };

    if (asiste === 'si') {
      await say('<img src="img/foto-07.webp" width="900" height="1200" alt="Pau y Mati brindando con champagne en una cena"><span class="msg__cap">¡Qué bueno! Nosotros ya estamos practicando el brindis.</span>', 'msg--photo');
      await say('<b>¿Algo que no comas?</b> Marcá todo lo que corresponda.');
      const d = await choose([{ v: 'Como de todo', solo: true }, { v: 'Sin TACC' }, { v: 'Vegetariano' }, { v: 'Vegano' }, { v: 'otra', l: 'Otra cosa' }], { multi: true });
      let otra = '';
      if (d.includes('otra')) { await say('Contanos qué:'); otra = await ask({ placeholder: 'Ej: alergia al maní' }); me(otra); }
      data.dieta = [...d.filter((x) => x !== 'otra' && x !== 'Como de todo'), otra].filter(Boolean).join(', ');
      await say('<b>Una canción que no puede faltar</b> en la pista:');
      data.cancion = await ask({ placeholder: 'Canción y artista', label: 'Una canción que no puede faltar', optional: true });
      if (data.cancion) me(data.cancion);
      await say('Y por último, <b>un mensaje para los novios</b>:');
    } else {
      await say(`¡Uh, qué pena, ${esc(first)}! Te vamos a extrañar.`);
      await say('¿Nos dejás <b>un mensaje</b>?');
    }
    data.mensaje = await ask({ placeholder: 'Un deseo, un consejo…', label: 'Un mensaje para los novios', optional: true });
    if (data.mensaje) me(data.mensaje);

    data.enviado = new Date().toISOString();
    for (;;) {
      st.textContent = 'enviando…';
      try { await send(data); break; } catch {
        st.textContent = 'en línea';
        await say('No se pudo enviar (¿sin señal?).');
        await choose([{ v: 'r', l: 'Probar de nuevo' }]);
      }
    }
    st.textContent = 'en línea';
    try { localStorage.setItem(KEY, JSON.stringify({ asiste, nombre, t: data.enviado })); } catch {}

    if (asiste === 'si') {
      await say(`¡Listo, ${esc(first)}! Quedó confirmado. Nos vemos el sábado 3 de abril.`);
      const li = add(CLINK_SVG, 'them', 'msg--stk');
      $$('svg[data-ill]', li).forEach(drawIll);
      if (!reduced) clink(li);
    } else {
      await say(`Gracias por avisar, ${esc(first)}.`);
    }
    await choose([{ v: 'again', l: 'Cambiar mi respuesta' }]);
    chat();
  };

  // Empieza a escribir cuando el chat aparece en pantalla
  const wa = $('.wa');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); chat(); } }, { threshold: 0.35 });
    io.observe(wa);
  } else chat();

  // Momento firma: las copas se dibujan, toman envión y chocan
  const CLINK_SVG = `<svg class="clink" viewBox="0 0 300 210" aria-label="Dos copas brindando">
    <g class="clink__l"><svg x="18" y="14" width="130" height="190" data-ill="coupe" class="ill ill--static" style="--sw:3.2"></svg></g>
    <g class="clink__r"><svg x="152" y="14" width="130" height="190" data-ill="coupe" class="ill ill--static" style="--sw:3.2"></svg></g>
    <path class="clink__spark" pathLength="1" d="M150 30V8M134 36l-12-14M166 36l12-14"/></svg>`;
  const clink = (root) => {
    const draw = [{ strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDasharray: 1, strokeDashoffset: 0 }];
    const swing = (g, s) => {
      $$('path', g).forEach((p, i) => p.animate(draw, { duration: 600, delay: i * 30, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
      const away = `translateX(${-s * 30}px) rotate(${-s * 14}deg)`;
      g.animate([
        { transform: away }, { transform: away, offset: .45, easing: 'cubic-bezier(.55,0,.9,.4)' },
        { transform: `rotate(${s * 11}deg)`, offset: .66, easing: 'cubic-bezier(.2,.9,.3,1)' },
        { transform: `translateX(${-s * 4}px) rotate(${s * 5}deg)`, offset: .82 }, { transform: `rotate(${s * 8}deg)` },
      ], { duration: 1500, easing: 'ease-out' });
    };
    swing($('.clink__l', root), 1); swing($('.clink__r', root), -1);
    $('.clink__spark', root).animate([{ opacity: 0 }, { opacity: 0, offset: .64 }, { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1, offset: .66 },
      { opacity: 1, strokeDasharray: 1, strokeDashoffset: 0, offset: .8 }, { opacity: 1 }], { duration: 1500 });
  };

  /* ── 5 · Regalos: CBU y alias para copiar ── */
  $('[data-accounts]').innerHTML = C.cuentas.map((a) => {
    const row = (k, v, copy) => `<div class="acc__row"><span class="acc__k">${k}</span><span class="acc__v${pending(v) ? ' is-pending' : ''}">${pending(v) ? 'A confirmar' : esc(v)}</span>${copy && !pending(v) ? `<button class="copy" type="button" data-copy="${esc(v)}" data-what="${k} en ${esc(a.moneda.toLowerCase())}">Copiar</button>` : ''}</div>`;
    const meta = [a.titular, a.banco].filter((v) => !pending(v)).map(esc).join(' · ');
    return `<article class="acc"><h3>${esc(a.moneda)}</h3><p class="acc__meta${meta ? '' : ' is-pending'}">${meta || 'Titular y banco a confirmar'}</p>${row('CBU', a.cbu, true)}${row('Alias', a.alias, true)}</article>`;
  }).join('');
  const sheet = $('#accounts');
  $('[data-gifts]').addEventListener('click', () => sheet.showModal());
  sheet.addEventListener('click', (e) => { if (e.target === sheet || e.target.closest('[data-close]')) sheet.close(); });
  const copyText = async (t) => {
    try { await navigator.clipboard.writeText(t); return true; } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: t }); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    }
  };
  $('[data-accounts]').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const ok = await copyText(b.dataset.copy);
    if (ok) { b.textContent = '¡Copiado!'; b.classList.add('is-done'); toast(`${b.dataset.what} copiado`); setTimeout(() => { b.textContent = 'Copiar'; b.classList.remove('is-done'); }, 1800); }
    else toast('No se pudo copiar: mantené apretado el número');
  });
})();
