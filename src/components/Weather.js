import { useState } from "react";
import "./weather.css";


function Weather(){
const [city,setCity]=useState("");
const [weatherData,setWeatherData]=useState(null);

const handleSearch=async(e)=>{
    e.preventDefault();
    if(!city) return;

    try{
        const res=await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d52d41f34bec5126fc1a4f28a2aa4872&units=metric`

        );
        const data =await res.json();
        if(data.cod === 200){
            setWeatherData(data);
        }else{
            alert("city not found!");
        }
    }catch(error){
        console.error("error fetching weather",error);
    }
    setCity("");
};
return(
    <div className="container">
        <h1>Weather App</h1>
        <form onSubmit={handleSearch}>
            <input value={city} onChange={(e)=> setCity(e.target.value)} placeholder="enter city name"/>
            <button type="submit">Search</button>
        </form>
        {weatherData && (
            <div className="weather-card">
               <h2>{weatherData.name}</h2>
               <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
     alt="weather icon"
     style={{ width: "100px", height: "100px" }} />

    <p>Temp: {weatherData.main.temp} °C</p>
    <p>Condition: {weatherData.weather[0].description}</p>
    <p>Humidity: {weatherData.main.humidity}%</p>
    <p>Wind Speed: {weatherData.wind.speed} m/s</p>
               </div> 
        )}
    </div>
)

};

export default Weather;