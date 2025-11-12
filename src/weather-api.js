// src/weather-api.js
// Funções testáveis para obter coordenadas, tempo atual e previsão 5 dias usando Open-Meteo.
// Tratamento de erros: validação, HTTP non-ok, erros de rede.

async function getCoordinates(query) {
  if (!query || String(query).trim() === '') {
    throw new Error('Nome da cidade inválido');
  }

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=pt`;
  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    // Erro de rede (fetch rejeitado)
    throw err;
  }

  if (!res.ok) {
    throw new Error(`Geocoding API error: ${res.status}`);
  }

  const data = await res.json();
  if (!data || !Array.isArray(data.results) || data.results.length === 0) {
    return null; // cidade não encontrada
  }

  return data.results[0];
}

async function getCurrentWeather(latitude, longitude) {
  if (latitude == null || longitude == null || isNaN(Number(latitude)) || isNaN(Number(longitude))) {
    throw new Error('Latitude ou longitude inválida');
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current_weather=true&timezone=auto`;
  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    // erro de rede
    throw err;
  }

  if (!res.ok) {
    throw new Error(`Weather API error: ${res.status}`);
  }

  const data = await res.json();
  // Se a resposta mudar de formato e não tiver current_weather, retornamos null
  return data && data.current_weather ? data.current_weather : null;
}

/**
 * Obtém previsão diária (máx/min) para os próximos 5 dias, começando a partir
 * do dia seguinte à data atual (no timezone do servidor da API via timezone=auto).
 *
 * @async
 * @function getFiveDayForecast
 * @param {number|string} latitude - Latitude da localização.
 * @param {number|string} longitude - Longitude da localização.
 * @returns {Promise<Object|null>} - Retorna o objeto `daily` retornado pela API contendo arrays:
 *    { time: [...], temperature_2m_max: [...], temperature_2m_min: [...], weathercode: [...] }
 *    Retorna null se `daily` estiver ausente no JSON.
 *
 * @throws {Error} - Lança erro em caso de parametros inválidos, HTTP non-ok ou erro de rede.
 */
async function getFiveDayForecast(latitude, longitude) {
  if (latitude == null || longitude == null || isNaN(Number(latitude)) || isNaN(Number(longitude))) {
    throw new Error('Latitude ou longitude inválida');
  }

  // calcula start_date = tomorrow, end_date = start_date + 4 (total 5 dias)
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
    throw err;
  }

  if (!res.ok) {
    throw new Error(`Weather API error: ${res.status}`);
  }

  const data = await res.json();
  return data && data.daily ? data.daily : null;
}

module.exports = {
  getCoordinates,
  getCurrentWeather,
  getFiveDayForecast
};