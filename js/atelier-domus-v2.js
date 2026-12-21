(function(){
  'use strict';
  const range = document.getElementById('compare-range');
  const compare = document.getElementById('comparison');
  if (range && compare) {
    const update = () => compare.style.setProperty('--split', range.value + '%');
    range.addEventListener('input', update);
    update();
  }
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    const close = () => {toggle.setAttribute('aria-expanded','false'); nav.classList.remove('is-open');};
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open',open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click',close));
    document.addEventListener('keydown', e => { if(e.key==='Escape') close(); });
  }
  const form=document.getElementById('estimate-form');
  const support=document.getElementById('support');
  if (form && support) {
    document.querySelectorAll('[data-choice]').forEach(a => a.addEventListener('click', () => {
      support.value=a.dataset.choice;
    }));
    const message = () => {
      const field = id => document.getElementById(id).value.trim();
      return [
        'Bonjour Atelier Domus, je souhaite un devis pour un projet d’aérogommage.',
        'Support : '+field('support'),
        'Dimensions / quantité : '+(field('dimensions')||'À préciser'),
        'Résultat souhaité : '+field('objectif'),
        'Commune : '+(field('commune')||'À préciser'),
        'Informations : '+(field('details')||'À préciser'),
        'Je joindrai les photos de mon support. Merci !'
      ].join('\n');
    };
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      window.location.href = 'https://wa.me/33743633549?text='+encodeURIComponent(message());
    });
    document.getElementById('email-devis').addEventListener('click', () => {
      if (!form.reportValidity()) return;
      window.location.href='mailto:contact@domuspremium.fr?subject='+encodeURIComponent('Demande de devis – Atelier Domus')+'&body='+encodeURIComponent(message());
    });
  }
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
})();
