$('#forget').onclick = async () => {
  ['suc-list', 'suc-last', 'suc-saved', 'suc-seen', 'suc-theme', 'suc-lang'].forEach(k => { try { localStorage.removeItem(k); } catch(e){} });
  try {
    for(const k of await caches.keys()) await caches.delete(k);
    for(const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
  } catch(e){}
  enquiryList.items = []; saved.list.clear();
  document.querySelectorAll('.count-dot').forEach(d => { d.hidden = true; });
  toast('Done. Nothing is kept on this device.');
};
