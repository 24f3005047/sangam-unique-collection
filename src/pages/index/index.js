/* ---------- The rail ---------- */
const railEl = $('#rail'), hung = [...railEl.querySelectorAll('li')].map((li, i) => {
  const a = $('a', li), id = new URL(a.href).searchParams.get('cats'), n = PRODUCTS.filter(p => p.c === id).length;
  /* the colours the rail starts with: each one is a colour that category really comes in */
  const hex = PALETTE[{tshirt:'wh', jacket:'bk', lower:'nv', shirt:'sk', hoodie:'mr', cargo:'ol', baggy:'pl', sweatshirt:'gy', short:'bg'}[id]][1];
  a.innerHTML = `<span class="hang">${garmentSVG(id, hex)}</span><span class="hang-name">${a.textContent}<small>${styles(n)}</small></span>`;
  li.style.setProperty('--i', i);
  return {li, id, hex, svg: $('svg', a), angle: 0, speed: 0};
});

/* each one swings from its hook: pushed by the mouse, by sliding the rail or by scrolling */
const swing = (() => {
  let running = false;
  const frame = () => {
    running = false;
    hung.forEach(h => {
      h.speed += -h.angle * .022 - h.speed * .045;
      h.angle = Math.max(-16, Math.min(16, h.angle + h.speed));
      if(Math.abs(h.speed) + Math.abs(h.angle) < .03) h.angle = h.speed = 0;
      else running = true;
      h.svg.style.rotate = h.angle.toFixed(2) + 'deg';
    });
    if(running) requestAnimationFrame(frame);
  };
  return (h, push) => {
    if(calm) return;
    h.speed = Math.max(-2.2, Math.min(2.2, h.speed + push));
    if(!running){ running = true; requestAnimationFrame(frame); }
  };
})();
railEl.addEventListener('pointermove', e => {
  if(e.pointerType !== 'mouse') return;
  const h = hung.find(x => x.li.contains(e.target));
  if(h) swing(h, e.movementX * -.028);
}, {passive:true});
let railX = 0, pageY = scrollY;
railEl.addEventListener('scroll', () => {
  const d = railEl.scrollLeft - railX; railX = railEl.scrollLeft;
  hung.forEach(h => swing(h, d * .02));
}, {passive:true});
addEventListener('scroll', () => {
  const d = scrollY - pageY; pageY = scrollY;
  if(scrollY < 700) hung.forEach((h, i) => swing(h, d * .004 * (i % 2 ? 1 : -1)));
}, {passive:true});
if(!calm){
  railEl.classList.add('arrive');                         // slides in along the bar, then settles
  hung.forEach((h, i) => setTimeout(() => swing(h, -1.7), 380 + i * 55));
}

/* show everything in one colour, and say what really comes in it */
const dyeEl = $('#dye'), say = $('#dyeSay');
dyeEl.innerHTML = `<button type="button" class="sw mixed on" data-c="" aria-label="All colours" aria-pressed="true"></button>`
  + ALL_COLORS.map(k => `<button type="button" class="sw" data-c="${k}" style="background:${PALETTE[k][1]}" title="${PALETTE[k][0]}" aria-label="${PALETTE[k][0]}" aria-pressed="false"></button>`).join('');
function dye(key){
  dyeEl.querySelectorAll('.sw').forEach(b => { const on = b.dataset.c === key; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const have = PRODUCTS.filter(p => p.colors.some(c => c.key === key));
  hung.forEach((h, i) => setTimeout(() => {
    h.svg.style.setProperty('--c', key ? PALETTE[key][1] : h.hex);
    h.li.classList.toggle('none', !!key && !have.some(p => p.c === h.id));
    swing(h, i % 2 ? .7 : -.7);
  }, calm ? 0 : i * 45));
  say.innerHTML = key
    ? `<a class="link" href="browse.html?colors=${key}">See the ${styles(have.length)} in ${PALETTE[key][0]}</a>`
    : 'Tap a colour to see which clothes come in it.';
}
dyeEl.onclick = e => { const b = e.target.closest('.sw'); if(b) dye(b.dataset.c); };
say.textContent = 'Tap a colour to see which clothes come in it.';

/* ---------- Seasons: the one for this time of year first ---------- */
const HUE = {hoodie:'mr', sweatshirt:'gy', jacket:'ol', tshirt:'wh', baggy:'pl', shirt:'sk', short:'bg'};
const coldNow = [10, 11, 0, 1].includes(new Date().getMonth());     // November to February in Lucknow
$('#seasons').innerHTML = (coldNow ? SEASONS : [...SEASONS].reverse()).map(s => `<a class="season ${s.id}" href="${seasonLink(s)}">
    <span class="s-text"><b>${s.name}</b><span>${s.cats.map(c => `<span>${CATNAME(c)}</span>`).join(', ')}</span>
      <em>${styles(PRODUCTS.filter(p => s.cats.includes(p.c)).length)} ${icon('<path d="M5 12h14M13 6l6 6-6 6"/>')}</em></span>
    <span class="s-pics">${s.cats.slice(0, 3).map(c => garmentSVG(c, PALETTE[HUE[c]][1])).join('')}</span></a>`).join('');

/* ---------- Styles ---------- */
$('#seeAll').textContent = `See all ${styles(PRODUCTS.length)}`;
$('#grid').innerHTML = CATS.map(c => PRODUCTS.find(p => p.c === c.id))
  .sort((a, b) => (b.c === 'jacket') - (a.c === 'jacket')).map(cardHTML).join('');
const seenHere = recent.list().slice(0, 6);
if(seenHere.length){ $('#seen').hidden = false; $('#seenRow').innerHTML = seenHere.map(cardHTML).join(''); }

/* ---------- The example is written by the same code as every message ---------- */
(function(){
  const items = [{slug: 'oversized-baggy-tee', picks: {bk: {M: 10, L: 10}}}, {slug: 'zipper-hoodie', picks: {nv: {L: 6, XL: 4}}}];
  const text = listMessage(items).split('\n').filter(l => !l.startsWith('http') && !l.startsWith('All photos'));
  $('#sample').innerHTML = `<img src="${U(bySlug(items[0].slug).img, 600)}" alt="" loading="lazy" width="600" height="750">` + esc(text.join('\n').trim());
})();

/* ---------- How big is the pile ---------- */
const PILE = ['bk', 'iv', 'ol', 'nv', 'mr', 'sk', 'gy', 'pl', 'sn', 'rd'];
$('#piles').innerHTML = PILES.map((s, n) => `<div class="pile">
  <div class="cloth" aria-hidden="true">${Array.from({length: [2, 4, 7, 10][n]}, (_, i) => `<i style="background:${PALETTE[PILE[i]][1]}"></i>`).join('')}</div>
  <b class="big">${s.label}</b><div><b>${s.name}</b><p>${['A few favourites for you and a friend.', 'Enough to dress a whole class.', 'A wedding party, with spares.', 'You may need a bigger cupboard.'][n]}</p></div></div>`).join('');

/* ---------- The form ---------- */
$('#hCat').innerHTML = '<option value="">Choose a category</option>' + CATS.map(c => `<option value="${c.name}">${c.name}</option>`).join('')
  + '<option value="A bit of everything">A bit of everything</option>';
$('#hQty').innerHTML = '<option value="">Choose a number</option>' + ['1–19', ...PILES.map(p => p.label)].map(n => `<option value="${n} pieces">${n} pieces</option>`).join('');
function sayHello(e){
  e.preventDefault();
  const v = id => (document.getElementById(id).value || '').trim();
  showMessage([
    'Hello from the Sangam Unique Collection project!',
    '',
    `Name: ${v('hName')}`,
    `Mobile: ${v('hPhone')}`,
    `City: ${v('hCity')}`,
    `Favourite category: ${v('hCat')}`,
    `How many: ${v('hQty')}`,
    v('hMsg') && `\nMessage: ${v('hMsg')}`
  ].filter((l, i) => l || i === 1).join('\n'));
  const ok = $('#helloOk');
  ok.textContent = 'Your message is ready. Nothing was sent.';
  ok.classList.add('show');
  return false;
}
