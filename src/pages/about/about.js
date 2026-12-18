/* the shop window */
$('#window').innerHTML = [['shirt', 'sk'], ['hoodie', 'mr'], ['baggy', 'ol'], ['jacket', 'bk']].map(([c, k]) => `<span>${garmentSVG(c, PALETTE[k][1])}</span>`).join('');

/* ============================================================
   CONTACT FORM
   ============================================================ */
const DEPTS = [
  ['Retail order', 'Sizes, stock, an order you placed, returns and exchanges.'],
  ['Wholesale', 'Rates, quantity slabs, minimums and invoices.'],
  ['Private label', 'Your own label, colour, print or packaging.'],
  ['Complaint', 'This goes straight to the owner.'],
  ['Something else', 'Anything that does not fit above.']
];
let dSel = 0;
document.getElementById('dept').innerHTML =
  DEPTS.map((d,i) => `<button type="button" class="${i===0?'on':''}" onclick="setDept(${i})">${d[0]}</button>`).join('');
function setDept(i){
  dSel = i;
  [...document.getElementById('dept').children].forEach((b,j)=>b.classList.toggle('on', j===i));
  document.getElementById('routed').textContent = DEPTS[i][1];
}
setDept(0);

function sendMsg(e){
  e.preventDefault();
  const msg = document.getElementById('cMsg').value.trim();
  const err = document.getElementById('cErr');
  if(msg.length < 10){ err.classList.add('show'); document.getElementById('cMsg').focus(); return false; }
  err.classList.remove('show');

  const v = id => (document.getElementById(id).value || '').trim();
  const lines = [
    `${DEPTS[dSel][0]}, from the Sangam Unique Collection website`,
    '',
    `Name: ${v('cName')}`,
    `Phone: ${v('cPhone')}`,
    v('cEmail') && `Email: ${v('cEmail')}`,
    `City: ${v('cCity')}`,
    '\n' + msg
  ].filter((l, i) => l || i === 1);
  waSend(lines.join('\n'));

  const ok = document.getElementById('cOk');
  ok.textContent = 'WhatsApp opened with your message. Press send there. If nothing opened, call us on {{PHONE}}.';
  ok.classList.add('show');
  ok.scrollIntoView({behavior:'smooth', block:'center'});
  return false;
}

$('.copy').onclick = e => {
  const b = e.target.closest('[data-copy]'); if(!b) return;
  const done = () => toast('Copied');
  if(navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, () => prompt('Copy this', b.dataset.copy));
  else prompt('Copy this', b.dataset.copy);
};

$('#range').innerHTML = CATS.map(c => `<a href="shop.html?cats=${c.id}">${catIcon(c.id)}<span>${c.name}</span><span class="n">${PRODUCTS.filter(p => p.c === c.id).length}</span></a>`).join('');
