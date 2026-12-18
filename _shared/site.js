/* Shared by all six pages. Edit _shared/site.js, then run ./build.sh. */
const SITE_URL  = 'https://www.sangamuniquecollection.com';  // change once the domain is bought
const WA_NUMBER = '919839134898';

function waSend(msg){
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

/* Full web address of a page on this site. Uses wherever the site is being
   served from; a double-clicked file has no web address, so it falls back. */
function siteUrl(path){
  return /^https?:$/.test(location.protocol) ? new URL(path, location.href).href : SITE_URL + '/' + path;
}

function shareLink(url, title){
  if(navigator.share){ navigator.share({title, url}).catch(() => {}); return; }
  const byHand = () => window.prompt('Copy this link', url);
  if(navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied'), byHand);
  else byHand();
}

/* phone menu behind the three-line button */
(function(){
  const btn = document.querySelector('.burger'), bar = document.querySelector('.topbar');
  if(!btn || !bar) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const menu = document.createElement('nav');
  menu.className = 'menu';
  menu.setAttribute('aria-label', 'Menu');
  menu.hidden = true;
  menu.innerHTML = [['index.html','Home'], ['shop.html','Shop'], ['wholesale.html','Wholesale'],
                    ['about.html','About & contact'], ['size-guide.html','Size guide']]
    .map(([href, name]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  bar.appendChild(menu);

  const set = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => set(menu.hidden));
  menu.addEventListener('click', e => { if(e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if(!bar.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') set(false); });
})();
