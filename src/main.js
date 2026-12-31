import { prepareIntroLetters } from './intro-reveal.js';

const menu = document.querySelector('#menu');

function updateMenuLabel() {
  if (!menu) return;
  const english = document.documentElement.lang === 'en';
  const summary = menu.querySelector('summary');
  summary.textContent = menu.open
    ? (english ? '[close]' : '[закрыть]')
    : (english ? '[menu]' : '[меню]');
  summary.setAttribute('aria-expanded', String(menu.open));
  document.body.style.overflow = menu.open ? 'hidden' : '';
}

if (menu) {
  menu.addEventListener('toggle', updateMenuLabel);
  window.matchMedia('(min-width: 1025px)').addEventListener('change', (event) => {
    if (event.matches && menu.open) {
      menu.open = false;
      updateMenuLabel();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (menu.open && !menu.contains(event.target)) {
      menu.open = false;
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.open = false;
    });
  });
}

const translations = {
  ru: {
    works: 'Работы',
    worksLabel: '01 / Работы',
    workName3: 'Проспект-В',
    workName5: 'Sakhalin Museum маскот',
    workCategory1: 'Промо-сайт онлайн-школы',
    workCategory2: 'Интернет-магазин одежды',
    workCategory3: 'Сайт бюро реставрации объектов культурного наследия',
    workCategory4: '3D визуал',
    workCategory5: 'Графика и анимация',
    workCategory6: 'ИИ-продакшн',
    viewCase: 'Смотреть кейс',
    servicesLabel: '02 / Услуги',
    servicesNote: 'Новый сайт или редизайн для небольших компаний и экспертных проектов',
    servicesTitle: 'Чем я могу быть полезна',
    serviceTitle1: 'Лендинги',
    serviceTitle2: 'Корпоративные сайты',
    serviceTitle3: 'Интернет-магазины',
    serviceTitle4: 'Редизайн сайтов',
    serviceDesc1: 'Промо-страницы для услуг, продуктов и экспертных проектов',
    serviceDesc2: 'Структура и дизайн страниц для знакомства с компанией',
    serviceDesc3: 'Каталог, карточка товара, корзина и оформление заказа',
    serviceDesc4: 'Новая структура и визуальная концепция действующего сайта',
    contactLabel: '06 / Контакты',
    contactTitle: 'Нужен новый сайт?',
    contactBody: 'Расскажите о задаче в Telegram. Обсудим цели, объём работ и следующий шаг.',
    contactButton: 'Написать в Telegram',
    footerWorks: 'Работы',
    footerServices: 'Услуги',
    pricingLabel: '03 / Стоимость',
    pricingIntro: 'Четыре формата под задачи нового сайта и редизайна',
    pricingBig: 'ЦЕНЫ',
    pricingDisclaimer: 'Стоимость и состав работ уточняются после брифа',
    priceTitle1: 'Лендинг',
    priceTitle2: 'Корпоративный сайт',
    priceTitle3: 'Интернет-магазин',
    priceTitle4: 'Редизайн',
    priceValue1: 'от 80 тыс. ₽',
    priceValue2: 'от 120 тыс. ₽',
    priceValue3: 'от 140 тыс. ₽',
    priceValue4: 'от 60 тыс. ₽',
    price1Feature1: 'Аналитика и референсы',
    price1Feature2: 'Структура страницы',
    price1Feature2Compact: 'Структура и концепция',
    price1Feature3: 'Дизайн и адаптивы',
    price1Feature4: 'Верстка',
    price2Feature1: 'Аналитика и референсы',
    price2Feature1Compact: 'Аналитика и структура',
    price2Feature2: 'Структура разделов',
    price2Feature2Compact: 'Дизайн страниц',
    price2Feature3: 'Дизайн и адаптивы',
    price2Feature3Compact: 'Адаптивы',
    price2Feature4: 'Верстка',
    price3Feature1: 'Каталог и карточка',
    price3Feature1Compact: 'Каталог и карточки',
    price3Feature2: 'Корзина и заказ',
    price3Feature3: 'Дизайн и адаптивы',
    price3Feature4: 'Верстка',
    price4Feature1: 'Анализ текущего сайта',
    price4Feature1Compact: 'Аудит текущего сайта',
    price4Feature2: 'Новая структура',
    price4Feature2Compact: 'Новая концепция',
    price4Feature3: 'Визуальная концепция',
    price4Feature4: 'Верстка',
    priceButton: 'Рассчитать стоимость',
    processLabel: '04 / Процесс',
    processNote: 'Все стадии разработки: от первого обращения до передачи готовых материалов.',
    processTitle: 'Как проходит работа над сайтом',
    processCta: 'Начать проект',
    processStep1: 'Заявка и знакомство',
    processStep2: 'Бриф и оценка',
    processStep3: 'Согласование условий',
    processStep4: 'Аналитика',
    processStep5: 'Подбор референсов',
    processStep6: 'Структура',
    processStep7: 'Визуальная концепция',
    processStep8: 'Дизайн страниц',
    processStep9: 'Адаптивы',
    processStep10: 'Проверка и подготовка к разработке',
    processStep11: 'Верстка',
    processStep12: 'Продвижение',
    processDesc1Desktop: 'Вы описываете проект и задачу. Я уточняю цели, объём работ, материалы и желаемые сроки.',
    processDesc1Compact: 'Описываете проект и задачу. Уточняю цели, объём работ, материалы и сроки.',
    processDesc2: 'Определяем задачи, состав страниц и необходимые материалы. Я рассчитываю стоимость, сроки и этапы работы.',
    processDesc3: 'Подтверждаем объём, стоимость, порядок оплаты и график. После этого начинается работа.',
    processDesc4: 'Изучаю проект, его аудиторию, содержание и визуальный контекст. Определяю, какие решения помогут достичь целей сайта.',
    processDesc5: 'Подбираю примеры структуры, композиции, типографики, графики и других визуальных приёмов.',
    processDesc6: 'Формирую карту страниц, последовательность блоков и логику представления содержания. Согласовываю основу до перехода к дизайну.',
    processDesc7: 'Разрабатываю направление дизайна и показываю его на ключевом экране или развороте. После обсуждения фиксируем выбранное направление.',
    processDesc8: 'Переношу утверждённую концепцию на остальные страницы и блоки, выстраиваю единую визуальную систему.',
    processDesc9: 'Подготавливаю версии для согласованных типов устройств: компьютеров, планшетов и смартфонов.',
    processDesc10: 'Проверяю целостность макетов, упорядочиваю страницы и компоненты.',
    processDesc11: 'Реализую дизайн в коде и проверяю соответствие макету на согласованных разрешениях.',
    processDesc12: 'Определяем дальнейшую стратегию продвижения, составляем план продвижения.',
    processKeywords1a: 'Задача', processKeywords1b: 'объём', processKeywords1c: 'материалы', processKeywords1d: 'сроки', processKeywords1e: 'бюджет', processKeywords1f: 'кто принимает решение',
    processKeywords2a: 'Состав страниц', processKeywords2b: 'функциональность', processKeywords2c: 'материалы', processKeywords2d: 'критерии приёмки', processKeywords2e: 'стоимость и сроки', processKeywords2f: 'границы работ',
    processKeywords3a: 'Объём', processKeywords3b: 'стоимость', processKeywords3c: 'порядок оплаты', processKeywords3d: 'график', processKeywords3e: 'правила правок', processKeywords3f: 'формат согласования',
    processKeywords4a: 'Проект', processKeywords4b: 'аудитория', processKeywords4c: 'конкуренты', processKeywords4d: 'содержание', processKeywords4e: 'визуальный контекст', processKeywords4f: 'цели сайта',
    processKeywords5a: 'Что нравится', processKeywords5b: 'что не нравится', processKeywords5c: 'что уместно', processKeywords5d: 'что реализуемо', processKeywords5e: 'единое направление',
    processKeywords6a: 'Карта страниц', processKeywords6b: 'последовательность блоков', processKeywords6c: 'логика содержания', processKeywords6d: 'приоритеты', processKeywords6e: 'точки действия', processKeywords6f: 'согласование до дизайна',
    processKeywords7a: 'Направление дизайна', processKeywords7b: 'ключевой экран/разворот', processKeywords7c: 'соответствие целям', processKeywords7d: 'обсуждение', processKeywords7e: 'фиксация',
    processKeywords8a: 'Перенос концепции', processKeywords8b: 'единая система', processKeywords8c: 'все блоки', processKeywords8d: 'контент', processKeywords8e: 'проверка логики',
    processKeywords9a: 'Типы устройств', processKeywords9b: 'перестройка блоков', processKeywords9c: 'читаемость', processKeywords9d: 'приоритеты', processKeywords9e: 'проверка',
    processKeywords10a: 'Целостность', processKeywords10b: 'порядок', processKeywords10c: 'компоненты', processKeywords10d: 'передача', processKeywords10e: 'финальное согласование',
    processKeywords11a: 'Соответствие макету', processKeywords11b: 'разрешения', processKeywords11c: 'поведение', processKeywords11d: 'кроссбраузерность', processKeywords11e: 'скорость и доступность', processKeywords11f: 'приёмка',
    processKeywords12a: 'Семантика и ключевые запросы', processKeywords12b: 'мета-теги и заголовки', processKeywords12c: 'структура URL', processKeywords12d: 'скорость загрузки', processKeywords12e: 'индексация', processKeywords12f: 'аналитика и цели', processKeywords12g: 'план продвижения',
    services: 'Услуги',
    pricing: 'Стоимость',
    about: 'Обо мне',
    aboutLabel: '05 / Обо мне',
    aboutTitleLine1: 'Структура, логика',
    aboutTitleLine2: 'и визуальная концепция',
    aboutBody: 'Самостоятельно веду проект от концепции до запуска: изучаю задачу, собираю референсы, проектирую структуру, создаю дизайн и адаптивы, довожу до готовой вёрстки и релиза. Визуальные приёмы подбираю под цели и задачи проекта.',
    aboutMainSkills: 'Основные навыки',
    aboutAdditionalSkills: 'Дополнительно',
    aboutSkill1: 'Аналитика',
    aboutSkill2: 'Визуальная концепция',
    aboutSkill3: 'Структура и логика страниц',
    aboutSkill4: 'Верстка',
    aboutSkill5: 'Дизайн и адаптивов',
    aboutSkill6: 'Графический дизайн',
    aboutSkill7: 'Создание AI-визуала и роликов',
    aboutSkill8: 'Работа с AI',
    menu: '[меню]',
    heroTitle: 'ПРИВЕТ',

    introText: 'Как здорово, что вы заглянули! Я Валерия, веб-дизайнер. Делаю сайты, которые запоминаются с первого экрана, продают без слов и остаются актуальными годами.',
    heroCta: 'Обсудить проект',
    menuContact: 'Написать мне',
    brandName: 'Валерия Суховецкая',
    brandLabel: 'Валерия Суховецкая — в начало страницы',
    pageTitle: 'Суховецкая Валерия - веб-дизайн полного цикла',
    languageLabel: 'Язык страницы',
  },
  en: {
    works: 'Projects',
    worksLabel: '01 / Projects',
    workName3: 'Prospect-V',
    workName5: 'Sakhalin Museum mascot',
    workCategory1: 'Online school promo website',
    workCategory2: 'Clothing e-commerce website',
    workCategory3: 'Website for a cultural heritage restoration bureau',
    workCategory4: '3D visuals',
    workCategory5: 'Graphics and animation',
    workCategory6: 'AI production',
    viewCase: 'View case',
    servicesLabel: '02 / Services',
    servicesNote: 'New websites and redesigns for small companies and expert projects',
    servicesTitle: 'How I can help',
    serviceTitle1: 'Landing pages',
    serviceTitle2: 'Corporate websites',
    serviceTitle3: 'Online stores',
    serviceTitle4: 'Website redesign',
    serviceDesc1: 'Promo pages for services, products and expert projects',
    serviceDesc2: 'Website structure and design to introduce your company',
    serviceDesc3: 'Catalogue, product page, cart and checkout',
    serviceDesc4: 'A new structure and visual concept for an existing website',
    contactLabel: '06 / Contact',
    contactTitle: 'Need a new website?',
    contactBody: 'Tell me about your project in Telegram. We will discuss the goals, scope and next steps.',
    contactButton: "Let's talk",
    footerWorks: 'Work',
    footerServices: 'Services',
    pricingLabel: '03 / Pricing',
    pricingIntro: 'Four formats for new websites and redesigns',
    pricingBig: 'PRICIN’',
    pricingDisclaimer: 'Pricing and scope are confirmed after the brief',
    priceTitle1: 'Landing page',
    priceTitle2: 'Corporate website',
    priceTitle3: 'Online store',
    priceTitle4: 'Redesign',
    priceValue1: 'from 80,000 ₽',
    priceValue2: 'from 120,000 ₽',
    priceValue3: 'from 140,000 ₽',
    priceValue4: 'from 60,000 ₽',
    price1Feature1: 'Analytics and references',
    price1Feature2: 'Page structure',
    price1Feature2Compact: 'Structure and concept',
    price1Feature3: 'Design and responsive layouts',
    price1Feature4: 'Development',
    price2Feature1: 'Analytics and references',
    price2Feature1Compact: 'Analytics and structure',
    price2Feature2: 'Section structure',
    price2Feature2Compact: 'Page design',
    price2Feature3: 'Design and responsive layouts',
    price2Feature3Compact: 'Responsive layouts',
    price2Feature4: 'Development',
    price3Feature1: 'Catalog and product page',
    price3Feature1Compact: 'Catalog and product pages',
    price3Feature2: 'Cart and checkout',
    price3Feature3: 'Design and responsive layouts',
    price3Feature4: 'Development',
    price4Feature1: 'Current website analysis',
    price4Feature1Compact: 'Current website audit',
    price4Feature2: 'New structure',
    price4Feature2Compact: 'New concept',
    price4Feature3: 'Visual concept',
    price4Feature4: 'Development',
    priceButton: 'Calculate',
    processLabel: '04 / Process',
    processNote: 'Every development stage, from your first message to the final handoff.',
    processTitle: 'How your website takes shape',
    processCta: "Let's talk",
    processStep1: 'Request and introduction',
    processStep2: 'Brief and estimate',
    processStep3: 'Terms approval',
    processStep4: 'Research',
    processStep5: 'References',
    processStep6: 'Structure',
    processStep7: 'Visual concept',
    processStep8: 'Page design',
    processStep9: 'Responsive layouts',
    processStep10: 'Review and development handoff',
    processStep11: 'Development',
    processStep12: 'Promotion',
    processDesc1Desktop: 'You describe the project and its goals. I clarify the objectives, scope, materials and preferred timeline.',
    processDesc1Compact: 'Describe the project and its goals. I clarify the objectives, scope, materials and timeline.',
    processDesc2: 'We define the goals, page list and required materials. I estimate the cost, timeline and stages of work.',
    processDesc3: 'We confirm the scope, cost, payment schedule and timeline. Then the work begins.',
    processDesc4: 'I study the project, its audience, content and visual context to identify solutions that will meet the website goals.',
    processDesc5: 'I collect examples of structure, composition, typography, graphics and other visual techniques.',
    processDesc6: 'I create the site map, block sequence and content logic. We approve the foundation before moving into design.',
    processDesc7: 'I develop a design direction and present it on a key screen or spread. After discussion, we lock in the chosen direction.',
    processDesc8: 'I apply the approved concept to the remaining pages and blocks, building one coherent visual system.',
    processDesc9: 'I prepare versions for the agreed device types: computers, tablets and smartphones.',
    processDesc10: 'I check the layouts for completeness and organize the pages and components.',
    processDesc11: 'I implement the design in code and verify it against the agreed screen sizes.',
    processDesc12: 'We define the ongoing promotion strategy and create a promotion plan.',
    processKeywords1a: 'Goal', processKeywords1b: 'scope', processKeywords1c: 'materials', processKeywords1d: 'timeline', processKeywords1e: 'budget', processKeywords1f: 'decision maker',
    processKeywords2a: 'Page list', processKeywords2b: 'functionality', processKeywords2c: 'materials', processKeywords2d: 'acceptance criteria', processKeywords2e: 'cost and timeline', processKeywords2f: 'scope boundaries',
    processKeywords3a: 'Scope', processKeywords3b: 'cost', processKeywords3c: 'payment schedule', processKeywords3d: 'timeline', processKeywords3e: 'revision policy', processKeywords3f: 'approval format',
    processKeywords4a: 'Project', processKeywords4b: 'audience', processKeywords4c: 'competitors', processKeywords4d: 'content', processKeywords4e: 'visual context', processKeywords4f: 'website goals',
    processKeywords5a: 'What you like', processKeywords5b: 'what you dislike', processKeywords5c: 'what fits', processKeywords5d: 'what is feasible', processKeywords5e: 'one direction',
    processKeywords6a: 'Site map', processKeywords6b: 'block sequence', processKeywords6c: 'content logic', processKeywords6d: 'priorities', processKeywords6e: 'action points', processKeywords6f: 'approval before design',
    processKeywords7a: 'Design direction', processKeywords7b: 'key screen/spread', processKeywords7c: 'goal alignment', processKeywords7d: 'discussion', processKeywords7e: 'sign-off',
    processKeywords8a: 'Concept rollout', processKeywords8b: 'one system', processKeywords8c: 'all blocks', processKeywords8d: 'content', processKeywords8e: 'logic review',
    processKeywords9a: 'Device types', processKeywords9b: 'block reflow', processKeywords9c: 'readability', processKeywords9d: 'priorities', processKeywords9e: 'review',
    processKeywords10a: 'Completeness', processKeywords10b: 'order', processKeywords10c: 'components', processKeywords10d: 'handoff', processKeywords10e: 'final approval',
    processKeywords11a: 'Design fidelity', processKeywords11b: 'screen sizes', processKeywords11c: 'behavior', processKeywords11d: 'cross-browser support', processKeywords11e: 'speed and accessibility', processKeywords11f: 'acceptance',
    processKeywords12a: 'Semantic research', processKeywords12b: 'meta tags and headings', processKeywords12c: 'URL structure', processKeywords12d: 'loading speed', processKeywords12e: 'indexing', processKeywords12f: 'analytics and goals', processKeywords12g: 'promotion plan',
    services: 'Services',
    pricing: 'Pricing',
    about: 'About',
    aboutLabel: '05 / About me',
    aboutTitleLine1: 'Structure, logic',
    aboutTitleLine2: 'and visual concept',
    aboutBody: 'I lead the project independently: I study the task, collect references, design the structure, and create the layout and responsive versions. I choose visual techniques that support the project goals.',
    aboutMainSkills: 'Core skills',
    aboutAdditionalSkills: 'Additional skills',
    aboutSkill1: 'Research',
    aboutSkill2: 'Visual concept',
    aboutSkill3: 'Structure and page logic',
    aboutSkill4: 'Development',
    aboutSkill5: 'Design and responsive layouts',
    aboutSkill6: 'Graphic design',
    aboutSkill7: 'AI visuals and videos',
    aboutSkill8: 'Working with AI',
    menu: '[menu]',
    heroTitle: 'ПРИВЕТ',

    introText: "So glad you stopped by! I'm Valeria, a web designer. I build sites that make an impression from the very first screen, sell without saying a word, and stay relevant for years.",
    heroCta: "Let's talk",
    menuContact: "Let's chat",
    brandName: 'Sukhovetskaya Valeriya',
    brandLabel: 'Sukhovetskaya Valeriya — back to top',
    pageTitle: 'Sukhovetskaya Valeriya - full stack web designer',
    languageLabel: 'Page language',
  },
};

const languages = document.querySelectorAll('.language');
const languageButtons = document.querySelectorAll('[data-language-button]');

function setLanguage(locale) {
  const nextLocale = locale === 'en' ? 'en' : 'ru';
  const dictionary = translations[nextLocale];

  document.documentElement.lang = nextLocale;
  document.title = dictionary.pageTitle;
  document.querySelector('.brand').setAttribute('aria-label', dictionary.brandLabel);
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      if (key === 'contactButton') element.innerHTML = dictionary[key];
      else element.textContent = dictionary[key];
    }
  });

  languages.forEach((language) => {
    language.dataset.language = nextLocale;
    language.setAttribute('aria-label', dictionary.languageLabel);
  });
  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.languageButton === nextLocale));
  });

  const url = new URL(window.location.href);
  if (nextLocale === 'en') url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  window.history.replaceState({}, '', url);
  updateMenuLabel();
  document.dispatchEvent(new CustomEvent('calculator:language', { detail: nextLocale }));
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.languageButton);
    prepareIntroLetters();
  });
});

document.querySelectorAll('[data-language-toggle]').forEach((track) => {
  track.addEventListener('click', () => {
    setLanguage(document.documentElement.lang === 'en' ? 'ru' : 'en');
    prepareIntroLetters();
  });
});

setLanguage(new URLSearchParams(window.location.search).get('lang'));
prepareIntroLetters();

import('./cursor-button.js');
import('./curtain.js');
import('./works.js');
import('./services.js');
import('./process.js');
import('./about.js');
import('./calculator.js');
import('./currency.js');


const hero = document.querySelector('.hero');
const heroShell = document.querySelector('.hero-shell');
const siteHeader = document.querySelector('.site-header');
const brandIcon = document.querySelector('.brand .brand__icon');
const heroBehance = document.querySelector('.hero__behance');
const defaultBrandIcon = './assets/icons/brand-star-circle-inverted.svg';
const invertedBrandIcon = './assets/icons/brand-star-circle-on-dark.svg';

function updateBrandIcon() {
  const inverted = heroShell.classList.contains('hero-shell--curtained')
    || siteHeader.classList.contains('fluid-contact')
    || brandIcon.classList.contains('fluid-contact');
  const nextSource = inverted ? invertedBrandIcon : defaultBrandIcon;
  if (brandIcon.getAttribute('src') !== nextSource) brandIcon.setAttribute('src', nextSource);

}

const brandIconObserver = new MutationObserver(updateBrandIcon);
[heroShell, siteHeader, brandIcon, heroBehance].filter(Boolean).forEach((element) => {
  brandIconObserver.observe(element, { attributes: true, attributeFilter: ['class'] });
});
updateBrandIcon();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileHero = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

if (mobileHero) {
  const heroStage = document.querySelector('.hero-stage');
  const heroBottom = document.querySelector('.hero__bottom');
  if (heroStage && heroBottom && heroBottom.parentElement !== heroStage) {
    heroStage.appendChild(heroBottom);
  }
}

if (reducedMotion.matches && !mobileHero) {
  document.querySelector('#hero-fluid-video')?.pause();
  hero.classList.add('hero--reduced-motion');
  heroShell.classList.add('hero-shell--reduced');
} else {
  import('./fluid-reveal.js?v=20261231-hero40').catch((error) => {
    hero.classList.add('hero--fluid-fallback');
    heroShell.classList.add('hero-shell--fluid-fallback');
    console.error('Fluid reveal failed:', error);
  });
}
