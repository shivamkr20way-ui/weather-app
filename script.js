const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  // TODO: Fetch weather data for `city` and update DOM elements
  console.log("Search submitted for:", city);
});