# WeatherNow — City Weather Dashboard

A responsive weather forecast dashboard built as part of my Full Stack Web Development internship at SkillMe.

## Progress

### Week 1 — Static Layout
- Accessible search bar with a visible label, `aria-label`, and Search button
- Current weather card showing city, condition, temperature, emoji icon, wind speed, and humidity
- 7-day forecast row built with Flexbox, `gap`, and CSS custom properties (`:root`)
- Horizontal scrolling (`overflow-x: auto`) on small screens

### Week 2 — Dynamic Rendering & Interactivity
- Separated data from display using a `sampleWeather` object (`current` + 7-day `daily` array)
- Removed hard-coded forecast cards from HTML; JavaScript now renders all cards dynamically via `renderCurrent()` and `renderForecast()`
- Added a `getWeatherEmoji(condition)` helper and `toFahrenheit(c)` conversion (storing temperatures in Celsius to prevent rounding drift)
- Added a working `°C / °F` toggle button that re-renders every temperature on the page
- Added search form validation to prevent page reloads, reject empty input with an inline message, and update the displayed city

## Tech Stack
- HTML5
- CSS3 (Flexbox & CSS Custom Properties)
- Vanilla JavaScript (DOM manipulation & state management)

## Preview
Open `index.html` in any browser (or via Live Server in VS Code).