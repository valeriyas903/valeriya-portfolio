const introText = document.querySelector('.intro__text');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let observer = null;

export function prepareIntroLetters() {
  if (!introText) return;
  const text = introText.textContent.trim();
  if (!text) return;

  introText.setAttribute('aria-label', text);
  introText.classList.remove('intro__text--visible');
  introText.replaceChildren();

  if (reducedMotion.matches) {
    introText.textContent = text;
    return;
  }

  let letterIndex = 0;
  for (const [wordIndex, word] of text.split(/\s+/).entries()) {
    const wordElement = document.createElement('span');
    wordElement.className = 'intro__word';
    wordElement.setAttribute('aria-hidden', 'true');

    for (const character of word) {
      const letter = document.createElement('span');
      letter.className = 'intro__letter';
      letter.textContent = character;
      letter.style.setProperty('--letter-index', letterIndex++);
      wordElement.appendChild(letter);
    }

    introText.appendChild(wordElement);
    if (wordIndex < text.split(/\s+/).length - 1) {
      introText.appendChild(document.createTextNode(' '));
    }
  }

  observer?.disconnect();
  observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      introText.classList.add('intro__text--visible');
      observer.disconnect();
    }
  }, { threshold: 0.2 });
  observer.observe(introText);
}
