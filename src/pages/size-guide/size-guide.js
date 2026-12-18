/* where each measurement is taken — shown next to the diagram */
const HOWTO = {
  Chest:      'Armhole to armhole across the front, then doubled. The single most useful number.',
  Length:     'From the highest point of the shoulder seam straight down to the bottom hem.',
  Shoulder:   'Seam to seam across the back, at the top.',
  Sleeve:     'From the shoulder seam along the outer arm to the edge of the cuff.',
  Waist:      'Across the waistband, laid flat and relaxed, then doubled.',
  Hip:        'Across the widest point below the waistband, then doubled.',
  Inseam:     'From the crotch seam down the inside leg to the hem.',
  'Leg opening':'Straight across the hem opening at the bottom of the leg.'
};

/* Each block already carries its own ease over the body — a size M tee is cut
   40" for a ~38" chest. So we add the BLOCK's ease to find the natural size,
   then shift by whole sizes for how the customer likes it to sit. */
const BLOCK_EASE = {regular:2, relaxed:4, oversized:7};
const PREF_SHIFT = {snug:-1, regular:0, relaxed:1, oversized:2};

/* ============================================================
   STATE
   ============================================================ */
let cat = 'tshirt', unit = 'in', hot = null, fitPref = 'regular';
const conv = v => unit === 'in' ? v : Math.round(v * 2.54);
const suffix = () => unit === 'in' ? '"' : ' cm';
const show = v => conv(v) + suffix();

/* ============================================================
   TABS
   ============================================================ */
document.getElementById('tabs').innerHTML = CATS.map(c =>
  `<button type="button" class="${c.id===cat?'on':''}" data-c="${c.id}">${catIcon(c.id)}<span>${c.name}</span></button>`).join('');
document.getElementById('tabs').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  const was = cat; cat = b.dataset.c; hot = null;
  [...e.currentTarget.children].forEach(x => x.classList.toggle('on', x === b));
  const wasBottom = GUIDE[was].kind === 'bottom';
  if(wasBottom !== (GUIDE[cat].kind === 'bottom')) document.getElementById('i-body').value = '';
  clearResult(); draw(); refreshFinder();
};
document.getElementById('unit').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  if(unit === b.dataset.u) return;
  unit = b.dataset.u;
  [...e.currentTarget.children].forEach(x => x.classList.toggle('on', x === b));
  const input = document.getElementById('i-body'), typed = parseFloat(input.value);
  if(typed > 0) input.value = Math.round(unit === 'cm' ? typed * 2.54 : typed / 2.54);
  clearResult(); draw(); refreshFinder();
};

/* ============================================================
   TABLE + DIAGRAM
   ============================================================ */
function rowsFor(id){
  const g = GUIDE[id];
  return g.kind === 'top' ? TOP_BLOCK[g.block] : BOTTOM_BLOCK[g.block];
}
function colsFor(id){ return GUIDE[id].kind === 'top' ? TOP_COLS : BOTTOM_COLS; }

function draw(){
  const g = GUIDE[cat], cols = colsFor(cat), rows = rowsFor(cat);

  document.getElementById('chartTitle').textContent = CATNAME(cat);
  document.getElementById('chartNote').textContent = g.note;

  document.getElementById('thead').innerHTML = cols.map((c,i) =>
    `<th class="${c===hot?'hot':''}" ${i?`onmouseenter="setHot('${c}')" onmouseleave="setHot(null)" onclick="setHot('${c}')"`:''}>${c}</th>`).join('');

  const hi = cols.indexOf(hot);
  document.getElementById('tbody').innerHTML = rows.map(r =>
    `<tr data-size="${r[0]}">` + r.map((v,i) =>
      `<td class="${i===hi?'hot':''}">${i===0 ? v : show(v)}</td>`).join('') + `</tr>`).join('');

  document.getElementById('tfoot').innerHTML =
    'Measured on the garment laid flat, not on the body. Half an inch either way is normal. Cotton may shrink 2–3% in the first wash.';

  drawDiagram();
  drawLegend();
  markMatch();
}

function setHot(c){ hot = c; draw(); }

function drawDiagram(){
  const top = GUIDE[cat].kind === 'top';
  document.getElementById('diagTitle').textContent = 'Where we measure';
  document.getElementById('diagNote').textContent = top
    ? 'Laid flat, front facing up, seams straight.'
    : 'Laid flat, waistband relaxed, legs together.';
  document.getElementById('diagSvg').innerHTML = top ? TEE_SVG() : PANT_SVG();
}

/* garment outlines with measurement guides */
function TEE_SVG(){
  const h = m => hot === m ? 'hot' : '';
  return `<svg viewBox="0 0 260 250" role="img" aria-label="T-shirt measurement diagram">
    <path class="gm" d="M92 34 L68 44 L44 74 L64 92 L80 78 L80 214 L180 214 L180 78 L196 92 L216 74 L192 44 L168 34
      C160 48 148 54 130 54 C112 54 100 48 92 34 Z"/>
    <g class="mg ${h('Shoulder')}" onclick="setHot('Shoulder')">
      <line class="ml" x1="80" y1="70" x2="180" y2="70"/>
      <text class="mt" x="130" y="64" text-anchor="middle">shoulder</text>
    </g>
    <g class="mg ${h('Chest')}" onclick="setHot('Chest')">
      <line class="ml" x1="80" y1="104" x2="180" y2="104"/>
      <text class="mt" x="130" y="98" text-anchor="middle">chest (½ × 2)</text>
    </g>
    <g class="mg ${h('Length')}" onclick="setHot('Length')">
      <line class="ml" x1="196" y1="40" x2="196" y2="214"/>
      <text class="mt" x="228" y="130" text-anchor="middle">length</text>
    </g>
    <g class="mg ${h('Sleeve')}" onclick="setHot('Sleeve')">
      <line class="ml" x1="72" y1="46" x2="50" y2="80"/>
      <text class="mt" x="30" y="54" text-anchor="middle">sleeve</text>
    </g>
  </svg>`;
}
function PANT_SVG(){
  const h = m => hot === m ? 'hot' : '';
  return `<svg viewBox="0 0 260 250" role="img" aria-label="Trouser measurement diagram">
    <path class="gm" d="M84 24 L176 24 L182 96 L176 226 L138 226 L130 120 L122 226 L84 226 L78 96 Z"/>
    <line class="gm" x1="84" y1="44" x2="176" y2="44" style="fill:none;stroke-width:1.6"/>
    <g class="mg ${h('Waist')}" onclick="setHot('Waist')">
      <line class="ml" x1="84" y1="32" x2="176" y2="32"/>
      <text class="mt" x="130" y="18" text-anchor="middle">waist (½ × 2)</text>
    </g>
    <g class="mg ${h('Hip')}" onclick="setHot('Hip')">
      <line class="ml" x1="79" y1="82" x2="181" y2="82"/>
      <text class="mt" x="130" y="76" text-anchor="middle">hip</text>
    </g>
    <g class="mg ${h('Inseam')}" onclick="setHot('Inseam')">
      <line class="ml" x1="130" y1="120" x2="130" y2="226"/>
      <text class="mt" x="130" y="176" text-anchor="middle">inseam</text>
    </g>
    <g class="mg ${h('Leg opening')}" onclick="setHot('Leg opening')">
      <line class="ml" x1="84" y1="236" x2="122" y2="236"/>
      <text class="mt" x="103" y="248" text-anchor="middle">leg opening</text>
    </g>
  </svg>`;
}

function drawLegend(){
  const cols = colsFor(cat).slice(1);
  document.getElementById('legend').innerHTML = cols.map(c =>
    `<button class="${c===hot?'on':''}" onclick="setHot('${c===hot?'':c}')">
       <span class="k">${c[0]}</span><span>${HOWTO[c]}</span></button>`).join('');
}

/* ============================================================
   FIT FINDER
   ============================================================ */
document.getElementById('fitPills').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  fitPref = b.dataset.f;
  [...e.currentTarget.children].forEach(x => x.classList.toggle('on', x === b));
};

/* returns inches. Takes 175, 175 cm, 69, 6, 5'9", 5 ft 9 and 5.9 (five foot nine) */
function parseHeight(v){
  v = v.trim().toLowerCase();
  let m = v.match(/^(\d{2,3}(?:\.\d+)?)\s*(cm)?$/);
  if(m){
    const n = +m[1];
    if(m[2] || n >= 100) return n / 2.54;
    return n >= 48 && n <= 90 ? n : null;
  }
  m = v.match(/^([4-7])(?:\s*(?:'|’|ft|feet|foot|\.| )\s*(\d{1,2})?\s*(?:"|”|in|inches)?)?$/);
  if(!m || +(m[2] || 0) > 11) return null;
  return m[1] * 12 + +(m[2] || 0);
}

const emptyResult = document.getElementById('result').innerHTML;
function clearResult(){
  const res = document.getElementById('result');
  res.className = 'result empty';
  res.innerHTML = emptyResult;
  matchSize = null;
}

let matchSize = null;
function findSize(){
  const raw = document.getElementById('i-body').value.trim();
  let body = parseFloat(raw);
  const res = document.getElementById('result');

  const g = GUIDE[cat], rows = rowsFor(cat), bottom = g.kind === 'bottom';
  const part = bottom ? 'waist' : 'chest', largest = rows[rows.length - 1];
  const stop = (label, title, text) => {
    res.className = 'result empty';
    res.innerHTML = `<div class="lbl">${label}</div><div class="sz">${title}</div><p class="why">${text}</p>`;
    matchSize = null; markMatch();
  };

  if(isNaN(body) || body <= 0){
    document.getElementById('i-body').focus();
    return stop('Your size', `We need your ${part} measurement first.`, bottom
      ? 'Measure where you wear your trousers, keeping the tape level and not pulled tight.'
      : 'Measure around the fullest part of your chest, keeping the tape level and not pulled tight.');
  }
  if(unit === 'cm') body = body / 2.54;
  if(body < 20 || body > 70) return stop('Your size', `That does not look like a ${part} measurement.`,
    `We expected something between ${conv(20)} and ${conv(70)}. Check that inches or centimetres is set right at the top.`);
  if(bottom ? body > largest[1] + 4 : body >= largest[1]) return stop('Outside our sizes',
    `Our largest is ${largest[0]}, at ${show(largest[1])}.`, 'Ask us on WhatsApp whether we can get a larger size.');

  let pick, idx, target, shift = 0, natural, tight = false;

  if(bottom){
    // waist is waist — no ease, no preference shift
    target = body;
    idx = rows.findIndex(r => r[1] >= target);
    if(idx < 0) idx = rows.length - 1;
    pick = rows[idx];
  } else {
    const ease = BLOCK_EASE[g.block];
    target = body + ease;
    let i = rows.findIndex(r => r[1] >= target);
    if(i < 0){ i = rows.length - 1; tight = true; }
    natural = rows[i];
    shift = PREF_SHIFT[fitPref];
    idx = Math.min(rows.length - 1, Math.max(0, i + shift));
    pick = rows[idx];
  }

  const height = parseHeight(document.getElementById('i-height').value);
  let heightNote = '';
  if(height && !bottom){
    const whole = Math.round(height), ft = `${Math.floor(whole / 12)}'${whole % 12}"`;
    if(height >= 72) heightNote = `You are ${ft}, so check the length too. ${pick[0]} is ${show(pick[2])} long, and you may want the next size up.`;
    else if(height <= 65) heightNote = `You are ${ft}, so ${pick[0]} will sit long at ${show(pick[2])}. Size down if you do not like that.`;
  }

  matchSize = pick[0];
  markMatch();

  const smaller = idx > 0 ? rows[idx-1] : null;
  const bigger  = idx < rows.length-1 ? rows[idx+1] : null;

  const why = bottom ? [
    `Your waist is ${show(body)}.`,
    `Size ${pick[0]} measures ${show(pick[1])} at the waistband, laid flat.`,
    pick[1] < body && 'That is our largest waist.',
    'The elastic gives about 4 inches more.'
  ] : [
    `Your chest is ${show(body)}.`,
    `This cut leaves about ${show(BLOCK_EASE[g.block])} of room, so your natural size is ${natural[0]}.`,
    shift && idx - rows.indexOf(natural) !== shift ? 'Our sizes end there, so we could not go further.'
      : {'-1': 'We went one size down, because you like it snug.', 1: 'We went one size up for a relaxed look.', 2: 'We went two sizes up for an oversized look.'}[shift],
    `${pick[0]} measures ${show(pick[1])} around the chest.`,
    tight && 'It will sit closer than this cut is meant to.',
    heightNote
  ];
  const line = text => text ? `<span>${text}</span> ` : '';

  res.className = 'result';
  res.innerHTML = `
    <div class="lbl">${CATNAME(cat)}</div>
    <div class="sz" data-notr>${pick[0]}</div>
    <p class="why">${why.map(line).join('')}</p>
    <div class="alt">${line(smaller ? `${smaller[0]}, ${show(smaller[1])}, sits closer to the body.` : 'This is our smallest size.')}
      ${line(bigger ? `${bigger[0]}, ${show(bigger[1])}, gives more room.` : 'This is our largest size. Ask us about larger ones for a bulk order.')}</div>`;
  document.getElementById('result').scrollIntoView({behavior:'smooth', block:'nearest'});
}

function markMatch(){
  document.querySelectorAll('#tbody tr').forEach(tr =>
    tr.classList.toggle('match', matchSize && tr.dataset.size === matchSize));
}
function refreshFinder(){
  const l = document.getElementById('lbl-body');
  const bottom = GUIDE[cat].kind === 'bottom';
  l.textContent = bottom
    ? 'Your waist, measured around the natural waistline'
    : 'Your chest, measured around the fullest part';
  document.getElementById('bodyHint').textContent = unit === 'in'
    ? 'In inches. Measure over a t-shirt, not over a jacket, and keep the tape level.'
    : 'In centimetres. Measure over a t-shirt, not over a jacket, and keep the tape level.';
  document.getElementById('i-body').placeholder = unit === 'in' ? (bottom ? '32' : '40') : (bottom ? '81' : '102');
}

/* ============================================================
   FAQ
   ============================================================ */
const FAQS = [
  ['Are these body measurements or garment measurements?',
   'Garment measurements, taken on the finished piece laid flat. That is deliberate: it is the only number that does not change depending on who holds the tape. Use the fit finder above if you would rather work from your own body measurement.'],
  ['Why is the chest written as half times two?',
   'On a flat garment you can only measure across the front, armhole to armhole. That is the half-chest. We double it to give the full circumference, which is what the table shows.'],
  ['I am between two sizes. Which do I take?',
   'Take the larger one. Cotton shrinks 2–3% on the first wash, and a slightly roomy fit reads better than a tight one. The only exception is our baggy tees, which are already cut wide. Size down there if you want them less roomy.'],
  ['Do the sizes run the same across every style?',
   'Within a category, mostly yes. The one exception is the Oversized Hoodie, which is cut on our oversized block. Across categories they differ on purpose: a size L hoodie is cut fuller than a size L shirt, because they are meant to sit differently.'],
  ['Can you make sizes outside this range for a bulk order?',
   'Ask us. Tell us the style, the sizes and the quantity, and we will confirm what is possible and the cost.'],
  ['What size ratio should I order for my shop?',
   'For most Indian markets a 1:2:3:2:1 split across S to XXL works, weighted to M and L. If you sell mainly to college crowds, shift it towards M. Tell us your market and we will suggest a breakdown.'],
  ['How much shrinkage should I plan for?',
   'Two to three percent on cotton after the first wash, mostly in the length. If you are close to the limit of a size, take the next one up.']
];
$('#faq').innerHTML = faqHTML(FAQS);

document.getElementById('i-body').addEventListener('keydown', e => {
  if(e.key === 'Enter'){ e.preventDefault(); findSize(); }
});

/* deep link: size-guide.html#hoodie */
const hash = location.hash.replace('#','');
if(hash && GUIDE[hash]){
  cat = hash;
  [...document.getElementById('tabs').children].forEach(b => b.classList.toggle('on', b.dataset.c === hash));
}

draw();
refreshFinder();

/* the same body inside three cuts */
[['tshirt', 0, 'sk'], ['hoodie', 6, 'gy'], ['baggy', 16, 'ol']].forEach(([c, extra, k], i) => {
  $('#cut' + i).innerHTML = `<div style="width:${72 + extra}%">${garmentSVG(c, PALETTE[k][1])}</div>`;
});
