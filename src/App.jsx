import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Loader from './components/Loader';
import { fetchWeatherData } from './services/weatherService';
import './App.css';

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Weather Dashboard</h1>
          <p>Get current weather information for any city</p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        <main className="main-content">
          {loading && <Loader />}
          
          {error && (
            <div className="error-message">
              <p>{error}</p>
            </div>
          )}
          
          {weatherData && !loading && (
            <WeatherCard weatherData={weatherData} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
