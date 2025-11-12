// tests/api.test.js
// Testes Jest atualizados para src/weather-api.js (inclui previsão 5 dias)
// Mock global.fetch para simular comportamentos da API

const { getCoordinates, getCurrentWeather, getFiveDayForecast } = require('../src/weather-api');

function makeFetchResolve(jsonObj, ok = true, status = 200) {
  return Promise.resolve({
    ok,
    status,
    json: async () => jsonObj
  });
}

describe('src/weather-api', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
    delete global.fetch;
  });

  describe('getCoordinates', () => {
    test.each([
      ['São Paulo', -23.55, -46.633],
      ['Lisboa', 38.7167, -9.1333]
    ])('cidade válida: %s retorna coords', async (city, lat, lon) => {
      const fakeResponse = { results: [{ name: city, latitude: lat, longitude: lon, country: 'Test', admin1: 'X' }] };
      global.fetch.mockResolvedValue(await makeFetchResolve(fakeResponse));
      const res = await getCoordinates(city);
      expect(res).not.toBeNull();
      expect(res.name).toBe(city);
      expect(res.latitude).toBeCloseTo(lat);
      expect(res.longitude).toBeCloseTo(lon);
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    test('nome inexistente retorna null', async () => {
      global.fetch.mockResolvedValue(await makeFetchResolve({ results: [] }));
      const res = await getCoordinates('CidadeInexistenteXYZ');
      expect(res).toBeNull();
    });

    test.each(['', '   ', null, undefined])('entrada inválida: "%s" lança erro de validação', async (input) => {
      await expect(getCoordinates(input)).rejects.toThrow('Nome da cidade inválido');
      expect(global.fetch).not.toHaveBeenCalled();
    });

    test.each([
      [500, 'Geocoding API error: 500'],
      [429, 'Geocoding API error: 429']
    ])('HTTP non-ok %i dispara erro apropriado', async (status, expectedMsg) => {
      global.fetch.mockResolvedValue(await makeFetchResolve({}, false, status));
      await expect(getCoordinates('São Paulo')).rejects.toThrow(expectedMsg);
    });

    test('erro de rede (fetch rejeitado) é propagado', async () => {
      global.fetch.mockRejectedValue(new TypeError('Failed to fetch'));
      await expect(getCoordinates('São Paulo')).rejects.toThrow('Failed to fetch');
    });
  });

  describe('getCurrentWeather', () => {
    test('retorna current_weather quando presente', async () => {
      const fakeWeather = {
        current_weather: {
          temperature: 21.3,
          windspeed: 5.2,
          weathercode: 0,
          time: '2025-10-13T14:05:00Z'
        }
      };
      global.fetch.mockResolvedValue(await makeFetchResolve(fakeWeather));
      const res = await getCurrentWeather(-23.55, -46.633);
      expect(res).not.toBeNull();
      expect(res.temperature).toBeCloseTo(21.3);
      expect(res.weathercode).toBe(0);
    });

    test('retorna null quando current_weather ausente (formato mudado)', async () => {
      global.fetch.mockResolvedValue(await makeFetchResolve({ some_other_key: {} }));
      const res = await getCurrentWeather(10, 20);
      expect(res).toBeNull();
    });

    test.each([
      [503, 'Weather API error: 503'],
      [429, 'Weather API error: 429']
    ])('HTTP non-ok %i dispara erro', async (status, expectedMsg) => {
      global.fetch.mockResolvedValue(await makeFetchResolve({}, false, status));
      await expect(getCurrentWeather(10, 20)).rejects.toThrow(expectedMsg);
    });

    test('erro de rede é propagado', async () => {
      global.fetch.mockRejectedValue(new TypeError('Network failure'));
      await expect(getCurrentWeather(10, 20)).rejects.toThrow('Network failure');
    });

    test.each([
      [null, undefined],
      ['abc', 'def']
    ])('validação de lat/lon inválida: %p,%p lança erro', async (lat, lon) => {
      await expect(getCurrentWeather(lat, lon)).rejects.toThrow('Latitude ou longitude inválida');
    });
  });

  describe('getFiveDayForecast', () => {
    test('retorna daily com 5 dias quando API responde corretamente', async () => {
      const fakeDaily = {
        daily: {
          time: ['2025-11-02','2025-11-03','2025-11-04','2025-11-05','2025-11-06'],
          temperature_2m_max: [23,27,29,19,21],
          temperature_2m_min: [19,18,17,15,14],
          weathercode: [3,45,61,0,2]
        }
      };
      global.fetch.mockResolvedValue(await makeFetchResolve(fakeDaily));
      const res = await getFiveDayForecast(-23.55, -46.633);
      expect(res).not.toBeNull();
      expect(res.time).toHaveLength(5);
      expect(res.temperature_2m_max).toHaveLength(5);
      expect(res.temperature_2m_min).toHaveLength(5);
    });

    test('retorna null quando daily ausente (formato mudado)', async () => {
      global.fetch.mockResolvedValue(await makeFetchResolve({ something_else: {} }));
      const res = await getFiveDayForecast(10, 20);
      expect(res).toBeNull();
    });

    test('HTTP non-ok gera erro', async () => {
      global.fetch.mockResolvedValue(await makeFetchResolve({}, false, 500));
      await expect(getFiveDayForecast(10, 20)).rejects.toThrow('Weather API error: 500');
    });

    test('validação de lat/lon inválida dispara erro', async () => {
      await expect(getFiveDayForecast(null, undefined)).rejects.toThrow('Latitude ou longitude inválida');
      await expect(getFiveDayForecast('abc','def')).rejects.toThrow('Latitude ou longitude inválida');
    });

    test('erro de rede é propagado', async () => {
      global.fetch.mockRejectedValue(new TypeError('Network fail'));
      await expect(getFiveDayForecast(10, 20)).rejects.toThrow('Network fail');
    });
  });
});