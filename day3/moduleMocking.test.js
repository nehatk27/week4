jest.mock('./weatherApi');
const weatherAPI = require('./weatherApi');
const { initTheme, displayWeather } = require('./moduleMocking');

describe('Theme initialization', () => {
  beforeEach(() => {
    document.body.className = '';
  });

  afterEach(() => {
    jest.restoreAllMocks(); // This cleans up spy tools
  });

  test('should apply dark-mode when preference is dark', () => {
    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');
    getItemSpy.mockReturnValue('dark');

    const result = initTheme();
    expect(getItemSpy).toHaveBeenCalledWith('theme');
    expect(document.body.classList.contains('dark-mode')).toBeTruthy();
    expect(result).toBe('dark');
  });

  test('edge case: should apply light-mode when preference is not dark', () => {
    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');
    getItemSpy.mockReturnValue('light'); // or null

    const result = initTheme();
    expect(document.body.classList.contains('light-mode')).toBeTruthy();
    expect(result).toBe('light');
  });
});

describe('Weather display with jest.mock()', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id=app></div>';
  });
  test('should display the correct temperature in the app container', async () => {
    weatherAPI.getForecast.mockResolvedValue({ temp: 25 });
    await displayWeather('Cochin');

    expect(weatherAPI.getForecast).toHaveBeenCalledWith('Cochin');
    expect(document.getElementById('app').textContent).toBe('Temperature in Cochin: 25°C');
  });

  test('error case: should display error message when API call fails', async () => {
    weatherAPI.getForecast.mockRejectedValue(new Error('API Server Down')); // Force the mocked weather module to throw an intentional failure error
    await displayWeather('Cochin');
    expect(document.getElementById('app').textContent).toBe('Error fetching weather');
  });
});
