"use client";

import { FaCloudSun, FaCloudRain, FaSun, FaCloud } from "react-icons/fa";

const WeatherForecastPage = () => {
  // Mock weather data for next 5 days
  const forecast = [
    {
      day: "Today",
      date: new Date().toLocaleDateString(),
      temp: "28°C",
      condition: "Sunny",
      icon: <FaSun className="text-yellow-500 text-4xl" />,
    },
    {
      day: "Tomorrow",
      date: new Date(Date.now() + 86400000).toLocaleDateString(),
      temp: "26°C",
      condition: "Partly Cloudy",
      icon: <FaCloud className="text-gray-500 text-4xl" />,
    },
    {
      day: new Date(Date.now() + 2 * 86400000).toLocaleDateString("en-US", { weekday: "long" }),
      date: new Date(Date.now() + 2 * 86400000).toLocaleDateString(),
      temp: "24°C",
      condition: "Rainy",
      icon: <FaCloudRain className="text-blue-500 text-4xl" />,
    },
    {
      day: new Date(Date.now() + 3 * 86400000).toLocaleDateString("en-US", { weekday: "long" }),
      date: new Date(Date.now() + 3 * 86400000).toLocaleDateString(),
      temp: "27°C",
      condition: "Cloudy",
      icon: <FaCloud className="text-gray-500 text-4xl" />,
    },
    {
      day: new Date(Date.now() + 4 * 86400000).toLocaleDateString("en-US", { weekday: "long" }),
      date: new Date(Date.now() + 4 * 86400000).toLocaleDateString(),
      temp: "29°C",
      condition: "Sunny",
      icon: <FaSun className="text-yellow-500 text-4xl" />,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="text-4xl font-bold text-center mb-12">Weather Forecast</h1>
      <p className="text-center text-gray-600 mb-16">
        Stay updated with the latest weather conditions to plan your farming activities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {forecast.map((day, index) => (
          <div key={index} className="glass p-6 rounded-2xl text-center transition-all duration-300 shadow-lg hover:shadow-xl">
            <div className="mb-4">{day.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{day.day}</h3>
            <p className="text-sm text-gray-500 mb-2">{day.date}</p>
            <p className="text-2xl font-bold text-gray-800 mb-2">{day.temp}</p>
            <p className="text-gray-600">{day.condition}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-600">
          Weather data is updated regularly. For more detailed forecasts, consider using local weather services.
        </p>
      </div>
    </div>
  );
};

export default WeatherForecastPage;
