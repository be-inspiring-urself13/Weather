// App.jsx
import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;

    const apiKey = "e0b68ee3562a1fd30521d3af10ac18ce"; // 🔑 replace with your OpenWeather key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();
    if (data.cod === 200) {
      setWeather(data);
    } else {
      setWeather(null);
      alert("City not found!");
    }
  };

  // 📅 Get current date
  const today = new Date();
  const options = { weekday: "short", day: "numeric", month: "short" };
  const dateString = today.toLocaleDateString("en-US", options);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white font-sans" style={{backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/002/568/403/non_2x/mountain-night-sky-landscape-vector.jpg')"}}>
      <h1 className="text-3xl font-bold mb-6">🌤 Weather App</h1>

      <div className="flex mb-8">
        <input
          type="text"
          placeholder="Enter city..."
          className="p-2 rounded-md w-60 text-black"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          onClick={fetchWeather}
          className="bg-blue-600  px-4 border-blue-700 rounded-r-lg hover:bg-blue-700"
        >
          🔍
        </button>
      </div>

      {weather && (
        <div className="bg-white/10 p-6 rounded-2xl w-80 text-center ">
          <h2 className="text-xl font-semibold">{weather.name}</h2>
          <p className="text-sm">{dateString}</p>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
            className="mx-auto my-2"
          />
          <h1 className="text-5xl font-bold">{Math.round(weather.main.temp)}°C</h1>
          <p className="capitalize">{weather.weather[0].description}</p>

          <div className="flex justify-between mt-4 text-sm">
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind: {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;