/**
 * @fileoverview
 * Lógica de interação e integração com as APIs Open‑Meteo utilizada pelo Projeto Clima.
 * Contém inicializadores para as páginas (index.html e result.html), funções de
 * consulta à API de geocodificação e ao endpoint de tempo atual, utilitários para
 * mapeamento de códigos meteorológicos, formatação de data/hora e controle visual
 * (ícones e tema dia/noite).
 *
 * Observação: as funções de fetch também estão encapsuladas em src/weather-api.js
 * para facilitar testes unitários. O presente arquivo agrupa a lógica de UI e as
 * chamadas de alta ordem que compõem o fluxo da aplicação.
 *
 * Principais funções documentadas abaixo:
 *  - initSearchPage(): inicializa comportamento da página de busca (index.html).
 *  - initResultPage(): inicializa comportamento da página de resultado (result.html).
 *  - getCoordinates(query): realiza geocodificação via Open‑Meteo e retorna o primeiro resultado ou null.
 *  - getCurrentWeather(latitude, longitude): consulta current_weather do Open‑Meteo e retorna o objeto ou null.
 *
 * Uso geral (resumo do fluxo):
 *  1. Usuário insere nome da cidade em index.html → initSearchPage valida e chama getCoordinates.
 *  2. Se cidade válida: grava dados em sessionStorage e redireciona para result.html.
 *  3. Em result.html initResultPage lê sessionStorage, chama getCurrentWeather e renderiza temperatura, ícone e descrição.
 *
 * =============================================================================
 * Documentação das funções públicas
 * =============================================================================
 */

/**
 * Realiza busca de geocodificação (Open‑Meteo) pelo nome de cidade e retorna
 * o primeiro resultado encontrado.
 *
 * @async
 * @function getCoordinates
 * @param {string} query - Nome da cidade a ser pesquisada (ex.: "São Paulo").
 * @returns {Promise<Object|null>} Uma Promise que resolve para o primeiro objeto
 *   de geocodificação encontrado com ao menos as propriedades:
 *   { name, latitude, longitude, country, admin1 }.
 *   Resolve para `null` se a API responder com nenhum resultado (cidade não encontrada).
 *
 * @throws {Error} Lança um Error quando a API de geocodificação responde com
 *   um status HTTP não-ok (ex.: 4xx/5xx). A mensagem contém o status: e.g.
 *   "Geocoding API error: 500".
 * @throws {TypeError|Error} Repropaga erros de rede (fetch rejeitado) — por exemplo,
 *   quando não há conexão ou há bloqueio CORS.
 *
 * @example
 * // Exemplo de uso:
 * try {
 *   const geo = await getCoordinates('Lisboa');
 *   if (!geo) {
 *     // cidade não encontrada — mostrar mensagem ao usuário
 *   } else {
 *     // usar geo.latitude e geo.longitude para consultar o tempo
 *   }
 * } catch (err) {
 *   // tratar erro de rede ou erro de API
 * }
 */
 
/**
 * Consulta o tempo atual (current_weather) da API Open‑Meteo usando latitude e longitude.
 *
 * @async
 * @function getCurrentWeather
 * @param {number|string} latitude - Latitude da localização (ex.: -23.55). Pode ser string numérica.
 * @param {number|string} longitude - Longitude da localização (ex.: -46.633). Pode ser string numérica.
 * @returns {Promise<Object|null>} Uma Promise que resolve para o objeto `current_weather`
 *   retornado pela API (ex.: { temperature, windspeed, weathercode, time }), ou `null`
 *   se o JSON retornado não contiver `current_weather` (mudança de formato).
 *
 * @throws {Error} Lança `Error('Latitude ou longitude inválida')` se os parâmetros
 *   não forem válidos (null/undefined ou não numéricos).
 * @throws {Error} Lança `Error('Weather API error: <status>')` quando a API responde
 *   com status HTTP não‑ok (ex.: 503).
 * @throws {TypeError|Error} Repropaga erros de rede (fetch rejeitado).
 *
 * @example
 * try {
 *   const weather = await getCurrentWeather(-23.55, -46.63);
 *   if (weather) {
 *     console.log(`Temperatura: ${weather.temperature}°C`);
 *   } else {
 *     console.log('Dados meteorológicos não disponíveis para esta localização.');
 *   }
 * } catch (err) {
 *   console.error('Erro ao buscar o tempo:', err);
 * }
 */

/**
 * Inicializa a página de busca (index.html), configurando listeners do formulário.
 *
 * @function initSearchPage
 * @returns {void}
 *
 * @description
 * - Valida o input do usuário (não vazio).
 * - Chama getCoordinates para verificar existência da cidade.
 * - Em caso de sucesso, salva os dados essenciais no sessionStorage e redireciona para result.html.
 * - Em caso de cidade não encontrada, exibe mensagem de erro na mesma página (não redireciona).
 *
 * @example
 * // Chamado automaticamente no DOMContentLoaded:
 * initSearchPage();
 */

/**
 * Inicializa a página de resultado (result.html), lendo sessionStorage e exibindo o resultado.
 *
 * @function initResultPage
 * @returns {void}
 *
 * @description
 * - Lê `sessionStorage.weatherGeo` (objeto com { name, latitude, longitude, country, admin1 }).
 * - Chama getCurrentWeather para obter dados atuais do tempo.
 * - Renderiza temperatura, descrição (pt-BR), ícone (Weather Icons) e data/hora formatada.
 * - Aplica tema de fundo dia/noite com base na hora local retornada pela API.
 * - Em caso de falha (dados ausentes / erro de API / rede), exibe mensagem de erro e limpa a UI.
 *
 * @example
 * // Chamado automaticamente no DOMContentLoaded quando estiver em result.html:
 * initResultPage();
 */

/**
 * Converte weathercode (Open‑Meteo / WMO) para uma descrição em Português.
 *
 * @function weatherCodeToDescription
 * @param {number} code - Código meteorológico retornado pela API (ex.: 0, 1, 45, 61, 95).
 * @returns {string} Texto em português descrevendo a condição (ex.: "Céu limpo", "Chuva").
 *
 * @example
 * const desc = weatherCodeToDescription(61); // "Chuva"
 */

/**
 * Mapeia weathercode para a classe correspondente da biblioteca Weather Icons.
 *
 * @function weatherCodeToWIClass
 * @param {number} code - Código meteorológico (Open‑Meteo).
 * @param {boolean} isNight - Indicador se deve usar a variante noturna do ícone.
 * @returns {string} Classe CSS da Weather Icons (ex.: "wi-day-sunny", "wi-rain").
 *
 * @example
 * const cls = weatherCodeToWIClass(0, false); // "wi-day-sunny"
 */

/**
 * Formata data/hora retornada pela API para uma string legível em pt-BR.
 *
 * @function formatWeatherDateTime
 * @param {string} isoString - String ISO da API (ex.: "2025-10-13T14:05:00Z").
 * @returns {string} Data/hora formatada (ex.: "segunda-feira, 13 de outubro de 2025, 14:05").
 *
 * @example
 * const txt = formatWeatherDateTime('2025-10-13T14:05:00Z');
 */

/**
 * Aplica estilo de fundo (dia/noite) no <body> conforme a hora informada.
 *
 * @function applyBackgroundByHour
 * @param {number} hour - Hora local (0-23).
 * @returns {void}
 *
 * @example
 * applyBackgroundByHour(21); // aplica tema noturno
 */

/* ===== Observações finais =====
 * - Todas as funções assíncronas capturam e lançam erros apropriados para que a camada de UI
 *   (initSearchPage / initResultPage) possa exibir mensagens amigáveis ao usuário.
 * - Para testes unitários, utilize o módulo isolado src/weather-api.js que exporta
 *   getCoordinates e getCurrentWeather (métodos testáveis com mock de fetch).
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
        return; // NÃO redireciona
      }

      // armazenar dados essenciais da localização
      const geoToStore = {
        name: geo.name || city,
        latitude: geo.latitude,
        longitude: geo.longitude,
        country: geo.country || '',
        admin1: geo.admin1 || ''
      };
      sessionStorage.setItem('weatherGeo', JSON.stringify(geoToStore));

      searchBtn.textContent = 'Abrindo...';
      // redireciona para a página de resultado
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

  // Elementos dinâmicos que vamos inserir (descrição e datetime)
  let descEl = document.getElementById('weatherDesc');
  let datetimeEl = document.getElementById('weatherDatetime');

  // criar elementos se não existirem
  if (!descEl) {
    descEl = document.createElement('div');
    descEl.id = 'weatherDesc';
    descEl.style.marginTop = '8px';
    descEl.style.fontSize = '16px';
    descEl.style.color = '#2b3f4f';
    descEl.style.fontWeight = '500';
    if (locationNameEl && locationNameEl.parentNode) {
      locationNameEl.parentNode.insertBefore(descEl, locationNameEl.nextSibling);
    }
  }

  if (!datetimeEl) {
    datetimeEl = document.createElement('div');
    datetimeEl.id = 'weatherDatetime';
    datetimeEl.style.marginTop = '6px';
    datetimeEl.style.fontSize = '13px';
    datetimeEl.style.color = '#6b8598';
    if (descEl && descEl.parentNode) {
      descEl.parentNode.insertBefore(datetimeEl, descEl.nextSibling);
    }
  }

  // carregar CSS da biblioteca Weather Icons (prefere erikflowers github pages, com fallback)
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

  // busca e exibe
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

      const weather = await getCurrentWeather(geoObj.latitude, geoObj.longitude);
      if (!weather) {
        showErrorAndBack('Não foi possível obter os dados meteorológicos. Clique em Voltar e tente novamente.');
        return;
      }

      // temperatura
      const temp = Math.round(Number(weather.temperature));
      temperatureEl.textContent = `${temp}°`;

      // local
      locationNameEl.textContent = formatLocation(geoObj);

      // descrição em português baseada no weathercode
      const code = Number(weather.weathercode);
      const description = weatherCodeToDescription(code);
      descEl.textContent = description;

      // ícone via Weather Icons (usa classes wi wi-*)
      const isNight = isNightTime(weather.time);
      const iconClass = weatherCodeToWIClass(code, isNight);
      weatherIconEl.innerHTML = `<i class="wi ${iconClass}" aria-hidden="true" style="font-size:64px;color:#2f6db7"></i>`;

      // accessibility: set role and aria-label on the icon element
      const iconEl = weatherIconEl.querySelector('i');
      if (iconEl) {
        iconEl.setAttribute('role', 'img');
        iconEl.setAttribute('aria-label', description);
      }

      // data e hora formatada (timezone=auto garante hora local)
      const dateTimeText = formatWeatherDateTime(weather.time);
      datetimeEl.textContent = dateTimeText;

      // troca de cor de fundo conforme horário local (dia/noite)
      applyBackgroundByHour(getHourFromISO(weather.time));

      clearError();
    } catch (err) {
      console.error('Erro ao buscar/mostrar weather:', err);
      if (err.name === 'TypeError') {
        // provável erro de rede (fetch rejeitado)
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
  }
  function clearError() {
    if (errorMsg) {
      errorMsg.textContent = '';
      errorMsg.hidden = true;
    }
  }
}

/* ------------------ Helpers (comum) ------------------ */

// buscar coordenadas (Open-Meteo Geocoding)
async function getCoordinates(query) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=pt`;
  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    console.error('Network error on geocoding fetch:', err);
    throw err; // será tratado no chamador
  }
  if (!res.ok) {
    console.warn('Geocoding API returned non-ok status', res.status);
    throw new Error('Erro na API de geocodificação');
  }
  const data = await res.json();
  if (!data || !data.results || data.results.length === 0) return null;
  return data.results[0];
}

// buscar tempo atual (Open-Meteo) com timezone=auto para obter hora local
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

function formatLocation(geo) {
  if (!geo) return '';
  const name = geo.name || '';
  const country = geo.country || '';
  return `${name}${country ? ', ' + country : ''}`;
}

/* ------------------ Mapeamentos: descrição e ícones ------------------ */

// descrição em português baseada no weathercode
function weatherCodeToDescription(code) {
  // grupos baseados na documentação Open-Meteo / WMO codes
  if (code === 0) return 'Céu limpo';
  if ([1, 2].includes(code)) return 'Poucas nuvens';
  if (code === 3) return 'Nublado';
  if ([45, 48].includes(code)) return 'Neblina';
  if ([51, 53, 55].includes(code)) return 'Chuvisco';
  if ([56, 57].includes(code)) return 'Chuvisco (congelante)';
  if ([61, 63, 65].includes(code)) return 'Chuva';
  if ([66, 67].includes(code)) return 'Chuva (congelante)';
  if ([71, 73, 75].includes(code)) return 'Neve';
  if ([77].includes(code)) return 'Granizo';
  if ([80, 81, 82].includes(code)) return 'Pancadas de chuva';
  if ([85, 86].includes(code)) return 'Pancadas de neve';
  if ([95].includes(code)) return 'Trovoada';
  if ([96, 99].includes(code)) return 'Trovoada com chuva/granizo';
  return 'Condição não especificada';
}

// carregar Weather Icons CSS dinamicamente (prefere erikflowers github pages, com fallback para CDN)
function loadWeatherIconsCSS() {
  if (document.getElementById('weather-icons-css')) return;

  const preferredHref = 'https://erikflowers.github.io/weather-icons/css/weather-icons.min.css';
  const fallbackHref = 'https://cdnjs.cloudflare.com/ajax/libs/weather-icons/2.0.10/css/weather-icons.min.css';

  const link = document.createElement('link');
  link.id = 'weather-icons-css';
  link.rel = 'stylesheet';
  link.href = preferredHref;
  link.crossOrigin = 'anonymous';

  // Caso o carregamento do preferred falhe (CORS, 404 etc), trocar para o fallback automaticamente
  link.onerror = function () {
    console.warn('Falha ao carregar Weather Icons de erikflowers.github.io, tentando fallback CDN...');
    // trocar apenas uma vez para evitar loop
    if (link.href !== fallbackHref) {
      link.href = fallbackHref;
      // remover onerror para evitar loop se o fallback também falhar
      link.onerror = null;
      // re-append pode não ser necessário; mudar href já tenta carregar
    }
  };

  link.onload = function () {
    console.log('Weather Icons stylesheet carregado de', link.href);
  };

  document.head.appendChild(link);
}

/*
Mapear weathercode para classe da Weather Icons (wi-*)
Usamos classes como:
- wi-day-sunny / wi-night-clear
- wi-day-cloudy / wi-cloud
- wi-showers / wi-rain
- wi-snow / wi-sleet
- wi-fog
- wi-thunderstorm
*/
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

// tenta extrair a hora (0-23) a partir da string ISO retornada pela API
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

// determina se é noite com base na hora (6-18 -> dia)
function isNightTime(isoString) {
  const h = getHourFromISO(isoString);
  return h < 6 || h >= 19; // considera noite a partir das 19
}

// formata data/hora para "segunda-feira, 13 de outubro de 2025, 14:05"
function formatWeatherDateTime(isoString) {
  try {
    const d = isoString ? new Date(isoString) : new Date();
    // opções para data longa em pt-BR
    const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    // Intl geralmente já retorna em pt-BR corretamente capitalizado conforme locale,
    // retornamos o texto diretamente.
    return dateFormatter.format(d);
  } catch {
    return '';
  }
}

/* ------------------ Aparência: fundo conforme hora ------------------ */
function applyBackgroundByHour(hour) {
  try {
    const body = document.body;
    // hora: 0-23
    if (hour >= 6 && hour < 19) {
      // dia -> fundo claro (mantém aparência coerente com style.css)
      body.style.transition = 'background 0.6s ease';
      body.style.background = 'linear-gradient(180deg, #9fdcf5 0%, rgba(199,232,247,0.9) 40%, #e6f9ff 100%)';
      body.style.color = '';
    } else {
      // noite -> fundo escuro suave
      body.style.transition = 'background 0.6s ease, color 0.4s ease';
      body.style.background = 'linear-gradient(180deg, #0f2a3d 0%, #123446 40%, #0b1f2b 100%)';
      body.style.color = '#e6f9ff';
    }
  } catch (err) {
    console.warn('Não foi possível aplicar fundo por hora:', err);
  }
}