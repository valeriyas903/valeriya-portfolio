const finePointer = matchMedia('(pointer: fine)');
const motionAllowed = matchMedia('(prefers-reduced-motion: no-preference)');
const desktopCursor = matchMedia('(min-width: 1200px)');

function initCursorFollow(area, button, desktopOnly = false, constrainToArea = false, exclusion = null) {
  if (!area || !button) return;

  let home = null;
  let current = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let following = false;
  let frame = 0;
  let lastFrameTime = 0;

  function measureHome() {
    button.style.setProperty('--cursor-follow-x', '0px');
    button.style.setProperty('--cursor-follow-y', '0px');
    const areaRect = area.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    home = {
      x: buttonRect.left - areaRect.left + buttonRect.width / 2,
      y: buttonRect.top - areaRect.top + buttonRect.height / 2,
      width: buttonRect.width,
      height: buttonRect.height,
    };
    current = { x: 0, y: 0 };
    target = { x: 0, y: 0 };
  }

  function tick(now) {
    const delta = lastFrameTime ? Math.min((now - lastFrameTime) / 16.667, 2) : 1;
    lastFrameTime = now;
    const base = following ? 0.12 : 0.1;
    const easing = 1 - Math.pow(1 - base, delta);
    current.x += (target.x - current.x) * easing;
    current.y += (target.y - current.y) * easing;

    if (!following && Math.abs(current.x) < 0.05 && Math.abs(current.y) < 0.05) {
      current = { x: 0, y: 0 };
      button.style.setProperty('--cursor-follow-x', '0px');
      button.style.setProperty('--cursor-follow-y', '0px');
      frame = 0;
      return;
    }

    button.style.setProperty('--cursor-follow-x', `${current.x.toFixed(3)}px`);
    button.style.setProperty('--cursor-follow-y', `${current.y.toFixed(3)}px`);
    frame = requestAnimationFrame(tick);
  }

  function requestTick() {
    if (!frame) {
      lastFrameTime = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  area.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    if (desktopOnly && !desktopCursor.matches) {
      following = false;
      target = { x: 0, y: 0 };
      requestTick();
      return;
    }
    if (!home) measureHome();
    const overExcludedArea = exclusion && exclusion.contains(event.target);
    const overControl = event.target.closest('a, button, summary, input, select, textarea');
    if (overExcludedArea) {
      following = false;
      target = { x: 0, y: 0 };
      current = { x: 0, y: 0 };
      button.style.setProperty('--cursor-follow-x', '0px');
      button.style.setProperty('--cursor-follow-y', '0px');
    } else if (overControl && !button.contains(overControl)) {
      following = false;
      target = { x: 0, y: 0 };
    } else {
      following = true;
      const areaRect = area.getBoundingClientRect();
      target = {
        x: event.clientX - areaRect.left - home.x,
        y: event.clientY - areaRect.top - home.y,
      };
      if (constrainToArea) {
        const minX = home.width / 2 - home.x;
        const maxX = areaRect.width - home.x - home.width / 2;
        const minY = home.height / 2 - home.y;
        const maxY = areaRect.height - home.y - home.height / 2;
        target.x = Math.min(maxX, Math.max(minX, target.x));
        target.y = Math.min(maxY, Math.max(minY, target.y));
      }
    }
    requestTick();
  });

  area.addEventListener('pointerleave', () => {
    following = false;
    target = { x: 0, y: 0 };
    requestTick();
  });

  const observer = new ResizeObserver(() => {
    following = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    measureHome();
  });
  observer.observe(area);
  observer.observe(button);
}

if (finePointer.matches && motionAllowed.matches) {
  initCursorFollow(document.querySelector('.intro'), document.querySelector('.intro__cursor'), true);
  initCursorFollow(document.querySelector('.services'), document.querySelector('.services__cursor'), true);
  initCursorFollow(document.querySelector('.process'), document.querySelector('.process__cta'), true, true, document.querySelector('.process__main'));
  initCursorFollow(document.querySelector('.contact'), document.querySelector('.contact__button'), true, true, document.querySelector('.contact__content'));
}
