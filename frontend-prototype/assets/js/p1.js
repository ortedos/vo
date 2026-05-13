(function(){
  const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
  const $=(sel,root=document)=>root.querySelector(sel);

  function fieldToken(el){
    if(el.type==='checkbox'){
      if(!el.checked) return '';
      return (el.dataset.filterToken || el.value || el.name || '').toLowerCase().trim();
    }
    return (el.value || '').toLowerCase().trim();
  }

  function updateP1Filter(filterRoot){
    const scope = filterRoot.closest('.vr-lk-main') || document;
    const fields = $$('[data-p1-filter-field]', filterRoot);
    const activeTokens = fields.map(fieldToken).filter(Boolean);
    const queryField = $('[name="q"]', filterRoot);
    const query = (queryField?.value || '').toLowerCase().trim();

    const activeCount = fields.filter(el => {
      if(el.type === 'checkbox') return el.checked;
      return Boolean(el.value);
    }).length;

    const counter = $('[data-p1-active-count]', filterRoot) || $('[data-p1-active-count]', scope);
    if(counter) counter.textContent = String(activeCount);

    let visible = 0;
    $$('[data-p1-card]', scope).forEach(card => {
      const haystack = (card.dataset.search || card.textContent || '').toLowerCase();
      const queryOk = !query || haystack.includes(query);
      const tokensOk = activeTokens.every(token => haystack.includes(token));
      const ok = queryOk && tokensOk;
      card.classList.toggle('vr-p1-hidden', !ok);
      if(ok) visible++;
    });

    const result = $('[data-p1-result-count]', scope);
    if(result) result.textContent = String(visible);
    const empty = $('[data-p1-empty]', scope);
    if(empty) empty.classList.toggle('vr-p1-hidden', visible !== 0);
  }

  $$('[data-p1-filter]').forEach(root => {
    root.addEventListener('input', () => updateP1Filter(root));
    root.addEventListener('change', () => updateP1Filter(root));
    const resetButtons = $$('[data-p1-reset]', root.closest('.vr-lk-main') || root);
    resetButtons.forEach(reset => reset.addEventListener('click', () => {
      $$('input,select', root).forEach(el => {
        if(el.type === 'checkbox') el.checked = false;
        else el.value = '';
      });
      updateP1Filter(root);
      window.VRToast && window.VRToast('Фильтры P1 сброшены');
    }));
    updateP1Filter(root);
  });

  $$('[data-p1-status-select]').forEach(select=>{
    select.addEventListener('change',()=>{ window.VRToast&&window.VRToast('Статус изменен в прототипе: '+select.value); });
  });

  function syncProjectRoles(projectSelect){
    const container = projectSelect.closest('.vr-modal') || projectSelect.closest('main') || document;
    const roleSelect = container.querySelector('[data-project-role-select]');
    if(!roleSelect) return;
    const selectedProject = projectSelect.value;
    let firstAvailable = '';
    Array.from(roleSelect.options).forEach(option => {
      const optionProject = option.dataset.project;
      const isPlaceholder = !option.value;
      const available = isPlaceholder || !selectedProject || optionProject === selectedProject;
      option.hidden = !available;
      option.disabled = !available || (isPlaceholder && Boolean(selectedProject));
      if(available && !isPlaceholder && !firstAvailable) firstAvailable = option.value;
    });
    if(selectedProject && (!roleSelect.value || roleSelect.selectedOptions[0]?.hidden || roleSelect.selectedOptions[0]?.disabled)){
      roleSelect.value = firstAvailable;
    }
    updateInviteSummary(container);
  }

  function updateInviteSummary(container){
    const summary = container.querySelector('[data-invite-summary]');
    if(!summary) return;
    const project = container.querySelector('[data-project-select]');
    const role = container.querySelector('[data-project-role-select]');
    const projectText = project?.selectedOptions?.[0]?.textContent?.trim();
    const roleText = role?.selectedOptions?.[0]?.textContent?.trim();
    if(project?.value && role?.value){
      summary.textContent = 'Будет создано приглашение: ' + projectText + ' → ' + roleText + '. Контакты специалиста не раскрываются.';
    }else{
      summary.textContent = 'Выберите проект и позицию, чтобы увидеть краткое резюме приглашения.';
    }
  }

  $$('[data-project-select]').forEach(select => {
    select.addEventListener('change', () => syncProjectRoles(select));
    syncProjectRoles(select);
  });
  $$('[data-project-role-select]').forEach(select => {
    select.addEventListener('change', () => updateInviteSummary(select.closest('.vr-modal') || document));
  });


  // Search UX v1: compare tray counter
  function updateCompareTray(){
    const checked = Array.from(document.querySelectorAll('[data-compare-candidate]:checked'));
    const count = document.querySelector('[data-compare-count]');
    const tray = document.querySelector('[data-compare-tray]');
    if(count) count.textContent = String(checked.length);
    if(tray) tray.classList.toggle('vr-p1-hidden', checked.length === 0);
  }
  document.querySelectorAll('[data-compare-candidate]').forEach(input => {
    input.addEventListener('change', updateCompareTray);
  });
  updateCompareTray();

})();
