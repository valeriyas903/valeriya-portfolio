const servicesSection = document.querySelector('.services');

if (servicesSection) {
  const accordionMedia = matchMedia('(max-width: 1024px)');
  const compactMedia = matchMedia('(max-width: 375px)');
  const items = [...servicesSection.querySelectorAll('.service')];

  function setOpen(item, open) {
    const button = item.querySelector('.service__toggle');
    const description = item.querySelector('.service__description');
    item.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    description.hidden = !open;
  }

  function syncMode() {
    items.forEach((item, index) => {
      const button = item.querySelector('.service__toggle');
      button.disabled = !accordionMedia.matches;
      const open = !accordionMedia.matches;
      setOpen(item, open);
    });
  }

  items.forEach((item) => {
    const button = item.querySelector('.service__toggle');
    button.addEventListener('click', () => {
      if (!accordionMedia.matches) return;
      const shouldOpen = !item.classList.contains('is-open');
      items.forEach((other) => setOpen(other, other === item && shouldOpen));
    });
  });

  accordionMedia.addEventListener('change', syncMode);
  compactMedia.addEventListener('change', syncMode);
  syncMode();
}
