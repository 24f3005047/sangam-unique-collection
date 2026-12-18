/* ============================================================
   SANGAM — SHARED CATALOGUE
   This block is identical in shop.html and product.html.
   Edit it in _shared/catalog.js and re-run build.sh to sync.
   ============================================================ */

/* an id is an Unsplash placeholder; anything with a "/" is our own file */
const U = (id, w) => id.includes('/') ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w || 700}&q=80`;

/* photo pools, one per category ------------------------------------------ */
const POOL = {
  tshirt:    ['1521572163474-6864f9cf17ab','1618354691373-d851c5c3a990','1583743814966-8936f5b7be1a','1576566588028-4147f3842f27','1562157873-818bc0726f68'],
  baggy:     ['1529374255404-311a2a4f1fd9','1616006897093-5e4635c0de35','1622445275992-e7efb32d2257','1622470953794-aa9c70b0fb9d'],
  shirt:     ['1602810320073-1230c46d89d4','1594938291221-94f18cbb5660','1607345366928-199ea26cfe3e','1621072156002-e2fccdc0b176','1563630423918-b58f07336ac9'],
  hoodie:    ['1620799140188-3b2a02fd9a77','1556821840-3a63f95609a7','1578768079052-aa76e52ff62e','1564557287817-3785e38ec1f5'],
  sweatshirt:['1620799140408-edc6dcb6d633','1618354691551-44de113f0164','1565693413579-8ff3fdc1b03b','1633966887768-64f9a867bdba'],
  jacket:    ['1591047139829-d91aecb6caea','1624548140129-74786c5f1279','1602525582399-7ef5f604ff7e','1530862994178-a0cec9eb5388','1629353689974-af4d5c70440f'],
  lower:     ['1552902875-9ac1f9fe0c07','1580906853305-5702e648164e','1602248349525-be667454a880','1571945153237-4929e783af4a'],
  cargo:     ['1548883354-7622d03aca27','1584302052177-2e90841dad6a','1649850874075-49e014357b9d','1594633312681-425c7b97ccd1'],
  short:     ['1591195853828-11db59a44f6b','1617953556171-ac63ba470a02','1585202781044-a34d6d3ba5f5','1617953644310-e690da9be982']
};

const CATS = [
  {id:'tshirt',     name:'T-Shirts',        ico:'👕'},
  {id:'baggy',      name:'Baggy T-Shirts',  ico:'🧍'},
  {id:'shirt',      name:'Shirts',          ico:'👔'},
  {id:'hoodie',     name:'Hoodies',         ico:'🧥'},
  {id:'sweatshirt', name:'Sweatshirts',     ico:'🧶'},
  {id:'jacket',     name:'Jackets',         ico:'🥼'},
  {id:'lower',      name:'Lowers',          ico:'🩳'},
  {id:'cargo',      name:'Cargos',          ico:'👖'},
  {id:'short',      name:'Shorts',          ico:'🩲'}
];
const CATNAME = id => (CATS.find(c => c.id === id) || {name:id}).name;

/* colour palette --------------------------------------------------------- */
const PALETTE = {
  bk:['Black','#0e0e10'], wh:['White','#ffffff'],  iv:['Ivory','#f4efe7'],
  gy:['Grey Melange','#b9b7b2'], nv:['Navy','#1e2a4a'], ol:['Olive','#5b6f52'],
  tn:['Tan','#8b5e3c'],  mr:['Maroon','#6d2434'], pl:['Plum','#7b3f6d'],
  bg:['Beige','#d9c7ae'], sk:['Sky','#a8c7e0'],   rd:['Rust','#b4552d'],
  mt:['Mint','#a9c9b4'],  ch:['Charcoal','#3a3a3e'], sn:['Sand','#e2d3bd']
};

/* real photos, one per colour ---------------------------------------------
   Keyed by product slug, then colour key, everything in quotes:
     'oversized-baggy-tee': {'ol':'photos/baggy-olive.jpg', 'bk':'photos/baggy-black.jpg'},
   A style listed here uses these instead of the placeholder pool, and each
   colour's enquiry link previews its own photo. Run ./build.sh after editing. */
const PHOTOS = {
};

/* raw rows --------------------------------------------------------------- */
/* [ name, cat, fabric, moq, poolIndex, tag, pop, newRank, rating, reviews, colourKeys ]
   No prices live here on purpose: rates depend on the lot and are quoted per enquiry. */
const RAW = [
  ['Essential Cotton Tee',    'tshirt',     '180 GSM combed cotton',     20, 0, 'Bestseller',  98,  4, 4.6, 214, 'bk,wh,nv,gy,ol'],
  ['Pique Polo Tee',          'tshirt',     '220 GSM matty pique',       20, 1, '',            74,  9, 4.4,  86, 'nv,wh,mr,bk'],
  ['Acid Wash Crew Tee',      'tshirt',     '190 GSM garment dyed',      24, 2, 'New',         81,  1, 4.5,  62, 'ch,rd,ol,sk'],
  ['Henley Full Sleeve Tee',  'tshirt',     '200 GSM slub cotton',       20, 3, '',            61, 14, 4.3,  41, 'bg,bk,nv'],
  ['Striped Ringer Tee',      'tshirt',     '180 GSM bio-washed',        24, 4, '',            58, 16, 4.2,  37, 'wh,sk,mr'],

  ['Oversized Baggy Tee',     'baggy',      '240 GSM drop shoulder',     20, 0, 'Hot',         99,  2, 4.8, 176, 'bk,iv,ol,pl,gy'],
  ['Street Graphic Baggy',    'baggy',      '240 GSM puff print',        20, 1, '',            88,  5, 4.6, 121, 'bk,wh,ch'],
  ['Boxy Fit Heavy Tee',      'baggy',      '260 GSM loop knit',         24, 2, 'New',         70,  1, 4.5,  54, 'sn,bk,mt'],
  ['Acid Wash Baggy Tee',     'baggy',      '250 GSM garment dyed',      24, 3, '',            72, 11, 4.4,  48, 'ch,pl,rd'],

  ['Oxford Casual Shirt',     'shirt',      'Yarn dyed cotton oxford',   20, 0, '',            76,  7, 4.5,  93, 'sk,wh,nv,bg'],
  ['Linen Blend Shirt',       'shirt',      '55% linen 45% cotton',      20, 1, 'Bestseller',  91,  3, 4.7, 138, 'iv,sn,ol,sk'],
  ['Flannel Check Shirt',     'shirt',      'Brushed twill flannel',     24, 2, '',            66, 11, 4.3,  57, 'mr,ol,ch'],
  ['Corduroy Overshirt',      'shirt',      '8-wale cotton corduroy',    20, 3, 'New',         69,  1, 4.6,  44, 'tn,ol,ch'],
  ['Half Sleeve Cuban Shirt', 'shirt',      'Rayon viscose blend',       24, 4, '',            63, 13, 4.2,  39, 'iv,sk,mt'],

  ['Fleece Pullover Hoodie',  'hoodie',     '330 GSM brushed fleece',    20, 0, 'Hot',         96,  2, 4.8, 189, 'bk,gy,nv,ol,mr'],
  ['Zipper Hoodie',           'hoodie',     '340 GSM with YKK zip',      20, 1, '',            84,  6, 4.6, 112, 'ch,nv,bk'],
  ['Oversized Hoodie',        'hoodie',     '380 GSM heavy loopback',    24, 2, 'New',         79,  1, 4.7,  68, 'sn,bk,pl,mt'],
  ['Sherpa Lined Hoodie',     'hoodie',     '400 GSM with sherpa inner', 24, 3, '',            73, 10, 4.5,  51, 'bg,ch,ol'],

  ['Crew Neck Sweatshirt',    'sweatshirt', '320 GSM fleece',            20, 0, '',            80,  8, 4.5,  97, 'gy,bk,nv,mr'],
  ['Colour Block Sweatshirt', 'sweatshirt', '340 GSM cut & sew',         24, 1, 'Bestseller',  87,  4, 4.6, 104, 'nv,rd,ol'],
  ['Embroidered Sweatshirt',  'sweatshirt', '330 GSM chest embroidery',  24, 2, '',            68, 10, 4.4,  46, 'bk,bg,pl'],
  ['Half Zip Sweatshirt',     'sweatshirt', '350 GSM with stand collar', 20, 3, 'New',         71,  1, 4.5,  38, 'sn,ch,mt'],

  ['Varsity Bomber Jacket',   'jacket',     'Fleece body, PU sleeves',   20, 0, 'Hot',        100,  1, 4.7, 128, 'bk,iv,tn,ol,pl'],
  ['Puffer Jacket',           'jacket',     'Quilted poly fill',         20, 1, '',            83,  6, 4.6,  91, 'bk,nv,ol'],
  ['Denim Trucker Jacket',    'jacket',     '12 oz washed denim',        20, 2, 'New',         77,  2, 4.5,  63, 'sk,ch,iv'],
  ['Windcheater Jacket',      'jacket',     'Nylon with mesh lining',    24, 3, '',            65, 12, 4.3,  42, 'bk,rd,nv'],

  ['Cotton Jogger Lower',     'lower',      '240 GSM with rib cuff',     20, 0, 'Bestseller',  93,  3, 4.6, 156, 'bk,gy,nv,ol'],
  ['Fleece Track Lower',      'lower',      '300 GSM brushed inner',     20, 1, '',            72,  9, 4.4,  74, 'ch,bk,mr'],
  ['Slim Fit NS Lower',       'lower',      '4-way stretch lycra',       24, 2, '',            64, 12, 4.2,  58, 'bk,nv,gy'],
  ['Wide Leg Sweat Pant',     'lower',      '320 GSM loopback',          24, 3, 'New',         75,  1, 4.5,  40, 'sn,bk,mt'],

  ['Six Pocket Cargo',        'cargo',      'Cotton twill, 8 oz',        20, 0, 'Hot',         95,  2, 4.7, 142, 'ol,bk,bg,ch'],
  ['Relaxed Cargo Pant',      'cargo',      'Ripstop cotton blend',      20, 1, '',            85,  5, 4.5,  88, 'bk,sn,ol'],
  ['Cargo Jogger',            'cargo',      'Twill with elastic hem',    24, 2, 'New',         75,  1, 4.4,  53, 'ch,ol,bk'],
  ['Parachute Cargo Pant',    'cargo',      'Lightweight nylon twill',   24, 3, '',            78,  8, 4.3,  47, 'bg,bk,mt'],

  ['Cotton Lounge Shorts',    'short',      '220 GSM single jersey',     20, 0, '',            78,  7, 4.4,  82, 'bk,gy,nv,ol'],
  ['Cargo Shorts',            'short',      'Twill with side pockets',   20, 1, 'Bestseller',  86,  4, 4.6,  96, 'ol,bg,bk'],
  ['Sports Dry-Fit Shorts',   'short',      'Poly micro mesh',           24, 2, 'New',         69,  1, 4.3,  45, 'bk,nv,rd'],
  ['Denim Shorts',            'short',      '10 oz washed denim',        24, 3, '',            62, 15, 4.2,  33, 'sk,ch,iv']
];

/* sizes ------------------------------------------------------------------ */
const TOP_SIZES    = ['S','M','L','XL','XXL'];
const BOTTOM_SIZES = ['28','30','32','34','36'];
const BOTTOM_CATS  = ['lower','cargo','short'];
const STOCK_CYCLE  = [14, 6, 20, 9, 0];

const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

/* expand ----------------------------------------------------------------- */
const PRODUCTS = RAW.map((r, i) => {
  const [n, c, f, moq, pi, tag, pop, newRank, rate, revs, cols] = r;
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
    n, c, f, moq, tag, pop, newRank, rate, revs,
    img: gallery[0],
    gallery,
    colors: cols.split(',').map(k => ({ key:k, name:PALETTE[k][0], hex:PALETTE[k][1], photo:own[k] || null })),
    // the four slowest-moving styles are fully sold out, so the stock filter has something to do
    sizes: sizeNames.map((s, j) => ({ s, stock: pop <= 63 ? 0 : STOCK_CYCLE[(i + j) % 5] }))
  };
});

const bySlug = s => PRODUCTS.find(p => p.slug === s);
const ALL_SIZES  = [...TOP_SIZES, ...BOTTOM_SIZES];
const ALL_COLORS = Object.keys(PALETTE).filter(k => PRODUCTS.some(p => p.colors.some(c => c.key === k)));
