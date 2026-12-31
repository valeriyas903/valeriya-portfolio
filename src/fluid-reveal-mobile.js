'use strict';

const canvas = document.querySelector('#hero-fluid-canvas');
const hero = document.querySelector('.hero');
const shell = document.querySelector('.hero-shell');
const media = document.querySelector('.hero__media');
const video = document.querySelector('#hero-fluid-video');
const word = document.querySelector('.hero__word');
const context = canvas.getContext('2d', { alpha: true });

if (!context) throw new Error('Canvas 2D is unavailable');

const maskCanvas = document.createElement('canvas');
const maskContext = maskCanvas.getContext('2d', { alpha: true });
if (!maskContext) throw new Error('Canvas 2D mask is unavailable');

const poster = new Image();
poster.src = video.poster;

const videoFrame = { offsetX: 0, offsetY: 0, width: 0, height: 0 };
const pointer = { x: 0.5, y: 0.5, strength: 0 };
const particles = [
  { x: 0.24, y: 0.35, vx: 0.032, vy: 0.018, radius: 0.24, seed: 0.2 },
  { x: 0.52, y: 0.48, vx: -0.024, vy: 0.026, radius: 0.29, seed: 1.4 },
  { x: 0.72, y: 0.39, vx: -0.035, vy: -0.016, radius: 0.22, seed: 2.7 },
  { x: 0.40, y: 0.66, vx: 0.025, vy: -0.031, radius: 0.25, seed: 3.8 },
  { x: 0.67, y: 0.68, vx: -0.021, vy: -0.023, radius: 0.20, seed: 4.9 },
  { x: 0.13, y: 0.63, vx: 0.030, vy: -0.020, radius: 0.18, seed: 5.8 },
];
const contactTargets = [
  document.querySelector('.site-header'),
  document.querySelector('.brand .brand__icon'),
  document.querySelector('.hero__behance'),
  document.querySelector('.hero__bottom .language'),
].filter(Boolean);
const contactTimers = new Map();

let width = 1;
let height = 1;
let ratio = 1;
let animationFrame = 0;
let resizeFrame = 0;
let lastTime = performance.now();
let failed = false;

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
  video.style.height = `${heroRect.height}px`;
  const intro = document.querySelector('.intro');
  if (intro) intro.style.minHeight = `${heroRect.height}px`;

  const wordRect = word.getBoundingClientRect();
  const mediaRect = media.getBoundingClientRect();
  const scaleX = wordRect.width / 1831;
  const scaleY = wordRect.height / 422;
  videoFrame.offsetX = wordRect.left - mediaRect.left - 59 * scaleX;
  videoFrame.offsetY = wordRect.top - mediaRect.top - 336 * scaleY;
  videoFrame.width = 1920 * scaleX;
  videoFrame.height = 1080 * scaleY;
}

function resizeCanvas() {
  const nextWidth = Math.max(1, canvas.clientWidth);
  const nextHeight = Math.max(1, canvas.clientHeight);
  const nextRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  if (nextWidth === width && nextHeight === height && nextRatio === ratio) return;
  width = nextWidth;
  height = nextHeight;
  ratio = nextRatio;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  maskCanvas.width = canvas.width;
  maskCanvas.height = canvas.height;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  maskContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
}

function markFluidContact(clientX, clientY) {
  for (const target of contactTargets) {
    const rect = target.getBoundingClientRect();
    const inContact = clientX >= rect.left - 60 && clientX <= rect.right + 60
      && clientY >= rect.top - 60 && clientY <= rect.bottom + 60;
    if (!inContact) continue;
    target.classList.add('fluid-contact');
    clearTimeout(contactTimers.get(target));
    contactTimers.set(target, setTimeout(() => {
      target.classList.remove('fluid-contact');
      contactTimers.delete(target);
    }, 2200));
  }
}

function move(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  pointer.x = (clientX - rect.left) / rect.width;
  pointer.y = (clientY - rect.top) / rect.height;
  pointer.strength = 1;
  markFluidContact(clientX, clientY);
}

function updateParticles(dt, now) {
  for (const particle of particles) {
    particle.vx += Math.sin(now * 0.00035 + particle.seed) * dt * 0.002;
    particle.vy += Math.cos(now * 0.00028 + particle.seed) * dt * 0.002;
    if (pointer.strength > 0.01) {
      const dx = pointer.x - particle.x;
      const dy = pointer.y - particle.y;
      particle.vx += dx * dt * 0.035 * pointer.strength;
      particle.vy += dy * dt * 0.035 * pointer.strength;
    }
    particle.vx *= 0.992;
    particle.vy *= 0.992;
    const speed = Math.hypot(particle.vx, particle.vy);
    if (speed > 0.09) {
      particle.vx = particle.vx / speed * 0.09;
      particle.vy = particle.vy / speed * 0.09;
    }
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    if (particle.x < -0.12) particle.x = 1.12;
    if (particle.x > 1.12) particle.x = -0.12;
    if (particle.y < -0.12) particle.y = 1.12;
    if (particle.y > 1.12) particle.y = -0.12;
  }
  pointer.strength *= 0.975;
}

function drawMask(now) {
  maskContext.clearRect(0, 0, width, height);
  for (const particle of particles) {
    const x = particle.x * width;
    const y = particle.y * height;
    const pulse = 1 + Math.sin(now * 0.0007 + particle.seed) * 0.12;
    const radius = Math.max(46, Math.min(width, height) * particle.radius * pulse);
    const gradient = maskContext.createRadialGradient(x, y, radius * 0.08, x, y, radius);
    gradient.addColorStop(0, 'rgba(255,255,255,0.98)');
    gradient.addColorStop(0.45, 'rgba(255,255,255,0.88)');
    gradient.addColorStop(0.76, 'rgba(255,255,255,0.38)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    maskContext.fillStyle = gradient;
    maskContext.beginPath();
    maskContext.arc(x, y, radius, 0, Math.PI * 2);
    maskContext.fill();
  }
}

function drawSource() {
  if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
    context.drawImage(video, videoFrame.offsetX, videoFrame.offsetY, videoFrame.width, videoFrame.height);
    return 'video';
  }
  if (poster.complete && poster.naturalWidth > 0) {
    context.drawImage(poster, videoFrame.offsetX, videoFrame.offsetY, videoFrame.width, videoFrame.height);
    return 'poster';
  }
  return 'empty';
}

function render(now) {
  context.clearRect(0, 0, width, height);
  context.globalCompositeOperation = 'source-over';
  const source = drawSource();
  if (source === 'empty') return;
  drawMask(now);
  context.globalCompositeOperation = 'destination-in';
  context.drawImage(maskCanvas, 0, 0, width, height);
  context.globalCompositeOperation = 'source-over';
  canvas.dataset.frameSource = source;
  shell.classList.add('hero-shell--mobile-canvas');
}

function showFallback(error) {
  if (failed) return;
  failed = true;
  cancelAnimationFrame(animationFrame);
  video.pause();
  canvas.dataset.fluidError = error instanceof Error ? error.message : String(error);
  shell.classList.remove('hero-shell--video', 'hero-shell--mobile-canvas');
  shell.classList.add('hero-shell--fluid-fallback');
}

function update(now) {
  try {
    const dt = Math.min((now - lastTime) / 1000, 0.033);
    lastTime = now;
    resizeCanvas();
    updateParticles(dt, now);
    render(now);
    canvas.dataset.frames = String(Number(canvas.dataset.frames || 0) + 1);
    animationFrame = requestAnimationFrame(update);
  } catch (error) {
    showFallback(error);
  }
}

function startVideo() {
  if (!video.paused) return;
  video.play().then(() => {
    shell.classList.add('hero-shell--video');
    canvas.dataset.autoplay = 'playing';
  }).catch((error) => {
    canvas.dataset.autoplay = 'deferred';
    canvas.dataset.playMessage = error instanceof Error ? error.message : String(error);
  });
}

function refreshVideoFrame() {
  startVideo();
  try {
    render(performance.now());
  } catch (error) {
    showFallback(error);
  }
}

positionMedia();
resizeCanvas();
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      positionMedia();
      resizeCanvas();
    });
  });
  observer.observe(hero);
}
window.addEventListener('resize', positionMedia, { passive: true });
shell.addEventListener('mousemove', (event) => {
  move(event.clientX, event.clientY);
  startVideo();
}, { passive: true });
shell.addEventListener('touchstart', (event) => {
  for (const touch of event.touches) move(touch.clientX, touch.clientY);
  startVideo();
}, { passive: true });
shell.addEventListener('touchmove', (event) => {
  for (const touch of event.touches) move(touch.clientX, touch.clientY);
}, { passive: true });
shell.addEventListener('pointerdown', startVideo, { passive: true });
video.addEventListener('loadeddata', refreshVideoFrame);
video.addEventListener('canplay', refreshVideoFrame);
video.addEventListener('error', () => showFallback(video.error || new Error('Video failed')));

video.preload = 'auto';
video.muted = true;
video.defaultMuted = true;
video.playsInline = true;
video.load();
startVideo();
canvas.dataset.fluidReady = 'true';
canvas.dataset.renderer = 'canvas2d';
canvas.dataset.frames = '0';
update(performance.now());
