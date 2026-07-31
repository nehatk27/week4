const weatherApi = require('./weatherApi'); // pretend this is a n external package

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme == 'dark') {
    document.body.classList.add('dark-mode');
    return 'dark';
  }

  document.body.classList.add('light-mode');
  return 'light';
}

async function displayWeather(city) {
  try {
    const data = await weatherApi.getForecast(city);
    const appDiv = document.getElementById('app');
    if (appDiv) {
      appDiv.textContent = `Temperature in ${city}: ${data.temp}°C`;
    }
  } catch (error) {
    const appDiv = document.getElementById('app');
    if (appDiv) appDiv.textContent = 'Error fetching weather';
  }
}

module.exports = { initTheme, displayWeather };
