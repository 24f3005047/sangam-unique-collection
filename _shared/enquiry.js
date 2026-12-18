/* The rate enquiry: pick a colour, say how many of each size, send it to
   WhatsApp. Used on the product page and in the pop-up behind every Enquire
   button. Edit _shared/enquiry.js, then run ./build.sh. */

function enquiryMessage(product, lines){
  const total = lines.reduce((sum, l) => sum + l.sizes.reduce((n, [, q]) => n + q, 0), 0);
  /* a colour with its own photo gets its own link, so the preview matches */
  const own = lines.length === 1 && lines[0].colour.photo ? '--' + lines[0].colour.key : '';
  return [
    'Hello Sangam Unique Collection, please send me the rate for:',
    '',
    `${product.n} (${product.code})`,
    ...lines.map(l => `${l.colour.name}: ${l.sizes.map(([s, q]) => `size ${s} x ${q}`).join(', ')}`),
    `Total: ${total} ${total === 1 ? 'piece' : 'pieces'}`,
    '',
    /* WhatsApp builds the photo preview from this link */
    siteUrl(`p/${product.slug}${own}.html`)
  ].join('\n');
}

function enquiryPicker(root, product, opts = {}){
  const MAX = 9999;
  const picks = {};                                    // colour key -> {size: qty}
  let colour = product.colors.find(c => c.key === opts.colour) || product.colors[0];
  if(product.sizes.some(s => s.s === opts.size)) picks[colour.key] = {[opts.size]: 1};

  root.innerHTML = `
    <div class="eq-label">Colour<b class="eq-cname"></b></div>
    <div class="eq-colours" role="group" aria-label="Choose a colour">${product.colors.map(c =>
      `<button type="button" data-c="${c.key}" style="background:${c.hex}" title="${c.name}" aria-label="Colour: ${c.name}"></button>`).join('')}</div>
    <div class="eq-label">How many of each size</div>
    <div class="eq-sizes">${product.sizes.map(s => `
      <div class="eq-size">
        <span><b>${s.s}</b>${s.stock ? '' : '<small>Out of stock, ask us</small>'}</span>
        <button type="button" data-s="${s.s}" data-step="-1" aria-label="One less, size ${s.s}">−</button>
        <input type="number" min="0" max="${MAX}" inputmode="numeric" data-s="${s.s}" aria-label="Quantity, size ${s.s}" placeholder="0">
        <button type="button" data-s="${s.s}" data-step="1" aria-label="One more, size ${s.s}">+</button>
      </div>`).join('')}</div>
    <div class="eq-summary" aria-live="polite"></div>
    <p class="eq-error" role="alert" hidden>Add a quantity for at least one size.</p>
    <button type="button" class="eq-send">Ask rate on WhatsApp</button>
    <p class="eq-note">WhatsApp opens with your list written out. Press send there.</p>`;

  const lines = () => product.colors.map(c => ({
    colour: c,
    sizes: product.sizes.map(s => [s.s, (picks[c.key] || {})[s.s] || 0]).filter(([, q]) => q > 0)
  })).filter(l => l.sizes.length);

  function summary(){
    const list = lines();
    const total = list.reduce((sum, l) => sum + l.sizes.reduce((n, [, q]) => n + q, 0), 0);
    root.querySelector('.eq-summary').innerHTML = total
      ? list.map(l => `<div><b>${l.colour.name}</b> ${l.sizes.map(([s, q]) => `${s} × ${q}`).join(', ')}</div>`).join('')
        + `<div class="eq-total">${total} ${total === 1 ? 'piece' : 'pieces'} in all</div>`
        + (total < product.moq ? `<small>Wholesale starts at ${product.moq} pieces. Smaller retail orders are welcome.</small>` : '')
      : '';
    if(total) root.querySelector('.eq-error').hidden = true;
  }

  function set(size, value){
    const qty = Math.min(MAX, Math.max(0, Math.floor(+value) || 0));
    (picks[colour.key] = picks[colour.key] || {})[size] = qty;
    summary();
    return qty;
  }

  function show(){
    root.querySelector('.eq-cname').textContent = colour.name;
    root.querySelectorAll('[data-c]').forEach(b => {
      const on = b.dataset.c === colour.key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    root.querySelectorAll('input').forEach(i => i.value = (picks[colour.key] || {})[i.dataset.s] || '');
    if(opts.onColour) opts.onColour(colour);
  }

  root.onclick = e => {
    const swatch = e.target.closest('[data-c]');
    if(swatch){ colour = product.colors.find(c => c.key === swatch.dataset.c); show(); return; }

    const step = e.target.closest('[data-step]');
    if(step){
      const input = root.querySelector(`input[data-s="${step.dataset.s}"]`);
      input.value = set(step.dataset.s, (+input.value || 0) + +step.dataset.step) || '';
      return;
    }

    if(e.target.closest('.eq-send')){
      const list = lines();
      if(!list.length){ root.querySelector('.eq-error').hidden = false; return; }
      waSend(enquiryMessage(product, list));
    }
  };
  root.oninput = e => {
    if(!e.target.dataset.s) return;
    const qty = set(e.target.dataset.s, e.target.value);
    if(+e.target.value > MAX) e.target.value = qty;
  };

  /* tidy what was typed once the customer leaves the box: -5 or 2.5 -> what counted */
  root.onchange = e => {
    if(e.target.dataset.s) e.target.value = (picks[colour.key] || {})[e.target.dataset.s] || '';
  };

  show();
  summary();
}

/* pop-up version, for product cards */
function openEnquiry(slug, opts){
  const product = bySlug(slug);
  if(!product) return;
  let box = document.getElementById('eqBox');
  if(!box){
    box = document.createElement('dialog');
    box.id = 'eqBox';
    box.className = 'eq-box';
    box.setAttribute('aria-labelledby', 'eqTitle');
    box.addEventListener('click', e => { if(e.target === box || e.target.closest('.eq-x')) box.close(); });
    document.body.appendChild(box);
  }
  box.innerHTML = `
    <div class="eq-inner">
      <div class="eq-head">
        <img src="${U(product.img, 200)}" alt="" onerror="this.style.visibility='hidden'">
        <div><b id="eqTitle">${product.n}</b><small>${product.f}</small>
          <a href="product.html?p=${product.slug}">See all photos</a></div>
        <button type="button" class="eq-x" aria-label="Close">×</button>
      </div>
      <div class="eq-body"></div>
    </div>`;
  const picture = box.querySelector('img');
  enquiryPicker(box.querySelector('.eq-body'), product, {
    ...opts,
    onColour: c => { if(c.photo) picture.src = U(c.photo, 200); }
  });
  box.showModal();
  /* open from where the pressed button is */
  const from = pressed?.getBoundingClientRect();
  if(from) box.style.transformOrigin =
    `${from.left + from.width / 2 - (innerWidth - box.offsetWidth) / 2}px ${from.top + from.height / 2 - (innerHeight - box.offsetHeight) / 2}px`;
}
