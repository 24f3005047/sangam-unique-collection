/* Drawn garments, one shape per category. Used on the home page rail, in empty
   states and on the "not found" page. --c is the cloth colour.
   After a change, run: python tools/build.py */
const GARMENTS = (() => {
  const hanger = '<path class="hk" d="M120 46V30c0-5 8-6 8-14a8 8 0 0 0-16 0"/>';
  const bar    = '<path class="hk" d="M120 34 62 62M120 34l58 28"/>';
  const clips  = '<path class="hk" d="M120 34v6M66 44h108"/><path class="clip" d="M76 40h12v18H76zM152 40h12v18h-12z"/>';
  /* long sleeves hanging beside the body */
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

/* small line icons in the same shapes, for buttons and lists */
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
