/* ============================================================
   STATE
   ============================================================ */
const F = { cats:new Set(), sizes:new Set(), colors:new Set(), tags:new Set(), inStock:false, saved:false };
let sort='mix', view='grid', page=1, query='';
const PER = 12;
const TAGS = ['New','Bestseller','Hot'];
const closedGroups = new Set();

const anySoldOut = PRODUCTS.some(p => p.sizes.some(s => !s.stock));   // the stock filter shows only when it can do something

/* ============================================================
   CATEGORY RAIL
   Built once, then only its classes change, so the pill can glide.
   ============================================================ */
const railEl = document.getElementById('rail');
let railOn = null;
const pageSub = document.getElementById('pageSub').textContent;
const savedCount = () => PRODUCTS.filter(p => saved.has(p.slug)).length;
const HEART = icon('<path d="M12 20.7 4.2 13a5.1 5.1 0 0 1 7.2-7.2l.6.6.6-.6A5.1 5.1 0 0 1 19.8 13z"/>', 'ci');
railEl.innerHTML = [['', '', 'All'], ['saved', HEART, 'Saved'], ...SEASONS.map(s => [s.id, catIcon(s.id), s.name]), ...CATS.map(c => [c.id, catIcon(c.id), c.name])]
  .map(([id, ico, name]) => `<button type="button" data-c="${id}">${ico}<span>${name}</span><span class="n" data-notr></span></button>`).join('');
railEl.onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  const season = SEASONS.find(s => s.id === b.dataset.c);
  if(b.dataset.c === 'saved'){ F.cats.clear(); F.saved = true; page = 1; render(); }
  else if(season){ F.cats = new Set(season.cats); F.saved = false; page = 1; render(); }
  else setCat(b.dataset.c);
};
function drawRail(){
  railEl.querySelectorAll('button').forEach(b => {
    const id = b.dataset.c, season = SEASONS.find(s => s.id === id), now = seasonOf(F.cats);
    const on = id === 'saved' ? F.saved : season ? season === now : id ? !now && F.cats.has(id) : !F.cats.size && !F.saved;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
    b.lastElementChild.textContent = id === 'saved' ? savedCount() : PRODUCTS.filter(p => !id || (season ? season.cats.includes(p.c) : p.c === id)).length;
  });
  /* keep the chosen chip in sight on a narrow screen */
  const on = railEl.querySelector('.on');
  if(on === railOn) return;
  railOn = on;
  if(on) railEl.scrollTo({left:on.offsetLeft - (railEl.clientWidth - on.offsetWidth) / 2, behavior:'smooth'});
}
function setCat(id){
  F.cats.clear(); F.saved = false;
  if(id) F.cats.add(id);
  page=1; render();
}
/* a heart was pressed: let it finish, then refresh the count (and the saved list) */
document.addEventListener('savedchange', () => {
  drawRail();
  if(F.saved) setTimeout(() => F.saved && render(), 700);
});

/* ============================================================
   SIDEBAR
   ============================================================ */
const FOLD = icon('<path d="M5 9l7 7 7-7"/>');
function sidebarHTML(){
  const catRows = CATS.map(c=>{
    const n = PRODUCTS.filter(p=>p.c===c.id).length;
    return `<label class="chk"><input type="checkbox" data-f="cats" value="${c.id}" ${F.cats.has(c.id)?'checked':''}>
      <span>${c.name}</span><span class="c">${n}</span></label>`;
  }).join('');

  const sizeBtns = ALL_SIZES.map(s=>
    `<button class="${F.sizes.has(s)?'on':''}" aria-pressed="${F.sizes.has(s)}" data-f="sizes" data-v="${s}">${s}</button>`).join('');

  const colBtns = ALL_COLORS.map(k=>
    `<button class="${F.colors.has(k)?'on':''}" aria-pressed="${F.colors.has(k)}" aria-label="${PALETTE[k][0]}" data-f="colors" data-v="${k}"
       style="background:${PALETTE[k][1]}" title="${PALETTE[k][0]}"></button>`).join('');

  const tagRows = TAGS.filter(t => PRODUCTS.some(p => p.tag === t)).map(t=>{
    const n = PRODUCTS.filter(p=>p.tag===t).length;
    return `<label class="chk"><input type="checkbox" data-f="tags" value="${t}" ${F.tags.has(t)?'checked':''}>
      ${t}<span class="c">${n}</span></label>`;
  }).join('');

  return `
    <div class="f-top"><b>Filters</b><button onclick="clearAll()">Clear all</button></div>

    <div class="fgroup"><button class="fhead" type="button" onclick="toggleGroup(this)"><span>Category</span>${FOLD}</button>
      <div class="fbody">${catRows}</div></div>

    <div class="fgroup"><button class="fhead" type="button" onclick="toggleGroup(this)"><span>Size</span>${FOLD}</button>
      <div class="fbody"><div class="szgrid">${sizeBtns}</div></div></div>

    <div class="fgroup"><button class="fhead" type="button" onclick="toggleGroup(this)"><span>Colour</span>${FOLD}</button>
      <div class="fbody"><div class="colgrid">${colBtns}</div></div></div>

    ${tagRows && `<div class="fgroup"><button class="fhead" type="button" onclick="toggleGroup(this)"><span>Collection</span>${FOLD}</button>
      <div class="fbody">${tagRows}</div></div>`}

    ${anySoldOut ? `<div class="fgroup"><button class="fhead" type="button" onclick="toggleGroup(this)"><span>Availability</span>${FOLD}</button>
      <div class="fbody">
        <label class="chk"><input type="checkbox" data-f="stock" ${F.inStock?'checked':''}>In stock only</label>
      </div></div>` : ''}`;
}

function bindFilters(root){
  root.querySelectorAll('input[type=checkbox]').forEach(el=>{
    el.onchange = () => {
      const f = el.dataset.f;
      if(f === 'stock'){ F.inStock = el.checked; }
      else { el.checked ? F[f].add(el.value) : F[f].delete(el.value); }
      page = 1; render();
    };
  });
  root.querySelectorAll('button[data-f]').forEach(el=>{
    el.onclick = () => {
      const f = el.dataset.f, v = el.dataset.v;
      F[f].has(v) ? F[f].delete(v) : F[f].add(v);
      page = 1; render();
    };
  });
}

/* remember which filter groups are folded, across redraws */
const groupName = head => [...head.parentNode.parentNode.children].indexOf(head.parentNode);
function toggleGroup(head){
  const name = groupName(head);
  closedGroups.has(name) ? closedGroups.delete(name) : closedGroups.add(name);
  head.parentNode.classList.toggle('closed', closedGroups.has(name));
  head.setAttribute('aria-expanded', !closedGroups.has(name));
}

function drawSidebar(){
  const html = sidebarHTML();
  const a = document.getElementById('sidebar'), b = document.getElementById('fdBody');
  /* redrawing replaces the control just used, so put the keyboard back on it */
  const was = document.activeElement, home = was && was.closest('#sidebar, #fdBody');
  const key = home && was.dataset.f && `[data-f="${was.dataset.f}"]` +
    (was.dataset.v ? `[data-v="${was.dataset.v}"]` : was.dataset.f === 'stock' ? '' : `[value="${was.value}"]`);
  a.innerHTML = html; b.innerHTML = html;
  [a, b].forEach(root => root.querySelectorAll('.fgroup').forEach(g => {
    const closed = closedGroups.has(groupName(g.firstElementChild));
    g.classList.toggle('closed', closed);
    g.firstElementChild.setAttribute('aria-expanded', !closed);
  }));
  bindFilters(a); bindFilters(b);
  if(key) home.querySelector(key)?.focus({preventScroll:true});
}

function clearAll(){
  F.cats.clear(); F.sizes.clear(); F.colors.clear(); F.tags.clear();
  F.inStock = false; F.saved = false; page = 1;
  query = ''; document.getElementById('q').value = ''; openSearch(false);
  render();
}

/* ============================================================
   FILTER + SORT
   ============================================================ */
function filtered(){
  return (query ? findStyles(query) : [...PRODUCTS].sort((a, b) => a.mix - b.mix)).filter(p=>{
    if(F.saved       && !saved.has(p.slug)) return false;
    if(F.cats.size   && !F.cats.has(p.c)) return false;
    if(F.tags.size   && !F.tags.has(p.tag)) return false;
    if(F.inStock     && !inStock(p)) return false;
    if(F.sizes.size  && !p.sizes.some(s => F.sizes.has(s.s) && s.stock)) return false;
    if(F.colors.size && !p.colors.some(c => F.colors.has(c.key))) return false;
    return true;
  }).sort((a, b) => sort === 'az' ? a.n.localeCompare(b.n) : 0);
}

/* ============================================================
   ACTIVE PILLS
   ============================================================ */
function drawPills(){
  const out = [];
  if(F.saved) out.push(['saved','','Saved by you']);
  F.cats.forEach(v   => out.push(['cats', v, CATNAME(v)]));
  F.sizes.forEach(v  => out.push(['sizes', v, 'Size ' + v]));
  F.colors.forEach(v => out.push(['colors', v, PALETTE[v][0]]));
  F.tags.forEach(v   => out.push(['tags', v, v]));
  if(F.inStock) out.push(['stock','','In stock only']);

  document.getElementById('pills').innerHTML = out.length
    ? out.map(([f,v,label]) =>
        `<span class="pill">${label}<button onclick="dropPill('${f}','${v}')" aria-label="Remove ${label}">${CLOSE}</button></span>`).join('')
      + `<button class="pill clear" onclick="clearAll()">Clear all</button>`
    : '';

  const n = out.length;
  const badge = document.getElementById('fcount2');
  badge.textContent = n; badge.style.display = n ? 'inline-block' : 'none';
}
function dropPill(f, v){
  if(f === 'stock') F.inStock = false;
  else if(f === 'saved') F.saved = false;
  else F[f].delete(v);
  page = 1; render();
}

/* ============================================================
   PAGINATION
   ============================================================ */
function drawPager(total){
  const pages = Math.ceil(total / PER);
  const el = document.getElementById('pager');
  if(pages <= 1){ el.innerHTML=''; return; }

  const nums = [];
  for(let i=1;i<=pages;i++){
    if(i===1 || i===pages || Math.abs(i-page)<=1) nums.push(i);
    else if(nums[nums.length-1] !== '…') nums.push('…');
  }
  el.innerHTML =
    `<button onclick="goPage(${page-1})" ${page===1?'disabled':''}>Back</button>` +
    nums.map(n => n==='…'
      ? `<span>…</span>`
      : `<button class="${n===page?'on':''}" onclick="goPage(${n})">${n}</button>`).join('') +
    `<button onclick="goPage(${page+1})" ${page===pages?'disabled':''}>Next</button>`;
}
function goPage(n){
  page = n; render();
  document.querySelector('.results').scrollIntoView({behavior:'smooth', block:'start'});
}

/* ============================================================
   RENDER
   ============================================================ */
function render(){
  drawRail();
  drawSidebar();
  drawPills();

  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER));
  if(page > pages) page = pages;
  const slice = list.slice((page-1)*PER, page*PER);

  const grid = document.getElementById('grid');
  grid.className = 'grid' + (view==='list' ? ' list' : '');
  grid.innerHTML = slice.length
    ? slice.map(cardHTML).join('')
    : F.saved && !savedCount()
    ? `<div class="empty">${garmentSVG('tshirt', '#f6c9c3')}<b>Nothing saved yet</b>
         <p>Tap the heart on any style and it will wait for you here, on this device.</p>
         <button class="btn" onclick="clearAll()">See all styles</button></div>`
    : `<div class="empty">${garmentSVG('short', '#d9c7ae')}<b>No style matches</b><p>Take away a filter, or ask us on WhatsApp if we can get it.</p>
         <button class="btn" onclick="clearAll()">Clear all filters</button></div>`;

  const from = list.length ? (page-1)*PER + 1 : 0;
  const to = Math.min(page*PER, list.length);
  document.getElementById('count').textContent =
    !list.length ? 'No styles found' : list.length > PER ? `${from}–${to} of ${styles(list.length)}` : styles(list.length);
  document.getElementById('fdCount').textContent = `Show ${styles(list.length)}`;

  // page title reflects a single selected category
  const only = F.cats.size===1 ? [...F.cats][0] : null, season = seasonOf(F.cats);
  const title = only ? CATNAME(only) : season ? season.name : F.saved ? 'Saved styles' : 'All styles';
  document.getElementById('pageTitle').textContent = title;
  document.title = tr(`${title} | Sangam Unique Collection`);
  document.getElementById('pageSub').textContent = F.saved ? 'The styles you marked with a heart. They are kept on this device only.' : pageSub;
  document.getElementById('crumbNow').textContent  = title;

  drawPager(list.length);
  saveState();
}

/* ============================================================
   REMEMBER THE VIEW
   Filters, search, sort and page live in the address, so Back from a product
   returns to the same list and a filtered list can be shared as a link.
   ============================================================ */
const LISTS = {
  cats:   v => CATS.some(c => c.id === v),
  sizes:  v => ALL_SIZES.includes(v),
  colors: v => ALL_COLORS.includes(v),
  tags:   v => PRODUCTS.some(p => p.tag === v)
};
function saveState(){
  const q = new URLSearchParams();
  Object.keys(LISTS).forEach(k => { if(F[k].size) q.set(k, [...F[k]].join(',')); });
  if(F.inStock) q.set('stock', '1');
  if(F.saved) q.set('saved', '1');
  if(query) q.set('q', query);
  if(sort !== 'mix') q.set('sort', sort);
  if(view !== 'grid') q.set('view', view);
  if(page > 1) q.set('page', page);
  const text = q.toString().replace(/%2C/g, ',');
  try { history.replaceState(null, '', location.pathname + (text ? '?' + text : '')); } catch(e){}
}
function loadState(){
  const q = new URLSearchParams(location.search);
  Object.entries(LISTS).forEach(([k, valid]) =>
    (q.get(k) || '').split(',').filter(v => v && valid(v)).forEach(v => F[k].add(v)));
  F.inStock = q.get('stock') === '1';
  F.saved = q.get('saved') === '1';
  query = (q.get('q') || '').trim().toLowerCase();
  if(q.get('sort') === 'az') sort = 'az';
  if(q.get('view') === 'list') view = 'list';
  page = Math.max(1, parseInt(q.get('page'), 10) || 1);
  document.getElementById('q').value = query;
  if(query) openSearch(true);
  document.getElementById('sort').value = sort;
  [...document.getElementById('viewtog').children].forEach(b => b.classList.toggle('on', b.dataset.v === view));
}

/* ============================================================
   TOOLBAR
   ============================================================ */
document.getElementById('sort').onchange = e => { sort = e.target.value; page = 1; render(); };
/* the address holds the whole list, so sharing it shares the same styles */
document.getElementById('shareList').onclick = () => shareLink(location.href, document.getElementById('pageTitle').textContent + ' | Sangam Unique Collection');
document.getElementById('q').oninput = e => { query = e.target.value.trim().toLowerCase(); page = 1; render(); };

/* the search button opens into a field, and folds away again when it is left empty */
const searchEl = document.getElementById('searchx');
function openSearch(open){
  const bar = searchEl.parentElement;
  searchEl.style.setProperty('--ol', searchEl.offsetLeft - bar.offsetLeft + 'px');
  searchEl.style.setProperty('--tw', bar.offsetWidth + 'px');
  searchEl.classList.toggle('open', open);
  searchEl.querySelector('button').setAttribute('aria-expanded', open);
}
searchEl.querySelector('button').onpointerdown = e => { if(searchEl.classList.contains('open')) e.preventDefault(); };
searchEl.querySelector('button').onclick = () => {
  const q = document.getElementById('q'), was = searchEl.classList.contains('open');
  if(was && !q.value){ q.blur(); openSearch(false); return; }
  openSearch(true);
  q.focus({preventScroll:true});
};
document.getElementById('q').onblur = e => { if(!e.target.value) openSearch(false); };
document.getElementById('q').onkeydown = e => {
  if(e.key === 'Enter') e.target.blur();                // puts a phone keyboard away
  if(e.key !== 'Escape') return;
  if(e.target.value){ e.preventDefault(); e.target.value = ''; e.target.oninput(e); }
  else { openSearch(false); searchEl.querySelector('button').focus(); }
};
document.getElementById('viewtog').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  view = b.dataset.v;
  [...e.currentTarget.children].forEach(x => x.classList.toggle('on', x === b));
  render();
};

function openFilters(){ setPanel('fdrawer', true); document.getElementById('scrim').classList.add('show'); }
function closeFilters(){ setPanel('fdrawer', false); document.getElementById('scrim').classList.remove('show'); }

document.addEventListener('keydown', e => { if(e.key === 'Escape'){ closeFilters(); } });

/* deep link: shop.html#hoodie */
const hash = location.hash.replace('#','');
if(hash && CATS.some(c => c.id === hash)) F.cats.add(hash);

loadState();
render();
