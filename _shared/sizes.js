/* Finished-garment measurements in inches, laid flat. Used by the size guide
   and the product page. Edit _shared/sizes.js, then run ./build.sh. */

/* base blocks by fit */
const TOP_BLOCK = {
  regular:  [['S',38,26,17,23.5],['M',40,27,17.5,24],['L',42,28,18.5,24.5],['XL',44,29,19.5,25],['XXL',46,30,20.5,25.5]],
  relaxed:  [['S',40,26.5,18,23.5],['M',42,27.5,18.5,24],['L',44,28.5,19.5,24.5],['XL',46,29.5,20.5,25],['XXL',48,30.5,21.5,25.5]],
  oversized:[['S',44,26,20,22],['M',46,27,21,22.5],['L',48,28,22,23],['XL',50,29,23,23.5],['XXL',52,30,24,24]]
};
const BOTTOM_BLOCK = {
  full:  [['28',28,38,29,13.5],['30',30,40,29.5,14],['32',32,42,30,14.5],['34',34,44,30.5,15],['36',36,46,31,15.5]],
  short: [['28',28,38,8,12.5],['30',30,40,8.5,13],['32',32,42,9,13.5],['34',34,44,9.5,14],['36',36,46,10,14.5]]
};

/* per category: which block, which columns, notes */
const GUIDE = {
  tshirt:    {block:'regular',   kind:'top',    fit:'Regular',   note:'Standard crew and polo block. If you like a looser tee, take one size up.'},
  baggy:     {block:'oversized', kind:'top',    fit:'Oversized', note:'Dropped shoulder and a deliberately wide body. Size down if you want it less roomy.'},
  shirt:     {block:'regular',   kind:'top',    fit:'Regular',   note:'Measured with the shirt buttoned. Sleeve is from the shoulder seam to the cuff edge.'},
  hoodie:    {block:'relaxed',   kind:'top',    fit:'Relaxed',   note:'Cut to layer over a tee. Length is taken from the highest shoulder point, excluding the hood.'},
  sweatshirt:{block:'relaxed',   kind:'top',    fit:'Relaxed',   note:'Same block as our hoodies without the hood, so sizes carry across.'},
  jacket:    {block:'relaxed',   kind:'top',    fit:'Relaxed',   note:'Measured over a light layer. Bombers run slightly shorter in the body by design.'},
  lower:     {block:'full',      kind:'bottom', fit:'Regular',   note:'Waist is relaxed, laid flat and doubled. Elastic stretches roughly 4 inches beyond this.'},
  cargo:     {block:'full',      kind:'bottom', fit:'Regular',   note:'Sits at the natural waist. Parachute and relaxed cargos add about 2 inches at the hip.'},
  short:     {block:'short',     kind:'bottom', fit:'Regular',   note:'Inseam is short by design. Lounge shorts run about half an inch longer than sports.'}
};

const TOP_COLS    = ['Size','Chest','Length','Shoulder','Sleeve'];
const BOTTOM_COLS = ['Size','Waist','Hip','Inseam','Leg opening'];

/* the fit for one style: its category's, except where a style is cut differently */
const FIT_OF = p => p.slug === 'oversized-hoodie'
  ? {...GUIDE.hoodie, block:'oversized', fit:'Oversized', note:'Dropped shoulder and a wide body. Size down if you want it less roomy.'}
  : GUIDE[p.c];
