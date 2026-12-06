const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
const siteHeader = document.getElementById('siteHeader');
const accordionItems = document.querySelectorAll('.accordion-item');
const whatsappButtons = document.querySelectorAll('[data-whatsapp]');

function closeNav() {
  siteNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation');
}

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  siteNav.classList.toggle('open', !expanded);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNav);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNav();
});

document.addEventListener('click', (event) => {
  if (!siteHeader.contains(event.target)) closeNav();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 980) closeNav();
});

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

accordionItems.forEach((item) => {
  item.addEventListener('click', () => {
    const expanded = item.getAttribute('aria-expanded') === 'true';

    accordionItems.forEach((other) => {
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      const isExpanded = other === item && !expanded;

      other.setAttribute('aria-expanded', String(isExpanded));
      panel.setAttribute('aria-hidden', String(!isExpanded));
      panel.style.maxHeight = isExpanded ? `${panel.scrollHeight}px` : '0px';
    });
  });
});

whatsappButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const message = button.dataset.whatsapp;
    if (!message) return;

    event.preventDefault();
    window.location.href = `https://wa.me/919967590265?text=${encodeURIComponent(message)}`;
  });
});

function initRevealAnimations() {
  const revealElements = document.querySelectorAll(
    '.hero-badge, .hero h1, .hero-copy > p, .hero-actions, .hero-highlight, .hero-integration, .value-strip, ' +
    '.hero-visual, .section-header, .service-card, .project-card, .pricing-card, .domain-card, .tag-pill, ' +
    '.process-step, .whatsapp-copy, .whatsapp-visual, .reason-card, .accordion-item, .final-cta-card, .footer-grid'
  );

  revealElements.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.closest('.hero')) {
      element.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
    }
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
}

initRevealAnimations();
