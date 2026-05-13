
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  function updateCatalog(root){
    const query = ($('[name="q"]', root)?.value || '').toLowerCase();
    const role = $('[name="role"]', root)?.value || '';
    const city = $('[name="city"]', root)?.value || '';
    const demo = $('[name="demo"]', root)?.checked || false;
    let active = 0; if(query) active++; if(role) active++; if(city) active++; if(demo) active++;
    const count = $('[data-active-filter-count]', root); if(count) count.textContent = active;
    let visible = 0;
    $$('[data-profile-card]', root).forEach(card=>{
      const text = (card.dataset.search || card.textContent).toLowerCase();
      const ok = (!query || text.includes(query)) && (!role || card.dataset.role===role) && (!city || card.dataset.city===city) && (!demo || card.dataset.demo==='true');
      card.classList.toggle('is-hidden', !ok); if(ok) visible++;
    });
    const empty = $('[data-filter-empty]', root); if(empty) empty.classList.toggle('is-hidden', visible !== 0);
    const result = $('[data-result-count]', root); if(result) result.textContent = String(visible);
  }
  $$('[data-catalog-filter]').forEach(root=>{
    root.addEventListener('input',()=>updateCatalog(root));
    root.addEventListener('change',()=>updateCatalog(root));
    const reset = $('[data-filter-reset]', root);
    if(reset) reset.addEventListener('click',()=>{ $$('input,select', root).forEach(el=>{ if(el.type==='checkbox') el.checked=false; else el.value=''; }); updateCatalog(root); window.VRToast && window.VRToast('Фильтры сброшены'); });
    updateCatalog(root);
  });
})();
