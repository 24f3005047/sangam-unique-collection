/* made by tools/build.py from src/, do not edit */
const SITE_URL  = 'https://www.sangamuniquecollection.com';   // the address of the live website
const WA_NUMBER = '919839134898';                             // WhatsApp and calls, with 91 in front
const PHONE     = '+91 98391 34898';                          // the same number, as people read it
const EMAIL     = 'manojomshivbtc@gmail.com';
const HINDI = document.documentElement.lang === 'hi';
let HI = null;
function tr(text){
if(!HI || !text) return text;
const key = text.replace(/\s+/g, ' ').trim();
if(!key) return text;
let out = HI.words[key];
if(out === undefined){
const p = HI.patterns.find(([re]) => re.test(key));
if(!p) return text;
out = key.replace(p[0], p[1]);
}
return text.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + out + b);
}
function trNode(root){
if(root.nodeType === 3){
if(root.parentElement?.closest('script, style, textarea, [data-notr]')) return;
const t = tr(root.data), option = root.parentElement?.closest('option');
if(option && !option.hasAttribute('value')) option.value = option.text;   // forms keep sending English
if(t !== root.data) root.data = t;
return;
}
if(root.nodeType !== 1 || root.closest('script, style, [data-notr]')) return;
[root, ...root.querySelectorAll('[placeholder], [aria-label], [title], [alt]')].forEach(el =>
['placeholder', 'aria-label', 'title', 'alt'].forEach(a => {
const v = el.getAttribute(a), t = v && tr(v);
if(t && t !== v) el.setAttribute(a, t);
}));
const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), texts = [];
while(walk.nextNode()) texts.push(walk.currentNode);
texts.forEach(trNode);
}
function startHindi(dictionary){
HI = dictionary;
trNode(document.body);
document.title = tr(document.title);
new MutationObserver(list => list.forEach(m => {
if(m.type === 'childList') m.addedNodes.forEach(trNode);
else if(m.type === 'characterData') trNode(m.target);
else if(m.target.getAttribute(m.attributeName)){
const v = m.target.getAttribute(m.attributeName), t = tr(v);
if(t !== v) m.target.setAttribute(m.attributeName, t);
}
})).observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['aria-label', 'placeholder']});
document.documentElement.classList.remove('wait');
}
document.querySelectorAll('.lang').forEach(b => {
b.textContent = HINDI ? 'English' : 'हिंदी';
b.lang = HINDI ? 'en' : 'hi';
b.onclick = () => {
const next = HINDI ? 'en' : 'hi', url = new URL(location.href);
try { localStorage.setItem('suc-lang', next); } catch(e){}
if(url.searchParams.has('lang')){ url.searchParams.set('lang', next); location.replace(url); }   // a Hindi link stays a Hindi link
else location.reload();
};
});
if(HINDI && /[?&]lang=hi\b/.test(location.search)){
const c = document.querySelector('link[rel=canonical]');
if(c && !/[?&]lang=/.test(c.href)) c.href += (c.href.includes('?') ? '&' : '?') + 'lang=hi';
}
if(HINDI) addEventListener('DOMContentLoaded', () => {
const s = document.createElement('script');
s.src = 'assets/hi.js?v=25e250e3';
s.onerror = () => document.documentElement.classList.remove('wait');
document.head.append(s);
});
const U = (id, w, jpg) => id.includes('/') ? id : `https://images.unsplash.com/photo-${id}?${jpg ? 'fm=jpg' : 'auto=format'}&fit=crop&w=${w || 700}&q=65`;
const POOL = {
tshirt:    ['1521572163474-6864f9cf17ab','1618354691373-d851c5c3a990','1583743814966-8936f5b7be1a','1576566588028-4147f3842f27','1562157873-818bc0726f68'],
baggy:     ['1529374255404-311a2a4f1fd9','1616006897093-5e4635c0de35','1622445275992-e7efb32d2257','1622470953794-aa9c70b0fb9d'],
shirt:     ['1602810320073-1230c46d89d4','1594938291221-94f18cbb5660','1607345366928-199ea26cfe3e','1621072156002-e2fccdc0b176','1563630423918-b58f07336ac9'],
hoodie:    ['1620799140188-3b2a02fd9a77','1556821840-3a63f95609a7','1578768079052-aa76e52ff62e','1564557287817-3785e38ec1f5'],
sweatshirt:['1620799140408-edc6dcb6d633','1618354691551-44de113f0164','1565693413579-8ff3fdc1b03b','1614975059251-992f11792b9f'],
jacket:    ['1591047139829-d91aecb6caea','1624548140129-74786c5f1279','1602525582399-7ef5f604ff7e','1530862994178-a0cec9eb5388','1629353689974-af4d5c70440f'],
lower:     ['1552902875-9ac1f9fe0c07','1580906853305-5702e648164e','1473966968600-fa801b869a1a','1506629082955-511b1aa562c8'],
cargo:     ['1548883354-7622d03aca27','1584302052177-2e90841dad6a','1649850874075-49e014357b9d','1594633312681-425c7b97ccd1'],
short:     ['1591195853828-11db59a44f6b','1617953556171-ac63ba470a02','1585202781044-a34d6d3ba5f5','1617953644310-e690da9be982']
};
const CATS = [
{id:'tshirt',     name:'T-Shirts',        words:'tee polo round neck ganji summer garmi टीशर्ट पोलो गंजी गर्मी'},
{id:'baggy',      name:'Baggy T-Shirts',  words:'oversized loose tee tshirt drop shoulder summer garmi बैगी टीशर्ट गर्मी'},
{id:'shirt',      name:'Shirts',          words:'kameez formal casual summer garmi शर्ट कमीज गर्मी'},
{id:'hoodie',     name:'Hoodies',         words:'hoody hooded cap sweater winter sardi हुडी स्वेटर सर्दी'},
{id:'sweatshirt', name:'Sweatshirts',     words:'sweater jumper winter sardi स्वेटशर्ट स्वेटर सर्दी'},
{id:'jacket',     name:'Jackets',         words:'coat bomber winter sardi जैकेट कोट सर्दी'},
{id:'lower',      name:'Lowers',          words:'jogger track pant pajama pyjama trouser लोअर पजामा पैंट'},
{id:'cargo',      name:'Cargos',          words:'pant trouser six pocket कार्गो पैंट'},
{id:'short',      name:'Shorts',          words:'half pant nikkar nicker knicker bermuda summer garmi शॉर्ट्स निक्कर हाफ पैंट गर्मी'}
];
const CATNAME = id => (CATS.find(c => c.id === id) || {name:id}).name;
const SEASONS = [
{id:'winter', name:'Winter wear', cats:['hoodie','sweatshirt','jacket']},
{id:'summer', name:'Summer wear', cats:['tshirt','baggy','shirt','short']}
];
const seasonLink = s => 'shop.html?cats=' + s.cats.join(',');
const seasonOf = cats => SEASONS.find(s => s.cats.length === cats.size && s.cats.every(c => cats.has(c)));
const PALETTE = {
bk:['Black','#0e0e10'], wh:['White','#ffffff'],  iv:['Ivory','#f4efe7'],
gy:['Grey Melange','#b9b7b2'], nv:['Navy','#1e2a4a'], ol:['Olive','#5b6f52'],
tn:['Tan','#8b5e3c'],  mr:['Maroon','#6d2434'], pl:['Plum','#7b3f6d'],
bg:['Beige','#d9c7ae'], sk:['Sky','#a8c7e0'],   rd:['Rust','#b4552d'],
mt:['Mint','#a9c9b4'],  ch:['Charcoal','#3a3a3e'], sn:['Sand','#e2d3bd']
};
const PHOTOS = {
};
const RAW = [
['Essential Cotton Tee',    'tshirt',     '180 GSM combed cotton',     20, 0, '', 'bk,wh,nv,gy,ol'],
['Pique Polo Tee',          'tshirt',     '220 GSM matty pique',       20, 1, '', 'nv,wh,mr,bk'],
['Acid Wash Crew Tee',      'tshirt',     '190 GSM garment dyed',      24, 2, '', 'ch,rd,ol,sk'],
['Henley Full Sleeve Tee',  'tshirt',     '200 GSM slub cotton',       20, 3, '', 'bg,bk,nv'],
['Striped Ringer Tee',      'tshirt',     '180 GSM bio-washed',        24, 4, '', 'wh,sk,mr'],
['Oversized Baggy Tee',     'baggy',      '240 GSM drop shoulder',     20, 0, '', 'bk,iv,ol,pl,gy'],
['Street Graphic Baggy',    'baggy',      '240 GSM puff print',        20, 1, '', 'bk,wh,ch'],
['Boxy Fit Heavy Tee',      'baggy',      '260 GSM loop knit',         24, 2, '', 'sn,bk,mt'],
['Acid Wash Baggy Tee',     'baggy',      '250 GSM garment dyed',      24, 3, '', 'ch,pl,rd'],
['Oxford Casual Shirt',     'shirt',      'Yarn dyed cotton oxford',   20, 0, '', 'sk,wh,nv,bg'],
['Linen Blend Shirt',       'shirt',      '55% linen 45% cotton',      20, 1, '', 'iv,sn,ol,sk'],
['Flannel Check Shirt',     'shirt',      'Brushed twill flannel',     24, 2, '', 'mr,ol,ch'],
['Corduroy Overshirt',      'shirt',      '8-wale cotton corduroy',    20, 3, '', 'tn,ol,ch'],
['Half Sleeve Cuban Shirt', 'shirt',      'Rayon viscose blend',       24, 4, '', 'iv,sk,mt'],
['Fleece Pullover Hoodie',  'hoodie',     '330 GSM brushed fleece',    20, 0, '', 'bk,gy,nv,ol,mr'],
['Zipper Hoodie',           'hoodie',     '340 GSM with YKK zip',      20, 1, '', 'ch,nv,bk'],
['Oversized Hoodie',        'hoodie',     '380 GSM heavy loopback',    24, 2, '', 'sn,bk,pl,mt'],
['Sherpa Lined Hoodie',     'hoodie',     '400 GSM with sherpa inner', 24, 3, '', 'bg,ch,ol'],
['Crew Neck Sweatshirt',    'sweatshirt', '320 GSM fleece',            20, 0, '', 'gy,bk,nv,mr'],
['Colour Block Sweatshirt', 'sweatshirt', '340 GSM cut & sew',         24, 1, '', 'nv,rd,ol'],
['Embroidered Sweatshirt',  'sweatshirt', '330 GSM chest embroidery',  24, 2, '', 'bk,bg,pl'],
['Half Zip Sweatshirt',     'sweatshirt', '350 GSM with stand collar', 20, 3, '', 'sn,ch,mt'],
['Varsity Bomber Jacket',   'jacket',     'Fleece body, PU sleeves',   20, 0, '', 'bk,iv,tn,ol,pl'],
['Puffer Jacket',           'jacket',     'Quilted poly fill',         20, 1, '', 'bk,nv,ol'],
['Denim Trucker Jacket',    'jacket',     '12 oz washed denim',        20, 2, '', 'sk,ch,iv'],
['Windcheater Jacket',      'jacket',     'Nylon with mesh lining',    24, 3, '', 'bk,rd,nv'],
['Cotton Jogger Lower',     'lower',      '240 GSM with rib cuff',     20, 0, '', 'bk,gy,nv,ol'],
['Fleece Track Lower',      'lower',      '300 GSM brushed inner',     20, 1, '', 'ch,bk,mr'],
['Slim Fit NS Lower',       'lower',      '4-way stretch lycra',       24, 2, '', 'bk,nv,gy'],
['Wide Leg Sweat Pant',     'lower',      '320 GSM loopback',          24, 3, '', 'sn,bk,mt'],
['Six Pocket Cargo',        'cargo',      'Cotton twill, 8 oz',        20, 0, '', 'ol,bk,bg,ch'],
['Relaxed Cargo Pant',      'cargo',      'Ripstop cotton blend',      20, 1, '', 'bk,sn,ol'],
['Cargo Jogger',            'cargo',      'Twill with elastic hem',    24, 2, '', 'ch,ol,bk'],
['Parachute Cargo Pant',    'cargo',      'Lightweight nylon twill',   24, 3, '', 'bg,bk,mt'],
['Cotton Lounge Shorts',    'short',      '220 GSM single jersey',     20, 0, '', 'bk,gy,nv,ol'],
['Cargo Shorts',            'short',      'Twill with side pockets',   20, 1, '', 'ol,bg,bk'],
['Sports Dry-Fit Shorts',   'short',      'Poly micro mesh',           24, 2, '', 'bk,nv,rd'],
['Denim Shorts',            'short',      '10 oz washed denim',        24, 3, '', 'sk,ch,iv']
];
const TOP_SIZES    = ['S','M','L','XL','XXL'];
const BOTTOM_SIZES = ['28','30','32','34','36'];
const BOTTOM_CATS  = ['lower','cargo','short'];
const SOLD_OUT = {
};
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const perCat = {};
const PRODUCTS = RAW.map((r, i) => {
const [n, c, f, moq, pi, tag, cols] = r;
perCat[c] = (perCat[c] || 0) + 1;
const pool = POOL[c];
const slug = slugify(n);
const own = PHOTOS[slug] || {};
const gallery = Object.values(own).length
? Object.values(own)
: [pool[pi], ...pool.filter((_, j) => j !== pi)].slice(0, 4);
const sizeNames = BOTTOM_CATS.includes(c) ? BOTTOM_SIZES : TOP_SIZES;
return {
i,
slug,
code: 'SUC-' + c.slice(0,3).toUpperCase() + '-' + (1000 + i * 7),
n, c, f, moq, tag,
mix: perCat[c] * 1000 + i,                         // default order: one from each category in turn
img: gallery[0],
gallery,
colors: cols.split(',').map(k => ({ key:k, name:PALETTE[k][0], hex:PALETTE[k][1], photo:own[k] || null })),
sizes: sizeNames.map(s => ({ s, stock: !(SOLD_OUT[slug] === 'all' || (SOLD_OUT[slug] || []).includes(s)) }))
};
});
const bySlug = s => PRODUCTS.find(p => p.slug === s);
const ALL_SIZES  = [...TOP_SIZES, ...BOTTOM_SIZES];
const ALL_COLORS = Object.keys(PALETTE).filter(k => PRODUCTS.some(p => p.colors.some(c => c.key === k)));
const TOP_BLOCK = {
regular:  [['S',38,26,17,23.5],['M',40,27,17.5,24],['L',42,28,18.5,24.5],['XL',44,29,19.5,25],['XXL',46,30,20.5,25.5]],
relaxed:  [['S',40,26.5,18,23.5],['M',42,27.5,18.5,24],['L',44,28.5,19.5,24.5],['XL',46,29.5,20.5,25],['XXL',48,30.5,21.5,25.5]],
oversized:[['S',44,26,20,22],['M',46,27,21,22.5],['L',48,28,22,23],['XL',50,29,23,23.5],['XXL',52,30,24,24]]
};
const BOTTOM_BLOCK = {
full:  [['28',28,38,29,13.5],['30',30,40,29.5,14],['32',32,42,30,14.5],['34',34,44,30.5,15],['36',36,46,31,15.5]],
short: [['28',28,38,8,12.5],['30',30,40,8.5,13],['32',32,42,9,13.5],['34',34,44,9.5,14],['36',36,46,10,14.5]]
};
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
const FIT_OF = p => p.slug === 'oversized-hoodie'
? {...GUIDE.hoodie, block:'oversized', fit:'Oversized', note:'Dropped shoulder and a wide body. Size down if you want it less roomy.'}
: GUIDE[p.c];
const GARMENTS = (() => {
const hanger = '<path class="hk" d="M120 46V30c0-5 8-6 8-14a8 8 0 0 0-16 0"/>';
const bar    = '<path class="hk" d="M120 34 62 62M120 34l58 28"/>';
const clips  = '<path class="hk" d="M120 34v6M66 44h108"/><path class="clip" d="M76 40h12v18H76zM152 40h12v18h-12z"/>';
const armL = 'M74 60C58 66 50 80 46 104L28 222c-1 7 2 10 8 11l16 2c6 1 9-2 10-8l16-98z';
const armR = 'M166 60c16 6 24 20 28 44l18 118c1 7-2 10-8 11l-16 2c-6 1-9-2-10-8l-16-98z';
const cuffs = '<path class="rib" d="M30 213l34 5-2 10c-1 5-4 8-10 7l-16-2c-6-1-9-4-8-11zM210 213l-34 5 2 10c1 5 4 8 10 7l16-2c6-1 9-4 8-11z"/>';
const folds = '<path class="sh" d="M72 132c6 40 4 84-2 122h14c4-44 2-88-12-122zM168 132c-6 40-4 84 2 122h-14c-4-44-2-88 12-122z"/><path class="sh2" d="M104 112c-4 46-6 96-4 144h10c-4-50-4-98-6-144zM142 150c2 36 2 72-2 106h8c4-36 2-72-6-106z"/><path class="hl" d="M122 108c6 48 6 98 2 148h8c6-50 2-100-10-148z"/>';
const tops = (parts) => hanger + bar + parts;
const pants = (parts) => hanger + clips + parts;
const ART = {
tshirt: tops(`
<path class="in" d="M94 54c8 12 44 12 52 0l-4-6H98z"/>
<path class="cl" d="M92 50 64 60C46 67 32 92 22 122c-2 5 0 8 5 10l24 9c4 1 7 0 9-4l10-22c2 46 0 92-4 138 0 6 2 8 8 8 34 4 70 4 92 0 6 0 8-2 8-8-4-46-6-92-4-138l10 22c2 4 5 5 9 4l24-9c5-2 7-5 5-10-10-30-24-55-42-62l-28-10c-6 14-48 14-56 0z"/>
${folds}<path class="rb" d="M92 50c8 18 48 18 56 0l5 2c-8 24-58 24-66 0z"/>
<path class="st" d="M24 125l34 13M216 125l-34 13M68 252c34 4 70 4 104 0M70 115c-2-18-4-34-8-48M170 115c2-18 4-34 8-48"/>`),
baggy: tops(`
<path class="in" d="M96 54c8 10 40 10 48 0l-4-6h-40z"/>
<path class="cl" d="M94 50 58 62C36 70 22 108 14 150c-1 5 1 8 6 9l30 6c4 1 6-1 7-5l7-30c2 42 0 82-2 122 0 6 2 8 8 8 34 4 68 4 100 0 6 0 8-2 8-8-2-40-4-80-2-122l7 30c1 4 3 6 7 5l30-6c5-1 7-4 6-9-8-42-22-80-44-88l-36-12c-6 12-46 12-52 0z"/>
${folds}<path class="rb" d="M94 50c6 16 46 16 52 0l6 2c-8 24-56 24-64 0z"/>
<path class="st" d="M16 152l42 8M224 152l-42 8M64 251c36 4 76 4 112 0M64 130c0-20-4-38-12-56M176 130c0-20 4-38 12-56"/>`),
shirt: tops(`
<path class="cl arm" d="${armL}"/><path class="cl arm" d="${armR}"/>
<path class="in" d="M98 46c6 14 38 14 44 0l-6-6h-32z"/>
<path class="cl" d="M94 48 74 58c-6 4-8 10-8 20 4 56 2 108-2 160 0 8 4 12 14 14 12 8 26 12 42 12s30-4 42-12c10-2 14-6 14-14-4-52-6-104-2-160 0-10-2-16-8-20l-20-10-26 24z"/>
<g transform="matrix(1 0 0 .88 0 12)">${folds}</g>
<path class="rb" d="M96 42 84 56l20 28 16-14zM144 42l12 14-20 28-16-14z"/>
<path class="st" d="M120 70v192M128 78v184M38 214l22 4M202 214l-22 4"/>
<path class="bt" d="M124 92h.1M124 122h.1M124 152h.1M124 182h.1M124 212h.1"/>
<path class="st" d="M140 112h26v26l-13 7-13-7zM140 119h26"/>`),
hoodie: tops(`
<path class="cl arm" d="${armL}"/><path class="cl arm" d="${armR}"/>${cuffs}
<path class="cl" d="M90 56C76 30 92 8 120 8s44 22 30 48l-12 18h-36z"/>
<path class="in" d="M98 58C90 36 102 20 120 20s30 16 22 38l-22 22z"/>
<path class="cl" d="M94 50 74 58c-6 4-8 10-8 20 4 54 2 108-2 162h112c-4-54-6-108-2-162 0-10-2-16-8-20l-20-8c-4 18-14 28-26 30-12-2-22-12-26-30z"/>
${folds}
<path class="rib" d="M64 238h112l1 16c0 5-3 8-8 8H71c-5 0-8-3-8-8z"/>
<path class="sh2" d="M86 180h68l14 46H72z"/><path class="st" d="M86 180h68l14 46M86 180l-14 46"/>
<path class="cord" d="M108 78c-2 18-2 34 0 52M132 78c2 18 2 30 0 44"/>`),
sweatshirt: tops(`
<path class="cl arm" d="${armL}"/><path class="cl arm" d="${armR}"/>${cuffs}
<path class="in" d="M96 52c8 12 40 12 48 0l-4-6h-40z"/>
<path class="cl" d="M92 49 74 58c-6 4-8 10-8 20 4 54 2 108-2 162h112c-4-54-6-108-2-162 0-10-2-16-8-20l-18-9c-6 16-50 16-56 0z"/>
${folds}<path class="rib" d="M92 49c6 18 50 18 56 0l7 3c-8 28-62 28-70 0z"/>
<path class="rib" d="M64 238h112l1 16c0 5-3 8-8 8H71c-5 0-8-3-8-8z"/>
<path class="st" d="M112 73l8 14 8-14"/>`),
jacket: tops(`
<path class="cl arm alt" d="${armL}"/><path class="cl arm alt" d="${armR}"/>${cuffs}
<path class="in" d="M94 44h52c2 24-10 36-26 36S92 68 94 44z"/>
<path class="cl" d="M94 48 74 58c-6 4-8 10-8 20 4 54 2 108-2 162h112c-4-54-6-108-2-162 0-10-2-16-8-20l-20-10c-4 14-14 22-26 22s-22-8-26-22z"/>
${folds}<path class="rib" d="M94 42c2 20 14 32 26 32s24-12 26-32l8 4c0 28-16 42-34 42S86 74 86 46z"/>
<path class="rib" d="M64 238h112l1 16c0 5-3 8-8 8H71c-5 0-8-3-8-8z"/>
<path class="st" d="M120 88v174M78 190l16-26M162 190l-16-26"/>
<path class="bt" d="M126 108h.1M126 136h.1M126 164h.1M126 192h.1M126 220h.1M126 250h.1"/>`),
lower: pants(`
<path class="cl" d="M68 56h104c6 60 8 130 2 196l-34 4c-4-50-8-96-20-138-12 42-16 88-20 138l-34-4c-6-66-4-136 2-196z"/>
<path class="sh" d="M82 74c-6 60-6 120 0 180h12c-4-64-6-120-12-180zM158 74c6 60 6 120 0 180h-12c4-64 6-120 12-180z"/>
<path class="hl" d="M100 120c-6 44-8 88-8 134h6c2-46 4-90 10-130z"/>
<path class="rib" d="M67 50h106l1 16H66zM65 244l36 4-1 14c0 3-2 5-6 4l-24-3c-4 0-6-2-6-6zM175 244l-36 4 1 14c0 3 2 5 6 4l24-3c4 0 6-2 6-6z"/>
<path class="cord" d="M114 64c-2 14-4 24-8 32M126 64c2 12 4 20 8 26"/><path class="st" d="M74 70c0 16-2 28-8 38M166 70c0 16 2 28 8 38"/>`),
cargo: pants(`
<path class="cl" d="M68 54h104c10 60 14 136 8 208h-38c-4-52-10-100-22-144-12 44-18 92-22 144H60c-6-72-2-148 8-208z"/>
<path class="sh" d="M84 74c-8 62-8 124-4 188h12c-4-64-6-124-8-188zM156 74c8 62 8 124 4 188h-12c4-64 6-124 8-188z"/>
<path class="rib" d="M67 50h106l1 12H66z"/>
<path class="rb" d="M56 148h34l-2 46H55zM184 148h-34l2 46h33z"/>
<path class="st" d="M55 160h34M185 160h-34M120 62v52M72 68l12 28M168 68l-12 28M61 254h36M179 254h-36"/><path class="bt" d="M72 160h.1M168 160h.1M120 56h.1"/>`),
short: pants(`
<path class="cl" d="M68 54h104c8 36 14 72 18 110l-50 8c-4-20-10-38-20-54-10 16-16 34-20 54l-50-8c4-38 10-74 18-110z"/>
<path class="sh" d="M84 76c-8 30-14 60-16 90l16 2c0-32 2-62 0-92zM156 76c8 30 14 60 16 90l-16 2c0-32-2-62 0-92z"/>
<path class="hl" d="M104 116c-8 18-12 36-14 54l8 1c2-18 6-36 12-50z"/>
<path class="rib" d="M67 50h106l1 14H66z"/><path class="cord" d="M114 62c-2 12-4 20-8 28M126 62c2 10 4 18 8 24"/>
<path class="st" d="M52 156l50 8M188 156l-50 8M74 68c0 14-4 26-10 34M166 68c0 14 4 26 10 34"/>`)
};
return ART;
})();
const garmentSVG = (cat, hex) =>
`<svg class="garment" viewBox="0 0 240 280" style="--c:${hex}" aria-hidden="true">${GARMENTS[cat]}</svg>`;
const CAT_ICONS = {
tshirt:     'M8.5 4 4 6 2 10.5l3 1.2L6.5 10v10h11V10l1.5 1.7 3-1.2L20 6l-4.5-2a3.6 3.6 0 0 1-7 0Z',
baggy:      'M8.5 4 3.5 6 1.5 13l3.5 1 1-3v9h12v-9l1 3 3.5-1-2-7-5-2a3.6 3.6 0 0 1-7 0Z',
shirt:      'M9 3.5 5 5.5 3 17l2.5.5L7 11v9.5h10V11l1.5 6.5L21 17 19 5.5l-4-2-3 3.5ZM12 7v13.5',
hoodie:     'M8.5 6C7 3 9 2 12 2s5 1 3.5 4M8.5 6 5 7.5 3 18l2.5.5L7 12.5V20.5h10v-8l1.5 6L21 18 19 7.5 15.5 6 12 9.5ZM9 16h6l1 3M9 16l-1 3',
sweatshirt: 'M8.5 4 5 5.5 3 17l2.5.5L7 11v9.5h10V11l1.5 6.5L21 17 19 5.5 15.5 4a3.6 3.6 0 0 1-7 0ZM7 18h10',
jacket:     'M9 3.5 5 5.5 3 17l2.5.5L7 11v9.5h10V11l1.5 6.5L21 17 19 5.5l-4-2a3 3 0 0 1-6 0ZM12 6.5v14M7 18h10',
lower:      'M7 3h10l1 18h-4.5L12 10l-1.5 11H6ZM7 6h10',
cargo:      'M7 3h10l1.5 18H14l-2-11-2 11H5.5ZM7 5.5h10M5.8 13h3.4v4M18.2 13h-3.4v4',
short:      'M6.5 5h11l2 12.5-6 1L12 12l-1.5 6.5-6-1ZM6.5 8h11',
winter:     'M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M9.5 4 12 6.5 14.5 4M9.5 20l2.5-2.5 2.5 2.5M4 10.4l3.4.9-.9 3.4M20 13.6l-3.4-.9.9-3.4',
summer:     'M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8'
};
const catIcon = id => `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="${CAT_ICONS[id]}"/></svg>`;
const $ = (sel, root = document) => root.querySelector(sel);
const pieces = n => `${n} ${n === 1 ? 'piece' : 'pieces'}`;
const styles = n => `${n} ${n === 1 ? 'style' : 'styles'}`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const icon = (path, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
const CLOSE = icon('<path d="M6 6l12 12M18 6L6 18"/>');
const WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.7A13 13 0 1016 3zm0 2.4A10.6 10.6 0 1110.5 25l-.5-.3-3.9 1 1-3.8-.3-.5A10.6 10.6 0 0116 5.4zm-4.6 5c-.2 0-.6.1-.9.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 5 4.3 2.4 1 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3l-.6-.4-1.9-.9c-.3-.1-.5-.2-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8.6 8.6 0 01-2.5-1.6 9.6 9.6 0 01-1.8-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.6v-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4h-.2z"/></svg>';
const store = {
get(key, empty){ try { return JSON.parse(localStorage.getItem(key)) ?? empty; } catch(e){ return empty; } },
set(key, value){ try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){} }
};
function waSend(msg){
window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
buttonProgress();
}
function siteUrl(path){
return /^https?:$/.test(location.protocol) ? new URL(path, location.href).href : SITE_URL + '/' + path;
}
function shareLink(url, title){
if(navigator.share){ navigator.share({title, url}).catch(() => {}); return; }
const byHand = () => window.prompt('Copy this link', url);
if(navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied'), byHand);
else byHand();
}
let toastTimer;
const toastEl = $('#toast');
function toast(msg, action, run){
const t = toastEl;
($('dialog[open]') || document.body).append(t);          // stays visible above an open box
t.textContent = msg;
if(action){
const b = document.createElement('button');
b.className = 'link'; b.style.marginLeft = '14px'; b.textContent = action;
b.onclick = () => { t.classList.remove('show'); run(); };
t.append(b);
}
void t.offsetWidth; t.classList.add('show');
clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), action ? 5000 : 2600);
}
function popup(id, cls, label){
let box = document.getElementById(id);
if(box) return box;
box = document.createElement('dialog');
box.id = id; box.className = cls;
box.setAttribute('aria-label', label);
box.addEventListener('click', e => { if(e.target === box || e.target.closest('.x')) box.close(); });
box.addEventListener('close', () => document.body.append(toastEl));
document.body.append(box);
return box;
}
(function(){
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-left a, .dock a').forEach(a => {
if(a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
});
const form = $('form.form'), cta = $('.nav-cta');
if(form && cta) cta.href = '#' + form.id;
const btn = $('.burger'), bar = $('.topbar');
if(!btn) return;
const menu = document.createElement('nav');
menu.className = 'menu';
menu.setAttribute('aria-label', 'Menu');
menu.innerHTML = [['index.html','Home'], ['shop.html','Shop'], ['wholesale.html','Wholesale'], ['catalogue.html','Catalogue'],
['size-guide.html','Size guide'], ['about.html','About and contact'], ['shop.html?saved=1','Saved styles']]
.map(([href, name]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${name}</a>`).join('')
+ `<hr><a href="tel:+${WA_NUMBER}">Call us</a>
<a href="${esc($('.fab.map').href)}" target="_blank" rel="noopener">Directions to the shop</a>
<button type="button" id="install" hidden>Add to your home screen</button>`;
bar.append(menu);
const isOpen = () => menu.classList.contains('open');
const set = open => {
menu.style.setProperty('--ox', btn.offsetLeft + btn.offsetWidth / 2 - menu.offsetLeft + 'px');
menu.classList.toggle('open', open);
btn.setAttribute('aria-expanded', open);
};
btn.addEventListener('click', () => set(!isOpen()));
menu.addEventListener('click', e => { if(e.target.closest('a, button')) set(false); });
document.addEventListener('click', e => { if(isOpen() && !bar.contains(e.target)) set(false); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && isOpen()){ set(false); btn.focus(); } });
addEventListener('beforeinstallprompt', e => {
e.preventDefault();
const b = $('#install');
b.hidden = false;
b.onclick = () => { e.prompt(); b.hidden = true; };
});
})();
if('serviceWorker' in navigator && location.protocol === 'https:')
addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
(function(){
if(!/^https?:$/.test(location.protocol) || navigator.connection?.saveData) return;
const seen = new Set();
const warm = e => {
const a = e.target.closest?.('a[href]');
if(!a || a.origin !== location.origin || a.pathname === location.pathname || seen.has(a.pathname)) return;
seen.add(a.pathname);
const link = document.createElement('link');
link.rel = 'prefetch';
link.href = a.href;
document.head.appendChild(link);
};
document.addEventListener('pointerover', warm, {passive:true});
document.addEventListener('touchstart', warm, {passive:true});
})();
const inStock = p => p.sizes.some(s => s.stock);
function cardHTML(p){
const src = U(p.img, 600), out = !inStock(p);
return `<article class="card" data-slug="${p.slug}">
<div class="thumb">
${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
${out ? '<div class="oos">Out of stock</div>' : ''}
<a href="${p.slug}.html" aria-label="${p.n}" tabindex="-1"></a>
${heartHTML(p.slug, p.n)}
<img class="${photoClass(src)}" width="600" height="750" loading="lazy" decoding="async" alt="${p.n}" src="${src}" onerror="this.remove()">
</div>
<div class="card-body">
<h3><a href="${p.slug}.html">${p.n}</a></h3>
<p class="fabric">${p.f}</p>
<div class="meta"><span class="dots" role="img" aria-label="${p.colors.map(c => c.name).join(', ')}">${p.colors.map(c => `<span style="background:${c.hex}"></span>`).join('')}</span>
<span class="from">Bulk from ${p.moq}</span></div>
<button class="btn ghost add" type="button" data-ask="${p.slug}">Ask the rate</button>
</div>
</article>`;
}
document.addEventListener('click', e => {
const b = e.target.closest?.('[data-ask]');
if(b) openEnquiry(b.dataset.ask);
});
const faqHTML = list => list.map(([q, a]) => `<div class="item"><button type="button" aria-expanded="false"><span>${q}</span><i>+</i></button><div class="body"><div>${a}</div></div></div>`).join('');
document.addEventListener('click', e => {
const b = e.target.closest?.('.acc .item > button'); if(!b) return;
const open = !b.parentElement.classList.contains('open');
b.closest('.acc').querySelectorAll('.item').forEach(x => {
const on = open && x === b.parentElement;
x.classList.toggle('open', on);
x.firstElementChild.setAttribute('aria-expanded', on);
});
});
const recent = {
list: () => store.get('suc-seen', []).map(bySlug).filter(Boolean),
add(slug){ store.set('suc-seen', [slug, ...store.get('suc-seen', []).filter(s => s !== slug)].slice(0, 9)); }
};
(function(){
const slugIn = url => { try { const s = new URL(url).pathname.match(/([a-z0-9-]+)\.html$/)?.[1]; return s && bySlug(s) ? s : null; } catch(e){ return null; } };
const mark = (e, url) => {
if(!e.viewTransition || $('#shots')) return;           // the product page marks its own photo
const slug = slugIn(url);
const img = slug && [...document.querySelectorAll(`.card[data-slug="${slug}"] .thumb img`)]
.find(i => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
if(!img) return;
img.style.viewTransitionName = 'photo';
const clear = () => { img.style.viewTransitionName = ''; };
e.viewTransition.finished.then(clear, clear);      // also when the browser skips the animation
};
addEventListener('pageswap',   e => mark(e, e.activation?.entry?.url));
addEventListener('pagereveal', e => mark(e, window.navigation?.activation?.from?.url));
})();
function fieldProblem(kind, raw){
const v = raw.trim();
if(!raw) return '';
if(kind === 'name' || kind === 'address-level2'){
const what = kind === 'name' ? 'your name' : 'your city';
const letters = v.match(/\p{L}/gu) || [];
const ok = /^\p{L}[\p{L}\p{M} .'-]{1,49}$/u.test(v)
&& letters.length >= 2 && new Set(letters.map(c => c.toLowerCase())).size > 1;
return ok ? '' : `Please enter ${what} using letters only.`;
}
if(kind === 'tel'){
const digits = v.replace(/[\s\-()]/g, '').replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, '');
const ok = /^[6-9]\d{9}$/.test(digits) && !/^(\d)\1{9}$/.test(digits);
return ok ? '' : 'Please enter a real 10-digit mobile number, starting with 6, 7, 8 or 9.';
}
if(kind === 'gstin'){
return /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/i.test(v) ? '' : 'A GSTIN has 15 characters, like 09ABCDE1234F1Z5. Or leave it empty.';
}
if(kind === 'organization'){
return (v.match(/\p{L}/gu) || []).length >= 2 ? '' : 'Please enter the shop name in words, or leave it empty.';
}
if(kind === 'email'){
return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? '' : 'Please enter a full email address, or leave it empty.';
}
if(kind === 'message'){
const letters = (v.match(/\p{L}/gu) || []).map(c => c.toLowerCase());
return new Set(letters).size >= 3 ? '' : 'Please write your message in words.';
}
return '';
}
(function(){
const fields = document.querySelectorAll('form input[autocomplete="name"], form input[autocomplete="organization"], form input[autocomplete="tel"], form input[autocomplete="email"], form input[autocomplete="address-level2"], form textarea, #eGst');
fields.forEach(el => {
const kind = el.id === 'eGst' ? 'gstin' : el.tagName === 'TEXTAREA' ? 'message' : el.getAttribute('autocomplete');
const check = () => el.setCustomValidity(tr(fieldProblem(kind, el.value)));
el.addEventListener('input', check);
el.addEventListener('change', check);
check();
});
document.querySelectorAll('form .ok').forEach(ok =>
ok.closest('form').addEventListener('input', () => ok.classList.remove('show')));
})();
function setPanel(id, open){
const el = document.getElementById(id);
if(open === el.classList.contains('show')) return;
el.classList.toggle('show', open);
el.inert = !open;
if(open) el.returnTo = document.activeElement;
document.querySelectorAll('.shell, .fabs, .dock').forEach(x => { x.inert = open; });
if(open){
el.querySelector('button').focus({preventScroll:true});
} else el.returnTo?.focus({preventScroll:true});
}
const calm  = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
(function(){
const btn = document.querySelector('.theme'), root = document.documentElement;
if(!btn) return;
const show = () => btn.setAttribute('aria-checked', root.dataset.theme === 'dark');
const change = theme => {
root.classList.add('swap');                           // the page changes at once, only the knob moves
root.dataset.theme = theme;
show();
setTimeout(() => root.classList.remove('swap'), 60);
};
show();
btn.addEventListener('click', () => {
change(root.dataset.theme === 'dark' ? 'light' : 'dark');
try { localStorage.setItem('suc-theme', root.dataset.theme); } catch(e){}
btn.classList.remove('go'); void btn.offsetWidth; btn.classList.add('go');
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
try { if(localStorage.getItem('suc-theme')) return; } catch(err){}
change(e.matches ? 'dark' : 'light');
});
})();
(function(){
const btn = document.querySelector('.nav-cta');
if(!btn || !mouse || calm) return;
const REACH = 70;
let dx = 0, dy = 0;
const move = (x, y) => {
dx = x; dy = y;
btn.style.setProperty('--mx', x + 'px');
btn.style.setProperty('--my', y + 'px');
btn.classList.toggle('pulled', !!(x || y));
};
document.addEventListener('pointermove', e => {
const r = btn.parentElement.getBoundingClientRect();
if(e.clientY > r.bottom + REACH){ if(dx || dy) move(0, 0); return; }
const cx = r.left + btn.offsetLeft - btn.parentElement.offsetLeft + btn.offsetWidth / 2;
const cy = r.top + r.height / 2;
const x = e.clientX - cx, y = e.clientY - cy;
const near = Math.abs(x) < btn.offsetWidth / 2 + REACH && Math.abs(y) < btn.offsetHeight / 2 + REACH;
if(near) move(Math.max(-14, Math.min(14, x * .28)), Math.max(-10, Math.min(10, y * .32)));
else if(dx || dy) move(0, 0);
}, {passive:true});
document.documentElement.addEventListener('pointerleave', () => move(0, 0));
})();
let pressed = null;
document.addEventListener('click', e => { pressed = e.target.closest('button'); }, true);
function buttonProgress(){
const btn = pressed;
if(!btn || !btn.matches('.eq-send, .hold, .progress') || btn.querySelector('.ring')) return;
btn.style.setProperty('--r', btn.offsetHeight / 2 + 'px');
btn.style.setProperty('--pc', getComputedStyle(btn).color);
btn.insertAdjacentHTML('beforeend', '<svg class="ring" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10"/><circle cx="13" cy="13" r="10"/></svg>');
btn.classList.add('morph');
requestAnimationFrame(() => requestAnimationFrame(() => btn.classList.add('prog')));
setTimeout(() => {
btn.querySelector('.ring')?.remove();
btn.classList.remove('prog');
setTimeout(() => btn.classList.remove('morph'), 450);
}, 1500);
}
function holdToSend(btn){
const form = btn.form, text = btn.querySelector('.hold-t'), idle = text.textContent;
const HOLD = 800;
let timer = 0, undo = 0, ready = false;
let skipClick = false;                                  // this press was already dealt with
let asked = 0;                                          // when a quick tap last asked for a second one
const label = (t, back) => {
text.textContent = t;
clearTimeout(undo);
if(back) undo = setTimeout(() => { text.textContent = idle; }, back);
};
const refuse = () => {
btn.classList.remove('nope'); void btn.offsetWidth; btn.classList.add('nope');
form.reportValidity();
};
const send = () => {
asked = 0; pressed = btn;
label(idle);
form.requestSubmit();
};
const stop = () => {
clearTimeout(timer); ready = false;
btn.classList.remove('holding', 'ready');
};
btn.addEventListener('pointerdown', e => {
skipClick = false;
if(e.button || btn.classList.contains('prog')) return;
if(!form.checkValidity()){
timer = setTimeout(() => { skipClick = true; refuse(); }, 350);
return;
}
btn.classList.add('holding');
label('Keep holding…');
timer = setTimeout(() => {
ready = true;
btn.classList.add('ready');
label('Let go to send');
navigator.vibrate?.(15);
}, HOLD);
});
btn.addEventListener('pointerup', e => {
const go = ready && btn.contains(document.elementFromPoint(e.clientX, e.clientY));
const held = btn.classList.contains('holding');
stop();
if(go){ skipClick = true; send(); }
else if(held) label(idle);
});
const cancel = () => { if(btn.classList.contains('holding')) label(idle); stop(); };
btn.addEventListener('pointercancel', cancel);
btn.addEventListener('pointerleave', cancel);
btn.addEventListener('contextmenu', e => e.preventDefault());
btn.addEventListener('keydown', e => { if(e.repeat) e.preventDefault(); });
btn.addEventListener('click', e => {
e.preventDefault();
if(skipClick){ skipClick = false; return; }
if(btn.classList.contains('prog')) return;
if(!form.checkValidity()){ refuse(); return; }
if(!e.detail){                                        // came from the keyboard
if(document.activeElement === btn){ send(); return; }
btn.focus();                                        // Enter was pressed inside a field
if(mouse) label('Press Enter again to send', 5000);
return;
}
if(Date.now() - asked < 5000){ send(); return; }
asked = Date.now();
label('Hold, or tap again to send', 5000);
});
}
function glide(root){
if(!root || root.querySelector(':scope > .glide')) return;
const pill = document.createElement('i');
pill.className = 'glide';
pill.setAttribute('aria-hidden', 'true');
root.classList.add('gl');
root.append(pill);                                      // last, so button positions stay the same
const place = () => {
const all = root.querySelectorAll(':scope > button.on'), on = all[0];
root.classList.toggle('many', all.length > 1);
root.querySelectorAll(':scope > button').forEach(b => b.setAttribute('aria-pressed', b.classList.contains('on')));
pill.style.opacity = on ? 1 : 0;
if(!on) return;
pill.style.width = on.offsetWidth + 'px';
pill.style.height = on.offsetHeight + 'px';
pill.style.transform = `translate(${on.offsetLeft}px,${on.offsetTop}px)`;
if(!pill.classList.contains('set')){ void pill.offsetWidth; pill.classList.add('set'); }
};
place();
new MutationObserver(list => {
if(list.some(m => m.target !== pill && m.target !== root || m.type === 'childList')) place();
}).observe(root, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['class']});
new ResizeObserver(place).observe(root);
document.fonts?.ready.then(place);
}
const shownPhotos = new Set();
const photoClass = src => shownPhotos.has(src) ? 'in' : '';
function photoIn(img){ shownPhotos.add(img.getAttribute('src')); img.classList.add('in'); }
document.addEventListener('load',  e => { if(e.target.tagName === 'IMG') photoIn(e.target); }, true);
document.addEventListener('error', e => { if(e.target.tagName === 'IMG') e.target.classList.add('in'); }, true);
(function(){
if(calm) return;
const live = new Map();                                 // card -> {x, y, tx, ty}
const limit = (v, max) => Math.max(-max, Math.min(max, v));
let running = false;
function frame(){
live.forEach((s, card) => {
s.tx *= .86; s.ty *= .86;
s.x += (s.tx - s.x) * .2; s.y += (s.ty - s.y) * .2;
if(!card.isConnected || Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.tx) + Math.abs(s.ty) < .05){
card.classList.remove('tilt'); card.style.transform = '';
live.delete(card);
return;
}
card.style.transform = `perspective(800px) ${mouse ? 'translateY(-5px) ' : ''}rotateX(${s.x.toFixed(2)}deg) rotateY(${s.y.toFixed(2)}deg)`;
});
running = live.size > 0;
if(running) requestAnimationFrame(frame);
}
function push(card, x, y, max){
const s = live.get(card) || {x:0, y:0, tx:0, ty:0};
s.tx = limit(s.tx + x, max); s.ty = limit(s.ty + y, max);
live.set(card, s);
card.classList.add('tilt');
if(!running){ running = true; requestAnimationFrame(frame); }
}
if(mouse){
let last = null;
document.addEventListener('pointermove', e => {
const card = e.target.closest?.('.card');
if(card && last && last.card === card){
const dt = Math.max(8, e.timeStamp - last.t);
push(card, -(e.clientY - last.y) / dt * 3.2, (e.clientX - last.x) / dt * 3.2, 11);
}
last = card && {card, x:e.clientX, y:e.clientY, t:e.timeStamp};
}, {passive:true});
return;
}
const visible = new Set();
const seen = new IntersectionObserver(list => list.forEach(i =>
i.isIntersecting ? visible.add(i.target) : visible.delete(i.target)));
const watch = () => { visible.clear(); seen.disconnect(); document.querySelectorAll('.card').forEach(c => seen.observe(c)); };
addEventListener('DOMContentLoaded', () => {
watch();
document.querySelectorAll('.grid, .row').forEach(g => new MutationObserver(watch).observe(g, {childList:true}));
});
let y = scrollY, t = 0;
addEventListener('scroll', e => {
const dt = e.timeStamp - t, dy = scrollY - y;
y = scrollY; t = e.timeStamp;
if(dt > 120 || dt <= 0) return;
visible.forEach(card => push(card, -dy / Math.max(8, dt) * 1.1, 0, 7));
}, {passive:true});
})();
const saved = {
list: new Set(store.get('suc-saved', [])),
has(slug){ return this.list.has(slug); },
toggle(slug){
this.list.has(slug) ? this.list.delete(slug) : this.list.add(slug);
store.set('suc-saved', [...this.list]);
document.dispatchEvent(new CustomEvent('savedchange'));
return this.list.has(slug);
}
};
function heartHTML(slug, name){
return `<button class="heart" type="button" data-heart="${slug}" aria-pressed="${saved.has(slug)}" aria-label="Save ${name}">
<span class="hb"><span class="liq"><i></i><i></i></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7 4.2 13a5.1 5.1 0 0 1 7.2-7.2l.6.6.6-.6A5.1 5.1 0 0 1 19.8 13z"/></svg></span></button>`;
}
document.addEventListener('click', e => {
const btn = e.target.closest?.('[data-heart]');
if(!btn) return;
e.preventDefault(); e.stopPropagation();
const on = saved.toggle(btn.dataset.heart);
document.querySelectorAll(`[data-heart="${btn.dataset.heart}"]`).forEach(b => b.setAttribute('aria-pressed', on));
btn.classList.remove('beat');
if(on){ void btn.offsetWidth; btn.classList.add('beat'); toast('Saved', 'See saved styles', () => { location.href = 'shop.html?saved=1'; }); }
}, true);
addEventListener('DOMContentLoaded', () => {
document.querySelectorAll('img[src]').forEach(i => {     // finished before this script was listening
if(i.complete) i.naturalWidth ? photoIn(i) : i.classList.add('in');
});
document.querySelectorAll('.hold').forEach(holdToSend);
document.querySelectorAll('[data-glide]').forEach(glide);
});
const MAX_QTY = 9999;
const linesOf = (product, picks) => product.colors.map(c => ({
colour: c,
sizes: product.sizes.map(s => [s.s, Math.min(MAX_QTY, Math.floor((picks[c.key] || {})[s.s]) || 0)]).filter(([, q]) => q > 0)
})).filter(l => l.sizes.length);
const countOf = lines => lines.reduce((sum, l) => sum + l.sizes.reduce((n, [, q]) => n + q, 0), 0);
const picksHTML = lines => lines.map(l => `<div><b>${l.colour.name}</b> <span data-notr>${l.sizes.map(([s, q]) => `${s} × ${q}`).join(', ')}</span></div>`).join('');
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
function splitSizes(product, total, mid){
const sizes = product.sizes.map((s, i) => ({...s, w: mid ? [1, 2, 3, 2, 1][i] || 1 : 1})).filter(s => s.stock);
const all = sizes.reduce((n, s) => n + s.w, 0);
const parts = sizes.map(s => ({s: s.s, exact: total * s.w / all}));
parts.forEach(p => { p.q = Math.floor(p.exact); });
let left = total - parts.reduce((n, p) => n + p.q, 0);
[...parts].sort((a, b) => (b.exact - b.q) - (a.exact - a.q)).forEach(p => { if(left-- > 0) p.q++; });
return Object.fromEntries(parts.map(p => [p.s, p.q]));
}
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
root.onchange = e => {
if(e.target.dataset.s) e.target.value = (picks[colour.key] || {})[e.target.dataset.s] || '';
};
root.onkeydown = e => {
if(e.key === 'Enter' && e.target.closest('.eq-split input')) $('[data-split]', root).click();
};
show();
summary();
}
function openEnquiry(slug, opts = {}){
const product = bySlug(slug);
if(!product) return;
const box = popup('eqBox', 'eq-box', 'Ask the rate');
box.innerHTML = `
<div class="eq-inner">
<div class="eq-head">
<img src="${U(product.img, 600)}" alt="" onerror="this.style.visibility='hidden'">
<div><b data-notr>${product.n}</b><small>${product.f}</small>
<a class="link" href="${product.slug}.html">See photos and details</a></div>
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
if(from) box.style.transformOrigin =
`${from.left + from.width / 2 - (innerWidth - box.offsetWidth) / 2}px ${from.top + from.height / 2 - (innerHeight - box.offsetHeight) / 2}px`;
}
const SLABS = [
{min:20,  label:'20–49',   name:'Starter lot'},
{min:50,  label:'50–149',  name:'Shop lot'},
{min:150, label:'150–499', name:'Bulk lot'},
{min:500, label:'500+',    name:'Large lot'}
];
const listCode = items => items.map(({slug, picks}) =>
[slug, ...linesOf(bySlug(slug), picks).map(l => [l.colour.key, ...l.sizes.map(([s, q]) => s + 'x' + q)].join('-'))].join('.')).join(',');
const listFromCode = text => cleanList(text.split(',').map(part => {
const [slug, ...colours] = part.split('.');
return {slug, picks: Object.fromEntries(colours.map(c => {
const [key, ...sizes] = c.split('-');
return [key, Object.fromEntries(sizes.map(s => { const at = s.lastIndexOf('x'); return [s.slice(0, at), +s.slice(at + 1)]; }))];
}))};
}));
const cleanList = items => (Array.isArray(items) ? items : []).filter(i => {
const p = i && bySlug(i.slug);
return p && i.picks && typeof i.picks === 'object' && linesOf(p, i.picks).length;
});
function listMessage(items, note){
const total = items.reduce((n, i) => n + countOf(linesOf(bySlug(i.slug), i.picks)), 0);
const build = links => [
`Hello Sangam Unique Collection, please send me the rates for ${items.length === 1 ? 'this style' : `these ${items.length} styles`}:`,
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
const enquiryList = {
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
remember(items){ store.set('suc-last', {when: Date.now(), items}); },
last(){
const l = store.get('suc-last', null), items = cleanList(l?.items);
return items.length ? {when: new Date(l.when), items} : null;
}
};
function slabHTML(total){
const at = SLABS.filter(s => total >= s.min).length, next = SLABS[at];
const fill = i => {                                      // how full each of the four parts of the bar is
const from = i ? SLABS[i].min : 0, to = SLABS[i + 1]?.min;
return total < Math.max(from, 1) ? 0 : to ? Math.min(100, Math.round((total - from) / (to - from) * 100)) : 100;
};
return `<div class="slab"><div class="slab-bar" aria-hidden="true">${SLABS.map((s, i) => `<i style="--f:${fill(i)}%"></i>`).join('')}</div>
${!at ? 'Wholesale starts at 20 pieces. Smaller retail orders are welcome.'
: next ? `You are in the ${SLABS[at - 1].label} slab. ${next.min - total} more to reach ${next.label}.`
: 'You are in the 500+ slab, our largest.'}</div>`;
}
function openList(){
const box = popup('listBox', 'drawer', 'My list');
const view = $('.li-view', box) || box.appendChild(Object.assign(document.createElement('div'), {className: 'li-view'}));
let sent = false;
function draw(){
const items = enquiryList.items, last = enquiryList.last();
const head = text => `<div class="li-head"><div><h2>My list</h2><p>${text}</p></div>
<button type="button" class="x" aria-label="Close">${CLOSE}</button></div>`;
const day = last && last.when.toLocaleDateString('en-IN', {day:'numeric', month:'long'});
const again = last ? `<div class="li-last"><b>Your last enquiry</b>
<p>${styles(last.items.length)}, sent on ${day}</p><button type="button" class="small" data-again>Put it back on my list</button></div>` : '';
if(!items.length){
view.innerHTML = head('Collect styles here and ask for all the rates at once.') + `<div class="li-body"><div class="li-none">
${garmentSVG('hoodie', '#e2d3bd')}<p>Nothing here yet. Open a style, choose sizes and press “Add to my list”.</p>
<a class="btn" href="shop.html">Choose styles</a>${again}</div></div>`;
return;
}
view.innerHTML = head(`${styles(items.length)}, ${pieces(enquiryList.total)}`) + `
<div class="li-body">${items.map(item => {
const p = bySlug(item.slug), lines = linesOf(p, item.picks);
const own = lines.find(l => l.colour.photo);
return `<div class="li" data-slug="${p.slug}"><img src="${U(own ? own.colour.photo : p.img, 600)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
<h3><a href="${p.slug}.html">${p.n}</a></h3><div class="li-picks">${picksHTML(lines)}</div>
<div class="li-act"><b>${pieces(countOf(lines))}</b><button type="button" data-edit>Change</button><button type="button" data-drop>Remove</button></div></div>`;
}).join('')}</div>
<div class="li-foot">${sent ? `
<div class="ok show" style="margin:0 0 12px">WhatsApp opened with your list. Press send there.</div>
<div class="btns"><button type="button" class="btn" data-clear>Start a new list</button><button type="button" class="btn ghost" data-back>Keep this list</button></div>` : `
${slabHTML(enquiryList.total)}
<input class="inp" id="listNote" maxlength="120" autocomplete="off" placeholder="Your name and city (optional)" aria-label="Your name and city (optional)">
<button type="button" class="eq-send">${WA_ICON}<span>Ask all rates on WhatsApp</span></button>
<div class="li-more"><a href="list.html">Open as an order sheet</a><button type="button" data-clear>Clear list</button></div>`}</div>`;
}
box.onclick = e => {
if(e.target.closest('[data-again]')){ enquiryList.set(enquiryList.last().items); draw(); return; }
if(e.target.closest('[data-back]')){ sent = false; draw(); return; }
if(e.target.closest('[data-clear]')){
const was = enquiryList.items;
enquiryList.set([]); sent = false; draw();
toast('List cleared', 'Undo', () => { enquiryList.set(was); draw(); });
return;
}
if(e.target.closest('.eq-send')){
const note = $('#listNote').value.trim();
waSend(listMessage(enquiryList.items, note));
enquiryList.remember(enquiryList.items);
sent = true;
setTimeout(draw, 1900);
return;
}
const row = e.target.closest('.li'), slug = row?.dataset.slug;
const item = enquiryList.items.find(i => i.slug === slug);
if(!item) return;
if(e.target.closest('[data-edit]')) openEnquiry(slug, {edit: true, picks: item.picks, done: draw});
if(e.target.closest('[data-drop]')){
const was = enquiryList.items;
row.classList.add('gone');
enquiryList.set(was.filter(i => i !== item));
setTimeout(draw, calm ? 0 : 240);                   // after the row has faded out
toast(`${bySlug(slug).n} removed`, 'Undo', () => { enquiryList.set(was); draw(); });
}
};
draw();
if(!box.open) box.showModal();
}
document.addEventListener('click', e => { if(e.target.closest?.('.listbtn')) openList(); });
enquiryList.save();
addEventListener('storage', e => {                         // changed in another tab
if(e.key === 'suc-list'){ enquiryList.items = cleanList(store.get('suc-list', [])); enquiryList.save(); }
});
const COLOUR_WORDS = {
Black:'kala kali काला काली', White:'safed सफेद', Ivory:'off white cream', 'Grey Melange':'gray स्लेटी', Navy:'blue neela neeli नेवी नीला नीली', Olive:'green hara hari हरा हरी',
Tan:'brown bhura भूरा', Maroon:'red lal laal लाल मरून', Plum:'purple baingani बैंगनी', Beige:'cream', Sky:'blue neela neeli asmani आसमानी नीला नीली',
Rust:'orange', Mint:'green hara hari हरा हरी', Charcoal:'grey gray', Sand:'cream'
};
const SAME_AS = {jean:'denim', 'जींस':'denim', 'डेनिम':'denim'};
const plain = s => s.toLowerCase().normalize('NFD').replace(/\u093c/g, '').replace(/\bt[\s-]shirt/g, 'tshirt').replace(/टी[\s-]शर्ट/g, 'टीशर्ट').replace(/[^\p{L}\p{M}\d%]+/gu, ' ').trim();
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
function findStyles(query){
const words = plain(query).split(' ').filter(Boolean).map(w => w.length > 3 ? w.replace(/s$/, '') : w).map(w => SAME_AS[w] || w);
if(!words.length) return [];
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
