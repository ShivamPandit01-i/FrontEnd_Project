
 // =====================================
 // OPENWEATHERMAP API CONFIGURATION
 // =====================================

// Replace this with your own API key
const API_KEY = "YOUR_API_KEY_HERE";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Select HTML Elements
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const locationBtn = document.getElementById("location-btn");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

const weatherDisplay = document.getElementById("weather-display");
const welcomeMessage = document.getElementById("welcome-message");

// =====================================
// FETCH WEATHER BY CITY
// =====================================

async function getWeather(city) {

    if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
        showError("Please add your OpenWeatherMap API key in script.js.");
        return;
    }

    if (!city.trim()) {
        showError("Please enter a city name.");
        return;
    }

    setLoading(true);

    try {

        const url =
            `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to find this city."
            );
        }

        displayWeather(data);

    } catch (error) {

        showError(error.message || "Something went wrong.");

    } finally {

        setLoading(false);

    }
}

// =====================================
// FETCH WEATHER BY LOCATION
// =====================================

function getCurrentLocation() {

    if (!navigator.geolocation) {
        showError("Geolocation is not supported by your browser.");
        return;
    }

    if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
        showError("Please add your OpenWeatherMap API key first.");
        return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(

        async function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            try {

                const url =
                    `${BASE_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

                const response = await fetch(url);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to fetch location weather."
                    );
                }

                displayWeather(data);

            } catch (error) {

                showError(error.message);

            } finally {

                setLoading(false);

            }

        },

        function(error) {

            setLoading(false);

            const messages = {
                1: "Location permission denied. Please allow location access.",
                2: "Your current location is unavailable.",
                3: "Location request timed out."
            };

            showError(
                messages[error.code] || "Unable to get your location."
            );

        },

        {
            enableHighAccuracy: false,
            timeout: 10000
        }

    );
}

// =====================================
// DISPLAY WEATHER DATA
// =====================================

function displayWeather(data) {

    document.getElementById("city-name").textContent =
        `${data.name}, ${data.sys.country}`;

    document.getElementById("temperature").textContent =
        Math.round(data.main.temp);

    document.getElementById("feels-like").textContent =
        Math.round(data.main.feels_like);

    document.getElementById("weather-description").textContent =
        data.weather[0].description;

    document.getElementById("humidity").textContent =
        `${data.main.humidity}%`;

    document.getElementById("wind-speed").textContent =
        `${data.wind.speed} m/s`;

    document.getElementById("pressure").textContent =
        `${data.main.pressure} hPa`;

    document.getElementById("cloudiness").textContent =
        `${data.clouds.all}%`;

    // Weather Icon
    const iconCode = data.weather[0].icon;

    const iconUrl =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    const weatherIcon = document.getElementById("weather-icon");

    weatherIcon.src = iconUrl;
    weatherIcon.alt = data.weather[0].description;

    // Current Date
    document.getElementById("current-date").textContent =
        new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    // Last Updated
    document.getElementById("last-updated").textContent =
        `Last updated: ${new Date().toLocaleTimeString("en-IN")}`;

    weatherDisplay.hidden = false;
    welcomeMessage.hidden = true;
    errorMessage.hidden = true;
}

// =====================================
// LOADING FUNCTION
// =====================================

function setLoading(isLoading) {

    loading.hidden = !isLoading;

    searchBtn.disabled = isLoading;
    locationBtn.disabled = isLoading;

    searchBtn.textContent =
        isLoading ? "Loading..." : "Search";
}

// =====================================
// ERROR HANDLING
// =====================================

function showError(message) {

    errorMessage.textContent = message;
    errorMessage.hidden = false;

    weatherDisplay.hidden = true;
    welcomeMessage.hidden = true;
}

// =====================================
// SEARCH FORM EVENT
// =====================================

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    getWeather(city);

});

// =====================================
// CURRENT LOCATION EVENT
// =====================================

locationBtn.addEventListener("click", getCurrentLocation);

// =====================================
// FOOTER YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();
