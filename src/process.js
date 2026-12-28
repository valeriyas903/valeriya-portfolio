const processSection = document.querySelector('.process');

if (processSection) {
  const compactMedia = matchMedia('(max-width: 375px)');
  const items = [...processSection.querySelectorAll('.process-item')];

  function setOpen(item, open) {
    const button = item.querySelector('.process-item__toggle');
    const panel = item.querySelector('.process-item__body');
    item.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  }

  function syncInitialState() {
    items.forEach((item) => {
      setOpen(item, false);
    });
  }

  items.forEach((item) => {
    const button = item.querySelector('.process-item__toggle');

    function toggle() {
      const shouldOpen = !item.classList.contains('is-open');
      items.forEach((other) => setOpen(other, other === item && shouldOpen));
    }

    button.addEventListener('click', toggle);
    button.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (event.key === 'Enter' && !event.repeat) toggle();
    });
    button.addEventListener('keyup', (event) => {
      if (event.key !== ' ') return;
      event.preventDefault();
      toggle();
    });
  });

  compactMedia.addEventListener('change', syncInitialState);
  syncInitialState();
}
