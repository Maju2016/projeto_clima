// api.js - fluxo melhorado:
// - Na página de busca: faz geocodificação; se NÃO achar, mostra erro e NÃO redireciona.
// - Se achar, salva os dados (geo) no sessionStorage e redireciona para result.html.
// - Em result.html: lê os dados do sessionStorage, consulta current_weather e exibe temperatura + ícone.
// - Ícones baseados em weathercode (Open-Meteo).
// Correção: incluiu códigos 85 e 86 (snow showers) no mapeamento de neve
// e garante que weathercode seja tratado como número.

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
      // 1) geocoding para validar existência da cidade
      const geo = await getCoordinates(city);
      if (!geo) {
        showError('Cidade não encontrada. Tente novamente.');
        setButtonLoading(false);
        return; // NÃO redireciona
      }

      // 2) salva os dados de geo no sessionStorage e redireciona
      // salvamos apenas o que precisamos (name, latitude, longitude, country, admin1)
      const geoToStore = {
        name: geo.name || city,
        latitude: geo.latitude,
        longitude: geo.longitude,
        country: geo.country || '',
        admin1: geo.admin1 || ''
      };
      sessionStorage.setItem('weatherGeo', JSON.stringify(geoToStore));
      // pequena pausa visual
      searchBtn.textContent = 'Abrindo...';
      window.location.href = 'result.html';
    } catch (err) {
      console.error(err);
      showError('Erro ao consultar a API. Tente novamente mais tarde.');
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

  const stored = sessionStorage.getItem('weatherGeo');
  if (!stored) {
    // Se não há nada salvo, volta para busca com aviso
    locationNameEl.textContent = '';
    temperatureEl.textContent = '--°';
    showErrorAndBack('Nenhuma cidade informada. Clique em Voltar para pesquisar.');
    return;
  }

  let geo;
  try {
    geo = JSON.parse(stored);
  } catch {
    showErrorAndBack('Dados inválidos. Clique em Voltar e tente novamente.');
    return;
  }

  // Busca e exibe
  loadAndShow(geo);

  backBtn.addEventListener('click', () => {
    sessionStorage.removeItem('weatherGeo');
    window.location.href = 'index.html';
  });

  async function loadAndShow(geoObj) {
    try {
      locationNameEl.textContent = `Carregando: ${geoObj.name}`;
      const weather = await getCurrentWeather(geoObj.latitude, geoObj.longitude);
      if (!weather) {
        showErrorAndBack('Não foi possível obter os dados meteorológicos. Clique em Voltar e tente novamente.');
        return;
      }

      const temp = Math.round(weather.temperature);
      temperatureEl.textContent = `${temp}°`;
      locationNameEl.textContent = formatLocation(geoObj);

      // ícone conforme weathercode (garante numero)
      const code = Number(weather.weathercode);
      const iconHtml = weatherCodeToSVG(code);
      weatherIconEl.innerHTML = iconHtml || '';
      clearError();
    } catch (err) {
      console.error(err);
      showErrorAndBack('Erro ao consultar a API. Verifique sua conexão e volte para tentar novamente.');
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
  }
  function clearError() {
    if (errorMsg) {
      errorMsg.textContent = '';
      errorMsg.hidden = true;
    }
  }
}

/* ------------------ Helpers (comum) ------------------ */

// Função para buscar coordenadas (retorna primeiro resultado)
async function getCoordinates(query) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=pt`;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn('Geocoding request failed', res.status);
    throw new Error('Erro na geocodificação');
  }
  const data = await res.json();
  if (!data || !data.results || data.results.length === 0) return null;
  return data.results[0];
}

// Função para buscar o tempo atual a partir de latitude e longitude
async function getCurrentWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current_weather=true`;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn('Weather request failed', res.status);
    throw new Error('Erro na consulta do tempo');
  }
  const data = await res.json();
  return data.current_weather ?? null;
}

function formatLocation(geo) {
  if (!geo) return '';
  const name = geo.name || '';
  const country = geo.country || '';
  return `${name}${country ? ', ' + country : ''}`;
}

/* ------------------ Ícones (SVG) por weathercode do Open-Meteo ------------------ */
/*
Open-Meteo weathercode (examples/groups):
0: Clear sky
1,2,3: Mainly clear, partly cloudy, overcast
45,48: Fog
51,53,55,56,57: Drizzle
61,63,65,66,67: Rain
71,73,75,77,85,86: Snow (inclui 85/86 snow showers)
80,81,82: Rain showers
95,96,99: Thunderstorm
*/
function weatherCodeToSVG(code) {
  // agrupa por tipos
  if (code === 0) return svgSun();
  if ([1,2,3].includes(code)) return svgCloudSun();
  if ([45,48].includes(code)) return svgFog();
  if ([51,53,55,56,57,80,81,82,61,63,65,66,67].includes(code)) return svgRain();
  if ([71,73,75,77,85,86].includes(code)) return svgSnow(); // ADICIONADOS 85 e 86
  if ([95,96,99].includes(code)) return svgThunder();
  // fallback
  return svgCloud();
}

/* SVG helpers (retornam string) */

function svgSun() {
  return `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="32" r="12" fill="#FFD166"/>
    <g stroke="#FFB703" stroke-width="2" stroke-linecap="round">
      <path d="M32 6v6"/>
      <path d="M32 52v6"/>
      <path d="M6 32h6"/>
      <path d="M52 32h6"/>
      <path d="M12 12l4 4"/>
      <path d="M48 48l4 4"/>
      <path d="M12 52l4-4"/>
      <path d="M48 16l4-4"/>
    </g>
  </svg>`;
}

function svgCloudSun() {
  return `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="18" cy="18" r="8" fill="#FFD166"/>
    <path d="M48 44H22a10 10 0 0 1 0-20 14 14 0 0 1 26 6 8 8 0 0 1 0 14z" fill="#E6EEF7" stroke="#B6D0EA"/>
  </svg>`;
}

function svgCloud() {
  return `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M48 40H18a10 10 0 1 1 2-20 14 14 0 0 1 28 6 8 8 0 0 1 0 14z" fill="#E6EEF7" stroke="#B6D0EA"/>
  </svg>`;
}

function svgRain() {
  return `
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M46 34H20a8 8 0 0 1 0-16 12 12 0 0 1 23 5 6 6 0 0 1 0 11z" fill="#E6EEF7" stroke="#B6D0EA"/>
    <g stroke="#5DA6FF" stroke-linecap="round" stroke-width="3">
      <path d="M22 46l0 6"/>
      <path d="M30 46l0 8"/>
      <path d="M38 46l0 6"/>
      <path d="M46 46l0 8"/>
    </g>
  </svg>`;
}

function svgSnow() {
  return `
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M46 34H20a8 8 0 0 1 0-16 12 12 0 0 1 23 5 6 6 0 0 1 0 11z" fill="#E6EEF7" stroke="#B6D0EA"/>
    <g stroke="#9EC9E8" stroke-linecap="round" stroke-width="2">
      <path d="M22 48l6-4"/>
      <path d="M22 44l6 4"/>
      <path d="M34 48l6-4"/>
      <path d="M34 44l6 4"/>
    </g>
  </svg>`;
}

function svgFog() {
  return `
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M50 36H18a8 8 0 1 1 0-16 12 12 0 0 1 26 5 6 6 0 0 1 0 11z" fill="#E6EEF7" stroke="#B6D0EA"/>
    <g stroke="#B6D0EA" stroke-width="2" stroke-linecap="round">
      <path d="M14 44h36"/>
      <path d="M10 50h28"/>
    </g>
  </svg>`;
}

function svgThunder() {
  return `
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M46 34H20a8 8 0 0 1 0-16 12 12 0 0 1 23 5 6 6 0 0 1 0 11z" fill="#E6EEF7" stroke="#B6D0EA"/>
    <path d="M30 44l6-10-8 2 4-8" fill="#FFD166" stroke="#FFB703" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}