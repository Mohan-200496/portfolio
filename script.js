const revealTargets = [
  '.section',
  '.panel',
  '.award-card',
  '.project-card',
  '.skills-grid > div',
  '.cert-list',
  '.certificate-card',
  '.certificate-item',
  '.timeline-item',
  '.contact-links a'
].join(', ');

const elements = Array.from(document.querySelectorAll(revealTargets));

for (const element of elements) {
  element.classList.add('reveal');
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.14, rootMargin: '0px 0px -10% 0px' }
);

for (const element of elements) {
  observer.observe(element);
}

const topbar = document.querySelector('.topbar');

const syncTopbar = () => {
  if (!topbar) {
    return;
  }

  topbar.style.background = window.scrollY > 24
    ? 'rgba(5, 11, 20, 0.84)'
    : 'rgba(5, 11, 20, 0.65)';
  topbar.style.borderBottomColor = window.scrollY > 24
    ? 'rgba(160, 190, 255, 0.16)'
    : 'rgba(160, 190, 255, 0.08)';
};

syncTopbar();
window.addEventListener('scroll', syncTopbar, { passive: true });
