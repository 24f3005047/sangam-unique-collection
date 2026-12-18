/* Shared by every page. Edit _shared/site.js, then run ./build.sh. */
const SITE_URL  = 'https://www.sangamuniquecollection.com';  // change once the domain is bought
const WA_NUMBER = '919839134898';

const $ = (sel, root = document) => root.querySelector(sel);
const pieces = n => `${n} ${n === 1 ? 'piece' : 'pieces'}`;
const styles = n => `${n} ${n === 1 ? 'style' : 'styles'}`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const icon = (path, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
const CLOSE = icon('<path d="M6 6l12 12M18 6L6 18"/>');
const WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.7A13 13 0 1016 3zm0 2.4A10.6 10.6 0 1110.5 25l-.5-.3-3.9 1 1-3.8-.3-.5A10.6 10.6 0 0116 5.4zm-4.6 5c-.2 0-.6.1-.9.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 5 4.3 2.4 1 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3l-.6-.4-1.9-.9c-.3-.1-.5-.2-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8.6 8.6 0 01-2.5-1.6 9.6 9.6 0 01-1.8-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.6v-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4h-.2z"/></svg>';

/* things remembered on this device only */
const store = {
  get(key, empty){ try { return JSON.parse(localStorage.getItem(key)) ?? empty; } catch(e){ return empty; } },
  set(key, value){ try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){} }
};

function waSend(msg){
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  buttonProgress();
}

/* Full web address of a page on this site. Uses wherever the site is being
   served from; a double-clicked file has no web address, so it falls back. */
function siteUrl(path){
  return /^https?:$/.test(location.protocol) ? new URL(path, location.href).href : SITE_URL + '/' + path;
}

function shareLink(url, title){
  if(navigator.share){ navigator.share({title, url}).catch(() => {}); return; }
  const byHand = () => window.prompt('Copy this link', url);
  if(navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied'), byHand);
  else byHand();
}

/* short message at the bottom, with an optional button such as Undo */
let toastTimer;
const toastEl = $('#toast');
function toast(msg, action, run){
  const t = toastEl;
  ($('dialog[open]') || document.body).append(t);          // stays visible above an open box
  t.textContent = msg;
  if(action){
    const b = document.createElement('button');
    b.className = 'link'; b.style.marginLeft = '14px'; b.textContent = action;
    b.onclick = () => { t.classList.remove('show'); run(); };
    t.append(b);
  }
  void t.offsetWidth; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), action ? 5000 : 2600);
}

/* a pop-up box: made once, closed by its X, the Escape key or a tap outside */
function popup(id, cls, label){
  let box = document.getElementById(id);
  if(box) return box;
  box = document.createElement('dialog');
  box.id = id; box.className = cls;
  box.setAttribute('aria-label', label);
  box.addEventListener('click', e => { if(e.target === box || e.target.closest('.x')) box.close(); });
  box.addEventListener('close', () => document.body.append(toastEl));
  document.body.append(box);
  return box;
}

/* ---------- Header, phone menu and phone tab bar ---------- */
(function(){
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-left a, .dock a').forEach(a => {
    if(a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });
  /* Enquire goes to the form on this page when there is one */
  const form = $('form.form'), cta = $('.nav-cta');
  if(form && cta) cta.href = '#' + form.id;

  const btn = $('.burger'), bar = $('.topbar');
  if(!btn) return;
  const menu = document.createElement('nav');
  menu.className = 'menu';
  menu.setAttribute('aria-label', 'Menu');
  menu.innerHTML = [['index.html','Home'], ['shop.html','Shop'], ['wholesale.html','Wholesale'], ['catalogue.html','Catalogue'],
                    ['size-guide.html','Size guide'], ['about.html','About and contact'], ['shop.html?saved=1','Saved styles']]
    .map(([href, name]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${name}</a>`).join('')
    + `<hr><a href="tel:+${WA_NUMBER}">Call us</a>
       <a href="${esc($('.fab.map').href)}" target="_blank" rel="noopener">Directions to the shop</a>
       <button type="button" id="install" hidden>Add to your home screen</button>`;
  bar.append(menu);

  const isOpen = () => menu.classList.contains('open');
  const set = open => {
    menu.style.setProperty('--ox', btn.offsetLeft + btn.offsetWidth / 2 - menu.offsetLeft + 'px');
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => set(!isOpen()));
  menu.addEventListener('click', e => { if(e.target.closest('a, button')) set(false); });
  document.addEventListener('click', e => { if(isOpen() && !bar.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && isOpen()){ set(false); btn.focus(); } });

  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    const b = $('#install');
    b.hidden = false;
    b.onclick = () => { e.prompt(); b.hidden = true; };
  });
})();

/* pages opened once keep working on a weak connection */
if('serviceWorker' in navigator && location.protocol === 'https:')
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

/* fetch the next page as soon as a finger or pointer lands on its link */
(function(){
  if(!/^https?:$/.test(location.protocol) || navigator.connection?.saveData) return;
  const seen = new Set();
  const warm = e => {
    const a = e.target.closest?.('a[href]');
    if(!a || a.origin !== location.origin || a.pathname === location.pathname || seen.has(a.pathname)) return;
    seen.add(a.pathname);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = a.href;
    document.head.appendChild(link);
  };
  document.addEventListener('pointerover', warm, {passive:true});
  document.addEventListener('touchstart', warm, {passive:true});
})();

/* ---------- Product card, the same everywhere ---------- */
const inStock = p => p.sizes.some(s => s.stock);
function cardHTML(p){
  const src = U(p.img, 600), out = !inStock(p);
  return `<article class="card" data-slug="${p.slug}">
    <div class="thumb">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
      ${out ? '<div class="oos">Out of stock</div>' : ''}
      <a href="product.html?p=${p.slug}" aria-label="${p.n}" tabindex="-1"></a>
      ${heartHTML(p.slug, p.n)}
      <img class="${photoClass(src)}" width="600" height="750" loading="lazy" decoding="async" alt="${p.n}" src="${src}" onerror="this.remove()">
    </div>
    <div class="card-body">
      <h3><a href="product.html?p=${p.slug}">${p.n}</a></h3>
      <p class="fabric">${p.f}</p>
      <div class="meta"><span class="dots" role="img" aria-label="${p.colors.map(c => c.name).join(', ')}">${p.colors.map(c => `<span style="background:${c.hex}"></span>`).join('')}</span>
        <span class="from">Bulk from ${p.moq}</span></div>
      <button class="btn ghost add" type="button" data-ask="${p.slug}">Ask the rate</button>
    </div>
  </article>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-ask]');
  if(b) openEnquiry(b.dataset.ask);
});

/* ---------- Questions that open and close, one at a time ---------- */
const faqHTML = list => list.map(([q, a]) => `<div class="item"><button type="button" aria-expanded="false"><span>${q}</span><i>+</i></button><div class="body"><div>${a}</div></div></div>`).join('');
document.addEventListener('click', e => {
  const b = e.target.closest?.('.acc .item > button'); if(!b) return;
  const open = !b.parentElement.classList.contains('open');
  b.closest('.acc').querySelectorAll('.item').forEach(x => {
    const on = open && x === b.parentElement;
    x.classList.toggle('open', on);
    x.firstElementChild.setAttribute('aria-expanded', on);
  });
});

/* the last few styles opened on this device */
const recent = {
  list: () => store.get('suc-seen', []).map(bySlug).filter(Boolean),
  add(slug){ store.set('suc-seen', [slug, ...store.get('suc-seen', []).filter(s => s !== slug)].slice(0, 9)); }
};

/* The photo tapped on a list grows into the photo on the product page, and
   shrinks back on the way out. Browsers without this simply change page. */
(function(){
  const slugIn = url => { try { const u = new URL(url); return /product\.html$/.test(u.pathname) && u.searchParams.get('p'); } catch(e){ return null; } };
  const mark = (e, url) => {
    if(!e.viewTransition || $('#shots')) return;           // the product page marks its own photo
    const slug = slugIn(url);
    const img = slug && [...document.querySelectorAll(`.card[data-slug="${slug}"] .thumb img`)]
      .find(i => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    if(!img) return;
    img.style.viewTransitionName = 'photo';
    e.viewTransition.finished.finally(() => { img.style.viewTransitionName = ''; });
  };
  addEventListener('pageswap',   e => mark(e, e.activation?.entry?.url));
  addEventListener('pagereveal', e => mark(e, window.navigation?.activation?.from?.url));
})();

/* Enquiry form checks. A message here stops the form from being sent; an empty
   string lets it through (empty required fields are left to the browser). */
function fieldProblem(kind, raw){
  const v = raw.trim();
  if(!raw) return '';
  if(kind === 'name' || kind === 'address-level2'){
    const what = kind === 'name' ? 'your name' : 'your city';
    const letters = v.match(/\p{L}/gu) || [];
    const ok = /^\p{L}[\p{L}\p{M} .'-]{1,49}$/u.test(v)
      && letters.length >= 2 && new Set(letters.map(c => c.toLowerCase())).size > 1;
    return ok ? '' : `Please enter ${what} using letters only.`;
  }
  if(kind === 'tel'){
    const digits = v.replace(/[\s\-()]/g, '').replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, '');
    const ok = /^[6-9]\d{9}$/.test(digits) && !/^(\d)\1{9}$/.test(digits);
    return ok ? '' : 'Please enter a real 10-digit mobile number, starting with 6, 7, 8 or 9.';
  }
  if(kind === 'gstin'){
    return /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/i.test(v) ? '' : 'A GSTIN has 15 characters, like 09ABCDE1234F1Z5. Or leave it empty.';
  }
  if(kind === 'organization'){
    return (v.match(/\p{L}/gu) || []).length >= 2 ? '' : 'Please enter the shop name in words, or leave it empty.';
  }
  if(kind === 'email'){
    return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? '' : 'Please enter a full email address, or leave it empty.';
  }
  if(kind === 'message'){
    const letters = (v.match(/\p{L}/gu) || []).map(c => c.toLowerCase());
    return new Set(letters).size >= 3 ? '' : 'Please write your message in words.';
  }
  return '';
}
(function(){
  const fields = document.querySelectorAll('form input[autocomplete="name"], form input[autocomplete="organization"], form input[autocomplete="tel"], form input[autocomplete="email"], form input[autocomplete="address-level2"], form textarea, #eGst');
  fields.forEach(el => {
    const kind = el.id === 'eGst' ? 'gstin' : el.tagName === 'TEXTAREA' ? 'message' : el.getAttribute('autocomplete');
    const check = () => el.setCustomValidity(tr(fieldProblem(kind, el.value)));
    el.addEventListener('input', check);
    el.addEventListener('change', check);
    check();
  });
  /* the "opening WhatsApp" note belongs to what was sent, not to later edits */
  document.querySelectorAll('form .ok').forEach(ok =>
    ok.closest('form').addEventListener('input', () => ok.classList.remove('show')));
})();

/* Pop-up panels. While one is closed it is inert, so the keyboard and screen
   readers skip it; while one is open, everything behind it is. */
function setPanel(id, open){
  const el = document.getElementById(id);
  if(open === el.classList.contains('show')) return;
  el.classList.toggle('show', open);
  el.inert = !open;
  if(open) el.returnTo = document.activeElement;
  document.querySelectorAll('.shell, .fabs, .dock').forEach(x => { x.inert = open; });
  if(open){
    el.querySelector('button').focus({preventScroll:true});
  } else el.returnTo?.focus({preventScroll:true});
}
