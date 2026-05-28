const apiKey = "dff3f7e7e797a2015179a0982e63e897"; 
const weatherCard = document.getElementById("weatherCard");
const errorDiv = document.getElementById("error");

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  try {
    errorDiv.textContent = "";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    if (!response.ok) {
      throw new Error("City not found or network error");
    }

    const data = await response.json();

    renderWeather(data);

  } catch (error) {
    showError(error.message);
    weatherCard.classList.add("hidden");
  }
}

function renderWeather(data) {
  document.getElementById("cityName").textContent = data.name;
  document.getElementById("temp").textContent = `🌡️ Temp: ${data.main.temp} °C`;
  document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
  document.getElementById("wind").textContent = `🌬️ Wind: ${data.wind.speed} m/s`;
  document.getElementById("condition").textContent = `🌥️ Condition: ${data.weather[0].main}`;

  weatherCard.classList.remove("hidden");
}

function showError(msg) {
  errorDiv.textContent = msg;
}