# 🌍 Weather App - JavaScript Web Application

A modern, responsive weather application built with vanilla JavaScript, HTML, and CSS. This is the JavaScript web version of the Python weather app.

## Features

- 🌤️ Real-time weather data from OpenWeatherMap API
- 🎨 Beautiful, responsive design with smooth animations
- 📱 Mobile-friendly interface
- ⚡ Fast and lightweight (no frameworks required)
- 🔍 Live weather search for any city worldwide
- 💫 Loading indicators and error handling
- 🌡️ Temperature, humidity, wind speed, and weather description

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for API calls

### Installation

1. Clone or download the project files to your local machine
2. No additional setup required - it's a static web application!

### Running the Application

#### Option 1: Open directly in browser
1. Navigate to the project folder
2. Double-click `index.html` to open in your default browser

#### Option 2: Use a local server (recommended)
If you want to avoid CORS issues and test more thoroughly:

1. Using Python (if installed):
   ```bash
   cd /path/to/weather-app
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

2. Using Node.js (if installed):
   ```bash
   cd /path/to/weather-app
   npx http-server
   ```

3. Using VS Code Live Server extension:
   - Install the "Live Server" extension
   - Right-click on `index.html`
   - Select "Open with Live Server"

## Usage

1. Enter a city name in the search box
2. Click "🔍 Get Weather" or press Enter
3. View the current weather information including:
   - Temperature and "feels like" temperature
   - Humidity percentage
   - Wind speed
   - Weather description

## File Structure

```
weather-app/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and responsive design
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## API Information

This app uses the OpenWeatherMap API to fetch weather data. The API key is included in the code for demonstration purposes. For production use, you should:

1. Get your own API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Replace the `apiKey` variable in `script.js`
3. Consider storing the API key securely (environment variables, etc.)

## Browser Compatibility

- Chrome: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Edge: ✅ Fully supported
- Internet Explorer: ❌ Not supported (uses modern JavaScript features)

## Features Comparison with Python Version

| Feature | Python Version | JavaScript Version |
|---------|---------------|-------------------|
| Weather API calls | ✅ | ✅ |
| Error handling | ✅ | ✅ |
| User interface | Terminal/CLI | Modern Web UI |
| Responsive design | ❌ | ✅ |
| Animations | ❌ | ✅ |
| Mobile support | ❌ | ✅ |
| Real-time search | ❌ | ✅ |

## Customization

### Styling
- Modify `styles.css` to change colors, fonts, layout
- The app uses CSS Grid and Flexbox for responsive design
- Color scheme can be easily changed by updating CSS variables

### Functionality
- Add more weather parameters by modifying the `displayWeather()` function
- Implement temperature unit conversion using the utility functions provided
- Add weather icons by integrating the `getWeatherEmoji()` function
- Store recent searches in localStorage for quick access

## Troubleshooting

### Common Issues

1. **"Network error" message**
   - Check your internet connection
   - Ensure the API key is valid

2. **"City not found" error**
   - Verify the city name spelling
   - Try adding country code (e.g., "London, UK")

3. **Page doesn't load properly**
   - Make sure all three files (HTML, CSS, JS) are in the same directory
   - Check browser console for any JavaScript errors

### CORS Issues
If you encounter CORS (Cross-Origin Resource Sharing) issues when opening the HTML file directly:
- Use one of the local server methods mentioned above
- Most modern browsers block file:// protocol requests to external APIs

## Future Enhancements

- [ ] 5-day weather forecast
- [ ] Geolocation-based weather
- [ ] Weather maps integration
- [ ] Dark/light theme toggle
- [ ] Weather alerts and notifications
- [ ] Historical weather data
- [ ] Multiple city comparison
- [ ] Weather widgets

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons and emojis used for visual enhancement
- Inspired by modern weather app designs