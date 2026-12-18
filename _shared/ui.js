/* Small interactions shared by all pages. Edit _shared/ui.js, then run ./build.sh.
   Each one is decoration on something that works without it, and the ones that
   move on their own stay still for visitors who ask for reduced motion. */
const calm  = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Theme switch ---------- */
(function(){
  const btn = document.querySelector('.theme'), root = document.documentElement;
  if(!btn) return;
  const show = () => btn.setAttribute('aria-checked', root.dataset.theme === 'dark');
  const change = theme => {
    root.classList.add('swap');                           // the page changes at once, only the knob moves
    root.dataset.theme = theme;
    show();
    setTimeout(() => root.classList.remove('swap'), 60);
  };
  show();
  btn.addEventListener('click', () => {
    change(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('suc-theme', root.dataset.theme); } catch(e){}
    btn.classList.remove('go'); void btn.offsetWidth; btn.classList.add('go');
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    try { if(localStorage.getItem('suc-theme')) return; } catch(err){}
    change(e.matches ? 'dark' : 'light');
  });
})();

/* ---------- Magnetic Enquire button (mouse only, a finger cannot hover) ---------- */
(function(){
  const btn = document.querySelector('.nav-cta');
  if(!btn || !mouse || calm) return;
  const REACH = 70;
  let dx = 0, dy = 0;
  const move = (x, y) => {
    dx = x; dy = y;
    btn.style.setProperty('--mx', x + 'px');
    btn.style.setProperty('--my', y + 'px');
    btn.classList.toggle('pulled', !!(x || y));
  };
  document.addEventListener('pointermove', e => {
    const r = btn.parentElement.getBoundingClientRect();
    if(e.clientY > r.bottom + REACH){ if(dx || dy) move(0, 0); return; }
    const cx = r.left + btn.offsetLeft - btn.parentElement.offsetLeft + btn.offsetWidth / 2;
    const cy = r.top + r.height / 2;
    const x = e.clientX - cx, y = e.clientY - cy;
    const near = Math.abs(x) < btn.offsetWidth / 2 + REACH && Math.abs(y) < btn.offsetHeight / 2 + REACH;
    if(near) move(Math.max(-14, Math.min(14, x * .28)), Math.max(-10, Math.min(10, y * .32)));
    else if(dx || dy) move(0, 0);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', () => move(0, 0));
})();

/* ---------- Button to progress, while WhatsApp opens ---------- */
let pressed = null;
document.addEventListener('click', e => { pressed = e.target.closest('button'); }, true);
function buttonProgress(){
  const btn = pressed;
  if(!btn || !btn.matches('.eq-send, .hold, .pin-row button') || btn.querySelector('.ring')) return;
  btn.style.setProperty('--r', btn.offsetHeight / 2 + 'px');
  btn.style.setProperty('--pc', getComputedStyle(btn).color);
  btn.insertAdjacentHTML('beforeend', '<svg class="ring" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10"/><circle cx="13" cy="13" r="10"/></svg>');
  btn.classList.add('morph');
  requestAnimationFrame(() => requestAnimationFrame(() => btn.classList.add('prog')));
  setTimeout(() => {
    btn.querySelector('.ring')?.remove();
    btn.classList.remove('prog');
    setTimeout(() => btn.classList.remove('morph'), 450);
  }, 1500);
}

/* ---------- Hold to send ----------
   Press, wait for the bar to fill, let go. It sends on letting go because phones
   only allow a new window at that moment. A quick tap asks for a second tap, so
   nobody who cannot hold is stuck. On a keyboard, Enter on the button sends. */
function holdToSend(btn){
  const form = btn.form, text = btn.querySelector('.hold-t'), idle = text.textContent;
  const HOLD = 800;
  let timer = 0, undo = 0, ready = false;
  let skipClick = false;                                  // this press was already dealt with
  let asked = 0;                                          // when a quick tap last asked for a second one

  const label = (t, back) => {
    text.textContent = t;
    clearTimeout(undo);
    if(back) undo = setTimeout(() => { text.textContent = idle; }, back);
  };
  const refuse = () => {
    btn.classList.remove('nope'); void btn.offsetWidth; btn.classList.add('nope');
    form.reportValidity();
  };
  const send = () => {
    asked = 0; pressed = btn;
    label(idle);
    form.requestSubmit();
  };
  const stop = () => {
    clearTimeout(timer); ready = false;
    btn.classList.remove('holding', 'ready');
  };

  btn.addEventListener('pointerdown', e => {
    skipClick = false;
    if(e.button || btn.classList.contains('prog')) return;
    if(!form.checkValidity()){
      timer = setTimeout(() => { skipClick = true; refuse(); }, 350);
      return;
    }
    btn.classList.add('holding');
    label('Keep holding…');
    timer = setTimeout(() => {
      ready = true;
      btn.classList.add('ready');
      label('Let go to send');
      navigator.vibrate?.(15);
    }, HOLD);
  });
  btn.addEventListener('pointerup', e => {
    const go = ready && btn.contains(document.elementFromPoint(e.clientX, e.clientY));
    const held = btn.classList.contains('holding');
    stop();
    if(go){ skipClick = true; send(); }
    else if(held) label(idle);
  });
  const cancel = () => { if(btn.classList.contains('holding')) label(idle); stop(); };
  btn.addEventListener('pointercancel', cancel);
  btn.addEventListener('pointerleave', cancel);
  btn.addEventListener('contextmenu', e => e.preventDefault());
  btn.addEventListener('keydown', e => { if(e.repeat) e.preventDefault(); });

  btn.addEventListener('click', e => {
    e.preventDefault();
    if(skipClick){ skipClick = false; return; }
    if(btn.classList.contains('prog')) return;
    if(!form.checkValidity()){ refuse(); return; }
    if(!e.detail){                                        // came from the keyboard
      if(document.activeElement === btn){ send(); return; }
      btn.focus();                                        // Enter was pressed inside a field
      if(mouse) label('Press Enter again to send', 5000);
      return;
    }
    if(Date.now() - asked < 5000){ send(); return; }
    asked = Date.now();
    label('Hold, or tap again to send', 5000);
  });
}

/* ---------- Selected pill glides between tabs ---------- */
function glide(root){
  if(!root || root.querySelector(':scope > .glide')) return;
  const pill = document.createElement('i');
  pill.className = 'glide';
  pill.setAttribute('aria-hidden', 'true');
  root.classList.add('gl');
  root.append(pill);                                      // last, so button positions stay the same
  const place = () => {
    const all = root.querySelectorAll(':scope > button.on'), on = all[0];
    root.classList.toggle('many', all.length > 1);
    pill.style.opacity = on ? 1 : 0;
    if(!on) return;
    pill.style.width = on.offsetWidth + 'px';
    pill.style.height = on.offsetHeight + 'px';
    pill.style.transform = `translate(${on.offsetLeft}px,${on.offsetTop}px)`;
    if(!pill.classList.contains('set')){ void pill.offsetWidth; pill.classList.add('set'); }
  };
  place();
  new MutationObserver(list => {
    if(list.some(m => m.target !== pill && m.target !== root || m.type === 'childList')) place();
  }).observe(root, {subtree:true, childList:true, attributes:true, attributeFilter:['class']});
  new ResizeObserver(place).observe(root);
  document.fonts?.ready.then(place);
}

/* ---------- Photos: placeholder hands over to the picture ---------- */
const shownPhotos = new Set();
/* class for a photo already seen on this page, so redrawing a list does not fade it in again */
const photoClass = src => shownPhotos.has(src) ? 'in' : '';
function photoIn(img){ shownPhotos.add(img.getAttribute('src')); img.classList.add('in'); }
document.addEventListener('load',  e => { if(e.target.tagName === 'IMG') photoIn(e.target); }, true);
document.addEventListener('error', e => { if(e.target.tagName === 'IMG') e.target.classList.add('in'); }, true);

/* ---------- Cards tilt with speed: the mouse on a computer, the scroll on a phone ---------- */
(function(){
  if(calm) return;
  const live = new Map();                                 // card -> {x, y, tx, ty}
  const limit = (v, max) => Math.max(-max, Math.min(max, v));
  let running = false;

  function frame(){
    live.forEach((s, card) => {
      s.tx *= .86; s.ty *= .86;
      s.x += (s.tx - s.x) * .2; s.y += (s.ty - s.y) * .2;
      if(!card.isConnected || Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.tx) + Math.abs(s.ty) < .05){
        card.classList.remove('tilt'); card.style.transform = '';
        live.delete(card);
        return;
      }
      card.style.transform = `perspective(800px) ${mouse ? 'translateY(-5px) ' : ''}rotateX(${s.x.toFixed(2)}deg) rotateY(${s.y.toFixed(2)}deg)`;
    });
    running = live.size > 0;
    if(running) requestAnimationFrame(frame);
  }
  function push(card, x, y, max){
    const s = live.get(card) || {x:0, y:0, tx:0, ty:0};
    s.tx = limit(s.tx + x, max); s.ty = limit(s.ty + y, max);
    live.set(card, s);
    card.classList.add('tilt');
    if(!running){ running = true; requestAnimationFrame(frame); }
  }

  if(mouse){
    let last = null;
    document.addEventListener('pointermove', e => {
      const card = e.target.closest?.('.card');
      if(card && last && last.card === card){
        const dt = Math.max(8, e.timeStamp - last.t);
        push(card, -(e.clientY - last.y) / dt * 3.2, (e.clientX - last.x) / dt * 3.2, 11);
      }
      last = card && {card, x:e.clientX, y:e.clientY, t:e.timeStamp};
    }, {passive:true});
    return;
  }

  const visible = new Set();
  const seen = new IntersectionObserver(list => list.forEach(i =>
    i.isIntersecting ? visible.add(i.target) : visible.delete(i.target)));
  const watch = () => { visible.clear(); seen.disconnect(); document.querySelectorAll('.card').forEach(c => seen.observe(c)); };
  addEventListener('DOMContentLoaded', () => {
    watch();
    document.querySelectorAll('#grid, #related').forEach(g => new MutationObserver(watch).observe(g, {childList:true}));
  });
  let y = scrollY, t = 0;
  addEventListener('scroll', e => {
    const dt = e.timeStamp - t, dy = scrollY - y;
    y = scrollY; t = e.timeStamp;
    if(dt > 120 || dt <= 0) return;
    visible.forEach(card => push(card, -dy / Math.max(8, dt) * 1.1, 0, 7));
  }, {passive:true});
})();

/* ---------- Saved styles, kept on this device only ---------- */
const saved = {
  list: (() => { try { const v = JSON.parse(localStorage.getItem('suc-saved')); return new Set(Array.isArray(v) ? v : []); } catch(e){ return new Set(); } })(),
  has(slug){ return this.list.has(slug); },
  toggle(slug){
    this.list.has(slug) ? this.list.delete(slug) : this.list.add(slug);
    try { localStorage.setItem('suc-saved', JSON.stringify([...this.list])); } catch(e){}
    document.dispatchEvent(new CustomEvent('savedchange'));
    return this.list.has(slug);
  }
};
function heartHTML(slug, name){
  return `<button class="heart" type="button" data-heart="${slug}" aria-pressed="${saved.has(slug)}" aria-label="Save ${name}">
    <span class="hb"><span class="liq"><i></i><i></i></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7 4.2 13a5.1 5.1 0 0 1 7.2-7.2l.6.6.6-.6A5.1 5.1 0 0 1 19.8 13z"/></svg></span></button>`;
}
document.addEventListener('click', e => {
  const btn = e.target.closest?.('[data-heart]');
  if(!btn) return;
  e.preventDefault(); e.stopPropagation();
  const on = saved.toggle(btn.dataset.heart);
  document.querySelectorAll(`[data-heart="${btn.dataset.heart}"]`).forEach(b => b.setAttribute('aria-pressed', on));
  btn.classList.remove('beat');
  if(on){ void btn.offsetWidth; btn.classList.add('beat'); toast('Saved. Find it under Saved in the shop.'); }
}, true);

/* ---------- Start the ones that need the finished page ---------- */
addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img[src]').forEach(i => {     // finished before this script was listening
    if(i.complete) i.naturalWidth ? photoIn(i) : i.classList.add('in');
  });
  document.querySelectorAll('.hold').forEach(holdToSend);
  ['chips', 'rail', 'viewtog', 'unit', 'tabs', 'fitPills', 'dept', 'heroSizes'].forEach(id => glide(document.getElementById(id)));
});
