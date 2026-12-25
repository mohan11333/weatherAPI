const apiKey = 'YOUR_API_KEY';

const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const suggestionsList = document.getElementById('citySuggestions');
const forecastHeading = document.getElementById('forecastHeading');
const statusMessage = document.getElementById('statusMessage');

let searchController;
let suggestionController;
let debounceTimer;
let requestId = 0;
let latestWeather = null;
let unit = 'c';

function setStatus(message) {
    statusMessage.textContent = message;
}

async function getWeather(city) {
    const currentRequest = ++requestId;

    searchController?.abort();
    searchController = new AbortController();

    setStatus('Loading weather...');

    try {
        const url =
            `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=7&aqi=no&alerts=yes`;

        const response = await fetch(url, {
            signal: searchController.signal
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || 'Weather request failed');
        }

        if (currentRequest !== requestId) return;

        latestWeather = data;
        displayCurrentWeather(data);
        displayForecast(data.forecast.forecastday);
        forecastHeading.style.display = 'block';

        setStatus(`Weather updated for ${data.location.name}`);
    } catch (error) {
        if (error.name === 'AbortError') return;

        setStatus(error.message);
    }
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();

    if (!city) {
        setStatus('Please enter a city name.');
        return;
    }

    getWeather(city);
});

cityInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});

cityInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);

    const query = cityInput.value.trim();

    if (query.length < 3) {
        suggestionsList.replaceChildren();
        return;
    }

    debounceTimer = setTimeout(() => {
        getSuggestions(query);
    }, 400);
});

async function getSuggestions(query) {
    suggestionController?.abort();
    suggestionController = new AbortController();

    try {
        const url =
            `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${encodeURIComponent(query)}`;

        const response = await fetch(url, {
            signal: suggestionController.signal
        });

        if (!response.ok) return;

        const cities = await response.json();

        suggestionsList.replaceChildren();

        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = `${city.name}, ${city.country}`;
            suggestionsList.appendChild(option);
        });
    } catch (error) {
        if (error.name !== 'AbortError') {
            console.error(error);
        }
    }
}

function displayCurrentWeather(data) {
    const display = document.getElementById('weatherDisplay');
    const current = data.current;

    const temperature = unit === 'c'
        ? current.temp_c
        : current.temp_f;

    display.replaceChildren();

    const card = document.createElement('div');
    card.className = 'main-card';

    const title = document.createElement('h2');
    title.textContent =
        `${data.location.name}, ${data.location.country}`;

    const icon = document.createElement('img');
    icon.src = 'https:' + current.condition.icon;
    icon.alt = current.condition.text;

    const temp = document.createElement('h1');
    temp.textContent = `${temperature}°${unit.toUpperCase()}`;

    const condition = document.createElement('p');
    condition.textContent = current.condition.text;

    const humidity = document.createElement('p');
    humidity.textContent = `Humidity: ${current.humidity}%`;

    const wind = document.createElement('p');
    wind.textContent = `Wind: ${current.wind_kph} km/h`;

    const uv = document.createElement('p');
    uv.textContent = `UV Index: ${current.uv}`;

    const visibility = document.createElement('p');
    visibility.textContent =
        `Visibility: ${current.vis_km} km`;

    const sunrise = document.createElement('p');
    sunrise.textContent =
        `Sunrise: ${data.forecast.forecastday[0].astro.sunrise}`;

    const sunset = document.createElement('p');
    sunset.textContent =
        `Sunset: ${data.forecast.forecastday[0].astro.sunset}`;

    card.append(
        title, icon, temp, condition,
        humidity, wind, uv, visibility, sunrise, sunset
    );

    display.appendChild(card);
}

function displayForecast(days) {
    const container = document.getElementById('forecastContainer');

    container.replaceChildren();

    days.forEach(day => {
        const card = document.createElement('div');
        card.className = 'forecast-card';

        const date = document.createElement('h3');
        date.textContent = new Date(day.date + 'T12:00:00')
            .toLocaleDateString('en-US', { weekday: 'short' });

        const icon = document.createElement('img');
        icon.src = 'https:' + day.day.condition.icon;
        icon.alt = day.day.condition.text;

        const max = unit === 'c'
            ? day.day.maxtemp_c
            : day.day.maxtemp_f;

        const min = unit === 'c'
            ? day.day.mintemp_c
            : day.day.mintemp_f;

        const temp = document.createElement('p');
        temp.textContent =
            `${max}° / ${min}° ${unit.toUpperCase()}`;

        const condition = document.createElement('p');
        condition.textContent = day.day.condition.text;

        const rain = document.createElement('p');
        rain.textContent =
            `Rain: ${day.day.daily_chance_of_rain}%`;

        card.append(date, icon, temp, condition, rain);
        container.appendChild(card);
    });
}

document.getElementById('unitToggle')
    .addEventListener('change', event => {
        unit = event.target.value;

        if (latestWeather) {
            displayCurrentWeather(latestWeather);
            displayForecast(latestWeather.forecast.forecastday);
        }
    });

document.getElementById('locationBtn')
    .addEventListener('click', () => {
        if (!navigator.geolocation) {
            setStatus('Location is not supported by this browser.');
            return;
        }

        setStatus('Detecting your location...');

        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                getWeather(`${latitude},${longitude}`);
            },
            () => setStatus('Unable to access your location.')
        );
    });
