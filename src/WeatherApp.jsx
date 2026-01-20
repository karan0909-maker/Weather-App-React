import React from 'react'
import InfoBox from './InfoBox';
import SearchBox from './SearchBox';
import { useState } from 'react';

const WeatherApp = () => {
    const [weatherInfo , setWeatherInfo] = useState({
    city: "Partap nagar",
    feelsLike: 10.48,
    temp: 11.05,
    tempMin: 11.05,
    tempMax: 11.05,
    humadity: 81,
    weatherType: "Clouds",
  });
  let updateInfo = (newInfo) =>{
    setWeatherInfo(newInfo);
  }
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Weather App By Karan</h2>
        <SearchBox updateInfo={updateInfo} />
        <InfoBox info={weatherInfo} />
    </div>
  )
}

export default WeatherApp
