/* Hindi. The pages are written in English; when Hindi is chosen, assets/hi.js is
   fetched and every text it knows is swapped, including text added later.
   Anything inside data-notr stays as it is (style names, codes, the message to
   WhatsApp). To change a Hindi word, edit src/data/hindi.js, then run: python tools/build.py */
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
/* assets/hi.js calls this once its words are loaded */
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
/* opened from a Hindi link: that address is the page's own, for search engines */
if(HINDI && /[?&]lang=hi\b/.test(location.search)){
  const c = document.querySelector('link[rel=canonical]');
  if(c && !/[?&]lang=/.test(c.href)) c.href += (c.href.includes('?') ? '&' : '?') + 'lang=hi';
}
if(HINDI) addEventListener('DOMContentLoaded', () => {
  const s = document.createElement('script');
  s.src = 'assets/hi.js';
  s.onerror = () => document.documentElement.classList.remove('wait');
  document.head.append(s);
});
