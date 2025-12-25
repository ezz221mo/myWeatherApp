let inpSearch  = document.getElementById("inpSearch");
let buttonSearch  = document.getElementById("buttonSearch");

let deg = document.getElementById("deg");
let infoTitle = document.getElementById("infoTitle");
let Feels = document.getElementById("Feels");
let Humidity = document.getElementById("Humidity");
let Wind = document.getElementById("Wind");
let Precipitation = document.getElementById("Precipitation");
let max = document.getElementById("max");
let min = document.getElementById("min");
let minn = document.getElementById("min1");
let minx = document.getElementById("max1");
let maxMon = document.getElementById("max2");
let minMon = document.getElementById("min2");
let minThu = document.getElementById("min3");
let maxThu = document.getElementById("max3");
let mintr = document.getElementById("min4");
let maxTr = document.getElementById("max4");
let mintt = document.getElementById("min5");
let maxtt = document.getElementById("max5");
let minq = document.getElementById("min6");
let maxq = document.getElementById("max6");


function WeatherCardCairo() {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=30.0626&longitude=31.2497&current=temperature_2m,wind_speed_10m,relative_humidity_2m,precipitation,apparent_temperature&daily=temperature_2m_max,temperature_2m_min&timezone=Africa%2FCairo")
    .then(response => response.json())
    .then(data => {

        deg.innerHTML = `${data.current.temperature_2m}°C`;
        infoTitle.innerHTML = "Cairo";

        Feels.innerHTML = `${data.current.apparent_temperature}°C`;
        Wind.innerHTML = `${data.current.wind_speed_10m} km/h`;
        Humidity.innerHTML = `${data.current.relative_humidity_2m} %`;
        Precipitation.innerHTML = `${data.current.precipitation} mm`;

        max.innerHTML = `${data.daily.temperature_2m_max[0]}`;
        min.innerHTML = `${data.daily.temperature_2m_min[0]}`;
        minn.innerHTML = `${data.daily.temperature_2m_min[1]}`;
        minx.innerHTML = `${data.daily.temperature_2m_min[1]}`;
        minMon.innerHTML = `${data.daily.temperature_2m_min[2]}`;
        maxMon.innerHTML = `${data.daily.temperature_2m_min[2]}`;
        minThu.innerHTML = `${data.daily.temperature_2m_min[3]}`;
        maxThu.innerHTML = `${data.daily.temperature_2m_min[3]}`;
        mintr.innerHTML = `${data.daily.temperature_2m_min[4]}`;
        maxTr.innerHTML = `${data.daily.temperature_2m_min[4]}`;
        mintt.innerHTML = `${data.daily.temperature_2m_min[5]}`;
        maxtt.innerHTML = `${data.daily.temperature_2m_min[5]}`;
        minq.innerHTML = `${data.daily.temperature_2m_min[6]}`;
        maxq.innerHTML = `${data.daily.temperature_2m_min[6]}`;
    });
}


function WeatherCardNewYork() {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=40.7357&longitude=-74.1724&current=temperature_2m,wind_speed_10m,relative_humidity_2m,precipitation,apparent_temperature&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FNew_York")
    .then(response => response.json())
    .then(data => {

        deg.innerHTML = `${data.current.temperature_2m}°C`;
        infoTitle.innerHTML = "New York";

        Feels.innerHTML = `${data.current.apparent_temperature}°C`;
        Wind.innerHTML = `${data.current.wind_speed_10m} km/h`;
        Humidity.innerHTML = `${data.current.relative_humidity_2m} %`;
        Precipitation.innerHTML = `${data.current.precipitation} mm`;

        max.innerHTML = `${data.daily.temperature_2m_max[0]}`;
        min.innerHTML = `${data.daily.temperature_2m_min[0]}`;
        minn.innerHTML = `${data.daily.temperature_2m_min[1]}`;
        minx.innerHTML = `${data.daily.temperature_2m_min[1]}`;
        minMon.innerHTML = `${data.daily.temperature_2m_min[2]}`;
        maxMon.innerHTML = `${data.daily.temperature_2m_min[2]}`;
        minThu.innerHTML = `${data.daily.temperature_2m_min[3]}`;
        maxThu.innerHTML = `${data.daily.temperature_2m_min[3]}`;
        mintr.innerHTML = `${data.daily.temperature_2m_min[4]}`;
        maxTr.innerHTML = `${data.daily.temperature_2m_min[4]}`;
        mintt.innerHTML = `${data.daily.temperature_2m_min[5]}`;
        maxtt.innerHTML = `${data.daily.temperature_2m_min[5]}`;
        minq.innerHTML = `${data.daily.temperature_2m_min[6]}`;
        maxq.innerHTML = `${data.daily.temperature_2m_min[6]}`;
    });
}


function inputvalue() {
    let input = inpSearch.value.trim().toLowerCase();

    if (input === "cairo") {
        WeatherCardCairo();
    } 
    else if (input === "new york") {
        WeatherCardNewYork();
    } 
    else {
        alert("ادخل مدينة صحيحة (cairo or new york)");
    }
}


buttonSearch.addEventListener("click", function () {
    inputvalue();
    inpSearch.value = "";
});
