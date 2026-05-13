
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  function toast(message){
    let stack = $('.vr-toast-stack');
    if(!stack){ stack = document.createElement('div'); stack.className='vr-toast-stack'; document.body.appendChild(stack); }
    const item = document.createElement('div'); item.className='vr-toast'; item.textContent = message;
    stack.appendChild(item); setTimeout(()=>item.remove(), 3200);
  }
  window.VRToast = toast;
  $$('[data-vr-year]').forEach(el=>el.textContent = new Date().getFullYear());

  $$('.vr-mobile-toggle').forEach(btn=>{
    const header = btn.closest('.vr-header');
    const controls = btn.getAttribute('aria-controls');
    btn.addEventListener('click',()=>{
      const open = !header.classList.contains('is-open');
      header.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click',(e)=>{
      if(header && header.classList.contains('is-open') && !header.contains(e.target)){
        header.classList.remove('is-open'); btn.setAttribute('aria-expanded','false');
      }
    });
  });


  // LK notifications popover
  document.addEventListener('click', e=>{
    const toggle = e.target.closest('[data-notifications-toggle]');
    if(toggle){
      const root = toggle.closest('[data-notifications]');
      const open = !root.classList.contains('is-open');
      document.querySelectorAll('[data-notifications].is-open').forEach(n=>{ n.classList.remove('is-open'); const b=n.querySelector('[data-notifications-toggle]'); if(b) b.setAttribute('aria-expanded','false'); });
      root.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      return;
    }
    document.querySelectorAll('[data-notifications].is-open').forEach(n=>{ if(!n.contains(e.target)){ n.classList.remove('is-open'); const b=n.querySelector('[data-notifications-toggle]'); if(b) b.setAttribute('aria-expanded','false'); }});
  });

  $$('.vr-state-switcher').forEach(group=>{
    const scope = group.closest('.vr-ui-states') || document;
    group.addEventListener('click', e=>{
      const btn = e.target.closest('[data-state-target]'); if(!btn) return;
      group.querySelectorAll('button').forEach(b=>b.classList.remove('is-active'));
      btn.classList.add('is-active');
      $$('.vr-screen-state', scope).forEach(s=>s.classList.remove('is-active'));
      const target = document.getElementById(btn.dataset.stateTarget);
      if(target) target.classList.add('is-active');
    });
  });

  let lastFocus = null;
  function openModal(sel){
    const modal = typeof sel === 'string' ? $(sel) : sel; if(!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open'); document.body.classList.add('vr-body-locked');
    const dialog = $('[role="dialog"]', modal) || $('.vr-modal', modal);
    if(dialog){ dialog.setAttribute('tabindex','-1'); dialog.focus(); }
  }
  function closeModal(modal){
    modal.classList.remove('is-open'); document.body.classList.remove('vr-body-locked');
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click', e=>{
    const open = e.target.closest('[data-modal-open]');
    if(open){ e.preventDefault(); openModal(open.dataset.modalOpen); }
    const close = e.target.closest('[data-modal-close]');
    if(close){ const m = close.closest('.vr-modal-backdrop'); if(m) closeModal(m); }
    if(e.target.classList.contains('vr-modal-backdrop')) closeModal(e.target);
    const toastBtn = e.target.closest('[data-toast]'); if(toastBtn) toast(toastBtn.dataset.toast || 'Действие выполнено');
    const copyBtn = e.target.closest('[data-copy]');
    if(copyBtn){
      const value = copyBtn.dataset.copy; if(navigator.clipboard && value) navigator.clipboard.writeText(value).catch(()=>{});
      toast(copyBtn.dataset.copyMessage || 'Скопировано');
    }
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ $$('.vr-modal-backdrop.is-open').forEach(closeModal); document.querySelectorAll('[data-notifications].is-open').forEach(n=>{ n.classList.remove('is-open'); const b=n.querySelector('[data-notifications-toggle]'); if(b) b.setAttribute('aria-expanded','false'); }); document.querySelectorAll('.vr-header.is-open').forEach(h=>{ h.classList.remove('is-open'); const b=h.querySelector('.vr-mobile-toggle'); if(b) b.setAttribute('aria-expanded','false'); }); } });

  $$('[data-confirm-action]').forEach(btn=>btn.addEventListener('click',()=>toast(btn.dataset.confirmAction)));
})();

// Working prototype helpers across all legacy and P1 pages.
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  function getFieldToken(el){
    if(el.type === 'checkbox') return el.checked ? (el.dataset.filterToken || el.value || el.name || '') : '';
    if(el.tagName === 'SELECT'){
      const opt = el.selectedOptions && el.selectedOptions[0];
      if(!el.value) return '';
      return ((el.value || '') + ' ' + (opt ? opt.textContent : '')).trim();
    }
    return (el.value || '').trim();
  }

  function initWorkFilter(toolbar){
    if(toolbar.dataset.workFilterInit === 'true') return;
    toolbar.dataset.workFilterInit = 'true';
    const main = toolbar.closest('main') || document;
    let results = main.querySelector('[data-work-results]');
    if(!results){
      results = toolbar.closest('section')?.nextElementSibling;
      if(results) results.setAttribute('data-work-results','');
    }
    if(!results) return;
    let summary = toolbar.nextElementSibling;
    if(!summary || !summary.classList || !summary.classList.contains('vr-work-filter-summary')){
      summary = document.createElement('div');
      summary.className = 'vr-work-filter-summary';
      summary.innerHTML = '<span>Найдено: <strong data-work-count>0</strong></span><button class="vr-button vr-button--ghost" type="button" data-work-reset>Сбросить</button>';
      toolbar.insertAdjacentElement('afterend', summary);
    }
    let empty = results.querySelector('[data-work-empty]');
    if(!empty){
      empty = document.createElement('div');
      empty.className = 'vr-empty vr-work-empty is-hidden';
      empty.setAttribute('data-work-empty','');
      empty.innerHTML = '<strong>Ничего не найдено</strong><p class="vr-small vr-muted">Сбросьте фильтры или расширьте условия поиска.</p>';
      results.appendChild(empty);
    }
    function cards(){
      return $$('[data-work-card]', results).concat($$('article.vr-card:not([data-work-card])', results)).filter((v,i,a)=>a.indexOf(v)===i && !v.hasAttribute('data-work-empty'));
    }
    function apply(){
      const fields = $$('input,select,textarea', toolbar);
      const tokens = fields.map(getFieldToken).filter(Boolean).map(v=>v.toLowerCase());
      let visible = 0;
      cards().forEach(card=>{
        const haystack = ((card.dataset.search || '') + ' ' + card.textContent).toLowerCase();
        const ok = tokens.every(token => haystack.includes(token));
        card.classList.toggle('is-hidden', !ok);
        if(ok) visible++;
      });
      const count = main.querySelector('[data-work-count]');
      if(count) count.textContent = String(visible);
      empty.classList.toggle('is-hidden', visible !== 0);
    }
    toolbar.addEventListener('input', apply);
    toolbar.addEventListener('change', apply);
    main.addEventListener('click', e=>{
      const reset = e.target.closest('[data-work-reset]');
      if(!reset || !main.contains(reset)) return;
      $$('input,select,textarea', toolbar).forEach(el=>{ if(el.type==='checkbox') el.checked=false; else el.value=''; });
      apply();
      window.VRToast && window.VRToast('Фильтры сброшены');
    });
    apply();
  }
  $$('.vr-filter-toolbar[data-work-filter], .vr-filter-toolbar').forEach(initWorkFilter);

  document.addEventListener('click', e=>{
    const read = e.target.closest('[data-mark-read]');
    if(read){
      const card = read.closest('.vr-card');
      if(card) card.classList.add('is-read');
      window.VRToast && window.VRToast('Уведомление отмечено как прочитанное');
    }
    const hide = e.target.closest('[data-hide-card]');
    if(hide){
      const card = hide.closest('.vr-card');
      if(card) card.classList.add('is-hidden');
      window.VRToast && window.VRToast('Элемент скрыт в прототипе');
    }
  });
})();
