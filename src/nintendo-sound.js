const video = document.querySelector('#nintendo-film-video');
const audio = document.querySelector('#nintendo-film-audio');
const toggle = document.querySelector('[data-sound-toggle]');

let enabled = false;

function updateToggle() {
  toggle.textContent = enabled ? '[выключить звук]' : '[включить звук]';
  toggle.setAttribute('aria-pressed', String(enabled));
  toggle.setAttribute('aria-label', enabled ? 'Выключить звук' : 'Включить звук');
}

function syncTime() {
  if (audio.readyState < 1 || video.readyState < 1) return;
  if (Math.abs(audio.currentTime - video.currentTime) > 0.3) {
    audio.currentTime = video.currentTime;
  }
}

async function syncPlayback() {
  if (!enabled || video.paused || document.hidden) {
    audio.pause();
    return;
  }
  syncTime();
  audio.playbackRate = video.playbackRate;
  try {
    await audio.play();
  } catch {
    enabled = false;
    audio.pause();
    updateToggle();
  }
}

toggle.addEventListener('click', async () => {
  enabled = !enabled;
  updateToggle();
  if (!enabled) {
    audio.pause();
    return;
  }
  syncTime();
  try {
    await Promise.all([video.play(), audio.play()]);
  } catch {
    enabled = false;
    audio.pause();
    updateToggle();
  }
});
video.addEventListener('play', syncPlayback);
video.addEventListener('pause', () => audio.pause());
video.addEventListener('seeking', syncTime);
video.addEventListener('seeked', syncPlayback);
video.addEventListener('ratechange', () => {
  audio.playbackRate = video.playbackRate;
});
video.addEventListener('timeupdate', () => {
  if (enabled && !audio.paused) syncTime();
});
audio.addEventListener('loadedmetadata', syncPlayback);
document.addEventListener('visibilitychange', syncPlayback);
updateToggle();
