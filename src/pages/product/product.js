/* ---- which product? Each product has its own page, made by the build, with
   its slug on <body data-p>. product.html?p=slug is the old address: it moves
   on to the product's own page before this runs. ---- */
const ASKED = new URLSearchParams(location.search);
const BAKED = document.body.dataset.p;
/* A stale or mistyped link falls back to another style, but says so, so nobody
   enquires about the wrong product. */
const NOT_FOUND = !BAKED && ASKED.get('p') && !bySlug(ASKED.get('p'));
const ITEM = bySlug(BAKED || ASKED.get('p')) || bySlug('varsity-bomber-jacket') || PRODUCTS[0];
const PRODUCT = {...ITEM, name: ITEM.n, catName: CATNAME(ITEM.c)};
const FIT = FIT_OF(ITEM), IS_TOP = FIT.kind === 'top';

/* ============================================================
   PHOTOS
   ============================================================ */
const shots = $('#shots'), thumbs = $('#thumbs'), gallery = PRODUCT.gallery;
const main = $('#mainImg');
main.alt = PRODUCT.n;
main.parentElement.style.background = `center/cover url("${U(gallery[0], 600)}")`;   // the size the cards already loaded
main.src = U(gallery[0], 1000);
shots.insertAdjacentHTML('beforeend', gallery.slice(1).map((g, i) =>
  `<button type="button" aria-label="Open the photo full screen"><img width="900" height="1125" loading="lazy" decoding="async" alt="${PRODUCT.n}, photo ${i + 2}" src="${U(g, 1000)}"></button>`).join(''));
thumbs.innerHTML = gallery.map((g, i) => `<button type="button" aria-label="Photo ${i + 1}"><img width="220" height="275" loading="lazy" decoding="async" alt="" src="${U(g, 220)}"></button>`).join('');
$('#dotsNav').innerHTML = gallery.map(() => '<i></i>').join('');
$('#tools').insertAdjacentHTML('afterbegin', heartHTML(PRODUCT.slug, PRODUCT.n));
if(PHOTOS[PRODUCT.slug]) $('#sampleNote').remove();
if(gallery.length < 2) thumbs.remove();

let shown = 0;
const markShown = () => {
  shown = Math.round(shots.scrollLeft / (shots.clientWidth || 1));
  [thumbs, $('#dotsNav')].forEach(el => [...el.children].forEach((b, i) => b.classList.toggle('on', i === shown)));
};
const showPhoto = i => shots.scrollTo({left: i * shots.clientWidth, behavior: calm ? 'auto' : 'smooth'});
shots.addEventListener('scroll', markShown, {passive:true});
thumbs.onclick = e => { const b = e.target.closest('button'); if(b) showPhoto([...thumbs.children].indexOf(b)); };
shots.onclick = e => { if(e.target.closest('button')) openLb(); };
markShown();

/* full screen: swipe or use the arrows, tap a photo to look closer */
function openLb(){
  const box = popup('lb', 'lb', 'Photos');
  box.innerHTML = `<div class="lb-strip">${gallery.map(g => `<div><img src="${U(g, 1400)}" alt="${PRODUCT.n}"></div>`).join('')}</div>
    <button type="button" class="x" aria-label="Close">${CLOSE}</button>
    ${gallery.length > 1 ? `<button type="button" class="go prev" aria-label="Previous photo">${icon('<path d="M15 5l-7 7 7 7"/>')}</button>
    <button type="button" class="go next" aria-label="Next photo">${icon('<path d="M9 5l7 7-7 7"/>')}</button>` : ''}`;
  const strip = $('.lb-strip', box);
  const step = d => strip.scrollBy({left: d * strip.clientWidth, behavior: calm ? 'auto' : 'smooth'});
  box.showModal();
  strip.scrollTo({left: shown * strip.clientWidth, behavior: 'instant'});
  strip.onclick = e => {
    if(e.target.tagName !== 'IMG'){ box.close(); return; }
    const r = e.target.getBoundingClientRect();
    e.target.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
    e.target.classList.toggle('big-view');
  };
  box.querySelectorAll('.go').forEach(b => { b.onclick = () => step(b.matches('.next') ? 1 : -1); });
  box.onkeydown = e => { if(e.key === 'ArrowLeft') step(-1); if(e.key === 'ArrowRight') step(1); };
  box.onclose = () => shots.scrollTo({left: Math.round(strip.scrollLeft / (strip.clientWidth || 1)) * shots.clientWidth, behavior: 'instant'});
}

/* ============================================================
   ENQUIRY (colours and sizes, from src/scripts/enquiry.js)
   ============================================================ */
let colourNow = null;
enquiryPicker($('#enquiry'), ITEM, {
  colour: ASKED.get('c'),
  guide: openSizes,
  onColour(c){ colourNow = c; const g = gallery.indexOf(c.photo); if(g > -1) showPhoto(g); }
});

/* photos of the real piece, in the colour on screen */
const OWN_PHOTOS = !!PHOTOS[PRODUCT.slug];
if(OWN_PHOTOS) $('#askPhotos span').textContent = 'Ask for more photos or a video';
$('#askPhotos').onclick = () => waSend([
  `Hello Sangam Unique Collection, please send me ${OWN_PHOTOS ? 'more photos or a video' : 'real photos'} of this style:`,
  '',
  `${PRODUCT.n} (${PRODUCT.code})`,
  ...(colourNow ? [`Colour: ${colourNow.name}`] : []),
  '',
  siteUrl(PRODUCT.slug + '.html')
].join('\n'));

/* sold out in every size: offer to be told when it is back */
if(!inStock(ITEM)){
  $('#enquiry').insertAdjacentHTML('beforebegin', `<div class="soldout" role="status"><b>Sold out right now</b>
    <p>We may get it again. Ask us to tell you when it is back, or choose another style.</p>
    <button type="button" class="btn wa" id="backAsk">${WA_ICON}Tell me when it is back</button></div>`);
  $('#backAsk').onclick = () => waSend(`Hello Sangam Unique Collection, please tell me when this style is back in stock:\n\n${PRODUCT.n} (${PRODUCT.code})\n\n${siteUrl(PRODUCT.slug + '.html')}`);
}

/* ============================================================
   SIZE GUIDE
   ============================================================ */
function openSizes(){
  const box = popup('sizeBox', 'size-box', 'Size guide');
  const cols = IS_TOP ? TOP_COLS : BOTTOM_COLS, rows = (IS_TOP ? TOP_BLOCK : BOTTOM_BLOCK)[FIT.block];
  box.innerHTML = `<div class="box-top"><div><h2>Size guide</h2><p>Measured on the garment, laid flat. Half an inch either way is normal.</p></div>
      <button type="button" class="x" aria-label="Close">${CLOSE}</button></div>
    <div class="unit" role="group" aria-label="Unit"><button type="button" class="on" data-u="in">Inches</button><button type="button" data-u="cm">Centimetres</button></div>
    <div class="scroll"><table><thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody data-notr></tbody></table></div>
    <p class="hint" style="margin-top:16px"><span>${FIT.fit} fit.</span> <span>${FIT.note}</span> <a class="link" href="size-guide.html#${PRODUCT.c}">Find my size</a></p>`;
  const draw = unit => { $('tbody', box).innerHTML = rows.map(([s, ...m]) => `<tr><td>${s}</td>${m.map(v => `<td>${unit === 'cm' ? Math.round(v * 2.54) : v}</td>`).join('')}</tr>`).join(''); };
  const unit = $('.unit', box);
  unit.onclick = e => {
    const b = e.target.closest('button'); if(!b) return;
    unit.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    draw(b.dataset.u);
  };
  draw('in');
  box.showModal();
  glide(unit);
}

/* ============================================================
   DELIVERY
   ============================================================ */
function checkPin(){
  const v = $('#pinIn').value.trim(), out = $('#pinOut');
  const ok = /^[1-9]\d{5}$/.test(v);
  out.className = 'pin-out ' + (ok ? 'good' : 'bad');
  out.textContent = ok ? 'WhatsApp opened. Press send there.' : 'Please enter a 6-digit pincode.';
  if(ok) waSend(`Hello Sangam Unique Collection, please tell me the delivery time and freight to pincode ${v} for:\n\n${PRODUCT.n} (${PRODUCT.code})\n\n${siteUrl('p/' + PRODUCT.slug + '.html')}`);
}

/* ============================================================
   FILL IN everything that depends on the product
   ============================================================ */
(function(){
  const p = PRODUCT;
  /* the title, address and search engine details are written into each product's own page by the build */
  document.title = `${p.n} | Sangam Unique Collection`;

  if(NOT_FOUND) $('.crumb').insertAdjacentHTML('afterend', '<div class="notfound" role="status">We could not find that style. It may have a new name. Here is another one, or <a class="link" href="shop.html">see all styles</a>.</div>');
  $('#crumbCat').textContent = p.catName;
  $('#crumbCat').href = 'shop.html?cats=' + p.c;
  $('#crumbName').textContent = $('#pName').textContent = p.n;
  $('#pFabric').textContent = p.f;
  $('#wsMoq').textContent = `Bulk from ${p.moq} pieces`;

  /* per category: a shirt has no ribbed cuffs and a six-pocket cargo has more than two pockets */
  const traits = {
    tshirt:     ['Ribbed crew neck with taped shoulders', 'Pre-shrunk and bio-washed for a soft feel'],
    baggy:      ['Dropped shoulder with a wide, boxy body', 'Ribbed neck, straight hem'],
    shirt:      ['Full placket with a structured collar and cuffs', 'Curved hem, single chest pocket on most fits'],
    hoodie:     ['Lined hood with drawcord, ribbed cuffs and hem', 'Kangaroo pocket, flat-lock seams'],
    sweatshirt: ['Ribbed collar, cuffs and hem', 'Brushed fleece inner for warmth'],
    jacket:     ['Full-length zip or snap placket, lined body', 'Ribbed or elasticated cuffs and hem'],
    lower:      ['Elasticated waist with internal drawcord', 'Two side pockets, ribbed or open hem'],
    cargo:      ['Button-and-zip waist with belt loops', 'Multiple utility pockets, reinforced seams'],
    short:      ['Elasticated waist with internal drawcord', 'Two side pockets, above-the-knee length']
  }[p.c] || [];
  $('#traits').innerHTML = [...traits, 'Machine wash cold, inside out', 'Dry in shade to protect the colour', 'Warm iron on the reverse side', 'Do not bleach or tumble dry'].map(t => `<li>${t}</li>`).join('');
  $('#facts').innerHTML = [
    ['Style code', `<span data-notr style="color:inherit">${p.code}</span>`],
    ['Fabric', p.f],
    ['Fit', FIT.fit],
    ['Sizes', `<span data-notr style="color:inherit">${p.sizes.map(s => s.s).join(', ')}</span>`],
    ['Colours', p.colors.map(c => `<span style="color:inherit">${c.name}</span>`).join(', ')],
    ['Made in', 'India']
  ].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');

  /* same category first, topped up from the others */
  const same = PRODUCTS.filter(x => x.c === p.c && x !== ITEM);
  const rest = PRODUCTS.filter(x => x.c !== p.c).sort((a, b) => a.mix - b.mix);
  const related = [...same, ...rest].slice(0, 5);
  $('#related').innerHTML = related.map(cardHTML).join('');
  $('#relAll').href = 'shop.html?cats=' + p.c;

  const seen = recent.list().filter(x => x !== ITEM && !related.includes(x)).slice(0, 5);
  if(seen.length){ $('#seen').hidden = false; $('#seenRow').innerHTML = seen.map(cardHTML).join(''); }
  if(!NOT_FOUND) recent.add(p.slug);
})();

/* step aside while the picker itself is on screen */
new IntersectionObserver(([e]) => $('.askbar').classList.toggle('away', e.isIntersecting || e.boundingClientRect.top < 0)).observe($('#enquiry'));
