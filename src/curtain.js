if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}
if (!window.location.hash) {
  window.scrollTo({ top: 0, behavior: 'instant' });
}

const intro = document.querySelector('.intro');
const shell = document.querySelector('.hero-shell');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (intro && shell) {
  let touchStartY = null;
  let animating = false;
  let wasCovered = false;

  function syncHeader() {
    const covered = intro.getBoundingClientRect().top <= 24 && window.scrollY > 0;
    shell.classList.toggle('hero-shell--curtained', covered);
    shell.classList.toggle('hero-shell--curtain-in-progress', window.scrollY > 24 && !covered);
    if (covered !== wasCovered) {
      wasCovered = covered;
      shell.dispatchEvent(new CustomEvent('curtain:change', { detail: { covered } }));
    }
  }

  function animateScroll(target, duration = 1400) {
    if (animating) return;
    animating = true;
    const start = window.scrollY;
    const startTime = performance.now();
    document.documentElement.classList.add('curtain-animating');

    function frame() {
      const progress = Math.min((performance.now() - startTime) / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      window.scrollTo({ top: start + (target - start) * eased, behavior: 'instant' });
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        animating = false;
        document.documentElement.classList.remove('curtain-animating');
        syncHeader();
      }
    }

    requestAnimationFrame(frame);
  }

  function introTop() {
    return intro.getBoundingClientRect().top + window.scrollY;
  }

  function menuIsOpen() {
    return document.querySelector('#menu')?.open;
  }

  if (!reducedMotion.matches) {
    window.addEventListener('wheel', (event) => {
      if (menuIsOpen() || animating) return;
      if (event.deltaY > 0 && window.scrollY < 24) {
        event.preventDefault();
        animateScroll(introTop());
      } else if (event.deltaY < 0 && Math.abs(window.scrollY - introTop()) < 24) {
        event.preventDefault();
        animateScroll(0);
      }
    }, { passive: false });

    window.addEventListener('touchstart', (event) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    }, { passive: true });

    window.addEventListener('touchmove', (event) => {
      const currentY = event.touches[0]?.clientY;
      if (touchStartY === null || currentY === undefined || menuIsOpen() || animating) return;
      const movingDown = currentY < touchStartY;
      const movingUp = currentY > touchStartY;
      if (movingDown && window.scrollY < 24) {
        event.preventDefault();
        animateScroll(introTop());
      } else if (movingUp && Math.abs(window.scrollY - introTop()) < 24) {
        event.preventDefault();
        animateScroll(0);
      }
      touchStartY = currentY;
    }, { passive: false });
  }

  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();
}
