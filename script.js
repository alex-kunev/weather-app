// Weather App JavaScript

class WeatherApp {
    constructor() {
        this.apiKey = "7e11f3a2686981c2c6f2b92a7390b6a8";
        this.baseUrl = "https://api.openweathermap.org/data/2.5/weather";
        
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.weatherDisplay = document.getElementById('weatherDisplay');
        this.errorDisplay = document.getElementById('errorDisplay');
        
        this.init();
    }

    init() {
        // Event listeners
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        // Focus on input when page loads
        this.cityInput.focus();
    }

    async handleSearch() {
        const city = this.cityInput.value.trim();
        
        if (!city) {
            this.showError("Please enter a valid city name!");
            return;
        }

        this.showLoading();
        
        try {
            const weatherData = await this.getWeather(city);
            this.displayWeather(weatherData);
        } catch (error) {
            this.showError(error.message);
        }
    }

    async getWeather(city) {
        const url = `${this.baseUrl}?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`;
        
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Check if city was found
            if (data.cod === 200) {
                return {
                    city: data.name,
                    country: data.sys.country,
                    temperature: Math.round(data.main.temp),
                    feelsLike: Math.round(data.main.feels_like),
                    humidity: data.main.humidity,
                    description: data.weather[0].description,
                    windSpeed: data.wind.speed,
                    icon: data.weather[0].icon
                };
            } else {
                throw new Error(`City '${city}' not found`);
            }
            
        } catch (error) {
            if (error.name === 'TypeError' || error.message.includes('fetch')) {
                throw new Error("Network error: Please check your internet connection");
            }
            throw error;
        }
    }

    displayWeather(weatherData) {
        this.hideAll();
        
        const weatherHTML = `
            <div class="weather-header">
                <h2 class="city-name">🌤️ ${weatherData.city}, ${weatherData.country}</h2>
                <p class="weather-description">${this.capitalizeWords(weatherData.description)}</p>
            </div>
            
            <div class="weather-grid">
                <div class="weather-item">
                    <div class="weather-icon">🌡️</div>
                    <div class="weather-label">Temperature</div>
                    <div class="weather-value">${weatherData.temperature}°C</div>
                </div>
                
                <div class="weather-item">
                    <div class="weather-icon">🤔</div>
                    <div class="weather-label">Feels Like</div>
                    <div class="weather-value">${weatherData.feelsLike}°C</div>
                </div>
                
                <div class="weather-item">
                    <div class="weather-icon">💧</div>
                    <div class="weather-label">Humidity</div>
                    <div class="weather-value">${weatherData.humidity}%</div>
                </div>
                
                <div class="weather-item">
                    <div class="weather-icon">💨</div>
                    <div class="weather-label">Wind Speed</div>
                    <div class="weather-value">${weatherData.windSpeed} m/s</div>
                </div>
            </div>
        `;
        
        this.weatherDisplay.innerHTML = weatherHTML;
        this.weatherDisplay.classList.remove('hidden');
    }

    showError(message) {
        this.hideAll();
        
        const errorHTML = `
            <h3>❌ Error</h3>
            <p>${message}</p>
        `;
        
        this.errorDisplay.innerHTML = errorHTML;
        this.errorDisplay.classList.remove('hidden');
        
        // Auto-hide error after 5 seconds
        setTimeout(() => {
            this.errorDisplay.classList.add('hidden');
        }, 5000);
    }

    showLoading() {
        this.hideAll();
        this.loadingIndicator.classList.remove('hidden');
    }

    hideAll() {
        this.loadingIndicator.classList.add('hidden');
        this.weatherDisplay.classList.add('hidden');
        this.errorDisplay.classList.add('hidden');
    }

    capitalizeWords(str) {
        return str.replace(/\w\S*/g, (txt) => 
            txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Additional utility functions for potential future enhancements

// Convert temperature units
function convertTemperature(temp, fromUnit, toUnit) {
    if (fromUnit === toUnit) return temp;
    
    if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
        return (temp * 9/5) + 32;
    } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
        return (temp - 32) * 5/9;
    } else if (fromUnit === 'celsius' && toUnit === 'kelvin') {
        return temp + 273.15;
    } else if (fromUnit === 'kelvin' && toUnit === 'celsius') {
        return temp - 273.15;
    }
    
    return temp;
}

// Get weather icon emoji based on weather condition
function getWeatherEmoji(iconCode) {
    const iconMap = {
        '01d': '☀️', // clear sky day
        '01n': '🌙', // clear sky night
        '02d': '⛅', // few clouds day
        '02n': '☁️', // few clouds night
        '03d': '☁️', // scattered clouds
        '03n': '☁️',
        '04d': '☁️', // broken clouds
        '04n': '☁️',
        '09d': '🌧️', // shower rain
        '09n': '🌧️',
        '10d': '🌦️', // rain day
        '10n': '🌧️', // rain night
        '11d': '⛈️', // thunderstorm
        '11n': '⛈️',
        '13d': '❄️', // snow
        '13n': '❄️',
        '50d': '🌫️', // mist
        '50n': '🌫️'
    };
    
    return iconMap[iconCode] || '🌤️';
}

// Format wind direction from degrees
function getWindDirection(degrees) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 
                       'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(degrees / 22.5) % 16];
}