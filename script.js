const input = document.getElementById("search");
const searchBtn = document.querySelector(".searchbutton");
const city = document.getElementById("cityname");
const temp = document.getElementById("temp");
const weather = document.getElementById("weather");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const err = document.getElementById("error");
const weatherCard = document.querySelector(".weathercard");
const icon = document.getElementById("icon");
const feels = document.getElementById("feels");
const datetime = document.getElementById("datetime");

async function getWeather() {
    const cityName = input.value.trim();
    if (!cityName) {
        err.textContent = "Please Enter a city name";
        weatherCard.classList.remove("show");
        weatherCard.classList.add("hidden");
        return;
    }
    const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=" + cityName + "&units=metric&appid=5705c32eccd715f9a47ce891e2d15748"
    const response = await fetch(apiUrl);
    if (!response.ok) {
        err.textContent = "";
        city.textContent = "";
        temp.textContent = "";
        feels.textContent = "";
        weather.textContent = "";
        humidity.textContent = "";
        wind.textContent = "";
        weatherCard.classList.remove("show");
        weatherCard.classList.add("hidden");
        err.textContent = "City Not Found";
        return;
    }
    const data = await response.json();

    const now = new Date();

    const options = {
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit"
    };

    datetime.textContent = now.toLocaleDateString("en-IN", options);


    const condition = data.weather[0].main;

    if (condition === "Clear") {
        document.body.style.background =
            "linear-gradient(135deg, #0f172a, #1e3a8a)";
    }
    else if (condition === "Clouds") {
        document.body.style.background =
            "linear-gradient(135deg, #1e293b, #334155)";
    }
    else if (condition === "Rain") {
        document.body.style.background =
            "linear-gradient(135deg, #0c4a6e, #1e40af)";
    }
    else if (condition === "Snow") {
        document.body.style.background =
            "linear-gradient(135deg, #475569, #94a3b8)";
    }
    else if (condition === "Thunderstorm") {
        document.body.style.background =
            "linear-gradient(135deg, #111827, #1f2937)";
    }
    else {
        document.body.style.background =
            "linear-gradient(135deg, #0f172a, #1e293b)";
    }


    const iconCode = data.weather[0].icon;
    icon.src = "https://openweathermap.org/img/wn/" + iconCode + "@2x.png";
    icon.alt = data.weather[0].description;

    err.textContent = "";
    city.textContent = data.name;
    temp.textContent = data.main.temp;
    feels.textContent = "Feels like " + Math.round(data.main.feels_like) + "°C";
    weather.textContent = data.weather[0].description;
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;

    weatherCard.classList.remove("hidden");
    setTimeout(() => {
        weatherCard.classList.add("show");
    }, 10);
    input.value = "";
}
searchBtn.addEventListener("click", getWeather);

input.addEventListener("input", function () {
    err.textContent = "";
});
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather();
    };
});