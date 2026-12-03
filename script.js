/* =========================
   LANGUAGE TOGGLE
========================= */
const languageToggle = document.getElementById("language-toggle");
let currentLanguage = "en";

if (languageToggle) {
    languageToggle.addEventListener("click", function () {
        if (currentLanguage === "en") {
            document.querySelectorAll("[data-en]").forEach(function (element) {
                element.textContent = element.getAttribute("data-mr");
            });
            currentLanguage = "mr";
            languageToggle.textContent = "English";
        } else {
            document.querySelectorAll("[data-en]").forEach(function (element) {
                element.textContent = element.getAttribute("data-en");
            });
            currentLanguage = "en";
            languageToggle.textContent = "मराठी";
        }
    });
}

/* =========================
   DARK MODE
========================= */
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
}

/* =========================
   INDEPENDENT AUTO SLIDESHOWS
   Every .slideshow works separately.
========================= */
document.querySelectorAll(".slideshow").forEach(function (slideshow) {
    const slides = slideshow.querySelectorAll(".gallery-slide");
    const previousButton = slideshow.querySelector(".slide-btn.prev");
    const nextButton = slideshow.querySelector(".slide-btn.next");
    const dotsContainer = slideshow.querySelector(".slide-dots");

    if (slides.length === 0) return;

    let currentIndex = 0;
    let timer;

    // Create one dot for each image
    slides.forEach(function (_slide, index) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slide-dot";
        dot.setAttribute("aria-label", "Show photo " + (index + 1));
        dot.addEventListener("click", function () {
            showSlide(index);
            restartTimer();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".slide-dot");

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, slideIndex) {
            slide.classList.toggle("active", slideIndex === currentIndex);
        });

        dots.forEach(function (dot, dotIndex) {
            dot.classList.toggle("active", dotIndex === currentIndex);
        });
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function previousSlide() {
        showSlide(currentIndex - 1);
    }

    function startTimer() {
        if (slides.length > 1) {
            timer = setInterval(nextSlide, 3500);
        }
    }

    function restartTimer() {
        clearInterval(timer);
        startTimer();
    }

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            nextSlide();
            restartTimer();
        });
    }

    if (previousButton) {
        previousButton.addEventListener("click", function () {
            previousSlide();
            restartTimer();
        });
    }

    showSlide(0);
    startTimer();
});

/* Contact form demo message.
   To actually receive submissions, connect this form to Formspree or another service. */
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Your form is ready, but it must be connected to a form service to send messages.");
    });
}
const weatherStatus = document.getElementById("weather-status");
const weatherResult = document.getElementById("weather-result");
const refreshWeatherBtn = document.getElementById("refresh-weather");

// Gankhaira village coordinates
const latitude = 21.3902;
const longitude = 80.1932;

// Weather code descriptions
function getWeatherDescription(code) {
    const weatherCodes = {
        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],
        45: ["Fog", "🌫️"],
        48: ["Depositing Rime Fog", "🌫️"],
        51: ["Light Drizzle", "🌦️"],
        53: ["Moderate Drizzle", "🌦️"],
        55: ["Dense Drizzle", "🌧️"],
        61: ["Light Rain", "🌧️"],
        63: ["Moderate Rain", "🌧️"],
        65: ["Heavy Rain", "🌧️"],
        71: ["Light Snow", "🌨️"],
        73: ["Moderate Snow", "🌨️"],
        75: ["Heavy Snow", "❄️"],
        80: ["Rain Showers", "🌦️"],
        81: ["Moderate Rain Showers", "🌧️"],
        82: ["Heavy Rain Showers", "⛈️"],
        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm with Hail", "⛈️"],
        99: ["Heavy Thunderstorm with Hail", "⛈️"]
    };

    return weatherCodes[code] || ["Weather Conditions", "🌡️"];
}


// Async function to fetch weather
async function loadWeather() {

    weatherStatus.textContent = "⏳ Fetching latest weather...";
    weatherResult.innerHTML = "";

    refreshWeatherBtn.disabled = true;

    try {

        const url =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Asia%2FKolkata`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather API request failed");
        }

        const data = await response.json();

        const current = data.current;

        const [description, icon] =
            getWeatherDescription(current.weather_code);

        weatherResult.innerHTML = `
            <div class="weather-card">

                <h3>📍 Gankhaira, Gondia</h3>

                <div class="weather-icon">${icon}</div>

                <p>${description}</p>

                <p class="weather-temp">
                    ${current.temperature_2m}°C
                </p>

                <p>Feels Like: ${current.apparent_temperature}°C</p>

                <div class="weather-details">

                    <p>💧 Humidity:
                    ${current.relative_humidity_2m}%</p>

                    <p>🌬️ Wind Speed:
                    ${current.wind_speed_10m} km/h</p>

                    <p>🌧️ Precipitation:
                    ${current.precipitation} mm</p>

                </div>

            </div>
        `;

        weatherStatus.textContent =
            "Latest weather data loaded successfully.";

    } catch (error) {

        console.error("Weather Error:", error);

        weatherStatus.textContent =
            "Weather load nahi hua. Internet check karke retry karein.";

    } finally {

        refreshWeatherBtn.disabled = false;

    }
}


// DOM Event: button click
refreshWeatherBtn.addEventListener("click", loadWeather);


// Automatically fetch weather when page loads
loadWeather();