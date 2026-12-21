/* nothing picked means everything. The choice is kept in the address (?cats=hoodie,jacket), so a shared link opens the same catalogue */
const picked = new Set((new URLSearchParams(location.search).get('cats') || '').split(',').filter(id => CATS.some(c => c.id === id)));
$('#cats').innerHTML = CATS.map(c => `<button type="button" data-c="${c.id}" class="${picked.has(c.id) ? 'on' : ''}" aria-pressed="${picked.has(c.id)}">${catIcon(c.id)}<span>${c.name}</span></button>`).join('');
$('#cats').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  picked.has(b.dataset.c) ? picked.delete(b.dataset.c) : picked.add(b.dataset.c);
  b.setAttribute('aria-pressed', b.classList.toggle('on'));
  try { history.replaceState(null, '', location.pathname + (picked.size ? '?cats=' + [...picked].join(',') : '')); } catch(e){}
  draw();
};
function draw(){
  $('#book').innerHTML = CATS.filter(c => !picked.size || picked.has(c.id)).map(c => {
    const list = PRODUCTS.filter(p => p.c === c.id);
    return `<h2>${c.name}<small>${styles(list.length)}</small></h2><div class="page">${list.map(p => `
      <a class="item-c" href="${p.slug}.html"><img src="${U(p.img, 480, true)}" alt="${p.n}" loading="lazy" onerror="this.style.visibility='hidden'">
        <h3 data-notr>${p.n}</h3><p>${p.f}</p>
        <div class="dots">${p.colors.map(x => `<span style="background:${x.hex}" title="${x.name}"></span>`).join('')}</div>
        <p>${p.colors.map(x => `<span>${x.name}</span>`).join(', ')}</p>
        <p data-notr>${p.sizes[0].s} – ${p.sizes[p.sizes.length - 1].s}</p>
        <p>Bulk from ${p.moq} pieces</p><p data-notr>${p.code}</p></a>`).join('')}</div>`;
  }).join('');
}
$('#made').textContent = location.hostname + ' · ' + new Date().toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'});
/* photos further down have not loaded yet when somebody prints straight away */
addEventListener('beforeprint', () => document.querySelectorAll('#book img').forEach(i => { i.loading = 'eager'; }));
draw();
