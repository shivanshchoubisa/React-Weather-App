import React, { useState } from 'react'
import './Weather.css'

const api = {
    key: '88bea699c55100aae83a4256df5e7cc1',
    base: 'https://api.openweathermap.org/data/2.5/'
}

function getBackgroundClass(weatherCondition, currentTime, sunrise, sunset) {
  const isDay = currentTime >= sunrise && currentTime <= sunset;

  if (weatherCondition === "Clear") {
    return isDay ? "bg-sunny" : "bg-clear-night";
  }
  else if (weatherCondition.includes("Clouds")) {
    return isDay ? "bg-cloudy-day" : "bg-cloudy-night";
  }
  else if (weatherCondition.includes("Rain")) {
    return isDay ? "bg-rain-day" : "bg-rain-night";
  }
  else if (weatherCondition.includes("Thunderstorm")) {
    return "bg-thunderstorm";
  }
  else if (weatherCondition.includes("Snow")) {
    return isDay ? "bg-snow-day" : "bg-snow-night";
  }
  else if (["Mist", "Fog", "Haze"].includes(weatherCondition)) {
    return isDay ? "bg-fog-day" : "bg-fog-night";
  }
  else {
    return "bg-default";
  }
}

export default function Weather() {

    const [query, setQuery] = useState('');
    const [weather, setWeather] = useState({});

    const search = (evt) =>{
        if(evt.key === 'Enter'){
            fetch(`${api.base}weather?q=${query}&units=metric&appid=${api.key}`)
            .then(res => res.json())
            .then(data => {
                setWeather(data)
                setQuery('')
                console.log(data)
            })
        }
    }

    const dateBuild = (d) =>{
        const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

        let day = days[d.getDay()];
        let date = d.getDate();
        let month = months[d.getMonth()];
        let year = d.getFullYear();

        return `${day} ${date} ${month} ${year}`

    }

    const condition = weather.weather && weather.weather.length > 0 ? weather.weather[0].main : '';
    const currentTime = weather.dt;
    const sunrise = weather.sys && weather.sys.sunrise;
    const sunset = weather.sys && weather.sys.sunset;
    

    const bgClass = getBackgroundClass(condition,currentTime,sunrise,sunset)
  return (
    <div className={bgClass}>
      <main>
        <div className='search-box'>
            <input type="text" className='search-bar' placeholder='Search' value={query} onChange={(e) => setQuery(e.target.value)} onKeyPress={search} />
        </div>
        {(typeof weather.main != "undefined")?(
            <div>
            <div className='location-box'>
                <div className='location'>
                     {weather.name}, {weather.sys.country}
                </div>
                <div className='date'>
                     {dateBuild(new Date())}
                </div>
            </div>
            <div className='weather-box'>
                <div className='temp'>
                    {Math.round(weather.main.temp)}°C
                </div>
                <div className='weather'>
                    {weather.weather[0].main}
                </div>
            </div>
        </div>
        ) : ('')}
        
      </main>
    </div>
  )
}
