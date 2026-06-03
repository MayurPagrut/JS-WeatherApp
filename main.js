//const apiKey="your api keyy"
//https://www.weatherapi.com/
//base api  http://api.weatherapi.com/v1
const button = document.querySelector("#searchBtn");
const weatherDiv=document.querySelector("#weather");

button.addEventListener("click",async function(){
    const city = document.querySelector("#city").value;
        const response=await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);
        const data = await response.json();
        console.log(response.status);
        console.log(data);  
       
        const name   = data.location.name
        const region = data.location.region
        const country= data.location.country

        const temp_c      = data.current.temp_c
        const feelslike_c = data.current.feelslike_c
        const condition   = data.current.condition.text
        const humidity    = data.current.humidity
        const wind_kph    = data.current.wind_kph
        const wind_dir    = data.current.wind_dir
        const vis_km      = data.current.vis_km
        const uv          = data.current.uv
        
     const icon = data.current.condition.icon;

weatherDiv.innerHTML = `
    <h2>📍 ${name}, ${region}</h2>

    <img src="https:${icon}" alt="Weather Icon" class="weather-icon">

    <div class="temp">${temp_c}°C</div>

    <div class="condition">${condition}</div>

    <div class="stats">

        <div class="stat-card">
            <h3>Feels Like</h3>
            <p>${feelslike_c}°C</p>
        </div>

        <div class="stat-card">
            <h3>Humidity</h3>
            <p>${humidity}%</p>
        </div>

        <div class="stat-card">
            <h3>Wind</h3>
            <p>${wind_kph} km/h</p>
        </div>

        <div class="stat-card">
            <h3>Visibility</h3>
            <p>${vis_km} km</p>
        </div>

        <div class="stat-card">
            <h3>UV Index</h3>
            <p>${uv}</p>
        </div>

        <div class="stat-card">
            <h3>Country</h3>
            <p>${country}</p>
        </div>

    </div>
`;


});

