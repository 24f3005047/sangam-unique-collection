/* Search: the same rules for the box in the header and the one in the shop.
   After a change, run: python tools/build.py */
/* what customers call the colours */
const COLOUR_WORDS = {
  Black:'kala kali काला काली', White:'safed सफेद', Ivory:'off white cream', 'Grey Melange':'gray स्लेटी', Navy:'blue neela neeli नेवी नीला नीली', Olive:'green hara hari हरा हरी',
  Tan:'brown bhura भूरा', Maroon:'red lal laal लाल मरून', Plum:'purple baingani बैंगनी', Beige:'cream', Sky:'blue neela neeli asmani आसमानी नीला नीली',
  Rust:'orange', Mint:'green hara hari हरा हरी', Charcoal:'grey gray', Sand:'cream'
};
/* words that mean something we list under another name */
const SAME_AS = {jean:'denim', 'जींस':'denim', 'डेनिम':'denim'};
const plain = s => s.toLowerCase().normalize('NFD').replace(/\u093c/g, '').replace(/\bt[\s-]shirt/g, 'tshirt').replace(/टी[\s-]शर्ट/g, 'टीशर्ट').replace(/[^\p{L}\p{M}\d%]+/gu, ' ').trim();

/* one letter wrong, missing, extra or swapped still counts, in words of 5 letters or more */
function nearly(a, b){
  if(a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, x = a.length, y = b.length;
  while(i < x && a[i] === b[i]) i++;
  while(x > i && y > i && a[x - 1] === b[y - 1]){ x--; y--; }
  return x - i <= 1 && y - i <= 1 || x - i === 2 && y - i === 2 && a[i] === b[i + 1] && a[i + 1] === b[i];
}

const searchText = new Map(PRODUCTS.map(p => {
  const c = CATS.find(x => x.id === p.c);
  return [p, plain([p.n, p.f, c.name, c.words, p.code, ...p.colors.flatMap(x => [x.name, COLOUR_WORDS[x.name] || ''])].join(' ')).split(' ')];
}));
/* best matches first: a hit in the name counts more than one in the fabric or colour */
function findStyles(query){
  const words = plain(query).split(' ').filter(Boolean).map(w => w.length > 3 ? w.replace(/s$/, '') : w).map(w => SAME_AS[w] || w);
  if(!words.length) return [];
  /* spelling mistakes are forgiven only in words the range does not have */
  const unknown = words.filter(w => ![...searchText.values()].some(text => text.some(t => t.startsWith(w))));
  return PRODUCTS.map(p => {
    const text = searchText.get(p), name = plain(p.n).split(' ');
    let score = 0;
    for(const w of words){
      if(name.some(t => t.startsWith(w))) score += 3;
      else if(text.some(t => t.startsWith(w))) score += 2;
      else if(unknown.includes(w) && text.some(t => nearly(w, t.replace(/s$/, '')))) score += 1;
      else return null;
    }
    return {p, score};
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.p.mix - b.p.mix).map(x => x.p);
}

function openSearchBox(){
  const box = popup('findBox', 'find', 'Search');
  box.innerHTML = `<div class="find-bar">${icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.7-4.7"/>')}
      <input type="search" placeholder="Hoodie, linen, olive…" aria-label="Search styles" autocomplete="off" enterkeyhint="search" autofocus>
      <button type="button" class="x" aria-label="Close">${CLOSE}</button></div>
    <div class="find-body" aria-live="polite"></div>`;
  const input = $('input', box), body = $('.find-body', box);
  const hit = p => `<a class="hit" href="${p.slug}.html"><img src="${U(p.img, 600)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
    <div><b data-notr>${p.n}</b><span>${p.f}</span></div></a>`;

  function draw(){
    const q = input.value.trim();
    if(!q){
      const seen = recent.list().slice(0, 4);
      body.innerHTML = `<h3>Go to a category</h3><div class="chips">${SEASONS.map(s => `<a href="${seasonLink(s)}">${catIcon(s.id)}${s.name}</a>`).join('')}${CATS.map(c => `<a href="shop.html?cats=${c.id}">${catIcon(c.id)}${c.name}</a>`).join('')}</div>
        ${seen.length ? `<h3>You looked at</h3><div class="hits">${seen.map(hit).join('')}</div>` : ''}`;
      return;
    }
    const found = findStyles(q);
    body.innerHTML = found.length
      ? `<h3>${styles(found.length)}</h3><div class="hits">${found.slice(0, 8).map(hit).join('')}</div>
         ${found.length > 8 ? `<p style="margin-top:14px"><a class="link" href="shop.html?q=${encodeURIComponent(q)}">See all ${found.length}</a></p>` : ''}`
      : `<div class="empty" style="padding:26px 0"><b>Not on the website</b><p>We may still have it. Ask us on WhatsApp.</p>
         <button type="button" class="btn wa" data-askfor>${WA_ICON}Ask for it</button></div>`;
  }
  box.oninput = draw;
  body.onclick = e => {
    if(e.target.closest('[data-askfor]')) waSend(`Hello Sangam Unique Collection, do you have this: ${input.value.trim()}?`);
  };
  box.onkeydown = e => {
    const all = [...body.querySelectorAll('.hit')], at = all.indexOf(document.activeElement);
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      const next = at + (e.key === 'ArrowDown' ? 1 : -1);
      e.preventDefault();
      (next < 0 ? input : all[Math.min(next, all.length - 1)])?.focus();
    }
    if(e.key === 'Enter' && document.activeElement === input && input.value.trim()) all[0]?.click();
  };
  draw();
  if(!box.open) box.showModal();
  input.focus();
}
document.addEventListener('click', e => { if(e.target.closest?.('.findbtn')) openSearchBox(); });
document.addEventListener('keydown', e => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  if((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)){ e.preventDefault(); openSearchBox(); }
});
