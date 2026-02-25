const API_KEY = import.meta.env.VITE_INDIAN_API_KEY || 'sk-live-fFrw46koAEs8v4Weo4TuXgQP22u5WssosskySgDE';
const BASE_URL = 'https://weather.indianapi.in';

export const fetchWeatherData = async (city) => {
  try {
    
    const indianResponse = await fetch(
      `${BASE_URL}/india/weather?city=${encodeURIComponent(city)}`,
      {
        headers: {
          'x-api-key': API_KEY
        }
      }
    );
    
    if (indianResponse.ok) {
      const indianData = await indianResponse.json();
      
      return transformIndianData(indianData);
    }
    
    
    const globalResponse = await fetch(
      `${BASE_URL}/global/current?location=${encodeURIComponent(city)}`,
      {
        headers: {
          'x-api-key': API_KEY
        }
      }
    );
    
    if (!globalResponse.ok) {
      if (globalResponse.status === 404) {
        throw new Error('City not found');
      }
      throw new Error('Failed to fetch weather data');
    }
    
    const globalData = await globalResponse.json();
   
    return transformGlobalData(globalData, city);
    
  } catch (error) {
    throw error;
  }
};

const transformIndianData = (data) => {
  const current = data.weather?.current;
  const today = data.weather?.forecast?.[0];
  
  return {
    name: data.city || 'Unknown City',
    main: {
      temp: current?.temperature?.max?.value || 25,
      humidity: current?.humidity?.evening || 50,
      pressure: 1013 
    },
    weather: [{
      description: today?.description || 'Clear sky',
      icon: '01d' 
    }],
    wind: {
      speed: 3.5 
    },
    dt: Date.now() / 1000
  };
};

const transformGlobalData = (data, cityName) => {
  return {
    name: cityName,
    main: {
      temp: data.temperature || 25,
      humidity: data.humidity || 50,
      pressure: 1013 
    },
    weather: [{
      description: data.condition || 'Clear sky',
      icon: '01d' 
    }],
    wind: {
      speed: data.wind_speed || 3.5
    },
    dt: Date.now() / 1000
  };
};
