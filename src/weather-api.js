// src/weather-api.js
// Funções testáveis para obter coordenadas e tempo usando Open-Meteo.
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

module.exports = {
  getCoordinates,
  getCurrentWeather
};