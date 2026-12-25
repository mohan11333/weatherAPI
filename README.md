# 🌤️ Weather Dashboard

A responsive, browser-based Weather Dashboard built using **HTML, CSS, and JavaScript** that provides real-time weather information and a 7-day weather forecast using the WeatherAPI.com API.

Users can search for different cities and view current weather conditions, temperature, humidity, wind speed, and upcoming weather forecasts.

## ✨ Features

- 🌍 Search weather by city name
- 🔍 City autocomplete suggestions
- 🌡️ Display current temperature in Celsius
- ☁️ Real-time weather conditions
- 💧 Humidity information
- 💨 Wind speed information
- 📅 7-day weather forecast
- 🌤️ Dynamic weather icons
- 📱 Browser-based user interface

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and API integration |
| WeatherAPI.com | Real-time weather data |

## 📂 Project Structure

```text
weatherAPI/
│
├── index.html       # Main dashboard
├── style.css        # Dashboard styling
├── script.js        # Weather API integration
└── README.md        # Project documentation
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mohan11333/weatherAPI.git
```

### 2. Navigate to the project folder

```bash
cd weatherAPI
```

### 3. Get an API key

- Visit https://www.weatherapi.com/
- Create an account.
- Obtain your API key.

### 4. Configure the API key

Open `script.js` and configure your key:

```javascript
const apiKey = 'YOUR_API_KEY';
```

Replace `YOUR_API_KEY` with your WeatherAPI key.

**Security note:** This is a frontend demonstration. Never commit a real API key to a public repository. For production, use a backend proxy to protect API credentials.

### 5. Run the application

Open `index.html` in your browser.

Alternatively, use the VS Code Live Server extension.

## 🌦️ How It Works

1. Enter a city name in the search box.
2. Select a city from the autocomplete suggestions or enter its name.
3. The application sends a request to WeatherAPI.com.
4. The API returns weather information in JSON format.
5. JavaScript processes the response.
6. Current weather and the 7-day forecast are displayed on the dashboard.

## 🔗 API Integration

This project uses WeatherAPI.com endpoints:

**Current weather and forecast:**

```text
https://api.weatherapi.com/v1/forecast.json
```

**City search and autocomplete:**

```text
https://api.weatherapi.com/v1/search.json
```

The forecast request uses a seven-day forecast parameter.

## 🔮 Future Improvements

- Automatic weather detection using device location
- Hourly weather forecast
- Celsius and Fahrenheit conversion
- Sunrise and sunset timings
- UV index and visibility information
- Rain probability
- Weather animations
- Dark and light themes
- Recent search history
- Improved API error handling
- Secure backend API integration

## 👨‍💻 Author

**Mohan**

GitHub: https://github.com/mohan11333

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a star!

