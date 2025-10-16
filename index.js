/**
 * Asynchronously fetches current weather data from the OpenWeatherMap API.
 * This function should be placed in a separate file (or package) and imported
 * into the main application.
 *
 * @param {Object} config - Configuration object.
 * @param {number} config.lat - Latitude of the location.
 * @param {number} config.lon - Longitude of the location.
 * @param {string} config.apiKey - OpenWeatherMap API key.
 * @param {string} [config.units='imperial'] - Units system ('metric', 'imperial', 'standard').
 * @returns {Promise<Object>} A promise that resolves to a clean object of weather data.
 * @throws {Error} Throws an error if input validation fails or the API request fails.
 */
const getCurrentWeather = async ({ lat, lon, apiKey, units = 'imperial' }) => {
    // Input validation
    if (!lat || !lon || !apiKey) {
        throw new Error("Latitude, longitude, and API key are required.");
    }
    
    // Defaulting to 'imperial' here to match the App component's usage
    const finalUnits = units;

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${finalUnits}`;

    try {
        const response = await fetch(apiUrl); 

        if (!response.ok) {
            // Handle HTTP errors
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`OpenWeather API returned status ${response.status}: ${errorData.message || response.statusText}`);
        }

        const data = await response.json();
        
        // Clean Data Return, matching the fields used in the App component
        return {
            city: data.name,
            country: data.sys.country,
            temperature: data.main.temp,
            feelsLike: data.main.feels_like,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            description: data.weather[0].description,
            iconCode: data.weather[0].icon,
            windSpeed: data.wind.speed,
            units: finalUnits 
        };

    } catch (error) {
        console.error("Error fetching weather data:", error.message);
        throw new Error(`Failed to retrieve weather data: ${error.message}`);
    }
}

export default getCurrentWeather;
