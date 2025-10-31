const apiKey = "af9c5b8bdfd87f5e8ea90a44365a4203";
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherDiv = document.getElementById("weather");
  const errorDiv = document.getElementById("error");

  if (!city) {
    errorDiv.textContent = "⚠️ Please enter a city name!";
    weatherDiv.innerHTML = "";
    return;
  }

  weatherDiv.innerHTML = "<p>🌎 Fetching weather...</p>";
  errorDiv.textContent = "";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;

    weatherDiv.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
      <div class="temperature">${temperature}°C</div>
      <div class="description">${description}</div>
      <div class="extra-info">💧 Humidity: ${humidity}% | 🌬️ Wind: ${wind} m/s</div>
    `;
  } catch (error) {
    weatherDiv.innerHTML = "";
    errorDiv.textContent = "❌ City not found. Please try again.";
  }
}
