import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import MainWeather from "./components/MainWeather";
import WeatherStats from "./components/WeatherStats";

const App = () => {
  const [weather, setWeather] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`,
      );
      const data = await res.json();
      if (data.cod !== 200) throw new Error(data.message);
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("cairo");
  }, []);
  
  return (
    <section>
      <SearchBar
        search={search}
        setSearch={setSearch}
        fetchWeather={fetchWeather}
      />
      {loading && <p className="text-center animate-pulse">loading...</p>}
      {error && <p className="text-center animate-pulse">{error}</p>}
      {weather && !loading && (
        <>
          <MainWeather data={weather} />
          <WeatherStats data={weather} />
        </>
      )}
    </section>
  );
};

export default App;
