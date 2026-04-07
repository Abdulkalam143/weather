const apiKey = CONFIG.API_KEY;

// Search Weather
async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  showLoader();

  const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city},IN&appid=${apiKey}&units=metric`;

  await fetchWeather(currentUrl);
  await fetchForecast(forecastUrl);

  hideLoader();
}

// Location Weather
function getLocationWeather() {
  navigator.geolocation.getCurrentPosition(async (pos) => {
    showLoader();

    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    await fetchWeather(currentUrl);
    await fetchForecast(forecastUrl);

    hideLoader();
  });
}

// Current Weather
async function fetchWeather(url) {
  const res = await fetch(url);
  const data = await res.json();

  if (data.cod == 200) {
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = `${data.main.temp}°C`;
    document.getElementById("desc").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;

    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  } else {
    document.getElementById("weather-card").innerHTML = `❌ ${data.message}`;
  }
}

// Forecast
async function fetchForecast(url) {
  const res = await fetch(url);
  const data = await res.json();

  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "";

  const daily = data.list.filter((item, i) => i % 8 === 0);

  daily.forEach(day => {
    const date = new Date(day.dt_txt).toDateString();

    forecastDiv.innerHTML += `
      <div class="forecast-card">
        <p>${date}</p>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
        <p>${day.main.temp}°C</p>
      </div>
    `;
  });
}

// Loader
function showLoader() {
  document.getElementById("loader").style.display = "block";
}

function hideLoader() {
  document.getElementById("loader").style.display = "none";
}