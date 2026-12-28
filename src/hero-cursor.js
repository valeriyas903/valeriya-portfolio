const shell = document.querySelector('.hero-shell');
const button = document.querySelector('.hero__cta');
const desktop = matchMedia('(min-width: 1025px)');

if (shell && button && desktop.matches && matchMedia('(pointer: fine)').matches && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  let home = null;
  let current = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let following = false;
  let frame = 0;

  function measureHome() {
    button.style.setProperty('--cta-follow-x', '0px');
    button.style.setProperty('--cta-follow-y', '0px');
    const rect = button.getBoundingClientRect();
    home = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    current = { x: 0, y: 0 };
    target = { x: 0, y: 0 };
  }

  function tick() {
    const easing = following ? 0.12 : 0.1;
    current.x += (target.x - current.x) * easing;
    current.y += (target.y - current.y) * easing;
    if (!following && Math.abs(current.x) < 0.05 && Math.abs(current.y) < 0.05) {
      current = { x: 0, y: 0 };
      frame = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    button.style.setProperty('--cta-follow-x', `${current.x.toFixed(3)}px`);
    button.style.setProperty('--cta-follow-y', `${current.y.toFixed(3)}px`);
  }

  shell.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    if (!home) measureHome();
    const overControl = event.target.closest('a, button, summary, input, select, textarea');
    following = !(overControl && !button.contains(overControl));
    target = following
      ? { x: event.clientX - home.x, y: event.clientY - home.y }
      : { x: 0, y: 0 };
    if (!frame) frame = requestAnimationFrame(tick);
  });

  shell.addEventListener('pointerleave', () => {
    following = false;
    target = { x: 0, y: 0 };
    if (!frame) frame = requestAnimationFrame(tick);
  });

  shell.addEventListener('curtain:change', () => {
    following = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    requestAnimationFrame(measureHome);
  });

  const observer = new ResizeObserver(measureHome);
  observer.observe(shell);
  observer.observe(button);
}
