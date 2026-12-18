/* Shared by all six pages. Edit _shared/site.js, then run ./build.sh. */
const SITE_URL  = 'https://www.sangamuniquecollection.com';  // change once the domain is bought
const WA_NUMBER = '919839134898';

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

/* phone menu behind the three-line button */
(function(){
  const btn = document.querySelector('.burger'), bar = document.querySelector('.topbar');
  if(!btn || !bar) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const menu = document.createElement('nav');
  menu.className = 'menu';
  menu.setAttribute('aria-label', 'Menu');
  menu.innerHTML = [['index.html','Home'], ['shop.html','Shop'], ['wholesale.html','Wholesale'],
                    ['about.html','About & contact'], ['size-guide.html','Size guide'],
                    ['shop.html?saved=1','Saved styles']]
    .map(([href, name]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  bar.appendChild(menu);

  const isOpen = () => menu.classList.contains('open');
  const set = open => {
    menu.style.setProperty('--ox', btn.offsetLeft + btn.offsetWidth / 2 - menu.offsetLeft + 'px');
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => set(!isOpen()));
  menu.addEventListener('click', e => { if(e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if(isOpen() && !bar.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && isOpen()){ set(false); btn.focus(); } });
})();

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
    const check = () => el.setCustomValidity(fieldProblem(kind, el.value));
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
  document.querySelectorAll('.shell, .fabs').forEach(x => { x.inert = open; });
  if(open){
    el.querySelector('button').focus({preventScroll:true});
  } else el.returnTo?.focus({preventScroll:true});
}
