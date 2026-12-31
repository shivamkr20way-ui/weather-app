const sampleWeather = {
  current: {
    city: "Darbhanga",
    tempC: 21,
    condition: "partly cloudy",
    windKmh: 11,
    humidity: 64
  },
  daily: [
    { date: "2026-12-31", condition: "sunny", maxC: 23, minC: 11 },
    { date: "2027-01-01", condition: "partly cloudy", maxC: 22, minC: 10 },
    { date: "2027-01-02", condition: "cloudy", maxC: 20, minC: 12 },
    { date: "2027-01-03", condition: "rain", maxC: 19, minC: 11 },
    { date: "2027-01-04", condition: "partly cloudy", maxC: 21, minC: 10 },
    { date: "2027-01-05", condition: "sunny", maxC: 22, minC: 11 },
    { date: "2027-01-06", condition: "sunny", maxC: 24, minC: 12 }
  ]
};

let unit = "C";

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const formMessage = document.getElementById("form-message");
const currentCityEl = document.getElementById("current-city");
const currentConditionEl = document.getElementById("current-condition");
const currentIconEl = document.getElementById("current-icon");
const currentTempEl = document.getElementById("current-temp");
const currentWindEl = document.getElementById("current-wind");
const currentHumidityEl = document.getElementById("current-humidity");
const forecastRowEl = document.getElementById("forecast-row");
const unitToggleBtn = document.getElementById("unit-toggle");

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

function formatTemp(tempC, showUnit = true) {
  const value = unit === "C" ? Math.round(tempC) : toFahrenheit(tempC);
  return showUnit ? `${value}°${unit}` : `${value}°`;
}

function getWeatherEmoji(condition) {
  const normalized = condition.toLowerCase();
  if (normalized.includes("rain") || normalized.includes("drizzle")) return "🌧️";
  if (normalized.includes("thunder") || normalized.includes("storm")) return "⛈️";
  if (normalized.includes("partly")) return "⛅";
  if (normalized.includes("cloud")) return "☁️";
  if (normalized.includes("snow")) return "❄️";
  if (normalized.includes("fog") || normalized.includes("mist")) return "🌫️";
  if (normalized.includes("sun") || normalized.includes("clear")) return "☀️";
  return "🌡️";
}

function getDayName(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", { weekday: "short" });
}

function renderCurrent(data) {
  currentCityEl.textContent = data.city;
  currentConditionEl.textContent = data.condition;
  currentIconEl.textContent = getWeatherEmoji(data.condition);
  currentIconEl.setAttribute("aria-label", data.condition);
  currentTempEl.textContent = formatTemp(data.tempC, true);
  currentWindEl.textContent = `${data.windKmh} km/h`;
  currentHumidityEl.textContent = `${data.humidity}%`;
  unitToggleBtn.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
}

function renderForecast(days) {
  forecastRowEl.innerHTML = "";

  days.forEach((day) => {
    const card = document.createElement("article");
    card.className = "forecast-card";

    card.innerHTML = `
      <span class="forecast-day">${getDayName(day.date)}</span>
      <span class="forecast-icon" role="img" aria-label="${day.condition}">${getWeatherEmoji(day.condition)}</span>
      <div class="forecast-temps">
        <span class="temp-max">${formatTemp(day.maxC, false)}</span>
        <span class="temp-min">${formatTemp(day.minC, false)}</span>
      </div>
    `;

    forecastRowEl.appendChild(card);
  });
}

function renderDashboard() {
  renderCurrent(sampleWeather.current);
  renderForecast(sampleWeather.daily);
}

unitToggleBtn.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  renderDashboard();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    formMessage.textContent = "Please enter a city name to search.";
    cityInput.focus();
    return;
  }

  formMessage.textContent = "";
  sampleWeather.current.city = city;
  renderCurrent(sampleWeather.current);
  cityInput.value = "";
});

renderDashboard();