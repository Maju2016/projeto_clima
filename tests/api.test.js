// tests/api.test.js
// Testes Jest para src/weather-api.js
// Mock global.fetch para simular comportamentos da API

const { getCoordinates, getCurrentWeather } = require('../src/weather-api.js');

describe('getCoordinates', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
    delete global.fetch;
  });

  test('nome de cidade válido retorna objeto com latitude/longitude', async () => {
    const fakeResponse = {
      results: [
        { name: 'São Paulo', latitude: -23.55, longitude: -46.633, country: 'Brazil', admin1: 'São Paulo' }
      ]
    };
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => fakeResponse
    });

    const res = await getCoordinates('São Paulo');
    expect(res).not.toBeNull();
    expect(res.name).toBe('São Paulo');
    expect(res.latitude).toBeCloseTo(-23.55);
    expect(res.longitude).toBeCloseTo(-46.633);
  });

  test('nome de cidade inexistente retorna null (não redireciona)', async () => {
    const fakeResponse = { results: [] };
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => fakeResponse
    });

    const res = await getCoordinates('CidadeInexistenteXYZ');
    expect(res).toBeNull();
  });

  test('entrada vazia dispara erro de validação', async () => {
    await expect(getCoordinates('')).rejects.toThrow('Nome da cidade inválido');
    await expect(getCoordinates('   ')).rejects.toThrow('Nome da cidade inválido');
  });

  test('falha da API (status non-ok) gera exceção com status', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({})
    });

    await expect(getCoordinates('São Paulo')).rejects.toThrow('Geocoding API error: 500');
  });

  test('limite de requisições excedido (429) é tratado como erro', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({})
    });

    await expect(getCoordinates('São Paulo')).rejects.toThrow('Geocoding API error: 429');
  });

  test('erro de rede (fetch rejeitado) é propagado', async () => {
    global.fetch.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(getCoordinates('São Paulo')).rejects.toThrow('Failed to fetch');
  });
});

describe('getCurrentWeather', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
    delete global.fetch;
  });

  test('retorna current_weather quando API responde corretamente', async () => {
    const fakeWeather = {
      current_weather: {
        temperature: 21.3,
        windspeed: 5.2,
        weathercode: 0,
        time: '2025-10-13T14:05:00Z'
      }
    };
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => fakeWeather
    });

    const res = await getCurrentWeather(-23.55, -46.633);
    expect(res).not.toBeNull();
    expect(res.temperature).toBeCloseTo(21.3);
    expect(res.weathercode).toBe(0);
    expect(res.time).toBe('2025-10-13T14:05:00Z');
  });

  test('retorna null quando o formato do JSON mudou e current_weather está ausente', async () => {
    const fakeWeather = { some_other_key: {} };
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => fakeWeather
    });

    const res = await getCurrentWeather(10, 20);
    expect(res).toBeNull();
  });

  test('erro de API (status non-ok) gera exceção', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({})
    });

    await expect(getCurrentWeather(10, 20)).rejects.toThrow('Weather API error: 503');
  });

  test('erro de rede (fetch rejeitado) é propagado', async () => {
    global.fetch.mockRejectedValue(new TypeError('Network failure'));
    await expect(getCurrentWeather(10, 20)).rejects.toThrow('Network failure');
  });

  test('validação de latitude/longitude inválida dispara erro', async () => {
    await expect(getCurrentWeather(null, undefined)).rejects.toThrow('Latitude ou longitude inválida');
    await expect(getCurrentWeather('abc', 'def')).rejects.toThrow('Latitude ou longitude inválida');
  });
});