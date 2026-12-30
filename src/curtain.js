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
  let touchStartX = null;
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

  function animateScroll(target) {
    if (animating) return;
    animating = true;
    const startTime = performance.now();
    document.documentElement.classList.add('curtain-animating');
    window.scrollTo({ top: target, behavior: 'smooth' });

    function finish() {
      const complete = Math.abs(window.scrollY - target) <= 2 || performance.now() - startTime > 650;
      if (complete) {
        animating = false;
        document.documentElement.classList.remove('curtain-animating');
        syncHeader();
        return;
      }
      requestAnimationFrame(finish);
    }

    requestAnimationFrame(finish);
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
      touchStartX = event.touches[0]?.clientX ?? null;
      touchStartY = event.touches[0]?.clientY ?? null;
    }, { passive: true });

    window.addEventListener('touchmove', (event) => {
      const currentX = event.touches[0]?.clientX;
      const currentY = event.touches[0]?.clientY;
      if (touchStartX === null || touchStartY === null || currentX === undefined || currentY === undefined || menuIsOpen() || animating) return;
      const deltaX = currentX - touchStartX;
      const deltaY = currentY - touchStartY;
      const isVerticalSwipe = Math.abs(deltaY) >= 60 && Math.abs(deltaY) > Math.abs(deltaX) * 1.2;
      const movingDown = isVerticalSwipe && deltaY < 0;
      const movingUp = isVerticalSwipe && deltaY > 0;
      if (movingDown && window.scrollY < 24) {
        event.preventDefault();
        animateScroll(introTop());
      } else if (movingUp && Math.abs(window.scrollY - introTop()) < 24) {
        event.preventDefault();
        animateScroll(0);
      }
      if (isVerticalSwipe) {
        touchStartX = currentX;
        touchStartY = currentY;
      }
    }, { passive: false });

    window.addEventListener('touchend', () => {
      touchStartX = null;
      touchStartY = null;
    }, { passive: true });
    window.addEventListener('touchcancel', () => {
      touchStartX = null;
      touchStartY = null;
    }, { passive: true });
  }

  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();
}
