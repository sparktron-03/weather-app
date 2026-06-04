const apiKey = "deac4a3070e286a8c9f9463e6cf5771a";

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {

        document.getElementById("errorMsg").innerText =
            "Please enter a city name";

        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const forecastUrl =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {

        document.getElementById("loading").style.display =
        "block";

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("loading").style.display =
        "none";

        if (data.cod != 200) {

            document.getElementById("errorMsg").innerText =
                "City not found";

            return;
        }

        document.getElementById("errorMsg").innerText = "";

        document.getElementById("weather").style.display =
            "block";

        // Weather Details

        document.getElementById("cityName").innerText =
            data.name;

        document.getElementById("temp").innerText =
            "Temperature : " + data.main.temp + "°C";

        document.getElementById("humidity").innerText =
            "Humidity : " + data.main.humidity + "%";

        document.getElementById("condition").innerText =
            "Condition : " + data.weather[0].main;

        document.getElementById("feelsLike").innerText =
            "Feels Like : " + data.main.feels_like + "°C";

        document.getElementById("wind").innerText =
            "Wind Speed : " + data.wind.speed + " m/s";
            document.getElementById("pressure").innerText =
            "Pressure : " + data.main.pressure + " hPa";
            document.getElementById("visibility").innerText =
            "Visibility : " + (data.visibility / 1000) + " km";

        // Sunrise & Sunset

        const sunriseTime =
            new Date(data.sys.sunrise * 1000);

        const sunsetTime =
            new Date(data.sys.sunset * 1000);

        document.getElementById("sunrise").innerText =
            "🌅 Sunrise : " +
            sunriseTime.toLocaleTimeString();

        document.getElementById("sunset").innerText =
            "🌇 Sunset : " +
            sunsetTime.toLocaleTimeString();

        // 5-Day Forecast
// 5-Day Forecast

const forecastResponse =
    await fetch(forecastUrl);

const forecastData =
    await forecastResponse.json();

let forecastHTML = "";

if (forecastData.list) {

    for (
        let i = 0;
        i < forecastData.list.length;
        i += 8
    ) {

        const item =
            forecastData.list[i];

        const date =
            new Date(item.dt * 1000)
            .toLocaleDateString();

        let forecastEmoji = "☁️";

        if(item.weather[0].main === "Clear"){
            forecastEmoji = "☀️";
        }
        else if(item.weather[0].main === "Clouds"){
            forecastEmoji = "☁️";
        }
        else if(item.weather[0].main === "Rain"){
            forecastEmoji = "🌧️";
        }
        else if(item.weather[0].main === "Thunderstorm"){
            forecastEmoji = "⛈️";
        }
        else if(item.weather[0].main === "Snow"){
            forecastEmoji = "❄️";
        }

        forecastHTML += `
        <div class="forecast-card">
            ${date}<br>
            ${forecastEmoji}<br>
            ${item.main.temp}°C<br>
            ${item.weather[0].main}
        </div>
        `;
    }

    document.getElementById("forecast").innerHTML =
        forecastHTML;
        
        }

        // Weather Icon

        const icon =
            data.weather[0].icon;

        const weatherIcon =
            document.getElementById("weatherIcon");

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;

        weatherIcon.style.display =
            "block";

        // Dynamic Background

        const weatherType =
            data.weather[0].main;
            let emoji = "☁️";
            if(weatherType === "Clear"){
             emoji = "☀️";
              }
              else if(weatherType === "Clouds"){
                emoji = "☁️";
                }
                else if(weatherType === "Rain"){
                  emoji = "🌧️";
                  }
                  else if(weatherType === "Thunderstorm"){
                    emoji = "⛈️";
                    }
                    else if(weatherType === "Snow"){
                      emoji = "❄️";
                      }
                    document.getElementById("condition").innerText =
                    "Condition : " + emoji + " " + weatherType;
                    

        if (weatherType === "Clear") {

            document.body.style.background =
                "linear-gradient(to right, #f7971e, #ffd200)";

        }
        else if (weatherType === "Clouds") {

            document.body.style.background =
                "linear-gradient(to right, #bdc3c7, #2c3e50)";

        }
        else if (weatherType === "Rain") {

            document.body.style.background =
                "linear-gradient(to right, #4b79a1, #283e51)";

        }
        else {

            document.body.style.background =
                "linear-gradient(to right, #1e3c72, #2a5298)";
        }

    }
    catch (error) {

        document.getElementById("loading").style.display = "none";

        document.getElementById("errorMsg").innerText =
            error.message;

        console.log(error);
    }
}

// Live Date & Time

function updateDateTime() {

    const dateTime =
        document.getElementById("dateTime");

    if (dateTime) {

        dateTime.innerText =
            new Date().toLocaleString();
    }
}

setInterval(updateDateTime, 1000);

updateDateTime();

// Enter Key Search

const cityInput =
    document.getElementById("cityInput");

if (cityInput) {

    cityInput.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                getWeather();
            }
        }
    );
}
function toggleMode() {

    document.body.classList.toggle("dark");

    const btn = document.getElementById("modeBtn");

    if (document.body.classList.contains("dark")) {
        btn.innerText = "☀️ Light Mode";
    } else {
        btn.innerText = "🌙 Dark Mode";
    }
}
window.onload = function() {
    localStorage.removeItem("lastCity");
    document.getElementById("cityInput").value = "";
};