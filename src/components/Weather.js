import {useState, useEffect} from "react";
import WeatherCard from "./WeatherCard";
import axios from "axios";

function Weather(){

    const [city,setCity]=useState("");
    const [weather,setWeather]=useState(null)
    const [loading, setLoading] = useState(false);

    const getApiData = () => {
  setLoading(true); // Start loading
  axios
    .get(`https://api.weatherapi.com/v1/current.json?key=e1ce55776e9b4ccab5b72055251108&q=${city}`)
    .then((response) => {
      setWeather(response.data);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
      alert("Failed to fetch weather data");
      setWeather(null); // Clear previous data if any
    })
    .finally(() => {
      setLoading(false); // Stop loading
    });
};


    const handleSearch=()=>{
        getApiData();
        // return(
        //     <div style={{display:"flex", margin:"20px"}}>
        // <WeatherCard />
        // </div>
        
        // )
    }

      return(
        <div>
        <input 
        style={{margin:"10px", alignItems:"center", justifyContent:"center", marginLeft:"500px",
            marginTop:"250px"
        }}
        placeholder="Enter city name"
        type="text"
        value={city}
        onChange={(e)=> setCity(e.target.value)}
         />   
        <button onClick={handleSearch}>Search</button>
        
        
        
      {loading && (
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <p>Loading data…</p>
        </div>
      )}


        {!loading && weather && (
                <div className="weather-cards" style={{ display: "flex", margin: "20px" }}>
                <WeatherCard weather={weather} />
                </div>
            )}

        </div>
        
    );
}

export default Weather;