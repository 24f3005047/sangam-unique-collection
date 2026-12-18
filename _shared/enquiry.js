/* The rate enquiry: pick a colour, say how many of each size, then send it to
   WhatsApp or add it to the list. Used on the product page and in the pop-up
   behind every "Ask the rate" button. Edit _shared/enquiry.js, then run ./build.sh.

   What was chosen is kept as picks: {colourKey: {size: quantity}}. */
const MAX_QTY = 9999;

/* picks -> [{colour, sizes: [[size, qty], ...]}], in the order the product lists them */
const linesOf = (product, picks) => product.colors.map(c => ({
  colour: c,
  sizes: product.sizes.map(s => [s.s, Math.min(MAX_QTY, Math.floor((picks[c.key] || {})[s.s]) || 0)]).filter(([, q]) => q > 0)
})).filter(l => l.sizes.length);
const countOf = lines => lines.reduce((sum, l) => sum + l.sizes.reduce((n, [, q]) => n + q, 0), 0);
const picksHTML = lines => lines.map(l => `<div><b>${l.colour.name}</b> <span data-notr>${l.sizes.map(([s, q]) => `${s} × ${q}`).join(', ')}</span></div>`).join('');

/* a colour with its own photo gets its own link, so the WhatsApp preview matches */
const photoLink = (product, lines) =>
  siteUrl(`p/${product.slug}${lines.length === 1 && lines[0].colour.photo ? '--' + lines[0].colour.key : ''}.html`);
const linesText = lines => lines.map(l => `${l.colour.name}: ${l.sizes.map(([s, q]) => `size ${s} x ${q}`).join(', ')}`);

function enquiryMessage(product, lines){
  return [
    'Hello Sangam Unique Collection, please send me the rate for:',
    '',
    `${product.n} (${product.code})`,
    ...linesText(lines),
    `Total: ${pieces(countOf(lines))}`,
    '',
    photoLink(product, lines)
  ].join('\n');
}

/* spread a total over the sizes in stock; mid uses 1:2:3:2:1, the split the size guide suggests for a shop */
function splitSizes(product, total, mid){
  const sizes = product.sizes.map((s, i) => ({...s, w: mid ? [1, 2, 3, 2, 1][i] || 1 : 1})).filter(s => s.stock);
  const all = sizes.reduce((n, s) => n + s.w, 0);
  const parts = sizes.map(s => ({s: s.s, exact: total * s.w / all}));
  parts.forEach(p => { p.q = Math.floor(p.exact); });
  let left = total - parts.reduce((n, p) => n + p.q, 0);
  [...parts].sort((a, b) => (b.exact - b.q) - (a.exact - a.q)).forEach(p => { if(left-- > 0) p.q++; });
  return Object.fromEntries(parts.map(p => [p.s, p.q]));
}

/* opts: colour, size (already chosen), picks + edit (changing a style on the
   list), guide() opens a size guide, onColour(colour), done() after adding */
function enquiryPicker(root, product, opts = {}){
  const picks = structuredClone(opts.picks || {});
  let colour = product.colors.find(c => c.key === (opts.colour || Object.keys(picks)[0])) || product.colors[0];
  if(product.sizes.some(s => s.s === opts.size)) picks[colour.key] = {[opts.size]: 1};

  root.innerHTML = `
    <div class="eq-label"><span>Colour</span><b class="eq-cname"></b></div>
    <div class="eq-colours" role="group" aria-label="Choose a colour">${product.colors.map(c =>
      `<button type="button" data-c="${c.key}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}"></button>`).join('')}</div>
    <div class="eq-label"><span>How many of each size</span>${opts.guide ? '<button type="button" class="link" data-guide>Size guide</button>' : ''}</div>
    <div class="eq-sizes">${product.sizes.map(s => `
      <div class="eq-size">
        <span><b data-notr>${s.s}</b>${s.stock ? '' : '<small>Out of stock, ask us</small>'}</span>
        <button type="button" data-s="${s.s}" data-step="-1" aria-label="One less, size ${s.s}">−</button>
        <input type="number" min="0" max="${MAX_QTY}" inputmode="numeric" data-s="${s.s}" aria-label="Quantity, size ${s.s}" placeholder="0">
        <button type="button" data-s="${s.s}" data-step="1" aria-label="One more, size ${s.s}">+</button>
      </div>`).join('')}</div>
    <details class="eq-split"><summary>Only know the total? Fill the sizes for me</summary>
      <div><input class="inp" type="number" min="1" max="${MAX_QTY}" inputmode="numeric" placeholder="Total" aria-label="Total pieces in this colour">
        <button type="button" data-split="0">Same in every size</button>
        <button type="button" data-split="1">More of the middle sizes</button></div></details>
    <div class="eq-summary" aria-live="polite"></div>
    <p class="eq-error" role="alert" hidden>Add a quantity for at least one size.</p>
    <div class="eq-go">${opts.edit
      ? '<button type="button" class="btn eq-add">Save changes</button>'
      : `<button type="button" class="eq-send">${WA_ICON}<span>Ask rate on WhatsApp</span></button>
         <button type="button" class="btn ghost eq-add">Add to my list</button>`}</div>
    <p class="eq-note">${opts.edit ? '' : 'Want several styles? Add each one to your list and send them together.'}</p>`;

  function summary(){
    const list = linesOf(product, picks), total = countOf(list);
    $('.eq-summary', root).innerHTML = total
      ? picksHTML(list) + `<div class="eq-total">${pieces(total)} in all</div>`
        + (total < product.moq ? `<small>Wholesale starts at ${product.moq} pieces. Smaller retail orders are welcome.</small>` : '')
      : '';
    if(total) $('.eq-error', root).hidden = true;
  }

  function set(size, value){
    const qty = Math.min(MAX_QTY, Math.max(0, Math.floor(+value) || 0));
    (picks[colour.key] = picks[colour.key] || {})[size] = qty;
    summary();
    return qty;
  }
  const fill = () => root.querySelectorAll('input[data-s]').forEach(i => { i.value = (picks[colour.key] || {})[i.dataset.s] || ''; });

  function show(){
    $('.eq-cname', root).textContent = colour.name;
    root.querySelectorAll('[data-c]').forEach(b => {
      const on = b.dataset.c === colour.key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    fill();
    if(opts.onColour) opts.onColour(colour);
  }

  root.onclick = e => {
    const swatch = e.target.closest('[data-c]');
    if(swatch){ colour = product.colors.find(c => c.key === swatch.dataset.c); show(); return; }

    if(e.target.closest('[data-guide]')){ opts.guide(); return; }

    const step = e.target.closest('[data-step]');
    if(step){
      const input = $(`input[data-s="${step.dataset.s}"]`, root);
      input.value = set(step.dataset.s, (+input.value || 0) + +step.dataset.step) || '';
      return;
    }

    const split = e.target.closest('[data-split]');
    if(split){
      const input = $('.eq-split input', root), total = Math.min(MAX_QTY, Math.floor(+input.value) || 0);
      if(total < 1){ input.focus(); return; }
      picks[colour.key] = splitSizes(product, total, split.dataset.split === '1');
      fill(); summary();
      return;
    }

    const send = e.target.closest('.eq-send'), add = e.target.closest('.eq-add');
    if(!send && !add) return;
    const list = linesOf(product, picks);
    if(!list.length){ $('.eq-error', root).hidden = false; return; }
    if(send){
      waSend(enquiryMessage(product, list));
      enquiryList.remember([{slug: product.slug, picks}]);
      return;
    }
    opts.edit ? enquiryList.replace(product.slug, picks) : enquiryList.add(product.slug, picks);
    if(!opts.edit){
      Object.keys(picks).forEach(k => delete picks[k]);     // ready for the next one
      fill(); summary();
    }
    opts.done?.();
    if(!opts.edit) toast(`${product.n} is on your list`, 'See the list', openList);
  };
  root.oninput = e => {
    if(!e.target.dataset.s) return;
    const qty = set(e.target.dataset.s, e.target.value);
    if(+e.target.value > MAX_QTY) e.target.value = qty;
  };
  /* tidy what was typed once the customer leaves the box: -5 or 2.5 -> what counted */
  root.onchange = e => {
    if(e.target.dataset.s) e.target.value = (picks[colour.key] || {})[e.target.dataset.s] || '';
  };
  root.onkeydown = e => {
    if(e.key === 'Enter' && e.target.closest('.eq-split input')) $('[data-split]', root).click();
  };

  show();
  summary();
}

/* pop-up version, for product cards and for changing a style on the list */
function openEnquiry(slug, opts = {}){
  const product = bySlug(slug);
  if(!product) return;
  const box = popup('eqBox', 'eq-box', 'Ask the rate');
  box.innerHTML = `
    <div class="eq-inner">
      <div class="eq-head">
        <img src="${U(product.img, 600)}" alt="" onerror="this.style.visibility='hidden'">
        <div><b data-notr>${product.n}</b><small>${product.f}</small>
          <a class="link" href="product.html?p=${product.slug}">See photos and details</a></div>
        <button type="button" class="x" aria-label="Close">${CLOSE}</button>
      </div>
      <div class="eq-body"></div>
    </div>`;
  const picture = $('img', box);
  enquiryPicker($('.eq-body', box), product, {
    ...opts,
    onColour: c => { if(c.photo) picture.src = U(c.photo, 600); },
    done: () => { box.close(); opts.done?.(); }
  });
  const from = pressed?.getBoundingClientRect();
  box.showModal();
  /* open from where the pressed button is */
  if(from) box.style.transformOrigin =
    `${from.left + from.width / 2 - (innerWidth - box.offsetWidth) / 2}px ${from.top + from.height / 2 - (innerHeight - box.offsetHeight) / 2}px`;
}
