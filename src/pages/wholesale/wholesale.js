/* ============================================================
   HOW MANY PIECES: the pile grows and the slab follows
   ============================================================ */
const CLOTH = ['bk','iv','ol','nv','mr','sk','gy','pl','sn','rd','mt','ch','bg','tn'];
const tower = $('#tower');
tower.innerHTML = Array.from({length: 24}, (_, i) => `<i style="--n:${i};background:${PALETTE[CLOTH[i % CLOTH.length]][1]}"></i>`).join('');
/* the slider moves in small steps at first and bigger ones later */
const amount = v => { const n = Math.round(1 + 999 * Math.pow(v / 100, 2.75)); return n < 50 ? n : n < 200 ? Math.round(n / 5) * 5 : Math.round(n / 25) * 25; };
let many = 120;
function weigh(){
  many = amount(+$('#howMany').value);
  $('#many').textContent = many + (many === 1000 ? '+' : '');
  const at = SLABS.filter(s => many >= s.min).length, now = SLABS[at - 1], next = SLABS[at];
  $('#slabSay').innerHTML = now
    ? `<b>${now.name}, ${now.label} pieces</b> <span>${next ? `${next.min - many} more to reach ${next.label}.` : 'Our largest slab, with the best rate.'}</span>`
    : `<b>Retail quantity</b> <span>Wholesale starts at 20 pieces.</span>`;
  const layers = Math.max(1, Math.round(Math.pow(many / 1000, .42) * 24));
  [...tower.children].forEach((x, i) => x.classList.toggle('up', i < layers));
  $('#howMany').style.setProperty('--v', $('#howMany').value + '%');
}
$('#howMany').oninput = weigh;
$('#askMany').onclick = () => {
  $('#qtyPick').selectedIndex = SLABS.filter(s => many >= s.min).length + 1;
  $('#enquire').scrollIntoView({behavior: calm ? 'auto' : 'smooth'});
  setTimeout(() => $('#eName').focus({preventScroll: true}), calm ? 0 : 700);
};
weigh();

/* ============================================================
   FAQ
   ============================================================ */
const FAQS = [
  ['Is 20 pieces really the minimum?',
   'Yes, for many styles. Some start at 24, and every product page shows its own minimum. You can mix sizes and stock colours freely inside that. For a colour you do not see on the site, ask us first.'],
  ['Can I mix different styles to reach a slab?',
   'That is exactly how the slabs work. They apply to the total pieces on the order, not per style. 60 tees plus 60 hoodies plus 60 cargos is 180 pieces, so the whole order is quoted in the 150–499 slab.'],
  ['Do you ship outside Uttar Pradesh?',
   'All over India. Small lots go by courier and bigger lots by transport. Freight is extra and we tell you the amount before dispatch.'],
  ['What if the goods have a defect?',
   'Check the lot as soon as it arrives and send us photos on WhatsApp. Ask for our return terms before you order, so both sides are clear.'],
  ['Can I put my own brand label on it?',
   'Ask us. It depends on the style and the quantity, so tell us both and we will confirm the minimum and the cost.'],
  ['How do I pay, and is GST included?',
   'Payment terms are agreed when you confirm the order. Rates are quoted without GST and freight, which are added as applicable.'],
  ['Do you sell single pieces?',
   'Yes, we sell retail as well as wholesale. Browse the range on the shop page and message us for anything you like, in any quantity.'],
  ['Why are no prices shown on the site?',
   'Because the rate depends on the size of the lot and any customisation. Rather than post a number that is wrong for most buyers, we quote each order.']
];
$('#faq').innerHTML = faqHTML(FAQS);

/* ============================================================
   ENQUIRY FORM
   ============================================================ */
const picked = new Set();
document.getElementById('catPick').innerHTML =
  CATS.map(c => `<button type="button" data-c="${c.id}" aria-pressed="false">${catIcon(c.id)}<span>${c.name}</span></button>`).join('') +
  `<button type="button" data-c="mixed" aria-pressed="false">Mixed lot</button>`;
document.getElementById('catPick').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  const c = b.dataset.c;
  picked.has(c) ? picked.delete(c) : picked.add(c);
  b.setAttribute('aria-pressed', b.classList.toggle('on'));
  if(picked.size) document.getElementById('catErr').hidden = true;
};

function sendEnq(e){
  e.preventDefault();
  const cats = [...picked].map(c => c === 'mixed' ? 'Mixed lot' : CATNAME(c));
  const ok = document.getElementById('enqOk');
  if(!picked.size){
    document.getElementById('catErr').hidden = false;
    document.getElementById('catPick').scrollIntoView({block:'center'});
    return false;
  }
  const v = id => (document.getElementById(id).value || '').trim();
  const lines = [
    'Wholesale enquiry for Sangam Unique Collection',
    '',
    `Name: ${v('eName')}`,
    v('eShop') && `Business: ${v('eShop')}`,
    `WhatsApp: ${v('ePhone')}`,
    `City: ${v('eCity')}`,
    v('eGst') && `GSTIN: ${v('eGst')}`,
    `Buyer type: ${v('eType')}`,
    `Categories: ${cats.join(', ')}`,
    `Approx. quantity: ${v('qtyPick')}`,
    `Customisation: ${v('eCustom')}`,
    v('enqMsg') && `\nMessage: ${v('enqMsg')}`
  ].filter((l, i) => l || i === 1);
  waSend(lines.join('\n'));
  ok.textContent = 'WhatsApp opened with your enquiry. Press send there. If nothing opened, message us on {{PHONE}}.';
  ok.classList.add('show');
  ok.scrollIntoView({behavior:'smooth', block:'center'});
  return false;
}
