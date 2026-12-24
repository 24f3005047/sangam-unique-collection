/* Runs before the page is drawn, so it never flashes the wrong theme or
   language. A link can ask for a language (?lang=hi); after that the visitor's
   own choice wins; until they make one, it follows their device. */
(function(root){
  const kept = k => { try { return localStorage.getItem(k); } catch(e){ return null; } };
  const theme = kept('suc-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  root.classList.add('js');
  const asked = (/[?&]lang=(hi|en)\b/.exec(location.search) || [])[1];
  if(asked){ try { localStorage.setItem('suc-lang', asked); } catch(e){} }
  if((asked || kept('suc-lang') || (/^hi\b/.test(navigator.language) ? 'hi' : 'en')) === 'hi'){
    root.lang = 'hi';
    root.classList.add('wait');                           // shown once the Hindi words are in, or after 2 seconds
    setTimeout(() => root.classList.remove('wait'), 2000);
  }
})(document.documentElement);

/* The browser may skip the animation between two pages, for example when the
   next one is drawn too early. That is fine, so it is not reported as an error. */
addEventListener('unhandledrejection', e => { if(/transition/i.test(e.reason?.message)) e.preventDefault(); });
