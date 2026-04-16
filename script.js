// Replace 'YOUR_API_KEY' with your actual key from WeatherAPI.com
const apiKey = '6ff47571081e4dafb0555217262xyz'; 

const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const suggestionsList = document.getElementById('citySuggestions');
const forecastHeading = document.getElementById('forecastHeading');

// Function 1: Handle City Search
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        alert("Please enter a city name");
    }
});

// Function 2: Fetch Data from API
async function getWeather(city) {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=7&aqi=no`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (response.ok) {
            displayCurrentWeather(data);
            displayForecast(data.forecast.forecastday);
            forecastHeading.style.display = 'block';
        } else {
            alert("Location not found. Try selecting from the suggestions.");
        }
    } catch (error) {
        console.error("API Fetch Error:", error);
        alert("Could not connect to weather service.");
    }
}

// Function 3: Display Current Weather
function displayCurrentWeather(data) {
    const display = document.getElementById('weatherDisplay');
    display.innerHTML = `
        <div class="main-card">
            <h2>${data.location.name}, ${data.location.region}</h2>
            <img src="${data.current.condition.icon}" alt="weather-icon" width="100">
            <h1>${data.current.temp_c}°C</h1>
            <p>${data.current.condition.text}</p>
            <p>Humidity: ${data.current.humidity}% | Wind: ${data.current.wind_kph} kph</p>
        </div>
    `;
}

// Function 4: Display 7-Day Forecast
function displayForecast(days) {
    const container = document.getElementById('forecastContainer');
    container.innerHTML = ''; // Clear previous results

    days.forEach(day => {
        const dateName = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' });
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <h3>${dateName}</h3>
            <img src="${day.day.condition.icon}" alt="icon">
            <p><strong>${day.day.maxtemp_c}°</strong> / ${day.day.mintemp_c}°</p>
            <p style="font-size: 0.7rem">${day.day.condition.text}</p>
        `;
        container.appendChild(card);
    });
}

// Function 5: Autocomplete Suggestion Logic
cityInput.addEventListener('input', async () => {
    const query = cityInput.value;
    if (query.length >= 3) {
        const authUrl = `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${encodeURIComponent(query)}`;
        
        try {
            const res = await fetch(authUrl);
            const cities = await res.json();
            
            suggestionsList.innerHTML = ''; // Clear previous suggestions
            cities.forEach(city => {
                const option = document.createElement('option');
                option.value = `${city.name}, ${city.region}`;
                suggestionsList.appendChild(option);
            });
        } catch (err) {
            console.log("Suggestions error:", err);
        }
    }
});