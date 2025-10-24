const apiKey = "7bdad820116d977efec9337115ddcd49";

function updateDateTime() {

  document.getElementById("dateTime").innerText = new Date().toLocaleString();

}

setInterval(updateDateTime,1000);

updateDateTime();

async function fetchWeather(url, city) {

  const data = await (await fetch(url)).json();

  const resBox = document.getElementById("weatherResult");

  if (data.cod === 200) {

    resBox.innerHTML = `

      <h2>${data.name}, ${data.sys.country}</h2>

      <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

      <p>🌡️ ${data.main.temp} °C | 💧 ${data.main.humidity}% | 💨 ${data.wind.speed} m/s</p>

      <p>🌥️ ${data.weather[0].description}</p>`;

    fetchForecast(city);

  } else resBox.innerHTML=`<p style="color:red">${data.message}</p>`;

}

function getWeather() {

  const city = document.getElementById("cityInput").value;

  if (city) fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`, city);

}

function getWeatherFromDropdown() {

  const city = document.getElementById("citySelect").value;

  if (city) fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`, city);

}

function getLocationWeather() {

  if(navigator.geolocation) navigator.geolocation.getCurrentPosition(p=>{

    fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${p.coords.latitude}&lon=${p.coords.longitude}&appid=${apiKey}&units=metric}`);

    fetchForecastByCoords(p.coords.latitude,p.coords.longitude);

  },() => {

    document.getElementById("weatherResult").innerText = "Location denied 🔒";

  });

}

function startVoiceInput(){

  let rec = new (window.SpeechRecognition||window.webkitSpeechRecognition)();

  rec.lang='en-IN';rec.start();

  rec.onresult=e=>{

    document.getElementById("cityInput").value = e.results[0][0].transcript;

    getWeather();

  }

}

function toggleTheme(){

  let b = document.body;

  if (b.style.background.includes('#2b5876')) {

    b.style.background = 'white'; b.style.color = 'black';

  } else {

    b.style.background = 'linear-gradient(to right, #2b5876, #4e4376)';

    b.style.color = 'white';

  }

}

function fetchForecast(city){

  fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)

    .then(r=>r.json()).then(data=>{

      let div = document.getElementById("forecastResult");

      div.innerHTML = "<h3>5‑Day Forecast</h3>";

      data.list.filter(i=>i.dt_txt.includes("12:00:00")).forEach(item=>{

        div.innerHTML += `

          <div class="forecast-card">

            <p><b>${item.dt_txt.split(" ")[0]}</b></p>

            <img src="http://openweathermap.org/img/wn/${item.weather[0].icon}.png">

            <p>${item.main.temp}°C</p>

            <p>${item.weather[0].main}</p>

          </div>`;

      });

    });

}

function fetchForecastByCoords(lat,lon){

  fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)

    .then(r=>r.json()).then(data=>{

      let div = document.getElementById("forecastResult");

      div.innerHTML = "<h3>5‑Day Forecast</h3>";

      data.list.filter(i=>i.dt_txt.includes("12:00:00")).forEach(item=>{

        div.innerHTML += `

          <div class="forecast-card">

            <p><b>${item.dt_txt.split(" ")[0]}</b></p>

            <img src="http://openweathermap.org/img/wn/${item.weather[0].icon}.png">

            <p>${item.main.temp}°C</p>

            <p>${item.weather[0].main}</p>

          </div>`;

      });

    });

}


function toggleTheme() {
  document.body.classList.toggle('dark-mode');
}
