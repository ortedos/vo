(function(){
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  function toast(message){ window.VRToast && window.VRToast(message); }

  function updateLegalForm(form){
    const required = $$('[data-required-consent]', form);
    const submit = form.querySelector('[data-submit-legal]');
    if(submit) submit.disabled = !required.every(el=>el.checked);
  }

  $$('form[data-validate="legal-register"]').forEach(form=>{
    updateLegalForm(form);
    form.addEventListener('change',()=>updateLegalForm(form));
    form.addEventListener('submit', e=>{
      e.preventDefault();
      toast('Регистрация имитирована: письмо подтверждения отправлено');
    });
  });

  $$('form[data-demo-url-form]').forEach(form=>{
    const input = form.querySelector('[name="external_url"]');
    const result = form.querySelector('[data-url-result]');
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const v = (input?.value || '').trim();
      let text = 'unsupported link';
      let cls = 'vr-alert--error';
      if(/vk\.com\/video|vkvideo\.ru/.test(v)){
        text = 'valid VK Video: можно сформировать embed URL';
        cls = 'vr-alert--success';
      }else if(/^https?:\/\//.test(v)){
        text = 'external link: допустимо как внешняя ссылка, без embed';
        cls = 'vr-alert--info';
      }
      if(result){
        result.className = 'vr-alert ' + cls;
        result.textContent = text;
        result.classList.remove('is-hidden');
      }
      toast(text);
    });
  });

  const contactVisibility = document.querySelector('#contact-visibility');
  if(contactVisibility){
    const warning = document.querySelector('[data-contact-warning]');
    const update = () => warning && warning.classList.toggle('is-hidden', contactVisibility.value !== 'public');
    contactVisibility.addEventListener('change', update);
    update();
  }

  $$('form[data-prototype-form]').forEach(form=>{
    form.addEventListener('submit', e=>{
      e.preventDefault();
      toast(form.dataset.success || 'Форма сохранена');
      const modal = form.closest('.vr-modal-backdrop');
      if(modal){
        const close = modal.querySelector('[data-modal-close]');
        if(close) setTimeout(()=>close.click(), 250);
        else modal.classList.remove('is-open');
      }
    });
  });
})();
