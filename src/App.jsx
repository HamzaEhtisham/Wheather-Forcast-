import React, { useEffect, useState } from "react";
import WeatherCard from "./components/WheatherCard";
import ForecastCard from "./components/ForcastCast";

const API_KEY = "732c48cc81645968345fb5a52e436e7c"; // Replace with your OpenWeatherMap API key

const App = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [locationError, setLocationError] = useState("");
  const [loading, setLoading] = useState(true);

  // Manual test function for debugging
  const testAPI = () => {
    console.log('Testing API with fixed coordinates (Delhi)');
    fetchWeather(28.6139, 77.2090); // Delhi coordinates
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Location found:', position.coords.latitude, position.coords.longitude);
        fetchWeather(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        console.error('Location error:', error);
        setLocationError("Location access denied. Please allow location access and refresh.");
        setLoading(false);
      }
    );
  }, []);

  const fetchWeather = async (lat, lon) => {
    try {
      console.log('Fetching weather for:', lat, lon);
      
      // Fetch current weather
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      
      console.log('Current weather response status:', currentRes.status);
      
      if (!currentRes.ok) {
        const errorText = await currentRes.text();
        console.error('API Error Response:', errorText);
        throw new Error(`Weather API error: ${currentRes.status} - ${errorText}`);
      }
      
      const currentData = await currentRes.json();
      console.log('Current weather data:', currentData);
      
      // Transform current weather data to match expected format
      const transformedWeather = {
        temp: currentData.main.temp,
        humidity: currentData.main.humidity,
        wind_speed: currentData.wind.speed,
        weather: currentData.weather
      };
      
      setWeather(transformedWeather);
      console.log('Weather data set successfully');
      
      // Fetch 5-day forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      
      if (forecastRes.ok) {
        const forecastData = await forecastRes.json();
        console.log('Forecast data:', forecastData);
        
        // Process forecast data - get one entry per day at noon
        const dailyForecasts = [];
        const processedDates = new Set();
        
        forecastData.list.forEach(item => {
          const date = new Date(item.dt * 1000).toDateString();
          const hour = new Date(item.dt * 1000).getHours();
          
          // Take the forecast closest to noon for each day
          if (!processedDates.has(date) && (hour >= 11 && hour <= 13)) {
            processedDates.add(date);
            dailyForecasts.push({
              dt: item.dt,
              weather: item.weather,
              temp: {
                day: item.main.temp,
                min: item.main.temp_min,
                max: item.main.temp_max
              }
            });
          }
        });
        
        setForecast(dailyForecasts.slice(0, 5));
        console.log('Forecast data processed:', dailyForecasts.length, 'items');
      } else {
        console.warn('Forecast API failed with status:', forecastRes.status);
      }
      
      setLoading(false);
      
    } catch (error) {
      console.error('Error fetching weather data:', error);
      setLocationError(`Failed to fetch weather data: ${error.message}`);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-blue-300 to-indigo-500 flex flex-col items-center p-6 relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full animate-float animation-delay-0"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white rounded-full animate-float animation-delay-2000"></div>
        <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-white rounded-full animate-float animation-delay-4000"></div>
        <div className="absolute bottom-20 right-1/3 w-14 h-14 bg-white rounded-full animate-float animation-delay-1000"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        <h1 className="text-4xl font-bold mb-8 text-center text-white drop-shadow-lg animate-fade-in-down">
          🌤️ Weather Forecast App
        </h1>

        {loading && !locationError && (
          <div className="text-center animate-fade-in">
            <div className="relative mx-auto mb-6">
              {/* Enhanced loading spinner */}
              <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
              <div className="w-12 h-12 border-4 border-blue-200/50 border-t-blue-200 rounded-full animate-spin absolute top-2 left-1/2 transform -translate-x-1/2 animation-delay-500"></div>
            </div>
            <p className="text-white text-lg font-medium animate-pulse">Loading weather data...</p>
            <div className="mt-4 flex justify-center space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-bounce animation-delay-0"></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce animation-delay-150"></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce animation-delay-300"></div>
            </div>
          </div>
        )}

        {locationError && (
          <div className="text-center animate-fade-in-up">
            <div className="bg-red-50 border border-red-200 p-6 rounded-xl shadow-lg mb-6 backdrop-blur-sm">
              <div className="text-red-600 text-4xl mb-4 animate-bounce">⚠️</div>
              <p className="text-red-700 font-medium mb-4">{locationError}</p>
              <button 
                onClick={testAPI}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-medium transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-blue-600 hover:to-blue-700 active:scale-95"
              >
                🏛️ Test API with Delhi coordinates
              </button>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {weather && (
            <div className="animate-slide-in-left">
              <WeatherCard data={weather} />
            </div>
          )}
          
          {forecast.length > 0 && (
            <div className="animate-slide-in-right animation-delay-300">
              <ForecastCard data={forecast} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
