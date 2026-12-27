/* Shared behaviour for every page: theme, navigation, dialogs,
   toasts, contact buttons, consent, chat and page components. */
(function () {
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const root = document.documentElement;
  /* Falls back to memory where the browser blocks local storage */
  const memory = window.GVN_MEMORY = window.GVN_MEMORY || {};
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return memory[k] || null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { memory[k] = v; } }
  };

  /* ---------- Text helpers ---------- */
  const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  /* Safe HTML for a text, with [placeholders] styled */
  const tx = v => esc(v).replace(/\[([^\]]+)\]/g, '<span class="ph">$1</span>');
  const icon = n => `<i data-icon="${n}"></i>`;

  function icons(scope = document) {
    $$('i[data-icon]', scope).forEach(el => {
      const span = document.createElement('span');
      span.className = 'icon'; span.setAttribute('aria-hidden', 'true');
      span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${window.GVN_ICONS[el.dataset.icon] || ''}</svg>`;
      el.replaceWith(span);
    });
  }
  const render = (el, html) => { el.innerHTML = html; icons(el); };

  /* ---------- Theme ---------- */
  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    $$('[data-theme-toggle]').forEach(b => { b.innerHTML = icon(dark ? 'sun' : 'moon'); b.setAttribute('aria-pressed', dark); icons(b); });
  }
  function setTheme(t) { root.dataset.theme = t; store.set('gvn-theme', t); syncTheme(); document.dispatchEvent(new Event('gvn:refresh')); }

  /* ---------- Toast and dialog ---------- */
  const toasts = document.createElement('div');
  toasts.className = 'toasts'; toasts.setAttribute('role', 'status');
  document.body.append(toasts);
  function toast(text) {
    const t = document.createElement('div'); t.className = 'toast';
    render(t, `${icon('info')}<span>${tx(text)}</span>`);
    /* An open dialog sits above the page, so the toast goes inside it */
    ($('dialog[open]') ? dialog : document.body).append(toasts);
    toasts.append(t); setTimeout(() => t.remove(), 4500);
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'modal'; dialog.setAttribute('aria-labelledby', 'modal-title');
  document.body.append(dialog);
  function modal({ title, tag = '', body }) {
    render(dialog, `<div class="modal-head"><div>${tag}<h2 id="modal-title">${tx(title)}</h2></div><button class="icon-btn" type="button" data-close aria-label="Close">${icon('x')}</button></div><div class="modal-body">${body}</div>`);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    return dialog;
  }
  dialog.addEventListener('click', e => { if (e.target === dialog || e.target.closest('[data-close]')) dialog.close(); });
  dialog.addEventListener('close', () => document.body.append(toasts));

  /* Shared API for forms.js and charts.js */
  window.UI = { $, $$, esc, tx, icon, icons, render, toast, modal, dialog, store };

  /* ---------- Contact details and floating buttons (config.js) ---------- */
  const C = SITE_CONFIG;
  const wa = /^\d{10,15}$/.test(C.whatsappNumber) ? `https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent(C.whatsappMessage)}` : '';
  const tel = /^\+?\d{10,15}$/.test(C.phoneNumber) ? `tel:${C.phoneNumber}` : '';
  const kinds = {
    whatsapp: { href: wa, event: 'whatsapp_click', icon: 'message-circle', text: 'Chat on WhatsApp', attrs: 'target="_blank" rel="noopener"' },
    call: { href: tel, event: 'call_click', icon: 'phone', text: 'Call our office', attrs: '' }
  };
  /* A link when the number is real, a button with a message when it is not */
  function contactLink(kind, cls, inner) {
    const k = kinds[kind];
    return k.href ? `<a class="${cls}" href="${esc(k.href)}" data-track="${k.event}" data-kind="${kind}" ${k.attrs}>${inner}</a>` : `<button class="${cls}" type="button" data-track="${k.event}" data-kind="${kind}" data-unset>${inner}</button>`;
  }
  const contactButtons = () => `<div class="row">${contactLink('whatsapp', 'btn wa sm', icon('message-circle') + tx(kinds.whatsapp.text))}${contactLink('call', 'btn line sm', icon('phone') + tx(kinds.call.text))}</div>`;
  window.UI.contactButtons = contactButtons;
  function fabs() {
    $$('[data-fab]').forEach(el => {
      const kind = el.dataset.fab;
      render(el, contactLink(kind, `fab ${kind}`, icon(kinds[kind].icon)));
      el.firstChild.setAttribute('aria-label', kinds[kind].text); el.firstChild.dataset.tip = kinds[kind].text;
    });
  }
  fabs(); document.addEventListener('gvn:refresh', fabs);
  const mail = /^[^\s@[\]]+@[^\s@]+\.[^\s@]+$/.test(C.email) ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : tx('[Official email address]');
  const phone = tel ? `<a href="${tel}" data-track="call_click">${esc(C.phoneNumber)}</a>` : tx('[Phone number]');
  $$('[data-company-lines]').forEach(ul => { ul.classList.add('contact-lines'); render(ul, [['map-pin', tx(C.address)], ['phone', phone], ['mail', mail], ['clock', tx(C.hours)]].map(([i, h]) => `<li>${icon(i)}<span>${h}</span></li>`).join('')); });
  $$('[data-contact-buttons]').forEach(el => render(el, contactButtons()));
  /* Social links, live Dhaka time and the success ring */
  const gmail = mail.startsWith('<a') ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(C.email)}` : '';
  const socials = [
    ['Facebook', /^https:\/\/([\w-]+\.)*facebook\.com\//.test(C.social.facebook) ? C.social.facebook : '', '#1877f2', '<b>f</b>'],
    ['LinkedIn', /^https:\/\/([\w-]+\.)*linkedin\.com\//.test(C.social.linkedin) ? C.social.linkedin : '', '#0a66c2', '<b>in</b>'],
    ['Gmail', gmail, '#d93025', icon('mail')]
  ];
  $$('[data-social]').forEach(el => {
    el.classList.add('social');
    render(el, socials.map(([n, href, c, mark]) => (href ? `<a href="${esc(href)}" target="_blank" rel="noopener" style="--b:${c}" aria-label="${n}" title="${n}">${mark}</a>` : `<button type="button" data-social-unset="${n}" style="--b:${c}" aria-label="${n}" title="${n}">${mark}</button>`)).join(''));
    el.addEventListener('click', e => { const n = e.target.closest('[data-social-unset]')?.dataset.socialUnset; if (n) toast(`${n} link not added yet.`); });
  });
  function clock() {
    const h = C.officeHours, now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
    const time = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit' });
    const hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const set = h.days.length && /^\d\d:\d\d$/.test(h.open) && /^\d\d:\d\d$/.test(h.close), open = set && h.days.includes(now.getDay()) && hm >= h.open && hm < h.close;
    $$('[data-clock]').forEach(el => { el.innerHTML = `${esc(time)} in Dhaka now${set ? ` <span class="chip ${open ? 'good' : 'warn'}">${open ? 'Open now' : 'Closed now'}</span>` : ''}`; });
    return $$('[data-clock]').length;
  }
  if (clock()) { const timer = setInterval(() => { if (!clock()) clearInterval(timer); }, 20000); document.addEventListener('gvn:refresh', clock); }
  $$('[data-hours]').forEach(el => render(el, tx(C.hours)));
  const success = $('[data-success]');
  if (success) {
    const n = Number(C.visaSuccess.rate);
    render(success, `<div class="gauge"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="70"/><circle class="fill" cx="80" cy="80" r="70" pathLength="100" stroke-dasharray="${n} 100"/></svg><strong>${tx(`${n}%`)}</strong></div>
      <div><h3>${tx('Visa success rate')}</h3><p>${tx(C.visaSuccess.basis)}</p><p>${tx('Past results do not guarantee a new application.')}</p></div>`);
  }
  const map = $('.map-ph');
  if (map && /^https:\/\/www\.google\.com\/maps\//.test(C.mapEmbedUrl)) map.outerHTML = `<iframe class="map" src="${esc(C.mapEmbedUrl)}" title="Map to GVN Consortium" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;

  /* ---------- Consent and campaign measurement ---------- */
  let tracking = false;
  function loadTracking() {
    if (tracking || store.get('gvn-consent') !== 'all') return;
    tracking = true;
    const add = src => { const t = document.createElement('script'); t.async = true; t.src = src; document.head.append(t); };
    if (C.ga4Id) {
      window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date()); window.gtag('config', C.ga4Id); add(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(C.ga4Id)}`);
    }
    if (C.metaPixelId) {
      const f = window.fbq = function () { if (f.callMethod) f.callMethod(...arguments); else f.queue.push(arguments); };
      window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
      f('init', C.metaPixelId); f('track', 'PageView'); add('https://connect.facebook.net/en_US/fbevents.js');
    }
  }
  /* Sends the event name and page only: never form contents */
  function track(event) {
    if (!tracking) return;
    if (C.ga4Id) window.gtag('event', event);
    if (C.metaPixelId) window.fbq('trackCustom', event);
  }
  window.UI.track = track;
  const cookie = $('#cookie');
  const banner = on => { if (cookie) cookie.hidden = !on; document.body.classList.toggle('cookie-open', on); };
  function consent(value) {
    const before = store.get('gvn-consent');
    store.set('gvn-consent', value); banner(false); loadTracking(); syncConsent();
    toast('Cookie choice saved.');
    if (tracking && before === 'all' && value !== 'all') location.reload();
  }
  const prefs = $('#cookie-prefs');
  function syncConsent() { if (prefs) prefs.analytics.checked = store.get('gvn-consent') === 'all'; }
  prefs?.addEventListener('submit', e => { e.preventDefault(); consent(prefs.analytics.checked ? 'all' : 'necessary'); });
  banner(!store.get('gvn-consent')); syncConsent(); loadTracking();
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-consent]'); if (c) consent(c.dataset.consent);
    const t = e.target.closest('[data-track]'); if (!t) return;
    if ('unset' in t.dataset) toast(t.dataset.kind === 'call' ? 'Phone number not yet configured.' : 'WhatsApp number not yet configured.');
    else track(t.dataset.track);
  });
  /* Carry utm_ parameters from page to page so campaigns can be attributed */
  const utm = [...new URLSearchParams(location.search)].filter(([k]) => /^utm_/.test(k));
  if (utm.length) ['click', 'auxclick', 'contextmenu'].forEach(type => document.addEventListener(type, e => {
    const a = e.target.closest?.('a[href]'), href = a?.getAttribute('href');
    if (!href || !/^[\w-]+\.html(#|$)/.test(href)) return;
    const [file, hash] = href.split('#');
    a.setAttribute('href', `${file}?${new URLSearchParams(utm)}${hash ? `#${hash}` : ''}`);
  }, true));

  /* ---------- Services ---------- */
  const disclaimer = () => `<div class="notice">${icon('circle-alert')}<p>${tx(GVN.serviceDisclaimer)}</p></div>`;
  const points = s => `<ul class="ticks">${s.points.map(p => `<li>${tx(p)}</li>`).join('')}</ul>`;
  $$('[data-services="list"]').forEach(el => render(el, GVN.services.map(s => `<article><span class="mark">${icon(s.icon)}</span><h3>${tx(s.title)}</h3><p>${tx(s.text)}</p><button class="link-btn" type="button" data-service="${s.id}">${tx('Learn more')}<span class="sr-only"> ${esc(s.title)}</span></button></article>`).join('')));
  $$('[data-services="detail"]').forEach(el => render(el, GVN.services.map(s => `<article class="service-detail" id="${s.id}"><img src="${s.image}" width="800" height="520" loading="lazy" alt="Placeholder illustration for ${esc(s.title)}" style="border-radius:var(--r-lg)"><div><span class="mark">${icon(s.icon)}</span><h2>${tx(s.title)}</h2><p>${tx(s.detail)}</p><h3>${tx('Key benefits')}</h3>${points(s)}<p class="small muted">${tx(GVN.serviceDisclaimer)}</p><div class="row"><a class="btn gold" href="contact.html#consultation" data-track="consultation_click">${tx('Get Consultation')}</a><button class="btn line" type="button" data-service="${s.id}">${tx('Learn more')}<span class="sr-only"> ${esc(s.title)}</span></button></div></div></article>`).join('')));
  document.addEventListener('click', e => {
    const id = e.target.closest('[data-service]')?.dataset.service; if (!id) return;
    const s = GVN.services.find(x => x.id === id);
    modal({ title: s.title, body: `<p>${tx(s.detail)}</p><h3>${tx('Key benefits')}</h3>${points(s)}${disclaimer()}<div class="modal-actions"><a class="btn gold" href="contact.html#consultation" data-track="consultation_click">${tx('Get Consultation')}</a><button class="btn line" type="button" data-close>${tx('Close')}</button></div>` });
  });

  /* ---------- Client comments (hidden until real ones exist) ---------- */
  const said = $('[data-testimonials]');
  if (said && GVN.testimonials.length) {
    render(said, GVN.testimonials.map(t => `<figure class="card quote"><blockquote>${tx(t.text)}</blockquote><figcaption><b>${tx(t.name)}</b><br><span class="muted">${tx(t.place)}</span></figcaption></figure>`).join(''));
    said.closest('section').hidden = false;
  }

  /* ---------- FAQ accordion ---------- */
  $$('[data-faq]').forEach((el, n) => {
    el.classList.add('faq');
    render(el, GVN.faqs[el.dataset.faq].map(([q, a], i) => `<div class="faq-item"><h3><button type="button" aria-expanded="false" aria-controls="faq-${n}-${i}">${tx(q)}${icon('chevron-down')}</button></h3><div class="faq-panel" id="faq-${n}-${i}"><div><p>${tx(a)}</p></div></div></div>`).join(''));
    el.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      const open = btn.getAttribute('aria-expanded') === 'true';
      $$('button', el).forEach(b => { const on = b === btn && !open; b.setAttribute('aria-expanded', on); document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open', on); });
    });
  });

  /* ---------- Carousel (native scrolling plus controls) ---------- */
  const car = $('[data-carousel]');
  if (car) {
    render(car, `<ul class="track" tabindex="0" aria-label="Worker and client images">${GVN.slides.map(s => `<li><figure><img src="${s.img}" width="800" height="520" loading="lazy" alt="Placeholder illustration: ${esc(s.text)}"><figcaption>${tx(s.text)}</figcaption></figure></li>`).join('')}</ul>
      <div class="car-ctrl"><button class="icon-btn" type="button" data-step="-1" aria-label="Previous images">${icon('chevron-left')}</button><button class="icon-btn" type="button" data-step="1" aria-label="Next images">${icon('chevron-right')}</button><div class="dots"></div></div>`);
    const track = $('.track', car), dots = $('.dots', car);
    const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
    const pages = () => Math.round((track.scrollWidth - track.clientWidth) / step()) + 1;
    const at = () => Math.min(pages() - 1, Math.round(track.scrollLeft / step()));
    const go = i => track.scrollTo({ left: ((i + pages()) % pages()) * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const mark = () => { [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === at())); };
    const build = () => { if (dots.children.length !== pages()) dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button type="button" aria-label="Go to image ${i + 1}"></button>`).join(''); mark(); };
    car.addEventListener('click', e => {
      const b = e.target.closest('[data-step]'); if (b) go(at() + Number(b.dataset.step));
      const d = e.target.closest('.dots button'); if (d) go([...dots.children].indexOf(d));
    });
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(at() + (e.key === 'ArrowRight' ? 1 : -1)); } });
    track.addEventListener('scroll', mark, { passive: true });
    new ResizeObserver(build).observe(track);
  }

  /* ---------- World map: one route from Dhaka per second ---------- */
  const world = $('[data-routes]');
  if (world) {
    const all = GVN.routes, seconds = Math.max(.6, GVN.routeSeconds), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* Mercator, matching assets/images/world-map.svg (1200 x 580) */
    const at = p => [(p.lon + 169) / 360 * 1200, (112.5 - Math.log(Math.tan(Math.PI / 4 + p.lat * Math.PI / 360)) * 180 / Math.PI) / 360 * 1200];
    const home = at(GVN.origin);
    const arc = p => { const [x, y] = at(p), d = Math.hypot(x - home[0], y - home[1]); return `M${home.map(v => v.toFixed(1))} Q${((x + home[0]) / 2 + (y > home[1] ? d * .16 : 0)).toFixed(1)},${((y + home[1]) / 2 - d * .3).toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`; };
    const dot = (p, r, c) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${c}"/>`;
    world.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 1200 580" role="img" aria-label="World map with routes from Dhaka to ${all.map(p => p.city).join(', ')}">
      ${all.map(p => `<path class="lane" d="${arc(p)}" pathLength="1"/>`).join('')}${all.map(p => dot(at(p), 2.6, '#dbe6f8')).join('')}
      <circle class="pulse" cx="${home[0]}" cy="${home[1]}" r="8"/>${dot(home, 6, '#fff')}<text class="from" x="${home[0] - 8}" y="${home[1] + 28}" text-anchor="end"></text>
      <g class="goal"><circle r="13" opacity=".3"/><circle r="6"/><text></text></g><path class="plane" d="M13 0 4-3-1-12h-3l3 9h-7l-3-4h-2l2 7-2 7h2l3-4h7l-3 9h3L4 3Z"/></svg>`);
    const svg = $('svg', world), lanes = $$('.lane', svg), goal = $('.goal', svg), plane = $('.plane', svg), info = $('[data-route-bar]');
    let now = 0, on = !still, t0 = performance.now(), seen = true;
    function words() {
      const p = all[now], [x, y] = at(p), text = $('text', goal), left = x < home[0];
      $('.from', svg).textContent = GVN.origin.city; text.textContent = p.city;
      goal.setAttribute('transform', `translate(${x} ${y})`); goal.setAttribute('fill', '#e9c46a');
      text.setAttribute('x', left ? -18 : 18); text.setAttribute('y', 7); text.setAttribute('text-anchor', left ? 'end' : 'start');
      const same = p.city === p.country;
      $('[data-route-text]', info).innerHTML = `<i></i>${esc(`${GVN.origin.city} to ${p.city}${same ? '' : `, ${p.country}`}`)}`;
      $('a', info).href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.city}, ${p.country}`)}`;
    }
    function draw(k) {
      const lane = lanes[now], e = 1 - (1 - k) ** 2, len = lane.getTotalLength(), a = lane.getPointAtLength(len * e), b = lane.getPointAtLength(Math.max(0, len * e - 2)), c = lane.getPointAtLength(2);
      lane.style.strokeDashoffset = 1 - e;
      const angle = e < .02 ? Math.atan2(c.y - home[1], c.x - home[0]) : Math.atan2(a.y - b.y, a.x - b.x);
      plane.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${angle * 180 / Math.PI})`);
      goal.style.opacity = Math.min(1, e * 1.6);
    }
    function start(i) {
      now = i; t0 = performance.now();
      if (!i) lanes.forEach(l => { l.style.strokeDashoffset = 1; });
      lanes.forEach((l, n) => l.classList.toggle('live', n === i));
      words();
    }
    render(info, `<span class="route-text" data-route-text></span><a target="_blank" rel="noopener">${icon('map-pin')}${tx('Open in Google Maps')}</a><button class="link-btn" type="button" data-route-play></button>`);
    const label = () => render($('[data-route-play]', info), tx(on ? 'Pause' : 'Play'));
    $('[data-route-play]', info).addEventListener('click', () => { on = !on; label(); if (on) { start((now + 1) % all.length); requestAnimationFrame(tick); } });
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(world);
    /* The line takes 80% of each turn, then rests so the name can be read */
    function tick(t) {
      if (!world.isConnected || !on) return;
      if (seen) { const k = (t - t0) / (seconds * 1000); if (k >= 1) { draw(1); start((now + 1) % all.length); } else draw(Math.min(1, Math.max(0, k) / .8)); }
      requestAnimationFrame(tick);
    }
    document.addEventListener('gvn:refresh', () => { if (world.isConnected) words(); });
    start(0); label();
    if (still) { lanes.forEach(l => { l.style.strokeDashoffset = 0; }); draw(1); } else requestAnimationFrame(tick);
  }

  /* ---------- Clients abroad: 360 degree circle, one step per second ---------- */
  const ring = $('[data-ring]');
  if (ring) {
    const list = GVN.travellers, n = list.length, turn = 360 / n;
    const heads = ['M80 34a29 29 0 1 0 0 58 29 29 0 0 0 0-58Z', 'M80 32c-24 0-33 17-33 38 0 14-2 24-7 34h80c-5-10-7-20-7-34 0-21-9-38-33-38Z'];
    const portrait = i => `<svg viewBox="0 0 160 170" aria-hidden="true"><path d="M12 170q2-58 68-58t68 58Z"/><path d="${heads[i % 3 === 1 ? 1 : 0]}"/></svg>`;
    render(ring, `<div class="ring-stage"><ul class="ring" style="--n:${n}">${list.map((p, i) => `<li style="--i:${i};--tone:var(--t${i % 6})"><button type="button" data-ring-to="${i}">
        ${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy">` : `${portrait(i)}<span class="ring-tag">${tx('Placeholder photo')}</span>`}
        <span class="ring-text"><b>${tx(p.name)}</b><small>${tx(p.place)}</small></span></button></li>`).join('')}</ul></div>
      <div class="ring-ctrl"><button class="icon-btn" type="button" data-ring-step="-1" aria-label="Previous client">${icon('chevron-left')}</button><button class="btn line sm" type="button" data-ring-play></button><button class="icon-btn" type="button" data-ring-step="1" aria-label="Next client">${icon('chevron-right')}</button></div>`);
    const wheel = $('.ring', ring), cards = [...wheel.children], play = $('[data-ring-play]', ring);
    let at = 0, on = !matchMedia('(prefers-reduced-motion: reduce)').matches, held = false, seen = false;
    const show = () => {
      wheel.style.setProperty('--turn', `${-at * turn}deg`);
      const front = ((at % n) + n) % n;
      cards.forEach((c, i) => {
        const d = Math.min((i - front + n) % n, (front - i + n) % n);
        c.classList.toggle('front', !d); c.style.setProperty('--dim', (1 - Math.min(d / (n / 2), 1) * .55).toFixed(2));
        c.firstElementChild.tabIndex = d ? -1 : 0;
      });
    };
    const label = () => render(play, tx(on ? 'Pause' : 'Play'));
    const timer = setInterval(() => {
      if (!ring.isConnected) { clearInterval(timer); return; }
      if (on && !held && seen && !document.hidden && !dialog.open) { at += 1; show(); }
    }, Math.max(.5, GVN.ringSeconds) * 1000);
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .15 }).observe(ring);
    const stage = $('.ring-stage', ring);
    stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') held = true; });
    stage.addEventListener('pointerleave', () => { held = false; });
    ring.addEventListener('click', e => {
      const step = e.target.closest('[data-ring-step]'), to = e.target.closest('[data-ring-to]');
      if (step) at += Number(step.dataset.ringStep);
      if (to) { const d = (((Number(to.dataset.ringTo) - at) % n) + n) % n; at += d > n / 2 ? d - n : d; }
      if (e.target.closest('[data-ring-play]')) { on = !on; label(); }
      show();
    });
    let x0 = null;
    stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) { at += d < 0 ? 1 : -1; show(); } }, { passive: true });
    label(); show();
  }

  /* ---------- Gallery ---------- */
  $('.gallery')?.addEventListener('click', e => {
    const img = e.target.closest('button')?.querySelector('img'); if (!img) return;
    modal({ title: 'Office gallery', body: `<img src="${img.getAttribute('src')}" alt="${esc(img.alt)}" width="800" height="520" style="width:100%;border-radius:var(--r-md)"><p class="muted small" style="margin-top:12px">${esc(img.alt)}</p>` });
  });

  /* ---------- Filtered lists ---------- */
  const options = (list, label) => `<option value="">${label}</option>${list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')}`;
  const emptyState = `<div class="empty-state"><h3>${tx('No matches')}</h3><p>${tx('Try a different word or clear the filters.')}</p><button class="btn line" type="button" data-clear>${tx('Clear filters')}</button></div>`;
  function filtered({ form, out, count, items, text, match, card, noun }) {
    const draw = () => {
      const f = Object.fromEntries(new FormData(form)), q = f.q.trim().toLowerCase();
      const hits = items.filter(x => (!q || text(x).toLowerCase().includes(q)) && match(x, f));
      render(out, hits.map(card).join('') || emptyState);
      render(count, tx(`Showing ${hits.length} of ${items.length} ${noun}`));
    };
    form.addEventListener('input', draw);
    form.addEventListener('submit', e => e.preventDefault());
    out.addEventListener('click', e => { if (e.target.closest('[data-clear]')) { form.reset(); draw(); form.q.focus(); } });
    draw();
  }

  const avatar = p => (p.photo ? `<img class="avatar" src="${esc(p.photo)}" width="68" height="68" loading="lazy" alt="Photo of ${esc(p.name)}">` : `<span class="avatar" role="img" aria-label="Photo placeholder">${esc(p.initials)}</span>`);
  const sample = p => (p.sample ? `<span class="chip warn">${tx('Sample profile')}</span>` : '');
  const skills = p => `<p class="small"><b>${tx('Expertise:')}</b> ${tx(p.expertise)}</p>`;
  const linkedin = p => (/^https:\/\/([\w-]+\.)?linkedin\.com\//.test(p.linkedin) ? `<a class="btn line sm" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${icon('link')}LinkedIn</a>` : '');
  const people = $('#people');
  if (people) {
    const form = $('#people-filters');
    form.dept.innerHTML = options(Object.entries(GVN.departments), 'All departments');
    filtered({
      form, out: people, count: $('#people-count'), items: GVN.employees, noun: 'profiles',
      text: p => [p.name, p.role, p.dept, p.expertise].join(' '),
      match: (p, f) => !f.dept || p.dept === f.dept,
      card: p => `<article class="card person"><div class="person-top">${avatar(p)}<div><h3>${tx(p.name)}</h3><div>${tx(p.role)}</div><div class="muted small">${tx(GVN.departments[p.dept])}</div></div></div><p>${tx(p.bio)}</p>${skills(p)}<div class="row between" style="margin-top:auto">${sample(p)}<button class="btn line sm" type="button" data-person="${p.id}">${tx('View profile')}<span class="sr-only"> ${esc(p.role)}</span></button></div></article>`
    });
    people.addEventListener('click', e => {
      const id = e.target.closest('[data-person]')?.dataset.person; if (!id) return;
      const p = GVN.employees.find(x => x.id === Number(id));
      modal({ title: p.name, tag: sample(p), body: `<div class="person-top">${avatar(p)}<div><b>${tx(p.role)}</b><div class="muted">${tx(GVN.departments[p.dept])}</div></div></div><p>${tx(p.bio)}</p>${skills(p)}${linkedin(p)}${p.sample ? `<div class="notice info">${icon('info')}<p>${tx('Sample content, shown until the company supplies an authorised name, photo and biography.')}</p></div>` : ''}` });
    });
  }

  const jobs = $('#jobs');
  if (jobs) {
    const form = $('#job-filters');
    form.dept.innerHTML = options([...new Set(GVN.jobs.map(j => j.dept))].map(d => [d, GVN.departments[d]]), 'All departments');
    form.type.innerHTML = options(Object.entries(GVN.jobTypes), 'All types');
    const demo = `<span class="chip warn">DEMO</span>`;
    const meta = j => `<ul class="meta"><li>${icon('building-2')}${tx(GVN.departments[j.dept])}</li><li>${icon('briefcase')}${tx(GVN.jobTypes[j.type])}</li><li>${icon('map-pin')}${tx(j.location)}</li><li>${icon('wallet')}${tx(j.salary)}</li><li>${icon('calendar')}${tx(j.deadline)}</li></ul>`;
    const list = a => `<ul class="ticks">${a.map(x => `<li>${tx(x)}</li>`).join('')}</ul>`;
    filtered({
      form, out: jobs, count: $('#jobs-count'), items: GVN.jobs, noun: 'demo circulars',
      text: j => [j.title, j.dept, j.type, j.desc].join(' '),
      match: (j, f) => (!f.dept || j.dept === f.dept) && (!f.type || j.type === f.type),
      card: j => `<article class="card job"><div><h3>${tx(j.title)} ${demo}</h3><p>${tx(j.desc)}</p>${meta(j)}</div><div class="job-actions"><button class="btn" type="button" data-apply="${j.id}">${tx('Apply now')}<span class="sr-only"> ${esc(j.title)}</span></button><button class="btn line" type="button" data-job="${j.id}">${tx('View details')}<span class="sr-only"> ${esc(j.title)}</span></button></div></article>`
    });
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-apply]'), v = e.target.closest('[data-job]');
      if (a) UI.openApplication(GVN.jobs.find(j => j.id === Number(a.dataset.apply)));
      if (v) {
        const j = GVN.jobs.find(x => x.id === Number(v.dataset.job));
        modal({ title: j.title, tag: demo, body: `${meta(j)}<h3 style="margin-top:24px">${tx('Job description')}</h3><p>${tx(j.desc)}</p><h3>${tx('Responsibilities')}</h3>${list(j.duties)}<h3>${tx('Qualifications')}</h3>${list(j.needs)}<div class="notice">${icon('circle-alert')}<p>${tx('Demo circular. This is not an active vacancy.')}</p></div><div class="modal-actions"><button class="btn gold" type="button" data-apply="${j.id}">${tx('Apply now')}</button><button class="btn line" type="button" data-close>${tx('Close')}</button></div>` });
      }
    });
  }

  /* ---------- Navigation ---------- */
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-theme-toggle]')) setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    if (t.closest('[data-to-top]')) scrollTo({ top: 0 });
    const menu = $('#main-nav'), burger = $('[data-nav-toggle]');
    if (burger) {
      const open = t.closest('[data-nav-toggle]') ? !menu.classList.contains('open') : menu.classList.contains('open') && !!t.closest('#main-nav') && !t.closest('a');
      menu.classList.toggle('open', open); document.body.classList.toggle('nav-open', open); burger.setAttribute('aria-expanded', open);
      const sub = t.closest('.sub-toggle')?.parentElement;
      $$('.has-sub').forEach(li => { const on = li === sub ? !li.classList.contains('open') : false; li.classList.toggle('open', on); $('.sub-toggle', li).setAttribute('aria-expanded', on); });
    }
  });
  $$('.has-sub').forEach(li => {
    const set = on => { if (matchMedia('(min-width: 1201px) and (hover: hover)').matches) { li.classList.toggle('open', on); $('.sub-toggle', li).setAttribute('aria-expanded', on); } };
    li.addEventListener('pointerenter', () => set(true)); li.addEventListener('pointerleave', () => set(false));
    $('.sub-toggle', li).addEventListener('click', e => { if (matchMedia('(min-width: 1201px) and (hover: hover)').matches && e.detail) { e.stopPropagation(); set(true); } });
    li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) set(false); });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    $$('.has-sub.open').forEach(li => { li.classList.remove('open'); const b = $('.sub-toggle', li); b.setAttribute('aria-expanded', false); if (li.contains(document.activeElement)) b.focus(); });
    $('#main-nav')?.classList.remove('open'); document.body.classList.remove('nav-open'); $('[data-nav-toggle]')?.setAttribute('aria-expanded', false);
  });
  const top = $('[data-to-top]');
  if (top) { const f = () => { top.hidden = scrollY < 600; }; addEventListener('scroll', f, { passive: true }); f(); }

  /* ---------- Demo chat assistant ---------- */
  const chat = $('#chat');
  if (chat) {
    const log = $('.chat-log', chat), input = $('#chat-input'), opener = $('[data-chat-open]');
    let timer;
    const say = (html, me) => { const p = document.createElement('div'); p.className = `msg${me ? ' me' : ''}`; render(p, html); log.append(p); log.scrollTop = log.scrollHeight; return p; };
    const suggest = () => { const d = document.createElement('div'); d.className = 'suggest'; render(d, GVN.chat.suggestions.map((q, i) => `<button type="button" data-ask="${i}">${tx(q)}</button>`).join('')); log.append(d); log.scrollTop = log.scrollHeight; };
    const start = () => { if (!log.children.length) { say(tx(GVN.chat.welcome)); suggest(); } };
    const words = (q, k) => (/^[a-z]{1,4}$/.test(k) ? new RegExp(`\\b${k}`).test(q) : q.includes(k));
    function ask(q) {
      say(esc(q), true); $('.suggest', log)?.remove(); clearTimeout(timer);
      timer = setTimeout(() => {
        const a = GVN.chat.answers.find(x => x.keys.some(k => words(q.toLowerCase(), k)));
        say(tx(a ? a.text : GVN.chat.fallback) + (a?.link ? `<br><a href="${a.link[0]}">${tx(a.link[1])}</a>` : '')); suggest();
      }, 450);
    }
    const close = clear => { chat.hidden = true; document.body.classList.remove('chat-is-open'); if (clear) { clearTimeout(timer); log.innerHTML = ''; } opener.focus(); };
    opener.addEventListener('click', () => { chat.hidden = false; document.body.classList.add('chat-is-open'); track('chat_open'); start(); input.focus(); });
    $('[data-chat-min]').addEventListener('click', () => close(false));
    $('[data-chat-close]').addEventListener('click', () => close(true));
    chat.addEventListener('keydown', e => { if (e.key === 'Escape') close(false); });
    log.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) ask(GVN.chat.suggestions[b.dataset.ask]); });
    $('form', chat).addEventListener('submit', e => { e.preventDefault(); const q = input.value.trim(); if (q) { input.value = ''; ask(q); } });
  }

  icons(); syncTheme();
  /* Sections rendered above may have moved the target of a #link */
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
