const { chromium } = require('playwright');
const CHROME = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES = ['index.html','shop.html','product.html','wholesale.html','about.html','size-guide.html'];
(async () => {
  const b = await chromium.launch({ executablePath: CHROME });
  const out = {};
  for(const f of PAGES){
    const p = await b.newPage({ viewport:{width:1440,height:1000} });
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if(m.type()==='error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
    await p.goto('file:///root/sangam/'+f, {waitUntil:'domcontentloaded'});
    await p.waitForTimeout(1400);
    const r = await p.evaluate(() => {
      const links = [...document.querySelectorAll('a[href$=".html"], a[href*=".html?"], a[href*=".html#"]')]
        .map(a => a.getAttribute('href').split(/[?#]/)[0]);
      const fabs = [...document.querySelectorAll('.fabs .fab')].map(a => a.className.replace('fab ',''));
      const box = document.querySelector('.fabs')?.getBoundingClientRect();
      return {
        links: [...new Set(links)],
        fabs, fabPos: box ? {right: Math.round(innerWidth-box.right), bottom: Math.round(innerHeight-box.bottom)} : null,
        rupee: document.body.innerText.includes('₹'),
        cartWord: /add to cart|your bag|subtotal|checkout/i.test(document.body.innerText),
        overflowDesktop: document.documentElement.scrollWidth > innerWidth
      };
    });
    await p.setViewportSize({width:390,height:844});
    await p.waitForTimeout(500);
    r.overflowMobile = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth+1);
    r.errs = errs;
    out[f] = r;
    await p.close();
  }
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
