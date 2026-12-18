/* A list with photos and a colour by size table. Opened from a link in a WhatsApp
   message (?l=...) it shows what that customer chose; otherwise it shows the
   list on this device. */
const CODE = new URLSearchParams(location.search).get('l');
const theirs = CODE ? listFromCode(CODE) : null;

function draw(){
  const items = theirs || enquiryList.items, total = items.reduce((n, i) => n + countOf(linesOf(bySlug(i.slug), i.picks)), 0);
  $('#sub').textContent = !items.length ? '' : theirs ? 'The styles, colours and sizes in this enquiry.' : 'Everything on your list, with sizes side by side. Print it or save it as a PDF.';
  if(!items.length){
    $('#acts').innerHTML = '';
    $('#sheet').innerHTML = `<div class="empty">${garmentSVG('lower', '#1e2a4a')}<b>${theirs ? 'This list is empty' : 'Nothing on your list yet'}</b>
      <p>${theirs ? 'The link may have been cut short, or these styles are no longer sold.' : 'Open a style, choose sizes and press “Add to my list”.'}</p><a class="btn" href="shop.html">Choose styles</a></div>`;
    return;
  }
  $('#acts').innerHTML = `<button type="button" class="btn ghost" onclick="print()">Print or save as PDF</button>`
    + (theirs ? '<button type="button" class="btn" data-take>Put on my list</button>' : '<button type="button" class="btn ghost" data-link>Copy link</button>');
  $('#sheet').innerHTML = items.map(item => {
    const p = bySlug(item.slug), lines = linesOf(p, item.picks), own = lines.find(l => l.colour.photo);
    const cell = q => q ? `<td>${q}</td>` : '<td class="nil">0</td>';
    const row = l => { const q = Object.fromEntries(l.sizes); return p.sizes.map(s => cell(q[s.s])).join(''); };
    const sum = s => lines.reduce((n, l) => n + (Object.fromEntries(l.sizes)[s] || 0), 0);
    return `<article><img src="${U(own ? own.colour.photo : p.img, 480, true)}" alt="${p.n}" onerror="this.style.visibility='hidden'">
      <div><h2 data-notr><a href="product.html?p=${p.slug}">${p.n}</a></h2><p class="fabric"><span data-notr>${p.code}</span> · <span>${p.f}</span></p>
      </div><div class="scroll"><table><thead><tr><th>Colour</th>${p.sizes.map(s => `<th data-notr>${s.s}</th>`).join('')}<th>Total</th></tr></thead>
        <tbody>${lines.map(l => `<tr><td><span class="sw" style="background:${l.colour.hex}"></span><span>${l.colour.name}</span></td>${row(l)}<td>${countOf([l])}</td></tr>`).join('')}</tbody>
        ${lines.length > 1 ? `<tfoot><tr><td>Total</td>${p.sizes.map(s => cell(sum(s.s))).join('')}<td>${countOf(lines)}</td></tr></tfoot>` : ''}</table></div></article>`;
  }).join('') + `<div class="sum"><div class="big">${styles(items.length)}, ${pieces(total)}</div>
    ${theirs ? '' : `<button type="button" class="btn wa noprint" data-send>${WA_ICON}Ask all rates on WhatsApp</button>`}</div>`;
}
$('#main').onclick = e => {
  if(e.target.closest('[data-take]')){ theirs.forEach(i => enquiryList.add(i.slug, i.picks)); openList(); }
  if(e.target.closest('[data-link]')) shareLink(siteUrl('list.html?l=' + listCode(enquiryList.items)), 'My list');
  if(e.target.closest('[data-send]')){ waSend(listMessage(enquiryList.items)); enquiryList.remember(enquiryList.items); }
};
document.addEventListener('listchange', () => { if(!theirs) draw(); });
draw();
