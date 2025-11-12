const { getCoordinates, getCurrentWeather } = require('../src/weather-api');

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
});