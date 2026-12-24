/* ============================================================
   HOW MANY PIECES: the pile grows with the slider
   ============================================================ */
const CLOTH = ['bk','iv','ol','nv','mr','sk','gy','pl','sn','rd','mt','ch','bg','tn'];
const tower = $('#tower');
tower.innerHTML = Array.from({length: 24}, (_, i) => `<i style="--n:${i};background:${PALETTE[CLOTH[i % CLOTH.length]][1]}"></i>`).join('');
/* the slider moves in small steps at first and bigger ones later */
const amount = v => { const n = Math.round(1 + 999 * Math.pow(v / 100, 2.75)); return n < 50 ? n : n < 200 ? Math.round(n / 5) * 5 : Math.round(n / 25) * 25; };
let many = 120;
const pileAt = () => PILES.filter(s => many >= s.min).length;            // 0: not a pile yet, 4: the biggest
function weigh(){
  many = amount(+$('#howMany').value);
  $('#many').textContent = many + (many === 1000 ? '+' : '');
  const at = pileAt(), now = PILES[at - 1], next = PILES[at];
  $('#pileSay').innerHTML = `<b>${now ? now.name : 'Not a pile yet'}</b> <span>${next ? `${next.min - many} more for the next size.` : 'It does not get bigger than this.'}</span>`;
  const layers = Math.max(1, Math.round(Math.pow(many / 1000, .42) * 24));
  [...tower.children].forEach((x, i) => x.classList.toggle('up', i < layers));
  $('#howMany').style.setProperty('--v', $('#howMany').value + '%');
}
$('#howMany').oninput = weigh;
$('#useMany').onclick = () => {
  $('#qtyPick').selectedIndex = pileAt() + 1;
  $('#try').scrollIntoView({behavior: calm ? 'auto' : 'smooth'});
  setTimeout(() => $('#eName').focus({preventScroll: true}), calm ? 0 : 700);
};
weigh();

/* ============================================================
   GOOD TO KNOW
   ============================================================ */
const FAQS = [
  ["Is this the shop's website?",
   'No. It is a personal web project that takes a real clothing shop in Nishatganj, Lucknow, as its subject. The shop does not own it, run it or pay for it.'],
  ['Can I buy something here?',
   'No. Nothing on this website is for sale. There are no prices, no orders and no payments.'],
  ['Where does my message go?',
   'Nowhere. The site writes it and shows it to you. You can copy it, or share it in a chat of your own.'],
  ['Are the clothes real?',
   'The styles, fabrics and codes are samples made for this project. The photos come from Unsplash and stand in for them.'],
  ['What is it made with?',
   'Plain HTML, CSS and JavaScript, put together by a small Python script. There is no framework, no server and no database.'],
  ['Why is there no login?',
   'It does not need one. Your list, your hearts and your settings stay in this browser, and the privacy page has a button that clears them.'],
  ['Does it work without internet?',
   'Yes, for the pages you have opened before. You can also add it to the home screen of your phone.'],
  ['Can I send somebody the Hindi version?',
   'Yes. Add ?lang=hi to the end of any address, and it opens in Hindi for them.']
];
$('#faq').innerHTML = faqHTML(FAQS);

/* ============================================================
   THE FORM
   ============================================================ */
const picked = new Set();
$('#catPick').innerHTML =
  CATS.map(c => `<button type="button" data-c="${c.id}" aria-pressed="false">${catIcon(c.id)}<span>${c.name}</span></button>`).join('') +
  `<button type="button" data-c="all" aria-pressed="false">A bit of everything</button>`;
$('#catPick').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  const c = b.dataset.c;
  picked.has(c) ? picked.delete(c) : picked.add(c);
  b.setAttribute('aria-pressed', b.classList.toggle('on'));
  if(picked.size) $('#catErr').hidden = true;
};
$('#qtyPick').innerHTML = '<option value="">Choose a number</option>' + ['1–19', ...PILES.map(p => p.label)].map(n => `<option value="${n} pieces">${n} pieces</option>`).join('');

function sayHello(e){
  e.preventDefault();
  if(!picked.size){
    $('#catErr').hidden = false;
    $('#catPick').scrollIntoView({block:'center'});
    return false;
  }
  const v = id => (document.getElementById(id).value || '').trim();
  showMessage([
    'Hello from the Sangam Unique Collection project!',
    '',
    `Name: ${v('eName')}`,
    `Mobile: ${v('ePhone')}`,
    `City: ${v('eCity')}`,
    `How I got here: ${v('eFrom')}`,
    `Categories: ${[...picked].map(c => c === 'all' ? 'A bit of everything' : CATNAME(c)).join(', ')}`,
    `How many: ${v('qtyPick')}`,
    `Fit: ${v('eFit')}`,
    v('eMsg') && `\nMessage: ${v('eMsg')}`
  ].filter((l, i) => l || i === 1).join('\n'));
  const ok = $('#helloOk');
  ok.textContent = 'Your message is ready. Nothing was sent.';
  ok.classList.add('show');
  return false;
}
