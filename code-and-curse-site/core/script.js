// script.js
// Smooth-scroll for hash links (CTA)
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', a.getAttribute('href'));
  }
});

// Mark current nav link active by pathname
(function markActiveNav(){
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const isHere = (a.getAttribute('href') === here);
    a.toggleAttribute('aria-current', isHere ? 'page' : false);
  });
})();
