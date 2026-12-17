(() => {
  'use strict';
  const languageToggle = document.querySelector('#language-toggle');
  const menuToggle = document.querySelector('#menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  let language = 'ka';
  function setLanguage(next) {
    language = next === 'en' ? 'en' : 'ka';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ka][data-en]').forEach(element => {
      const text = element.dataset[language];
      if (element.tagName === 'SUMMARY') { element.replaceChildren(document.createTextNode(text)); const span = document.createElement('span');span.textContent='+';element.append(span); }
      else element.textContent = text;
    });
    document.querySelectorAll('[data-label-ka]').forEach(el => el.setAttribute('aria-label', language === 'ka' ? el.dataset.labelKa : el.dataset.labelEn));
    languageToggle.querySelector('.language-active').textContent=language.toUpperCase();
    languageToggle.querySelector('.language-other').textContent=language==='ka'?'EN':'KA';
    languageToggle.setAttribute('aria-label',language==='ka'?'Switch to English':'ქართულ ენაზე გადართვა');
    window.YouphoriaStore?.setLanguage(language);
    window.dispatchEvent(new CustomEvent('languagechange',{detail:{lang:language}}));
    try { localStorage.setItem('youphoria.language',language); } catch (_) {}
  }
  languageToggle?.addEventListener('click',()=>setLanguage(language==='ka'?'en':'ka'));
  function closeMenu(){ if(mobileNav){mobileNav.hidden=true;menuToggle.setAttribute('aria-expanded','false');}}
  menuToggle?.addEventListener('click',()=>{const open=mobileNav.hidden;mobileNav.hidden=!open;menuToggle.setAttribute('aria-expanded',String(open));});
  mobileNav?.addEventListener('click',event=>{if(event.target.closest('a,button'))closeMenu();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
  document.querySelector('#back-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  document.querySelectorAll('.faq-list details').forEach(item=>item.addEventListener('toggle',()=>{if(item.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==item)other.open=false;});}));
  try { const saved=localStorage.getItem('youphoria.language'); if(saved==='en')setLanguage('en'); } catch (_) {}
  window.YouphoriaSite = {setLanguage};
})();
