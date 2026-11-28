// VJTech — servicios + menú con scroll suave y activo (ui-ux-pro-max: smooth scroll, sticky nav, keyboard nav)
// Seguridad: datos estáticos escapados, validación de formulario, envío POST HTTPS,
// sin PII en URL ni en storage, honeypot anti-spam. Estructura modular lista para
// futura lógica de correos / migración a Angular (ver window.VJTech al final).
'use strict';

const I18N = window.VJTECH_I18N;

/* ============ Splash de carga ============
   Cubre el primer render al abrir desde acceso directo en el móvil (PWA
   standalone) para que no se vea una pantalla en blanco. Se oculta al
   evento load; el CSS lo oculta solo a los 4s si el JS falla. */
(function initSplash() {
  const sp = document.getElementById('splash');
  if (!sp) return;
  const MIN_MS = 450;
  const start = Date.now();
  const roots = ['.skip-link', 'header', 'main', 'footer'].map(s => document.querySelector(s)).filter(Boolean);
  let hidden = false;
  document.body.setAttribute('aria-busy', 'true');
  roots.forEach(el => { el.inert = true; });
  function hide() {
    if (hidden) return;
    hidden = true;
    roots.forEach(el => { el.inert = false; });
    document.body.removeAttribute('aria-busy');
    sp.classList.add('hide');
    setTimeout(() => sp.remove(), 500);
  }
  function onReady() { setTimeout(hide, Math.max(0, MIN_MS - (Date.now() - start))); }
  if (document.readyState === 'complete') onReady();
  else addEventListener('load', onReady);
  setTimeout(hide, 4000);
})();

/* ============ Config (backend / correos) ============
   API_BASE: base HTTPS del backend de correos (endpoint de prueba).
   ENDPOINT: ruta de envío de solicitudes.
   TEST_MODE: evita enviar PII al endpoint de prueba hasta terminar el backend.
   Nunca pongas aquí API keys SMTP: el correo se envía desde el backend. */
const CONFIG = {
  API_BASE: 'https://test.vjtech.mx/api',
  ENDPOINT: '/solicitud',
  TEST_MODE: true,
  TIMEOUT_MS: 10000,
  MAX: { nombre: 100, correo: 254, descripcion: 2000 },
  /* Analytics GA4: pon tu ID (ej. 'G-XXXXXXX') para activar la medición. '' = desactivado. */
  ANALYTICS_ID: '',
};

/* Carga GA4 solo si hay ID (respeta Do Not Track del navegador) */
(function initAnalytics() {
  if (!CONFIG.ANALYTICS_ID) return;
  if (navigator.doNotTrack === '1') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(CONFIG.ANALYTICS_ID)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', CONFIG.ANALYTICS_ID);
})();

/* ============ Utilidades de seguridad ============ */
function escapeHTML(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
}

function clearTranslated(el) {
  if (!el) return;
  el.textContent = '';
  el.removeAttribute('data-i18n');
  el.removeAttribute('data-i18n-params');
}

function i18nAttrs(key, params) {
  const p = params && Object.keys(params).length
    ? ` data-i18n-params="${escapeHTML(JSON.stringify(params))}"`
    : '';
  return ` data-i18n="${key}"${p}`;
}

function serviceKey(i, field) {
  return `service.s${i + 1}.${field}`;
}
function serviceDisplay(i) {
  return I18N.t(serviceKey(i, 'title'));
}
function serviceLabel(value) {
  const idx = services.findIndex(s => s.t === value);
  return idx >= 0 ? serviceDisplay(idx) : (value || I18N.t('home.contact.unknown'));
}

/* ============ Datos (exportables a Angular) ============ */
const services = [
  { t: "Páginas web", c: "s1" },
  { t: "Landing pages", c: "s2" },
  { t: "One-page de presentación", c: "s3" },
  { t: "Apps móviles a medida", c: "s4" },
  { t: "Apps web para gestión", c: "s5" },
  { t: "Desarrollo web + APIs", c: "s6" },
  { t: "Invitaciones virtuales", c: "s7" },
];

document.getElementById('services').innerHTML = services.map((s, i) => {
  const title = serviceDisplay(i);
  const points = [0, 1, 2].map(n => `<li${i18nAttrs(serviceKey(i, `p${n}`))}>${escapeHTML(I18N.t(serviceKey(i, `p${n}`)))}</li>`).join('');
  return `
  <article class="svc" data-i="${i}"><div class="svc-top ${escapeHTML(s.c)}">${escapeHTML(title)}</div>
  <div class="pad"><span class="tag"${i18nAttrs(serviceKey(i, 'tag'))}>${escapeHTML(I18N.t(serviceKey(i, 'tag')))}</span><h3>${escapeHTML(title)}</h3><p${i18nAttrs(serviceKey(i, 'desc'))}>${escapeHTML(I18N.t(serviceKey(i, 'desc')))}</p>
  <ul>${points}</ul>
  <a href="#contacto" data-scroll data-service="${escapeHTML(s.t)}"${i18nAttrs('service.cta', { service: title })}>${escapeHTML(I18N.t('service.cta', { service: title }))}</a></div></article>`;
}).join('');

const projects = [
  { t: "Landing inmobiliaria", type: "web" },
  { t: "App citas barbería", type: "mobile" },
  { t: "ERP taller mecánico", type: "sistema" },
  { t: "Web restaurante + reservas", type: "web" },
  { t: "App delivery local", type: "mobile" },
  { t: "Dashboard ventas", type: "sistema" },
  { t: "Invitación boda digital", type: "web" },
  { t: "One-page de presentación personal", type: "web" },
];
const ALLOWED_FILTERS = new Set(['all', 'web', 'mobile', 'sistema']);
let filter = 'all';
function renderProjects() {
  const list = projects.filter(p => filter === 'all' || p.type === filter);
  document.getElementById('projects').innerHTML = list.map(p => {
    const i = projects.indexOf(p);
    return `
    <div class="proj"><span class="tag"${i18nAttrs(`project.type.${p.type}`)}>${escapeHTML(I18N.t(`project.type.${p.type}`))}</span>
    <h4${i18nAttrs(`project.t${i}`)}>${escapeHTML(I18N.t(`project.t${i}`))}</h4><p class="meta"${i18nAttrs(`project.m${i}`)}>${escapeHTML(I18N.t(`project.m${i}`))}</p>
    <a href="#contacto" data-scroll${i18nAttrs('project.cta')}>${escapeHTML(I18N.t('project.cta'))}</a></div>`;
  }).join('');
  I18N.set(document.getElementById('filterStatus'), 'home.projects.status', {
    count: list.length,
    filter: I18N.t(`home.projects.${filter}`),
  });
  bindScrollLinks();
}
renderProjects();
document.querySelectorAll('.chip').forEach(b => {
  b.addEventListener('click', () => {
    const f = b.dataset.f;
    if (!ALLOWED_FILTERS.has(f)) return;
    document.querySelectorAll('.chip').forEach(x => {
      x.classList.remove('active');
      x.setAttribute('aria-pressed', 'false');
    });
    b.classList.add('active');
    b.setAttribute('aria-pressed', 'true');
    filter = f; renderProjects();
  });
});

document.getElementById('steps').innerHTML = [0, 1, 2, 3].map(n => `
  <div class="step"><strong>0${n + 1}</strong><h3${i18nAttrs(`step.t${n}`)}>${escapeHTML(I18N.t(`step.t${n}`))}</h3><p class="muted small"${i18nAttrs(`step.d${n}`)}>${escapeHTML(I18N.t(`step.d${n}`))}</p></div>`).join('');

let activeService = -1;
function renderServiceList(restoreFocus = false) {
  const options = services.map((s, i) =>
    `<button type="button" class="${i === activeService ? 'active' : ''}" data-i="${i}" aria-pressed="${i === activeService ? 'true' : 'false'}"${i18nAttrs(serviceKey(i, 'title'))}>${escapeHTML(serviceDisplay(i))}</button>`).join('');
  document.getElementById('servicesList').innerHTML =
    `<h3${i18nAttrs('home.contact.quick')}>${escapeHTML(I18N.t('home.contact.quick'))}</h3>` +
    `<button type="button" class="${activeService === -1 ? 'active' : ''}" data-i="-1" aria-pressed="${activeService === -1 ? 'true' : 'false'}"${i18nAttrs('home.contact.unknown')}>${escapeHTML(I18N.t('home.contact.unknown'))}</button>` + options;
  document.querySelectorAll('#servicesList button').forEach(b => {
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.i);
      if (!Number.isInteger(idx) || idx < -1 || idx >= services.length) return;
      activeService = idx; renderServiceList(true); renderServiceDetail();
    });
  });
  if (restoreFocus) document.querySelector(`#servicesList button[data-i="${activeService}"]`)?.focus({ preventScroll: true });
}
function renderServiceDetail() {
  const s = activeService >= 0 ? services[activeService] : null;
  let detail;
  if (s) {
    const k = serviceKey(activeService, '');
    const base = k.slice(0, -1);
    const points = [0, 1, 2].map(n => `<li${i18nAttrs(`${base}.p${n}`)}>${escapeHTML(I18N.t(`${base}.p${n}`))}</li>`).join('');
    const examples = activeService === 0
      ? `<p class="muted small"><span${i18nAttrs('home.contact.examples')}>${escapeHTML(I18N.t('home.contact.examples'))}</span> ${[0, 1, 2, 3].map(n => `<span${i18nAttrs(`${base}.ex${n}`)}>${escapeHTML(I18N.t(`${base}.ex${n}`))}</span>`).join(' · ')}</p>`
      : '';
    detail = `<span class="tag"${i18nAttrs(`${base}.tag`)}>${escapeHTML(I18N.t(`${base}.tag`))}</span><h3${i18nAttrs(`${base}.title`)}>${escapeHTML(serviceDisplay(activeService))}</h3><p class="muted"${i18nAttrs(`${base}.desc`)}>${escapeHTML(I18N.t(`${base}.desc`))}</p><ul>${points}</ul>${examples}`;
  } else {
    detail = `<span class="tag"${i18nAttrs('home.contact.detailTag')}>${escapeHTML(I18N.t('home.contact.detailTag'))}</span><h3${i18nAttrs('home.contact.detailTitle')}>${escapeHTML(I18N.t('home.contact.detailTitle'))}</h3><p class="muted"${i18nAttrs('home.contact.detailBody')}>${escapeHTML(I18N.t('home.contact.detailBody'))}</p>`;
  }
  document.getElementById('serviceDetail').innerHTML = detail;
  document.getElementById('fService').innerHTML =
    `<option value=""${i18nAttrs('home.contact.unknown')}>${escapeHTML(I18N.t('home.contact.unknown'))}</option>` +
    services.map((x, i) => `<option value="${escapeHTML(x.t)}"${i18nAttrs(serviceKey(i, 'title'))}${s && x.t === s.t ? ' selected' : ''}>${escapeHTML(serviceDisplay(i))}</option>`).join('');
}
renderServiceList(); renderServiceDetail();

/* ============ Envío seguro (backend de correos) ============
   - POST JSON por HTTPS (nunca GET con PII en URL).
   - Timeout + validación + honeypot. */
async function sendQuote(payload) {
  if (CONFIG.TEST_MODE) {
    await new Promise(r => setTimeout(r, 600));
    return { ok: true, pending: true };
  }
  if (!CONFIG.API_BASE) {
    throw new Error('Falta configurar el endpoint de envío');
  }
  if (!/^https:\/\//i.test(CONFIG.API_BASE)) {
    throw new Error('API_BASE debe ser HTTPS');
  }
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), CONFIG.TIMEOUT_MS);
  try {
    const res = await fetch(`${CONFIG.API_BASE}${CONFIG.ENDPOINT}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { ok: true };
  } finally {
    clearTimeout(t);
  }
}

let currentErrors = null;
function renderErrorSummary(el, errors) {
  if (!el) return;
  if (!errors || !errors.size) {
    el.innerHTML = '';
    el.removeAttribute('data-i18n');
    el.removeAttribute('data-i18n-params');
    return;
  }
  el.innerHTML = I18N.t('home.contact.errSummary') + [...errors.entries()]
    .map(([id]) => `<a href="#${id}">${escapeHTML(I18N.t(`form.errLabel.${id}`) === `form.errLabel.${id}` ? id : I18N.t(`form.errLabel.${id}`))}</a>`)
    .join(' · ');
}
document.addEventListener('vjtech:langchange', () => {
  if (currentErrors && currentErrors.size) renderErrorSummary(document.getElementById('quoteError'), currentErrors);
});

document.getElementById('quoteForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('quoteMsg');
  const errorEl = document.getElementById('quoteError');
  const waLink = document.getElementById('quoteWhatsApp');
  const btn = form.querySelector('button[type="submit"]');
  const fields = ['fName', 'fMail', 'fService', 'fMsg'].map(id => document.getElementById(id));
  const errors = new Map();
  currentErrors = errors;

  function clearFieldError(el) {
    errors.delete(el.id);
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-describedby');
    clearTranslated(document.getElementById(`${el.id}Error`));
    renderErrorSummary(errorEl, errors);
  }
  function invalid(el, key) {
    errors.set(el.id, key);
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', `${el.id}Error quoteError`);
    const fieldError = document.getElementById(`${el.id}Error`);
    I18N.set(fieldError, key);
    renderErrorSummary(errorEl, errors);
  }
  function resetMsg() {
    if (msg.getAttribute('data-i18n') && msg.getAttribute('data-i18n') !== 'home.contact.defaultMsg') {
      I18N.set(msg, 'home.contact.defaultMsg');
    }
  }
  fields.forEach(el => {
    el.addEventListener('input', () => { clearFieldError(el); resetMsg(); });
    el.addEventListener('change', () => { clearFieldError(el); resetMsg(); });
  });

  const n = fields[0].value.trim().slice(0, CONFIG.MAX.nombre);
  const m = fields[1].value.trim().slice(0, CONFIG.MAX.correo);
  const sv = fields[2].value;
  const d = fields[3].value.trim().slice(0, CONFIG.MAX.descripcion);
  const w = document.getElementById('fWa').value.trim().slice(0, 20);
  const svCanonical = sv || 'Aún no lo sé / recomiéndame';
  const svLabel = serviceLabel(sv);
  const hp = document.getElementById('fWeb') ? document.getElementById('fWeb').value : '';

  if (hp) return;
  if (n.length < 2) invalid(fields[0], 'form.errName');
  if (!isEmail(m)) invalid(fields[1], 'form.errEmail');
  if (sv && !services.some(s => s.t === sv)) invalid(fields[2], 'form.errService');
  if (!sv && d.length < 20) invalid(fields[3], 'form.errDescNoService');
  else if (sv && d.length < 10) invalid(fields[3], 'form.errDescService');
  if (errors.size) { errorEl.focus(); return; }

  const waText = I18N.t('wa.body', {
    hello: I18N.t('wa.hello'),
    name: n,
    email: m,
    wa: w || I18N.t('wa.notProvided'),
    type: svLabel,
    desc: d,
  });
  waLink.href = `https://wa.me/523521007318?text=${encodeURIComponent(waText)}`;
  btn.disabled = true;
  form.setAttribute('aria-busy', 'true');
  btn.setAttribute('aria-busy', 'true');
  waLink.hidden = true;
  I18N.set(btn, 'form.sendingBtn');
  I18N.set(msg, 'form.sendingMsg');

  try {
    const res = await sendQuote({ nombre: n, correo: m, whatsapp: w, tipo: svCanonical, descripcion: d });
    try {
      sessionStorage.setItem('vjtech-quote', JSON.stringify({ sv: svCanonical, at: Date.now() }));
    } catch (_) {}
    if (res.pending) {
      waLink.hidden = false;
      I18N.set(msg, 'form.pending', { name: n });
    } else {
      I18N.set(msg, 'form.success', { name: n, type: svLabel });
    }
    form.reset();
    fields.forEach(clearFieldError);
    currentErrors = null;
    activeService = -1;
    renderServiceList(); renderServiceDetail();
  } catch (err) {
    waLink.hidden = false;
    I18N.set(msg, 'form.failure');
  } finally {
    btn.disabled = false;
    I18N.set(btn, 'home.contact.submit');
    form.removeAttribute('aria-busy');
    btn.removeAttribute('aria-busy');
  }
});

document.getElementById('faq').innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => `
  <details><summary><strong${i18nAttrs(`faq.q${n}`)}>${escapeHTML(I18N.t(`faq.q${n}`))}</strong></summary><p class="muted"${i18nAttrs(`faq.a${n}`)}>${escapeHTML(I18N.t(`faq.a${n}`))}</p></details>`).join('');

document.querySelectorAll('[data-plan]').forEach(b => {
  b.addEventListener('click', () => {
    const plan = b.dataset.plan;
    const serviceByPlan = {
      Landing: 'Landing pages',
      'Negocio Web': 'Páginas web',
      'A medida': 'Apps web para gestión',
    };
    const prefixKeys = {
      Landing: 'planPrefix.Landing',
      'Negocio Web': 'planPrefix.Negocio Web',
      'A medida': 'planPrefix.A medida',
    };
    const idx = services.findIndex(s => s.t === serviceByPlan[plan]);
    if (idx >= 0) { activeService = idx; renderServiceList(); renderServiceDetail(); }
    const fMsg = document.getElementById('fMsg');
    const prefix = I18N.t(prefixKeys[plan] || 'planPrefix.fallback', { plan });
    if (!fMsg.value.includes(prefix)) fMsg.value = fMsg.value ? `${prefix}\n${fMsg.value}` : prefix;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('contacto').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    I18N.set(document.getElementById('quoteMsg'), 'form.planSelected', { plan });
    document.getElementById('fName').focus({ preventScroll: true });
  });
});

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
function setMenu(open, restoreFocus = true) {
  mobileMenu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  menuBtn.setAttribute('aria-label', I18N.t(open ? 'common.nav.close' : 'common.nav.open'));
  if (!open && restoreFocus) menuBtn.focus({ preventScroll: true });
}
document.addEventListener('vjtech:langchange', () => {
  menuBtn.setAttribute('aria-label', I18N.t(mobileMenu.classList.contains('open') ? 'common.nav.close' : 'common.nav.open'));
});
menuBtn.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) setMenu(false);
});
document.addEventListener('click', e => {
  if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
});
matchMedia('(min-width:901px)').addEventListener('change', e => {
  if (e.matches) setMenu(false, false);
});

function bindScrollLinks() {
  document.querySelectorAll('[data-scroll]').forEach(a => {
    if (a.dataset.bound) return; a.dataset.bound = "1";
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || !id.startsWith('#')) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      a.classList.remove('click-flash'); void a.offsetWidth; a.classList.add('click-flash');
      setActive(id);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (location.hash !== id) history.pushState(null, '', id);
      setMenu(false, false);
      el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
      if (a.dataset.service) {
        const idx = services.findIndex(s => s.t === a.dataset.service);
        if (idx >= 0) { activeService = idx; renderServiceList(true); renderServiceDetail(); }
      }
    });
  });
}
function setActive(id) {
  document.querySelectorAll('.links a, .mobile a').forEach(x => {
    const active = x.getAttribute('href') === id;
    x.classList.toggle('active', active);
    if (active) x.setAttribute('aria-current', 'location');
    else x.removeAttribute('aria-current');
  });
}
const secs = document.querySelectorAll('#inicio, #servicios, #proyectos, #casos, #proceso, #planes, #contacto');
const io = new IntersectionObserver(es => {
  es.forEach(en => { if (en.isIntersecting) setActive('#' + en.target.id); });
}, { rootMargin: '-40% 0px -55% 0px' });
secs.forEach(s => io.observe(s));

bindScrollLinks();

/* ============ Casos de éxito (para migrar a Angular: exportar `casos`) ============ */
const casos = [
  { id: "blackcross", name: "BlackCross", logo: "imgs/logos/BlackCross.png", key: "case.c0" },
  { id: "iroda", name: "IRoda", logo: "imgs/logos/iroda.png", key: "case.c1" },
  { id: "lua-studio", name: "LUA Studio", logo: "imgs/logos/LUA.png", key: "case.c2" },
  { id: "documental", name: "Familias Unidas", logo: "imgs/logos/FU.png", key: "case.c3" },
];
/* Para poner un logo: agrega `logo: "imgs/logos/nombre.png"` al caso;
   el slot muestra "ESPACIO PARA LOGO" mientras no tenga. */
document.getElementById('casosGrid').innerHTML = casos.map(c => {
  const points = [0, 1, 2].map(n => `<li${i18nAttrs(`${c.key}.p${n}`)}>${escapeHTML(I18N.t(`${c.key}.p${n}`))}</li>`).join('');
  return `
  <article class="case">
    <div class="case-logo" data-logo="${escapeHTML(c.id)}">${c.logo ? `<img src="${escapeHTML(c.logo)}" alt="${escapeHTML(c.name)}" loading="lazy" />` : `<span${i18nAttrs('case.logoEmpty')}>${escapeHTML(I18N.t('case.logoEmpty'))}</span>`}</div>
    <div class="pad"><span class="tag"${i18nAttrs(`${c.key}.tag`)}>${escapeHTML(I18N.t(`${c.key}.tag`))}</span><h3>${escapeHTML(c.name)}</h3><p${i18nAttrs(`${c.key}.desc`)}>${escapeHTML(I18N.t(`${c.key}.desc`))}</p>
    <ul>${points}</ul>
    <a href="#contacto" data-scroll${i18nAttrs('project.cta')}>${escapeHTML(I18N.t('project.cta'))}</a></div>
  </article>`;
}).join('');
bindScrollLinks();

/* Frontera para futuro: expone datos y envío sin acoplar al DOM,
   para reutilizar desde un backend de correos o componentes Angular. */
window.VJTech = { CONFIG, services, projects, casos, sendQuote, escapeHTML, isEmail, I18N };
