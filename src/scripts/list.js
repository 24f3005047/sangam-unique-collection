/* My list: collect several styles, then see them all in one message.
   Kept on this device only. After a change, run: python tools/build.py */

/* how big the pile of clothes on the list is, by its number of pieces */
const PILES = [
  {min:20,  label:'20–49',   name:'Small pile'},
  {min:50,  label:'50–149',  name:'Medium pile'},
  {min:150, label:'150–499', name:'Big pile'},
  {min:500, label:'500+',    name:'Huge pile'}
];

/* ---------- The list as part of a link: list.html?l=slug.bk-Mx10-Lx5,slug2... ---------- */
const listCode = items => items.map(({slug, picks}) =>
  [slug, ...linesOf(bySlug(slug), picks).map(l => [l.colour.key, ...l.sizes.map(([s, q]) => s + 'x' + q)].join('-'))].join('.')).join(',');
const listFromCode = text => cleanList(text.split(',').map(part => {
  const [slug, ...colours] = part.split('.');
  return {slug, picks: Object.fromEntries(colours.map(c => {
    const [key, ...sizes] = c.split('-');
    return [key, Object.fromEntries(sizes.map(s => { const at = s.lastIndexOf('x'); return [s.slice(0, at), +s.slice(at + 1)]; }))];
  }))};
}));

/* drop anything that is no longer in the catalogue */
const cleanList = items => (Array.isArray(items) ? items : []).filter(i => {
  const p = i && bySlug(i.slug);
  return p && i.picks && typeof i.picks === 'object' && linesOf(p, i.picks).length;
});

function listMessage(items, note){
  const total = items.reduce((n, i) => n + countOf(linesOf(bySlug(i.slug), i.picks)), 0);
  const build = links => [
    `Hello! ${items.length === 1 ? 'This is my pick' : `These are my ${items.length} picks`} from the Sangam Unique Collection project:`,
    ...items.flatMap((item, n) => {
      const p = bySlug(item.slug), lines = linesOf(p, item.picks);
      return ['', `${n + 1}. ${p.n} (${p.code})`, ...linesText(lines), pieces(countOf(lines)), ...(links ? [photoLink(p, lines)] : [])];
    }),
    '',
    `Total: ${styles(items.length)}, ${pieces(total)}`,
    ...(note ? [`From: ${note}`] : []),
    '',
    'All photos and sizes on one page:',
    siteUrl('list.html?l=' + listCode(items))
  ].join('\n');
  const full = build(true);
  return encodeURIComponent(full).length < 6000 ? full : build(false);   // a very long link would not open
}

const myList = {
  items: cleanList(store.get('suc-list', [])),
  get total(){ return this.items.reduce((n, i) => n + countOf(linesOf(bySlug(i.slug), i.picks)), 0); },
  save(){
    store.set('suc-list', this.items);
    document.querySelectorAll('.listbtn').forEach(b => {
      const dot = $('.count-dot', b), n = this.items.length;
      dot.textContent = n; dot.hidden = !n;
      b.setAttribute('aria-label', n ? `My list, ${styles(n)}` : 'My list');
    });
    document.dispatchEvent(new CustomEvent('listchange'));
  },
  /* the same style twice becomes one entry, with the quantities added up */
  add(slug, picks){
    const have = this.items.find(i => i.slug === slug);
    if(!have) this.items.push({slug, picks: structuredClone(picks)});
    else Object.entries(picks).forEach(([c, sizes]) => Object.entries(sizes).forEach(([s, q]) => {
      const row = have.picks[c] = have.picks[c] || {};
      row[s] = Math.min(MAX_QTY, (row[s] || 0) + q);
    }));
    this.save();
    document.querySelectorAll('.listbtn').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  },
  replace(slug, picks){
    const at = this.items.findIndex(i => i.slug === slug);
    if(at > -1) this.items[at] = {slug, picks: structuredClone(picks)};
    this.save();
  },
  set(items){ this.items = items; this.save(); },
  /* the last list that became a message, so it can be used again */
  remember(items){ store.set('suc-last', {when: Date.now(), items}); },
  last(){
    const l = store.get('suc-last', null), items = cleanList(l?.items);
    return items.length ? {when: new Date(l.when), items} : null;
  }
};

function pileHTML(total){
  const at = PILES.filter(s => total >= s.min).length, next = PILES[at];
  const fill = i => {                                      // how full each of the four parts of the bar is
    const from = i ? PILES[i].min : 0, to = PILES[i + 1]?.min;
    return total < Math.max(from, 1) ? 0 : to ? Math.min(100, Math.round((total - from) / (to - from) * 100)) : 100;
  };
  return `<div class="heap"><div class="heap-bar" aria-hidden="true">${PILES.map((s, i) => `<i style="--f:${fill(i)}%"></i>`).join('')}</div>
    ${!at ? `${PILES[0].min - total} more for a small pile.`
      : next ? `${PILES[at - 1].name}. ${next.min - total} more for the next size.`
      : 'Huge pile. It does not get bigger than this.'}</div>`;
}

function openList(){
  const box = popup('listBox', 'drawer', 'My list');
  /* drawn inside its own element, so the Undo message in the same box stays */
  const view = $('.li-view', box) || box.appendChild(Object.assign(document.createElement('div'), {className: 'li-view'}));
  function draw(){
    const items = myList.items, last = myList.last();
    const head = text => `<div class="li-head"><div><h2>My list</h2><p>${text}</p></div>
      <button type="button" class="x" aria-label="Close">${CLOSE}</button></div>`;
    const day = last && last.when.toLocaleDateString('en-IN', {day:'numeric', month:'long'});
    const again = last ? `<div class="li-last"><b>Your last list</b>
      <p>${styles(last.items.length)}, from ${day}</p><button type="button" class="small" data-again>Put it back on my list</button></div>` : '';

    if(!items.length){
      view.innerHTML = head('Collect styles here and see them in one message.') + `<div class="li-body"><div class="li-none">
        ${garmentSVG('hoodie', '#e2d3bd')}<p>Nothing here yet. Open a style, choose sizes and press “Add to my list”.</p>
        <a class="btn" href="browse.html">Choose styles</a>${again}</div></div>`;
      return;
    }
    view.innerHTML = head(`${styles(items.length)}, ${pieces(myList.total)}`) + `
      <div class="li-body">${items.map(item => {
        const p = bySlug(item.slug), lines = linesOf(p, item.picks);
        const own = lines.find(l => l.colour.photo);
        return `<div class="li" data-slug="${p.slug}"><img src="${U(own ? own.colour.photo : p.img, 600)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
          <h3><a href="${p.slug}.html">${p.n}</a></h3><div class="li-picks">${picksHTML(lines)}</div>
          <div class="li-act"><b>${pieces(countOf(lines))}</b><button type="button" data-edit>Change</button><button type="button" data-drop>Remove</button></div></div>`;
      }).join('')}</div>
      <div class="li-foot">
        ${pileHTML(myList.total)}
        <input class="inp" id="listNote" maxlength="120" autocomplete="off" placeholder="Your name and city (optional)" aria-label="Your name and city (optional)">
        <button type="button" class="eq-send">${WA_ICON}<span>See it as a message</span></button>
        <div class="li-more"><a href="list.html">Open on one page</a><button type="button" data-clear>Clear list</button></div></div>`;
  }

  box.onclick = e => {
    if(e.target.closest('[data-again]')){ myList.set(myList.last().items); draw(); return; }
    if(e.target.closest('[data-clear]')){
      const was = myList.items;
      myList.set([]); draw();
      toast('List cleared', 'Undo', () => { myList.set(was); draw(); });
      return;
    }
    if(e.target.closest('.eq-send')){
      const note = $('#listNote').value.trim();
      showMessage(listMessage(myList.items, note));
      myList.remember(myList.items);
      return;
    }
    const row = e.target.closest('.li'), slug = row?.dataset.slug;
    const item = myList.items.find(i => i.slug === slug);
    if(!item) return;
    if(e.target.closest('[data-edit]')) openPicker(slug, {edit: true, picks: item.picks, done: draw});
    if(e.target.closest('[data-drop]')){
      const was = myList.items;
      row.classList.add('gone');
      myList.set(was.filter(i => i !== item));
      setTimeout(draw, calm ? 0 : 240);                   // after the row has faded out
      toast(`${bySlug(slug).n} removed`, 'Undo', () => { myList.set(was); draw(); });
    }
  };
  draw();
  if(!box.open) box.showModal();
}
document.addEventListener('click', e => { if(e.target.closest?.('.listbtn')) openList(); });
myList.save();
addEventListener('storage', e => {                         // changed in another tab
  if(e.key === 'suc-list'){ myList.items = cleanList(store.get('suc-list', [])); myList.save(); }
});
