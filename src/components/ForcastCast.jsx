import React from "react";

const ForecastCard = ({ data }) => {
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

  // Get day name from date
  const getDayName = (timestamp) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const date = new Date(timestamp * 1000);
    return days[date.getDay()];
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h3 className="text-2xl font-bold text-white text-center mb-6 animate-fade-in">
        🗓️ 5-Day Forecast
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {data.map((day, index) => (
          <div 
            key={index} 
            className={`bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 text-center transform transition-all duration-500 hover:scale-105 hover:shadow-2xl border border-white/20 animate-slide-in-up`}
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            {/* Day Name */}
            <h4 className="font-bold text-lg mb-2 text-gray-800">
              {index === 0 ? 'Today' : getDayName(day.dt)}
            </h4>
            
            {/* Date */}
            <p className="text-sm text-gray-600 mb-3">
              {new Date(day.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </p>
            
            {/* Weather Icon */}
            <div className="text-4xl mb-3 animate-float" style={{ animationDelay: `${index * 200}ms` }}>
              {getWeatherIcon(day.weather[0].description)}
            </div>
            
            {/* Weather Description */}
            <p className="capitalize mb-3 text-gray-700 font-medium text-sm">
              {day.weather[0].description}
            </p>
            
            {/* Main Temperature */}
            <p className="text-3xl font-bold text-blue-600 mb-3">
              {Math.round(day.temp.day)}°
            </p>
            
            {/* Min/Max Temperature */}
            <div className="flex justify-between text-sm">
              <div className="bg-blue-100 rounded-lg px-2 py-1">
                <span className="text-blue-800 font-semibold">
                  ❄️ {Math.round(day.temp.min)}°
                </span>
              </div>
              <div className="bg-red-100 rounded-lg px-2 py-1">
                <span className="text-red-800 font-semibold">
                  🔥 {Math.round(day.temp.max)}°
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastCard;
