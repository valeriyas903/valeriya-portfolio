import { formatMoney } from './currency.js';

const dialog = document.querySelector('#calculator-dialog');
const openButtons = [...document.querySelectorAll('[data-calculator-open]')];
const serviceOrder = ['landing', 'company', 'shop', 'redesign'];

const text = {
  ru: {
    title: 'Рассчитать стоимость',
    subtitle: 'Выберите параметры проекта. Цена и&nbsp;срок обновятся сразу.',
    close: '[закрыть]',
    service: '01 / Тип проекта',
    parameters: '02 / Параметры',
    content: '03 / Информация для сайта',
    media: '04 / Изображения и&nbsp;медиа',
    design: '05 / Дизайн и&nbsp;правки',
    functions: '06 / Дополнительные функции',
    urgency: '07 / Сроки',
    summary: 'Ваш расчёт',
    preliminary: 'предварительно',
    from: 'от',
    days: 'рабочих дней',
    base: 'Базовый пакет',
    included: 'Что входит в&nbsp;базу',
    breakdown: 'Детализация',
    external: 'Домен, хостинг и&nbsp;лицензии оплачиваются отдельно. Точную смету фиксируем после брифа.',
    review: 'Нужна индивидуальная оценка',
    reviewNote: 'В&nbsp;проекте есть нестандартные задачи. Показываю ориентир, точную стоимость определим после брифа.',
    copy: 'Скопировать отчёт',
    copied: 'Отчёт скопирован в\u00A0буфер обмена. Вставьте его в\u00A0Telegram, почту или заметки',
    telegram: 'Обсудить отчёт в&nbsp;Telegram',
    telegramCopied: 'Отчёт скопирован. Вставьте его в\u00A0сообщение в\u00A0Telegram',
    clipboardNote: 'Копия сохраняется в&nbsp;буфере обмена. При переходе в&nbsp;Telegram отчёт тоже копируется: вставьте его в&nbsp;поле сообщения и&nbsp;отправьте.',
    greeting: 'Здравствуйте! Хочу обсудить проект.',
    reset: 'Сбросить параметры',
    ready: 'Всё готово',
    edit: 'Нужна редактура',
    scratch: 'Нужны тексты с&nbsp;нуля',
    unknown: 'Пока не&nbsp;знаю',
    mediaReady: 'Качественные материалы готовы',
    stock: 'Нужны стоки и&nbsp;обработка',
    enhance: 'Нужно улучшить исходники',
    customMedia: 'Нужна авторская графика',

    concept: 'Дополнительная дизайн-концепция',
    animation: 'Базовая анимация',
    complexAnimation: 'Сложная анимация, 3D или&nbsp;WebGL',
    revision: 'Дополнительный круг правок',

    standard: 'Стандартный срок',
    fast: 'Ускорение на&nbsp;20-25 %',
    veryFast: 'Очень срочно',

    urgencyLine: 'Коэффициент срочности',
    blocks: 'Смысловых блоков',
    blocksNote: 'В&nbsp;базу входит 5&nbsp;блоков, каждый следующий: +6&nbsp;000&nbsp;₽',
    complexBlocks: 'Сложных интерактивных блоков',
    pages: 'Всего страниц',
    pagesNote: 'В&nbsp;базу входит 5&nbsp;страниц',
    companyTemplates: 'Уникальных шаблонов',
    companyTemplatesNote: 'Разные по&nbsp;структуре макеты: главная, услуги, о&nbsp;компании. В&nbsp;базу входит 3',
    products: 'Товаров в&nbsp;каталоге',
    productsNote: 'До&nbsp;50 в&nbsp;базе, до&nbsp;200: +10&nbsp;000&nbsp;₽, до&nbsp;500: +25&nbsp;000&nbsp;₽',
    shopTemplates: 'Уникальных шаблонов',
    shopTemplatesNote: 'Главная, каталог, карточка товара, корзина, оформление заказа, доставка и&nbsp;оплата. Однотипные товары не&nbsp;добавляют шаблоны. В&nbsp;базу входит 6',
    redesignPages: 'Страниц в&nbsp;работе',
    redesignPagesNote: 'В&nbsp;базу входит одна страница',
    redesignTemplates: 'Новых уникальных шаблонов',
    redesignTemplatesNote: 'Страницы с&nbsp;новой структурой, а&nbsp;не&nbsp;просто обновлённым оформлением',
    ux: 'Меняем структуру и&nbsp;UX',
    redirects: 'Нужна карта URL и&nbsp;редиректов',
    migration: 'Нужен перенос до&nbsp;20&nbsp;страниц контента',
    legacy: 'Самописная CMS или&nbsp;неизвестное техническое состояние',
    crm: 'Подключение готовой CRM',
    telegramOption: 'Заявки в&nbsp;Telegram или&nbsp;MAX',
    quiz: 'Простой квиз или&nbsp;калькулятор',
    payment: 'Онлайн-оплата',
    blog: 'Блог или&nbsp;новости',
    filters: 'Расширенные фильтры',
    account: 'Личный кабинет',
    oneC: 'Стандартная интеграция с&nbsp;1С',
    marketplace: 'Синхронизация с&nbsp;маркетплейсом',
    volumeLine: 'Дополнительный объём',
    contentLine: 'Подготовка информации',
    mediaLine: 'Подбор и&nbsp;обработка медиа',
    designLine: 'Дополнительный дизайн и&nbsp;правки',
    functionsLine: 'Функции и&nbsp;интеграции',
    reviewProducts: 'Более 500&nbsp;товаров',
    reviewLegacy: 'Технический аудит текущей CMS',
    reviewAnimation: 'Сложная анимация',

    reviewUnknown: 'Неизвестный объём контента',
    resultIntro: 'Предварительный расчёт стоимости проекта',
    resultDeadline: 'Ориентировочный срок',
    resultExternal: 'Внешние расходы не&nbsp;включены.',
  },
  en: {
    title: 'Calculate cost',
    subtitle: 'Choose your project settings. Price and timing update instantly.',
    close: '[close]',
    service: '01 / Project type',
    parameters: '02 / Scope',
    content: '03 / Website content',
    media: '04 / Images and media',
    design: '05 / Design and revisions',
    functions: '06 / Additional features',
    urgency: '07 / Timeline',
    summary: 'Your estimate',
    preliminary: 'preliminary',
    from: 'from',
    days: 'business days',
    base: 'Base package',
    included: 'Included in the base',
    breakdown: 'Breakdown',
    external: 'Domain, hosting and licenses are paid separately. The final quote is fixed after the brief.',
    review: 'Individual estimate required',
    reviewNote: 'This project includes custom tasks. The price is a starting point; the final quote requires a brief.',
    copy: 'Copy report',
    copied: 'Report copied to the clipboard. Paste it into Telegram, an email or your notes',
    telegram: 'Discuss report in Telegram',
    telegramCopied: 'Report copied. Paste it into your Telegram message',
    clipboardNote: 'The report is saved to your clipboard. It is also copied when you open Telegram: paste it into the message field and send it.',
    greeting: 'Hello! I would like to discuss the project.',
    reset: 'Reset settings',
    ready: 'Everything is ready',
    edit: 'Editing required',
    scratch: 'Copywriting from scratch',
    unknown: 'Not sure yet',
    mediaReady: 'High-quality assets are ready',
    stock: 'Stock assets and processing required',
    enhance: 'Existing assets need improvement',
    customMedia: 'Custom graphics required',

    concept: 'Additional design concept',
    animation: 'Basic animation',
    complexAnimation: 'Complex animation, 3D or WebGL',
    revision: 'Additional revision round',

    standard: 'Standard timeline',
    fast: '20-25% faster',
    veryFast: 'Very urgent',

    urgencyLine: 'Urgency coefficient',
    blocks: 'Content blocks',
    blocksNote: '5 blocks included, each additional block: +6,000 ₽',
    complexBlocks: 'Complex interactive blocks',
    pages: 'Total pages',
    pagesNote: '5 pages included',
    companyTemplates: 'Unique templates',
    companyTemplatesNote: 'Different layouts: home, services, about. 3 included',
    products: 'Products in the catalogue',
    productsNote: 'Up to 50 included, up to 200: +10,000 ₽, up to 500: +25,000 ₽',
    shopTemplates: 'Unique templates',
    shopTemplatesNote: 'Home, catalogue, product card, cart, checkout, delivery and payment. Similar products do not add templates. 6 included',
    redesignPages: 'Pages in scope',
    redesignPagesNote: 'One page included',
    redesignTemplates: 'New unique templates',
    redesignTemplatesNote: 'Pages with a new structure, not just updated styling',
    ux: 'Change structure and UX',
    redirects: 'URL map and redirects required',
    migration: 'Migrate up to 20 content pages',
    legacy: 'Custom CMS or unknown technical condition',
    crm: 'Connect an existing CRM',
    telegramOption: 'Leads to Telegram or MAX',
    quiz: 'Simple quiz or calculator',
    payment: 'Online payment',
    blog: 'Blog or news',
    filters: 'Advanced filters',
    account: 'Customer account',
    oneC: 'Standard 1C integration',
    marketplace: 'Marketplace synchronisation',
    volumeLine: 'Additional scope',
    contentLine: 'Content preparation',
    mediaLine: 'Media selection and processing',
    designLine: 'Additional design and revisions',
    functionsLine: 'Features and integrations',
    reviewProducts: 'More than 500 products',
    reviewLegacy: 'Technical audit of the current CMS',
    reviewAnimation: 'Complex animation',

    reviewUnknown: 'Unknown content scope',
    resultIntro: 'Preliminary project estimate',
    resultDeadline: 'Estimated timeline',
    resultExternal: 'External costs are not included.',
  },
};

const services = {
  landing: {
    base: 80000, days: 15, minDays: 7,
    name: { ru: 'Лендинг', en: 'Landing page' },
    includes: {
      ru: ['До&nbsp;5&nbsp;блоков', 'Дизайн и&nbsp;адаптивы', 'Форма, аналитика и&nbsp;базовое SEO', 'Разработка, тестирование и&nbsp;запуск', '2&nbsp;круга правок'],
      en: ['Up to 5 blocks', 'Design and responsive layouts', 'Form, analytics and basic SEO', 'Development, testing and launch', '2 revision rounds'],
    },
  },
  company: {
    base: 120000, days: 25, minDays: 15,
    name: { ru: 'Корпоративный сайт', en: 'Corporate website' },
    includes: {
      ru: ['До&nbsp;5&nbsp;страниц и&nbsp;3&nbsp;шаблонов', 'Дизайн и&nbsp;адаптивы', 'CMS, форма, аналитика и&nbsp;базовое SEO', 'Наполнение готовым контентом', '2&nbsp;круга правок'],
      en: ['Up to 5 pages and 3 templates', 'Design and responsive layouts', 'CMS, form, analytics and basic SEO', 'Placement of ready content', '2 revision rounds'],
    },
  },
  shop: {
    base: 140000, days: 30, minDays: 20,
    name: { ru: 'Интернет-магазин', en: 'Online store' },
    includes: {
      ru: ['До&nbsp;50&nbsp;товаров и&nbsp;6&nbsp;шаблонов', 'Каталог, корзина и&nbsp;заказ', 'Одна оплата и&nbsp;один способ доставки', 'Базовые фильтры и&nbsp;уведомления', 'Тестирование заказа и&nbsp;запуск'],
      en: ['Up to 50 products and 6 templates', 'Catalogue, cart and checkout', 'One payment and one delivery method', 'Basic filters and notifications', 'Order testing and launch'],
    },
  },
  redesign: {
    base: 60000, days: 12, minDays: 5,
    name: { ru: 'Редизайн', en: 'Redesign' },
    includes: {
      ru: ['Рестайлинг одной страницы', 'До&nbsp;7&nbsp;существующих блоков', 'Текущая платформа и&nbsp;контент', 'Сохранение URL', '2&nbsp;круга правок'],
      en: ['Restyling of one page', 'Up to 7 existing blocks', 'Current platform and content', 'URL preservation', '2 revision rounds'],
    },
  },
};

const contentPrices = {
  landing: { edit: 10000, scratch: 20000 },
  company: { edit: 15000, scratch: 30000 },
  shop: { edit: 15000, scratch: 25000 },
  redesign: { edit: 8000, scratch: 15000 },
};
const mediaPrices = {
  landing: { stock: 10000, enhance: 10000, customMedia: 25000 },
  company: { stock: 10000, enhance: 10000, customMedia: 30000 },
  shop: { stock: 10000, enhance: 10000, customMedia: 30000 },
  redesign: { stock: 10000, enhance: 10000, customMedia: 25000 },
};
const optionPrices = {
  landing: { crm: 12000, telegramOption: 5000, quiz: 15000, payment: 12000 },
  company: { crm: 12000, telegramOption: 5000, quiz: 15000, payment: 12000, blog: 10000 },
  shop: { crm: 12000, telegramOption: 5000, quiz: 15000, blog: 10000, filters: 15000, account: 30000, oneC: 35000, marketplace: 30000 },
  redesign: { crm: 12000, telegramOption: 5000, quiz: 15000, payment: 12000 },
};

function defaultState(service = 'landing') {
  return {
    service,
    volume: {
      blocks: 5, complexBlocks: 0,
      pages: service === 'redesign' ? 1 : 5,
      templates: service === 'shop' ? 6 : service === 'company' ? 3 : 0,
      products: 50, redesignTemplates: 0,
      ux: false, redirects: false, migration: false, legacy: false,
    },
    content: 'ready', media: 'ready',
    design: { concept: false, animation: false, complexAnimation: false, revision: false },
    options: {}, urgency: 'standard',
  };
}

let state = defaultState();
let previousOverflow = '';
let toastTimer;

const locale = () => document.documentElement.lang === 'en' ? 'en' : 'ru';
const t = () => text[locale()];
const money = (value) => formatMoney(value);
const number = (value) => new Intl.NumberFormat('ru-RU').format(value);
const stripHtml = (value) => {
  const element = document.createElement('div');
  element.innerHTML = value;
  return element.textContent;
};

function section(title, body) {
  return `<section class="calculator__section"><h3 class="calculator__section-title">${title}</h3>${body}</section>`;
}

function choice(name, value, current, label, kind = 'choice') {
  const checked = value === current ? 'checked' : '';
  return `<label class="calculator__choice"><input type="radio" name="${name}" data-${kind}="${name}" value="${value}" ${checked}><span>${label}</span></label>`;
}

function checkbox(key, current, label, kind = 'design') {
  return `<label class="calculator__choice"><input type="checkbox" data-${kind}="${key}" ${current ? 'checked' : ''}><span>${label}</span></label>`;
}

function numberField(key, value, min, max, label, note = '') {
  return `<label class="calculator__number"><span class="calculator__number-label">${label}</span><input type="number" inputmode="numeric" min="${min}" max="${max}" step="1" value="${value}" data-volume="${key}">${note ? `<span class="calculator__note">${note}</span>` : ''}</label>`;
}

function volumeFields() {
  const v = state.volume;
  const d = t();
  if (state.service === 'landing') {
    return numberField('blocks', v.blocks, 5, 30, d.blocks, d.blocksNote)
      + numberField('complexBlocks', v.complexBlocks, 0, 10, d.complexBlocks);
  }
  if (state.service === 'company') {
    return numberField('pages', v.pages, 5, 50, d.pages, d.pagesNote)
      + numberField('templates', v.templates, 3, 15, d.companyTemplates, d.companyTemplatesNote);
  }
  if (state.service === 'shop') {
    return numberField('products', v.products, 1, 5000, d.products, d.productsNote)
      + numberField('templates', v.templates, 6, 20, d.shopTemplates, d.shopTemplatesNote);
  }
  return numberField('pages', v.pages, 1, 30, d.redesignPages, d.redesignPagesNote)
    + numberField('redesignTemplates', v.redesignTemplates, 0, 10, d.redesignTemplates, d.redesignTemplatesNote)
    + `<div class="calculator__choices">${checkbox('ux', v.ux, d.ux, 'volume')}${checkbox('redirects', v.redirects, d.redirects, 'volume')}${checkbox('migration', v.migration, d.migration, 'volume')}${checkbox('legacy', v.legacy, d.legacy, 'volume')}</div>`;
}

function renderShell() {
  const d = t();
  dialog.innerHTML = `
    <div class="calculator__header">
      <div><h2 id="calculator-title">${d.title}</h2></div>
      <button class="calculator__close" type="button" data-calculator-close>${d.close}</button>
    </div>
    <div class="calculator__layout">
      <form class="calculator__form" id="calculator-form">
        ${section(d.service, `<div class="calculator__services" role="group" aria-label="${d.service}">${serviceOrder.map((key) => choice('service', key, state.service, services[key].name[locale()], 'service')).join('')}</div>`)}
        <div id="calculator-fields"></div>
      </form>
      <aside class="calculator__summary" id="calculator-summary" aria-live="polite"></aside>
    </div>
    <p class="calculator__toast" id="calculator-toast" role="status" hidden></p>`;
  dialog.querySelector('#calculator-form').addEventListener('submit', (event) => event.preventDefault());
}

function renderFields() {
  const d = t();
  const contentChoices = ['ready', 'edit', 'scratch', 'unknown'].map((key) => choice('content', key, state.content, d[key])).join('');
  const mediaChoices = ['mediaReady', 'stock', 'enhance', 'customMedia'].map((key) => choice('media', key === 'mediaReady' ? 'ready' : key, state.media, d[key])).join('');
  const designChoices = checkbox('concept', state.design.concept, d.concept)
    + checkbox('animation', state.design.animation, d.animation)
    + checkbox('complexAnimation', state.design.complexAnimation, d.complexAnimation)
    + checkbox('revision', state.design.revision, d.revision);
  const options = Object.entries(optionPrices[state.service]).map(([key]) => checkbox(key, Boolean(state.options[key]), d[key], 'option')).join('');
  const urgency = ['standard', 'fast', 'veryFast'].map((key) => choice('urgency', key, state.urgency, d[key])).join('');
  const fields = dialog.querySelector('#calculator-fields');
  fields.innerHTML = section(d.parameters, `<div class="calculator__numbers">${volumeFields()}</div>`)
    + section(d.content, `<div class="calculator__choices">${contentChoices}</div>`)
    + section(d.media, `<div class="calculator__choices">${mediaChoices}</div>`)
    + section(d.design, `<div class="calculator__choices">${designChoices}</div>`)
    + section(d.functions, `<div class="calculator__choices">${options}</div>`)
    + section(d.urgency, `<div class="calculator__choices">${urgency}</div>`);
}

function calculate() {
  const d = t();
  const v = state.volume;
  const lines = [];
  const reviewReasons = [];
  let volumeCost = 0;
  let designCost = 0;
  let functionCost = 0;
  let extraDays = 0;

  lines.push({ label: `${d.base}: ${services[state.service].name[locale()]}`, amount: services[state.service].base });

  if (state.service === 'landing') {
    volumeCost += Math.max(0, v.blocks - 5) * 6000 + v.complexBlocks * 10000;
    extraDays += Math.max(0, v.blocks - 5) + v.complexBlocks;
  } else if (state.service === 'company') {
    volumeCost += Math.max(0, v.pages - 5) * 5000 + Math.max(0, v.templates - 3) * 12000;
    extraDays += Math.max(0, v.pages - 5) * 0.5 + Math.max(0, v.templates - 3);
  } else if (state.service === 'shop') {
    volumeCost += v.products <= 50 ? 0 : v.products <= 200 ? 10000 : 25000;
    volumeCost += Math.max(0, v.templates - 6) * 15000;
    extraDays += v.products <= 50 ? 0 : v.products <= 200 ? 4 : v.products <= 500 ? 8 : 12;
    extraDays += Math.max(0, v.templates - 6);
    if (v.products > 500) reviewReasons.push(d.reviewProducts);
  } else {
    volumeCost += Math.max(0, v.pages - 1) * 7000 + v.redesignTemplates * 12000;
    volumeCost += (v.ux ? 20000 : 0) + (v.redirects ? 10000 : 0) + (v.migration ? 15000 : 0);
    extraDays += Math.max(0, v.pages - 1) * 0.5 + v.redesignTemplates + (v.ux ? 3 : 0) + (v.redirects ? 2 : 0) + (v.migration ? 3 : 0);
    if (v.legacy) reviewReasons.push(d.reviewLegacy);
  }
  if (volumeCost) lines.push({ label: d.volumeLine, amount: volumeCost });

  const contentCost = contentPrices[state.service][state.content] || 0;
  if (contentCost) {
    lines.push({ label: d.contentLine, amount: contentCost });
    extraDays += state.content === 'scratch' ? 4 : 2;
  }
  if (state.content === 'unknown') reviewReasons.push(d.reviewUnknown);

  const mediaCost = mediaPrices[state.service][state.media] || 0;
  if (mediaCost) {
    lines.push({ label: d.mediaLine, amount: mediaCost });
    extraDays += state.media === 'customMedia' ? 4 : 2;
  }


  if (state.design.concept) designCost += ['landing', 'redesign'].includes(state.service) ? 15000 : 20000;
  if (state.design.animation) designCost += 10000;
  if (state.design.revision) designCost += ['landing', 'redesign'].includes(state.service) ? 8000 : 12000;
  if (state.design.complexAnimation) reviewReasons.push(d.reviewAnimation);
  if (designCost) {
    lines.push({ label: d.designLine, amount: designCost });
    extraDays += 2;
  }

  Object.entries(state.options).forEach(([key, selected]) => {
    if (selected) functionCost += optionPrices[state.service][key] || 0;
  });
  if (functionCost) {
    lines.push({ label: d.functionsLine, amount: functionCost });
    extraDays += Math.min(8, Object.values(state.options).filter(Boolean).length * 1.5);
  }

  const subtotal = services[state.service].base + volumeCost + contentCost + mediaCost + designCost + functionCost;
  const factor = state.urgency === 'fast' ? 1.2 : state.urgency === 'veryFast' ? 1.4 : 1;
  const urgencyCost = Math.round(subtotal * (factor - 1));
  if (urgencyCost) lines.push({ label: `${d.urgencyLine} +${Math.round((factor - 1) * 100)}\u00A0%`, amount: urgencyCost });

  const total = Math.ceil((subtotal + urgencyCost) / 1000) * 1000;
  const standardDays = services[state.service].days + extraDays;
  const divisor = state.urgency === 'fast' ? 1.25 : state.urgency === 'veryFast' ? 1.5 : 1;
  const days = Math.max(services[state.service].minDays, Math.ceil(standardDays / divisor));
  return { lines, total, days, reviewReasons };
}

function renderSummary() {
  const d = t();
  const result = calculate();
  const review = result.reviewReasons.length > 0;
  const summary = dialog.querySelector('#calculator-summary');
  summary.innerHTML = `
    <p class="calculator__summary-label">${d.summary}</p>
    <p class="calculator__total">${review ? `<span>${d.from}</span> ` : ''}${money(result.total)}</p>
    <p class="calculator__preliminary">${d.preliminary} · ${result.days} ${d.days}</p>
    <details class="calculator__included"><summary>${d.included}</summary><ul>${services[state.service].includes[locale()].map((item) => `<li>${item}</li>`).join('')}</ul></details>
    <div class="calculator__breakdown"><p>${d.breakdown}</p><ul>${result.lines.map((line) => `<li><span>${line.label}</span><strong>${money(line.amount)}</strong></li>`).join('')}</ul></div>
    ${review ? `<div class="calculator__review"><strong>${d.review}</strong><p>${d.reviewNote}</p><ul>${result.reviewReasons.map((reason) => `<li>${reason}</li>`).join('')}</ul></div>` : ''}
    <p class="calculator__external">${d.external}</p>
    <div class="calculator__actions">
      <a class="calculator__telegram" href="https://t.me/mona_komsomolskaya" target="_blank" rel="noopener noreferrer" data-calculator-telegram><span>${d.telegram}</span><svg class="calculator__telegram-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <button class="calculator__reset" type="button" data-calculator-reset>${d.reset}</button>
    </div>`;
}

function renderAll() {
  renderShell();
  renderFields();
  renderSummary();
}

function openCalculator(service) {
  state = defaultState(service);
  renderAll();
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  if (!dialog.open) dialog.showModal();
  window.requestAnimationFrame(() => {
    dialog.scrollTop = 0;
    dialog.querySelector('[data-calculator-close]')?.focus({ preventScroll: true });
  });
}

function changeService(service) {
  state = defaultState(service);
  renderAll();
  dialog.querySelector(`input[data-service="service"][value="${service}"]`)?.focus();
}

function showToast(message) {
  const toast = dialog.querySelector('#calculator-toast');
  if (!toast) return;
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 10000);
}

function calculationText() {
  const d = t();
  const result = calculate();
  const lines = [
    d.greeting,
    '',
    d.resultIntro,
    `${services[state.service].name[locale()]}: ${reviewPrefix(result)}${money(result.total)}`,
    `${d.resultDeadline}: ${result.days} ${d.days}`,
    '',
    ...result.lines.map((line) => `${stripHtml(line.label)}: ${money(line.amount)}`),
  ];
  if (result.reviewReasons.length) {
    lines.push('', d.review, ...result.reviewReasons.map((reason) => `- ${stripHtml(reason)}`));
  }
  lines.push('', stripHtml(d.resultExternal));
  return lines.join('\n');
}

function reviewPrefix(result) {
  return result.reviewReasons.length ? `${t().from} ` : '';
}

async function copyCalculation(notify = true) {
  const value = calculationText();
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement('textarea');
    area.value = value;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  if (notify) showToast(t().copied);
}

openButtons.forEach((button, index) => {
  button.addEventListener('click', () => openCalculator(serviceOrder[index]));
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target.closest('[data-calculator-close]')) {
    dialog.close();
    return;
  }
  if (event.target.closest('[data-calculator-telegram]')) {
    copyCalculation(false);
    showToast(t().telegramCopied);
  }
  if (event.target.closest('[data-calculator-reset]')) changeService(state.service);
});

dialog.addEventListener('close', () => {
  document.body.style.overflow = previousOverflow;
});

dialog.addEventListener('change', (event) => {
  const target = event.target;
  if (target.matches('[data-service="service"]')) {
    changeService(target.value);
    return;
  }
  if (target.matches('[data-choice]')) {
    state[target.dataset.choice] = target.value;
  } else if (target.matches('[data-volume]')) {
    const key = target.dataset.volume;
    state.volume[key] = target.type === 'checkbox' ? target.checked : Number(target.value);
  } else if (target.matches('[data-design]')) {
    state.design[target.dataset.design] = target.checked;
  } else if (target.matches('[data-option]')) {
    state.options[target.dataset.option] = target.checked;
  }
  renderSummary();
});

dialog.addEventListener('input', (event) => {
  const target = event.target;
  if (target.matches('input[type="number"][data-volume]') && target.value !== '') {
    state.volume[target.dataset.volume] = Number(target.value);
    renderSummary();
  }
});

document.addEventListener('calculator:language', renderAll);
document.addEventListener('calculator:currency', () => {
  if (dialog.open) renderSummary();
});
