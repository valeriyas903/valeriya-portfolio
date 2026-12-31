'use strict';

const isMobileHero = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

if (isMobileHero) {
const canvas = document.querySelector('#hero-fluid-canvas');
const hero = document.querySelector('.hero');
const shell = document.querySelector('.hero-shell');
const media = document.querySelector('.hero__media');
const video = document.querySelector('#hero-fluid-video');
const word = document.querySelector('.hero__word');
const bottom = document.querySelector('.hero__bottom');

let touchTimer = 0;
const maskTrail = [];

function positionMedia() {
  const headerHeight = document.querySelector('.site-header').getBoundingClientRect().height;
  const heroRect = hero.getBoundingClientRect();
  const shellRect = shell.getBoundingClientRect();
  shell.style.setProperty('--header-height', `${headerHeight}px`);
  shell.style.setProperty('--white-height', `${heroRect.height}px`);
  media.style.left = '0px';
  media.style.top = '0px';
  media.style.width = `${shellRect.width}px`;
  media.style.height = `${heroRect.height}px`;
  const intro = document.querySelector('.intro');
  if (intro) intro.style.minHeight = `${heroRect.height}px`;

  if (bottom && bottom.parentElement !== video.parentElement) {
    video.parentElement.appendChild(bottom);
  }
  const wordRect = word.getBoundingClientRect();
  const stageRect = video.parentElement.getBoundingClientRect();
  const scaleX = wordRect.width / 1831;
  const scaleY = wordRect.height / 422;
  video.style.left = `${wordRect.left - stageRect.left - 59 * scaleX}px`;
  video.style.top = `${wordRect.top - stageRect.top - 336 * scaleY}px`;
  video.style.width = `${1920 * scaleX}px`;
  video.style.height = `${1080 * scaleY}px`;
}

function startVideo() {
  if (!video.paused) return;
  video.play().then(() => {
    canvas.dataset.autoplay = 'playing';
  }).catch((error) => {
    canvas.dataset.autoplay = 'deferred';
    canvas.dataset.playMessage = error instanceof Error ? error.message : String(error);
  });
}

video.addEventListener('playing', () => {
  shell.classList.add('hero-shell--video');
  canvas.dataset.autoplay = 'playing';
});
video.addEventListener('pause', () => {
  shell.classList.remove('hero-shell--video');
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) startVideo();
});
window.addEventListener('pageshow', startVideo);

function moveMask(clientX, clientY) {
  const rect = video.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = Math.max(0, Math.min(100, (clientX - rect.left) / rect.width * 100));
  const y = Math.max(0, Math.min(100, (clientY - rect.top) / rect.height * 100));
  maskTrail.unshift({ x, y });
  if (maskTrail.length > 3) maskTrail.length = 3;
  while (maskTrail.length < 3) maskTrail.push({ x, y });
  const position = maskTrail.map((point) => `${point.x}% ${point.y}%`).join(', ');
  video.style.animationPlayState = 'paused';
  video.style.setProperty('-webkit-mask-position', position);
  video.style.setProperty('mask-position', position);
  clearTimeout(touchTimer);
  touchTimer = setTimeout(() => {
    maskTrail.length = 0;
    video.style.removeProperty('-webkit-mask-position');
    video.style.removeProperty('mask-position');
    video.style.animationPlayState = 'running';
  }, 900);
}

positionMedia();
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(positionMedia);
  observer.observe(hero);
}
window.addEventListener('resize', positionMedia, { passive: true });
shell.addEventListener('mousemove', (event) => {
  moveMask(event.clientX, event.clientY);
  startVideo();
}, { passive: true });
shell.addEventListener('touchstart', (event) => {
  for (const touch of event.touches) moveMask(touch.clientX, touch.clientY);
  startVideo();
}, { passive: true });
shell.addEventListener('touchmove', (event) => {
  for (const touch of event.touches) moveMask(touch.clientX, touch.clientY);
}, { passive: true });
shell.addEventListener('pointerdown', startVideo, { passive: true });
video.addEventListener('loadeddata', startVideo);
video.addEventListener('canplay', startVideo);
video.addEventListener('error', () => {
  shell.classList.remove('hero-shell--mobile-native', 'hero-shell--video');
  shell.classList.add('hero-shell--fluid-fallback');
});

video.preload = 'auto';
video.muted = true;
video.defaultMuted = true;
video.playsInline = true;
video.load();
startVideo();
shell.classList.add('hero-shell--mobile-native');
canvas.dataset.fluidReady = 'true';
canvas.dataset.renderer = 'native-css-mask';

}
