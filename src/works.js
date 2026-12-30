const rows = [...document.querySelectorAll('.work-row')];
const preview = document.querySelector('#works-preview');
const works = document.querySelector('.works');
const desktopPreview = matchMedia('(min-width: 1200px)');
const caseLinks = {
  '01.png': './refit.html',
  '02.png': './maison.html',
  '03.png': './prospekt.html',
  '04.png': './everia.html',
  '05.png': './mascot.html',
  '06.png': './nintendo.html',
};

function syncPreviewAction(row) {
  const url = caseLinks[preview.dataset.image];
  preview.classList.toggle('is-clickable', Boolean(url));
  preview.tabIndex = url ? 0 : -1;
  preview.setAttribute('aria-hidden', String(!url));
  if (url) {
    preview.setAttribute('role', 'link');
    preview.setAttribute('aria-label', `Открыть кейс: ${row.querySelector('.work-row__name').textContent}`);
  } else {
    preview.removeAttribute('role');
    preview.removeAttribute('aria-label');
  }
}

function movePreview(event, row) {
  const activeRow = row || document.querySelector('.work-row.is-hovered');
  if (!activeRow) return;

  const worksRect = works.getBoundingClientRect();
  const rowRect = activeRow.getBoundingClientRect();
  const hasPointerPosition = event && (event.clientX !== 0 || event.clientY !== 0);
  const pointerX = hasPointerPosition ? event.clientX : rowRect.left + rowRect.width / 2;
  const pointerY = hasPointerPosition ? event.clientY : rowRect.top + rowRect.height / 2;
  const previewWidth = preview.offsetWidth;
  const previewHeight = preview.offsetHeight;
  const gutter = 20;

  const minX = gutter;
  const minY = gutter;
  const maxX = Math.max(minX, worksRect.width - previewWidth - gutter);
  const maxY = Math.max(minY, worksRect.height - previewHeight - gutter);
  const x = Math.min(maxX, Math.max(minX, pointerX - worksRect.left - previewWidth / 2));
  const y = Math.min(maxY, Math.max(minY, pointerY - worksRect.top - previewHeight / 2));

  preview.style.left = `${x}px`;
  preview.style.top = `${y}px`;
  preview.style.right = 'auto';
  preview.style.transform = 'none';
}

function showPreview(row, event) {
  rows.forEach((item) => item.classList.toggle('is-hovered', item === row));
  if (!desktopPreview.matches) {
    preview.classList.remove('is-visible');
    return;
  }

  preview.dataset.image = row.dataset.image;
  preview.src = `./assets/works/${row.dataset.image}`;
  preview.classList.add('is-visible');
  syncPreviewAction(row);
  movePreview(event, row);
}

function hidePreview(event) {
  if (event?.relatedTarget && preview.contains(event.relatedTarget)) return;
  preview.classList.remove('is-visible', 'is-clickable');
  preview.tabIndex = -1;
  preview.setAttribute('aria-hidden', 'true');
  preview.removeAttribute('role');
  preview.removeAttribute('aria-label');
  rows.forEach((row) => row.classList.remove('is-hovered'));
}

if (rows.length && preview && works) {
  rows.forEach((row) => {
    row.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') showPreview(row, event);
    });
    row.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'touch') movePreview(event, row);
    });
    row.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'touch') hidePreview(event);
    });
    row.addEventListener('focusin', () => showPreview(row));
    row.addEventListener('focusout', hidePreview);
    row.addEventListener('click', (event) => showPreview(row, event));
  });

  preview.addEventListener('pointerleave', (event) => {
    if (!event.relatedTarget?.closest?.('.work-row')) hidePreview();
  });
  preview.addEventListener('click', () => {
    const url = caseLinks[preview.dataset.image];
    if (url) window.location.href = url;
  });
  preview.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const url = caseLinks[preview.dataset.image];
    if (url) window.location.href = url;
  });

  window.addEventListener('resize', () => {
    if (!desktopPreview.matches) {
      hidePreview();
      return;
    }
    movePreview();
  });
}
