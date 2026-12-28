const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const animatedImages = [...document.querySelectorAll('img[data-animation]')];

function syncAnimations() {
  animatedImages.forEach((image) => {
    const source = reducedMotion.matches ? image.dataset.poster : image.dataset.animation;
    if (image.getAttribute('src') !== source) image.setAttribute('src', source);
  });
}

reducedMotion.addEventListener('change', syncAnimations);
syncAnimations();
