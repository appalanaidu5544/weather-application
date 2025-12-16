import { useEffect, useState } from "react";
import Search from "../search";

export default function Weather() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  async function fetchWeatherData(param) {
    if (!param || !param.trim()) return;

    setLoading(true);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=ed9a7e2408ac4466fe139c42d65856eb`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        alert(data.message);
        setLoading(false);
        return;
      }

      setWeatherData(data);
      setLoading(false);
    } catch (e) {
      setLoading(false);
      alert("Something went wrong");
    }
  }

  async function handleSearch() {
    if (!search.trim()) {
      alert("Please Enter a City Name");
      return;
    }
    fetchWeatherData(search);
  }

  function getCurrentDate() {
    const date = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    };
    return date.toLocaleDateString(undefined, options);
  }

  useEffect(() => {
    fetchWeatherData("Hyderabad");
  }, []);

  return (
    <>
      <div>
        <h1 className="title">Weather App</h1>
      </div>
      <div>
        <Search
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          weatherData && (
            <div>
              <div className="city-name">
                <h2>
                  {weatherData?.name},{" "}
                  <span>{weatherData?.sys?.country}</span>
                </h2>
              </div>

              <div className="date">
                <span>{getCurrentDate()}</span>
              </div>

              <div className="tempa">
                {weatherData?.main?.temp}°C
              </div>

              <p className="description">
                {weatherData?.weather?.[0]?.description}
              </p>

              <div className="weather-info">
                <div className="column">
                  <div>
                    <p className="wind">
                      {weatherData?.wind?.speed}%
                    </p>
                    <p>Wind Speed</p>
                  </div>
                </div>

                <div className="column">
                  <div>
                    <p className="humidity">
                      {weatherData?.main?.humidity}%
                    </p>
                    <p>Humidity</p>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </>
  );
}
