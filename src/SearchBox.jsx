import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SerchBox.css";

const SearchBox = ({ updateInfo }) => {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "1547d81afa3822aa854e73fa7a6e88e9";

  let getWatherInfo = async () => {
    try{
      let response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );
    let result = await response.json();
    console.log(result);
    let resuslt = {
      city: result.name,
      temp: result.main.temp,
      humadity: result.main.humidity,
      tempMin: result.main.temp_min,
      tempMax: result.main.temp_max,
      feelsLike: result.main.feels_like,
      weatherType: result.weather[0].main,
    };
    console.log(resuslt);
    return resuslt;
    } catch(err){
      throw err
    }
  };

  let handleChange = (e) => {
    setCity(e.target.value);
  };

  let handleSubmit = async (e) => {
    try{
      e.preventDefault();
    console.log(`${city}`);
    setCity("");
    let newInfo = await getWatherInfo();
    updateInfo(newInfo);
    }
    catch(err){
      setError(true)
    }
  };
  return (
    <div className="comments">
      <form action="" onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{color:"red"}}>Please enter a valid city name.</p>}
      </form>
    </div>
  );
};

export default SearchBox;
