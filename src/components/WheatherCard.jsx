import React from "react";

const WeatherCard = ({ data }) => {
  const { temp, humidity, wind_speed, weather } = data;

  // Get weather icon based on description
  const getWeatherIcon = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('clear')) return '☀️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('thunder')) return '⛈️';
    if (desc.includes('mist') || desc.includes('haze')) return '🌫️';
    return '🌤️';
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md mx-auto mb-8 text-center transform transition-all duration-500 hover:scale-105 hover:shadow-3xl border border-white/20">
      {/* Weather Icon */}
      <div className="text-6xl mb-4 animate-bounce-slow">
        {getWeatherIcon(weather[0].description)}
      </div>
      
      {/* Weather Description */}
      <h2 className="text-2xl font-bold mb-4 capitalize text-gray-800 animate-fade-in">
        {weather[0].description}
      </h2>
      
      {/* Temperature */}
      <div className="mb-6">
        <p className="text-6xl font-bold text-blue-600 mb-2 animate-scale-in">
          {Math.round(temp)}°
        </p>
        <p className="text-gray-600 font-medium">Celsius</p>
      </div>
      
      {/* Weather Details */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-blue-50 rounded-xl p-4 transform transition-all duration-300 hover:bg-blue-100 hover:scale-105">
          <div className="text-2xl mb-2">💧</div>
          <p className="text-blue-800 font-semibold">{humidity}%</p>
          <p className="text-blue-600 text-sm">Humidity</p>
        </div>
        
        <div className="bg-green-50 rounded-xl p-4 transform transition-all duration-300 hover:bg-green-100 hover:scale-105">
          <div className="text-2xl mb-2">💨</div>
          <p className="text-green-800 font-semibold">{wind_speed} m/s</p>
          <p className="text-green-600 text-sm">Wind Speed</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
