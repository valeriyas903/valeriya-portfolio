const aboutSection = document.querySelector('.about');
const aboutVideo = document.querySelector('.about__video');
const aboutPoster = document.querySelector('.about__poster');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (aboutSection && aboutVideo && aboutPoster) {
  let loaded = false;

  function loadSources() {
    if (loaded) return;
    aboutVideo.querySelectorAll('source[data-src]').forEach((source) => {
      source.src = source.dataset.src;
      delete source.dataset.src;
    });
    aboutVideo.load();
    loaded = true;
  }

  function showPoster() {
    aboutVideo.classList.remove('is-playing');
    aboutPoster.classList.remove('is-hidden');
  }

  function syncPlayback() {
    const allowed = !reducedMotion.matches && !navigator.connection?.saveData;
    if (!allowed) {
      aboutVideo.pause();
      showPoster();
      return;
    }

    loadSources();
    aboutVideo.play().catch(showPoster);
  }

  aboutVideo.addEventListener('canplay', syncPlayback);
  aboutVideo.addEventListener('playing', () => {
    aboutPoster.classList.add('is-hidden');
    aboutVideo.classList.add('is-playing');
  });
  aboutVideo.addEventListener('error', showPoster);
  reducedMotion.addEventListener('change', syncPlayback);
  navigator.connection?.addEventListener('change', syncPlayback);
  syncPlayback();
}
