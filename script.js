// Scroll-triggered fade-in animations
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealElements.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
    observer.observe(el);
  });
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Copy email button
const copyBtn = document.getElementById('copy-email-btn');
if (copyBtn) {
  const label = copyBtn.querySelector('.copy-label');
  const email = copyBtn.dataset.email;
  let resetTimer;

  copyBtn.addEventListener('click', async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = 'Copied';
    } catch {
      label.textContent = email;
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      label.textContent = 'Copy email';
    }, 2000);
  });
}

// Keep footer year current
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
