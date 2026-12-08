'use strict';
const nav = document.querySelector('.section-nav');
const button = document.querySelector('.menu-toggle');
function closeMenu() { nav.classList.remove('open'); button.setAttribute('aria-expanded','false'); }
button.addEventListener('click', () => { const open = nav.classList.toggle('open'); button.setAttribute('aria-expanded',String(open)); });
const links = [...document.querySelectorAll('#section-links a')];
links.forEach(link => link.addEventListener('click', closeMenu));
nav.addEventListener('keydown',event => { if(event.key === 'Escape') { closeMenu(); button.focus(); } });
if ('IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
   links.forEach(link => { if(link.hash === '#' + entry.target.id) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
  }
 },{rootMargin:'-10% 0px -65% 0px',threshold:0});
 document.querySelectorAll('main h2').forEach(heading => observer.observe(heading));
}
