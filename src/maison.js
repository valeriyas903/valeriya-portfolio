const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const videos = [...document.querySelectorAll('video[data-video]')];

function loadVideo(video) {
  if (video.dataset.loaded === 'true') return;
  video.querySelectorAll('source[data-src]').forEach((source) => {
    source.src = source.dataset.src;
    delete source.dataset.src;
  });
  video.load();
  video.dataset.loaded = 'true';
}

function syncVideo(video, visible) {
  const allowed = visible && !reducedMotion.matches && !navigator.connection?.saveData;
  if (!allowed) {
    video.pause();
    return;
  }
  loadVideo(video);
  video.play().catch(() => {});
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => syncVideo(entry.target, entry.isIntersecting));
}, { rootMargin: '150px 0px', threshold: 0.15 });

videos.forEach((video) => observer.observe(video));
reducedMotion.addEventListener('change', () => {
  videos.forEach((video) => syncVideo(video, !document.hidden));
});
navigator.connection?.addEventListener('change', () => {
  videos.forEach((video) => syncVideo(video, !document.hidden));
});
