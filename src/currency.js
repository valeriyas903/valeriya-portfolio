const priceValues = {
  priceValue1: 80000,
  priceValue2: 120000,
  priceValue3: 140000,
  priceValue4: 60000,
};

const fallbackRates = {
  USD: 81.904,
  EUR: 87.5963,
  date: '2026-12-26',
};

let currency = localStorage.getItem('portfolioCurrency') || 'USD';
let rates = fallbackRates;
let lastRefresh = 0;

function readCachedRates() {
  try {
    const cached = JSON.parse(localStorage.getItem('portfolioCurrencyRates'));
    if (cached?.USD && cached?.EUR && cached?.date) rates = cached;
  } catch {
    localStorage.removeItem('portfolioCurrencyRates');
  }
}

function cacheRates() {
  localStorage.setItem('portfolioCurrencyRates', JSON.stringify(rates));
}

function converted(amount) {
  if (document.documentElement.lang !== 'en') {
    return `${new Intl.NumberFormat('ru-RU').format(Math.round(amount))} ₽`;
  }

  const value = amount * 1.2 / (rates[currency] || fallbackRates[currency]);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMoney(amount) {
  return converted(amount);
}

function updatePriceCards() {
  Object.entries(priceValues).forEach(([key, amount]) => {
    const element = document.querySelector(`[data-i18n="${key}"]`);
    if (!element) return;
    if (document.documentElement.lang === 'en') {
      element.textContent = `from ${converted(amount)}`;
    } else {
      element.textContent = `от ${new Intl.NumberFormat('ru-RU').format(amount / 1000)} тыс. ₽`;
    }
  });

  document.querySelectorAll('[data-currency]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.currency === currency));
  });
}

async function refreshRates(force = false) {
  const now = Date.now();
  if (!force && now - lastRefresh < 24 * 60 * 60 * 1000) return;
  lastRefresh = now;

  try {
    const response = await fetch('https://www.cbr-xml-daily.ru/daily_json.js', {
      cache: 'no-store',
    });
    if (!response.ok) throw new Error(`Rate request failed: ${response.status}`);
    const data = await response.json();
    rates = {
      USD: data.Valute.USD.Value,
      EUR: data.Valute.EUR.Value,
      date: data.Date.slice(0, 10),
    };
    cacheRates();
    updatePriceCards();
    document.dispatchEvent(new CustomEvent('calculator:currency', { detail: currency }));
  } catch {
    // Cached values or the current CBR fallback remain active offline.
  }
}

document.querySelectorAll('[data-currency]').forEach((button) => {
  button.addEventListener('click', () => {
    currency = button.dataset.currency;
    localStorage.setItem('portfolioCurrency', currency);
    updatePriceCards();
    document.dispatchEvent(new CustomEvent('calculator:currency', { detail: currency }));
  });
});

document.addEventListener('calculator:language', updatePriceCards);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') refreshRates();
});

readCachedRates();
updatePriceCards();
refreshRates(true);
setInterval(refreshRates, 24 * 60 * 60 * 1000);
