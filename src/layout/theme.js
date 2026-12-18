/* Runs before the page is drawn, so it never flashes the wrong theme or
   language. The visitor's own choice wins; until they make one, it follows
   their device. */
(function(root){
  const kept = k => { try { return localStorage.getItem(k); } catch(e){ return null; } };
  const theme = kept('suc-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  root.classList.add('js');
  if((kept('suc-lang') || (/^hi\b/.test(navigator.language) ? 'hi' : 'en')) === 'hi'){
    root.lang = 'hi';
    root.classList.add('wait');                           // shown once the Hindi words are in, or after 2 seconds
    setTimeout(() => root.classList.remove('wait'), 2000);
  }
})(document.documentElement);
