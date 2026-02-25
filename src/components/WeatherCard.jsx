import React from 'react';

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const {
    name,
    main: { temp, humidity, pressure },
    weather: [weather],
    wind: { speed },
    dt
  } = weatherData;

  const currentDate = new Date(dt * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const weatherIcon = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2 className="city-name">{name}</h2>
        <p className="current-date">{currentDate}</p>
      </div>
      
      <div className="weather-main">
        <div className="temperature-section">
          <img 
            src={weatherIcon} 
            alt={weather.description} 
            className="weather-icon"
          />
          <div className="temperature">
            <span className="temp-value">{Math.round(temp)}</span>
            <span className="temp-unit">°C</span>
          </div>
        </div>
        <p className="weather-description">
          {weather.description.charAt(0).toUpperCase() + weather.description.slice(1)}
        </p>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{speed} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
