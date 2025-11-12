/**
 * assets/js/api.js
 * UI logic for index.html and result.html (keeps behavior previously described).
 * This file includes a function to fetch a 5-day forecast (starting tomorrow),
 * renders daily max/min temperatures and icons, and keeps day/night background logic.
 *
 * Note: For unit tests we use src/weather-api.js. The functions here are used by the UI.
 */

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  const isResultPage = path.endsWith('result.html') || path.includes('/result.html');

  if (isResultPage) {
    initResultPage();
  } else {
    initSearchPage();
  }
});

/* ------------------ Search Page ------------------ */
function initSearchPage() {
  const form = document.getElementById('searchForm');
  const cityInput = document.getElementById('cityInput');
  const errorMsg = document.getElementById('errorMsg');
  const searchBtn = document.getElementById('searchBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    const city = cityInput.value.trim();
    if (!city) return showError('Digite o nome de uma cidade.');

    try {
      setButtonLoading(true);
      const geo = await getCoordinates(city);
      if (!geo) {
        showError('Cidade não encontrada. Tente novamente.');
        setButtonLoading(false);
        return;
      }

      const geoToStore = {
        name: geo.name || city,
        latitude: geo.latitude,
        longitude: geo.longitude,
        country: geo.country || '',
        admin1: geo.admin1 || ''
      };
      sessionStorage.setItem('weatherGeo', JSON.stringify(geoToStore));

      searchBtn.textContent = 'Abrindo...';
      window.location.href = 'result.html';
    } catch (err) {
      console.error('Erro durante geocodificação:', err);
      showError('Erro ao consultar a API de geocodificação. Tente novamente mais tarde.');
      setButtonLoading(false);
    }
  });

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.hidden = false;
  }
  function clearError() {
    errorMsg.textContent = '';
    errorMsg.hidden = true;
  }
  function setButtonLoading(isLoading) {
    if (isLoading) {
      searchBtn.disabled = true;
      searchBtn.textContent = 'Buscando...';
    } else {
      searchBtn.disabled = false;
      searchBtn.textContent = 'Buscar';
    }
  }
}

/* ------------------ Result Page ------------------ */
function initResultPage() {
  const temperatureEl = document.getElementById('temperature');
  const locationNameEl = document.getElementById('locationName');
  const errorMsg = document.getElementById('errorMsg');
  const backBtn = document.getElementById('backBtn');
  const weatherIconEl = document.getElementById('weatherIcon');
  const descEl = document.getElementById('weatherDesc');
  const datetimeEl = document.getElementById('weatherDatetime');
  const forecastContainer = document.getElementById('forecastContainer');

  loadWeatherIconsCSS();

  const stored = sessionStorage.getItem('weatherGeo');
  if (!stored) {
    locationNameEl.textContent = '';
    temperatureEl.textContent = '--°';
    showErrorAndBack('Nenhuma cidade informada. Clique em Voltar para pesquisar.');
    return;
  }

  let geo;
  try {
    geo = JSON.parse(stored);
  } catch (err) {
    console.error('sessionStorage parse error', err);
    showErrorAndBack('Dados inválidos. Clique em Voltar e tente novamente.');
    return;
  }

  loadAndShow(geo);

  backBtn.addEventListener('click', () => {
    sessionStorage.removeItem('weatherGeo');
    window.location.href = 'index.html';
  });

  async function loadAndShow(geoObj) {
    try {
      locationNameEl.textContent = `Carregando: ${geoObj.name}`;
      temperatureEl.textContent = '--°';
      descEl.textContent = '';
      datetimeEl.textContent = '';
      forecastContainer.innerHTML = '';

      const weather = await getCurrentWeather(geoObj.latitude, geoObj.longitude);
      if (!weather) {
        showErrorAndBack('Não foi possível obter os dados meteorológicos. Clique em Voltar e tente novamente.');
        return;
      }

      // Buscar dados do dia atual para pegar min/max
      const todayData = await getTodayMinMax(geoObj.latitude, geoObj.longitude);

      // Temperatura atual
      const temp = Math.round(Number(weather.temperature));
      
      // Exibir temperatura com min/max se disponível
      if (todayData && todayData.min != null && todayData.max != null) {
        temperatureEl.innerHTML = `${temp}° <span style="font-size:28px;color:#6b8598;font-weight:400">/ ${Math.round(todayData.min)}°</span>`;
      } else {
        temperatureEl.textContent = `${temp}°`;
      }

      // Local
      locationNameEl.textContent = formatLocation(geoObj);

      // Descrição em português baseada no weathercode
      const code = Number(weather.weathercode);
      const description = weatherCodeToDescription(code);
      descEl.textContent = description;

      // Ícone via Weather Icons
      const isNight = isNightTime(weather.time);
      const iconClass = weatherCodeToWIClass(code, isNight);
      weatherIconEl.innerHTML = `<i class="wi ${iconClass}" aria-hidden="true" style="font-size:64px;color:#2f6db7"></i>`;

      const iconEl = weatherIconEl.querySelector('i');
      if (iconEl) {
        iconEl.setAttribute('role', 'img');
        iconEl.setAttribute('aria-label', description);
      }

      // Data e hora formatada
      const dateTimeText = formatWeatherDateTime(weather.time);
      datetimeEl.textContent = dateTimeText;

      // Troca de cor de fundo conforme horário local
      applyBackgroundByHour(getHourFromISO(weather.time));

      // Carregar previsão 5 dias (começando amanhã) e renderizar
      const daily = await getFiveDayForecast(geoObj.latitude, geoObj.longitude);
      if (daily) {
        renderFiveDayForecast(daily);
      } else {
        console.warn('Previsão 5 dias não disponível');
      }

      clearError();
    } catch (err) {
      console.error('Erro ao buscar/mostrar weather:', err);
      if (err.name === 'TypeError') {
        showErrorAndBack('Erro de rede. Verifique sua conexão e tente novamente.');
      } else {
        showErrorAndBack('Erro ao consultar a API. Verifique sua conexão e volte para tentar novamente.');
      }
    }
  }

  function showErrorAndBack(msg) {
    if (errorMsg) {
      errorMsg.textContent = msg;
      errorMsg.hidden = false;
    }
    locationNameEl.textContent = '';
    temperatureEl.textContent = '--°';
    weatherIconEl.innerHTML = '';
    descEl.textContent = '';
    datetimeEl.textContent = '';
    forecastContainer.innerHTML = '';
  }
  function clearError() {
    if (errorMsg) {
      errorMsg.textContent = '';
      errorMsg.hidden = true;
    }
  }
}

/* ------------------ Helpers (comum) ------------------ */

async function getCoordinates(query) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=pt`;
  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    console.error('Network error on geocoding fetch:', err);
    throw err;
  }
  if (!res.ok) {
    console.warn('Geocoding API returned non-ok status', res.status);
    throw new Error('Erro na API de geocodificação');
  }
  const data = await res.json();
  if (!data || !data.results || data.results.length === 0) return null;
  return data.results[0];
}

async function getCurrentWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current_weather=true&timezone=auto`;
  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    console.error('Network error on weather fetch:', err);
    throw err;
  }
  if (!res.ok) {
    console.warn('Weather API returned non-ok status', res.status);
    throw new Error('Erro na API de tempo');
  }
  const data = await res.json();
  return data.current_weather ?? null;
}

/**
 * Busca temperatura mínima e máxima do dia atual
 */
async function getTodayMinMax(latitude, longitude) {
  const today = new Date().toISOString().slice(0, 10);
  
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&daily=temperature_2m_max,temperature_2m_min&timezone=auto&start_date=${today}&end_date=${today}`;

  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    console.error('Network error on today min/max fetch:', err);
    return null;
  }
  if (!res.ok) {
    console.warn('Today min/max API returned non-ok status', res.status);
    return null;
  }
  const data = await res.json();
  if (data?.daily?.temperature_2m_max?.[0] != null && data?.daily?.temperature_2m_min?.[0] != null) {
    return {
      max: data.daily.temperature_2m_max[0],
      min: data.daily.temperature_2m_min[0]
    };
  }
  return null;
}

/**
 * Busca previsão diária (máx/min) para os próximos 5 dias a partir de amanhã.
 */
async function getFiveDayForecast(latitude, longitude) {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() + 1);
  const end = new Date(start);
  end.setDate(start.getDate() + 4);
  const toISODate = (d) => d.toISOString().slice(0, 10);

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&start_date=${toISODate(start)}&end_date=${toISODate(end)}`;

  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    console.error('Network error on 5-day fetch:', err);
    throw err;
  }
  if (!res.ok) {
    console.warn('5-day Weather API returned non-ok status', res.status);
    throw new Error('Erro na API de tempo');
  }
  const data = await res.json();
  return data.daily ?? null;
}

/* ------------------ Render five-day forecast UI ------------------ */

function renderFiveDayForecast(daily) {
  const container = document.getElementById('forecastContainer');
  if (!container) return;

  container.innerHTML = '';

  const times = daily.time || [];
  const maxs = daily.temperature_2m_max || [];
  const mins = daily.temperature_2m_min || [];
  const codes = daily.weathercode || [];

  for (let i = 0; i < times.length; i++) {
    const dateStr = times[i];
    const date = new Date(dateStr + 'T00:00:00');
    const weekday = date.toLocaleDateString('pt-BR', { weekday: 'long' });
    const dayNum = date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });

    const item = document.createElement('div');
    item.className = 'forecast-item';

    const left = document.createElement('div');
    left.className = 'forecast-left';

    const info = document.createElement('div');
    info.innerHTML = `<div style="font-weight:600;text-transform:capitalize">${weekday}</div>
                      <div class="forecast-date">${dayNum}</div>`;

    const iconWrap = document.createElement('div');
    iconWrap.className = 'weather-icon';
    iconWrap.style.width = '40px';
    iconWrap.style.height = '40px';
    const code = Number(codes[i]);
    const isNight = false;
    const cls = weatherCodeToWIClass(code, isNight);
    iconWrap.innerHTML = `<i class="wi ${cls}" aria-hidden="true" style="font-size:32px;color:#2f6db7"></i>`;

    left.appendChild(info);
    left.appendChild(iconWrap);

    const temps = document.createElement('div');
    temps.className = 'forecast-temps';
    const maxEl = document.createElement('div');
    maxEl.className = 'temp-max';
    maxEl.textContent = `${Math.round(maxs[i])}°`;
    const minEl = document.createElement('div');
    minEl.className = 'temp-min';
    minEl.textContent = `${Math.round(mins[i])}°`;

    temps.appendChild(maxEl);
    temps.appendChild(minEl);

    item.appendChild(left);
    item.appendChild(temps);

    container.appendChild(item);
  }
}

/* ------------------ Mapeamentos e utilitários (comum) ------------------ */

function weatherCodeToDescription(code) {
  if (code === 0) return 'Céu limpo';
  if ([1, 2].includes(code)) return 'Poucas nuvens';
  if (code === 3) return 'Nublado';
  if ([45, 48].includes(code)) return 'Neblina';
  if ([51, 53, 55].includes(code)) return 'Chuvisco';
  if ([56, 57].includes(code)) return 'Chuvisco (congelante)';
  if ([61, 63, 65].includes(code)) return 'Chuva';
  if ([66, 67].includes(code)) return 'Chuva (congelante)';
  if ([71, 73, 75, 85, 86].includes(code)) return 'Neve';
  if ([77].includes(code)) return 'Granizo';
  if ([80, 81, 82].includes(code)) return 'Pancadas de chuva';
  if ([95].includes(code)) return 'Trovoada';
  if ([96, 99].includes(code)) return 'Trovoada com chuva/granizo';
  return 'Condição não especificada';
}

function loadWeatherIconsCSS() {
  if (document.getElementById('weather-icons-css')) return;

  const preferredHref = 'assets/weather-icons/css/weather-icons.min.css';
  const fallbackHref = 'https://cdnjs.cloudflare.com/ajax/libs/weather-icons/2.0.10/css/weather-icons.min.css';

  const link = document.createElement('link');
  link.id = 'weather-icons-css';
  link.rel = 'stylesheet';
  link.href = preferredHref;
  link.crossOrigin = 'anonymous';

  link.onerror = function () {
    console.warn('Falha ao carregar Weather Icons local, tentando CDN fallback...');
    if (link.href !== fallbackHref) {
      link.href = fallbackHref;
      link.onerror = null;
    }
  };

  link.onload = function () {
    console.log('Weather Icons stylesheet carregado de', link.href);
  };

  document.head.appendChild(link);
}

function weatherCodeToWIClass(code, isNight) {
  if (code === 0) return isNight ? 'wi-night-clear' : 'wi-day-sunny';
  if ([1, 2].includes(code)) return isNight ? 'wi-night-partly-cloudy' : 'wi-day-sunny-overcast';
  if (code === 3) return 'wi-cloudy';
  if ([45, 48].includes(code)) return 'wi-fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'wi-sprinkle';
  if ([61, 63, 65, 80, 81, 82].includes(code)) return 'wi-rain';
  if ([66, 67].includes(code)) return 'wi-rain-mix';
  if ([71, 73, 75, 85, 86].includes(code)) return 'wi-snow';
  if ([77].includes(code)) return 'wi-hail';
  if ([95, 96, 99].includes(code)) return 'wi-thunderstorm';
  return 'wi-na';
}

/* ------------------ Date/time helpers e hora local ------------------ */

function getHourFromISO(isoString) {
  try {
    if (!isoString) return new Date().getHours();
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return new Date().getHours();
    return d.getHours();
  } catch {
    return new Date().getHours();
  }
}

function isNightTime(isoString) {
  const h = getHourFromISO(isoString);
  return h < 6 || h >= 19;
}

function formatWeatherDateTime(isoString) {
  try {
    const d = isoString ? new Date(isoString) : new Date();
    const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    return dateFormatter.format(d);
  } catch {
    return '';
  }
}

function formatLocation(geoObj) {
  if (!geoObj) return '';
  let parts = [geoObj.name];
  if (geoObj.country) parts.push(geoObj.country);
  return parts.join(', ');
}

/* ------------------ Aparência: fundo conforme hora ------------------ */
function applyBackgroundByHour(hour) {
  try {
    const body = document.body;
    if (hour >= 6 && hour < 19) {
      body.style.transition = 'background 0.6s ease';
      body.style.background = 'linear-gradient(180deg, #9fdcf5 0%, rgba(199,232,247,0.9) 40%, #e6f9ff 100%)';
      body.style.color = '';
      body.style.backgroundAttachment = 'fixed';
    } else {
      body.style.transition = 'background 0.6s ease, color 0.4s ease';
      body.style.background = 'linear-gradient(180deg, #0f2a3d 0%, #123446 40%, #0b1f2b 100%)';
      body.style.color = '#e6f9ff';
      body.style.backgroundAttachment = 'fixed';
    }
  } catch (err) {
    console.warn('Não foi possível aplicar fundo por hora:', err);
  }
}