/* Runs before the page is drawn, so it never flashes the wrong theme. The
   visitor's own choice wins; until they make one, it follows their device. */
(function(){
  let t = null;
  try { t = localStorage.getItem('suc-theme'); } catch(e){}
  const dark = t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.classList.add('js');
})();
