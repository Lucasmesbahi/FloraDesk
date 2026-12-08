const cityInput = document.querySelector("#weather-city");
const weatherButton = document.querySelector("#weather-button");

const temperature = document.querySelector("#weather-temp");
const wind = document.querySelector("#weather-wind");
const rain = document.querySelector("#weather-rain");
const advice = document.querySelector("#weather-advice");
const error = document.querySelector("#weather-error");

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        error.textContent = "Entrez une ville.";
        return;
    }

    error.textContent = "";

    try {
        const cityResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&countryCode=MA`
        );

        const cityData = await cityResponse.json();

        if (!cityData.results) {
            error.textContent = "Ville introuvable.";
            return;
        }

        const latitude = cityData.results[0].latitude;
        const longitude = cityData.results[0].longitude;

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`
        );

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        temperature.textContent = `${current.temperature_2m} °C`;
        wind.textContent = `Vent : ${current.wind_speed_10m} km/h`;
        rain.textContent = `Précipitations : ${current.precipitation} mm`;

        if (current.temperature_2m >= 35) {
            advice.textContent = "Forte chaleur : surveiller l'hydratation.";
        }
        else if (current.temperature_2m <= 2) {
            advice.textContent = "Risque de gel : protéger les plantes.";
        }
        else if (current.wind_speed_10m >= 40) {
            advice.textContent = "Vent fort : protéger les jeunes plants.";
        }
        else if (current.precipitation > 0) {
            advice.textContent = "Pluie : réduire l'arrosage.";
        }
        else {
            advice.textContent = "Conditions normales.";
        }

    } catch (err) {
        error.textContent = "Erreur lors de la récupération des données.";
    }
}

weatherButton.addEventListener("click", getWeather);
