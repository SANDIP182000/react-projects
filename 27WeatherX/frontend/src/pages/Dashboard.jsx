import WeatherMap from "../components/WeatherMap.jsx";
import useWeather from "../hooks/useWeather.js";
import Clock from "../components/Clock.jsx";
import { useCallLocation } from "../contexts/locationContext.js";
import React from "react";
import useAQI from "../hooks/useAQI.js";

function Dashboard() {
  let dataFromApi;
  let aqiData;
  const { lonLat, currnetWeather, saveCurrnetWeather, currnetAQI, saveCurrnetAQI  } = useCallLocation();
  const { locationName, state, country, pin } = lonLat;

  // console.log(currnetWeather);
  // console.log(currnetAQI);
  

  // if (currnetWeather || (lonLat.lon == currnetWeather.longitude && lonLat.lat == currnetWeather.latitude)) {
  //   dataFromApi = currnetWeather;
  //   aqiData = currnetAQI;
  // }
  // else{
    
    dataFromApi = useWeather();
    aqiData = useAQI();

  //   saveCurrnetWeather(()=>dataFromApi.weather)
  //   saveCurrnetAQI(()=>aqiData)
  // }
  
  const data = dataFromApi.weather


  
  if (!data || !aqiData) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="text-5xl animate-pulse mb-4">🌤️</div>
          <p className="text-slate-400">Loading weather data...</p>
        </div>
      </div>
    );
  }



  const moreAqiData = aqiData.data;
  

  const pm2_5 = moreAqiData.current["pm2_5"];
  const pm10 = moreAqiData.current["pm10"];
  const carbon_monoxide = moreAqiData.current["carbon_monoxide"];
  const nitrogen_dioxide = moreAqiData.current["nitrogen_dioxide"];
  const sulphur_dioxide = moreAqiData.current["sulphur_dioxide"];

  const pm2_5Unit = moreAqiData.current_units["pm2_5"];
  const pm10Unit = moreAqiData.current_units["pm10"];
  const carbon_monoxideUnit = moreAqiData.current_units["carbon_monoxide"];
  const nitrogen_dioxideUnit = moreAqiData.current_units["nitrogen_dioxide"];
  const sulphur_dioxideUnit = moreAqiData.current_units["sulphur_dioxide"];
  
  
  
  const { current, current_units, daily, hourly } = data;
  
  const aqi = aqiData.data.current.us_aqi;
  const feelTemp = current.apparent_temperature;
  const windDriectionDegree = current.wind_direction_10m;

  const airQualityEmoji =
    (aqi <= 50) ? "😁" :
    (aqi <= 100) ? "😐" :
    (aqi <= 150) ? "😷" : 
    (aqi <= 200) ? "😫" : 
    (aqi <= 300) ? "😵" : 
    (aqi <= 500) ? "😵‍💫" : "☠️"

  const feelTempEmoji =
    (feelTemp <= 0) ? "🥶" :
    (feelTemp <= 10) ? "😖" :
    (feelTemp <= 18) ? "😐" : 
    (feelTemp <= 25) ? "😊" : 
    (feelTemp <= 30) ? "😅" : 
    (feelTemp <= 35) ? "🥵" : 
    (feelTemp <= 40) ? "🥵" : "	🫠"

  const windDriName = 
    (windDriectionDegree <= 45) ? "(N)" :
    (windDriectionDegree <= 90) ? "(NE)" :
    (windDriectionDegree <= 135) ? "(E)" :
    (windDriectionDegree <= 180) ? "(SE)" :
    (windDriectionDegree <= 225) ? "(S)" :
    (windDriectionDegree <= 270) ? "(SW)" :
    (windDriectionDegree <= 315) ? "(W)" : "(NW)"

  

  const weatherInfo = (code) => {
    const weather = {
      0: ["Clear Sky", "☀️"],
      1: ["Mainly Clear", "🌤️"],
      2: ["Partly Cloudy", "⛅"],
      3: ["Overcast", "☁️"],
      45: ["Fog", "🌫️"],
      48: ["Rime Fog", "🌫️"],
      51: ["Light Drizzle", "🌦️"],
      53: ["Moderate Drizzle", "🌦️"],
      55: ["Dense Drizzle", "🌧️"],
      61: ["Slight Rain", "🌦️"],
      63: ["Moderate Rain", "🌧️"],
      65: ["Heavy Rain", "🌧️"],
      71: ["Slight Snow", "🌨️"],
      73: ["Moderate Snow", "❄️"],
      75: ["Heavy Snow", "❄️"],
      80: ["Rain Showers", "🌦️"],
      81: ["Moderate Showers", "🌧️"],
      82: ["Violent Showers", "⛈️"],
      95: ["Thunderstorm", "⛈️"],
      96: ["Thunderstorm with Hail", "⛈️"],
      99: ["Heavy Thunderstorm", "⛈️"],
    };

    return weather[code] || ["Unknown", "🌡️"];
  };

  const isDay = current.is_day === 1 ? "🌞" : "🌛";

  const formatTime = (time) => {
    if (!time) return "--";
    return new Date(time).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDay = (date, index) => {
    if (index === 0) return "Today";

    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
    });
  };

  const weather = weatherInfo(current.weather_code);

  // Find the current hour in the hourly forecast
  const currentHourIndex = hourly.time.findIndex(
    (time) => time.slice(0, 13) === current.time.slice(0, 13)
  );

  const startIndex = currentHourIndex >= 0 ? currentHourIndex : 0;
  const next24Hours = hourly.time.slice(startIndex, startIndex + 24).map((time, index) => {
    const i = startIndex + index;

    return {
      time,
      temperature: hourly.temperature_2m[i],
      code: hourly.weather_code[i],
      precipitation: hourly.precipitation_probability[i],
    };
  });

  const metrics = [
    {
      title: "Humidity",
      value: current.relative_humidity_2m,
      unit: "%",
      icon: "💧",
    },
    {
      title: "Wind Speed",
      value: current.wind_speed_10m,
      unit: ` ${current_units.wind_speed_10m}`,
      icon: "💨",
    },
    {
      title: "Feels Like",
      value: current.apparent_temperature,
      unit: ` ${current_units.apparent_temperature}`,
      icon: "🌡️",
    },
    {
      title: "Pressure",
      value: current.pressure_msl,
      unit: ` ${current_units.pressure_msl}`,
      icon: "📊",
    },
    {
      title: "Cloud Cover",
      value: current.cloud_cover,
      unit: "%",
      icon: "☁️",
    },
    {
      title: "snowfall",
      value: current.snowfall,
      unit: ` ${current_units.snowfall}`,
      icon: "❄️",
    },
    {
      title: "Wind Gusts",
      value: current.wind_gusts_10m,
      unit: ` ${current_units.wind_gusts_10m}`,
      icon: "🌬️",
    },
    {
      title: "PM2.5",
      value: pm2_5,
      unit: ` ${pm2_5Unit}`,
      icon: "🌫️",
    },
    {
      title: "PM10",
      value: pm10,
      unit: ` ${pm10Unit}`,
      icon: "💨",
    },
    {
      title: "Carbon Monoxide",
      value: carbon_monoxide,
      unit: ` ${carbon_monoxideUnit}`,
      icon: "(CO)",
    },
    {
      title: "Nitrogen Dioxide",
      value: nitrogen_dioxide,
      unit: ` ${nitrogen_dioxideUnit}`,
      icon: "(NO₂)",
    },
    {
      title: "Sulphur Dioxide",
      value: sulphur_dioxide,
      unit: ` ${sulphur_dioxideUnit}`,
      icon: "(SO₂)",
    },
  ];

  return (
    <main className="min-h-screen bg-[#080f20] text-white p-4 md:p-8 pb-24 lg:pb-8">

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <p className="text-blue-400 text-sm font-medium tracking-widest uppercase">
            Weather Dashboard
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mt-1">
            Weather Overview
          </h1>
          <Clock/>
          <p className="text-slate-400 text-sm mt-2">
            Your local weather, forecasts and conditions in { }
            {locationName? locationName : false}, {" "}
            {state? state : false},{" "}
            {country? country : false},{" "}  
            {pin? pin : false}.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-3">
          <p className="text-xs text-slate-400">Last updated</p>
          <p className="font-medium text-sm mt-1">
            {formatTime(current.time)}
          </p>
        </div>
      </header>

      {/* Main Grid */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Current Weather */}
        <div className=" xl:col-span-2 bg-linear-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-3xl p-6 md:p-8 relative overflow-hidden">
          <div className="absolute -right-16 -top-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <p className="text-blue-100 text-sm">Current Weather</p>

            <div className="text-3xl md:text-5xl font-bold tracking-tight">It is {isDay}</div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-6">
              <div>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                  {Math.round(current.temperature_2m)}
                  <span className="text-5xl">
                    {current_units.temperature_2m}
                  </span>
                </h2>

                <p className="text-xl mt-3 text-blue-100">
                  {weather[0]}
                </p>

                <p className="text-sm text-blue-200 mt-2">
                  Feels like {current.apparent_temperature}
                  {current_units.apparent_temperature} {"  "} <span className="text-2xl">{feelTempEmoji}</span>
                </p>
              </div>

              <div className="text-8xl md:text-9xl mt-6 sm:mt-0 drop-shadow-lg">
                {weather[1]}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-10 border-t border-white/20 pt-6">
              <div>
                <p className="text-blue-200 text-xs">Humidity</p>
                <p className="text-xl font-semibold mt-1">
                  {current.relative_humidity_2m}%
                </p>
              </div>

              <div>
                <p className="text-blue-200 text-xs">AQI</p>
                <p className="text-xl font-semibold mt-1">
                  {aqi}{aqiData.data.current["USAQI"]} {"  "} <span className="text-2xl">{airQualityEmoji}</span>
                </p>
              </div>

              <div>
                <p className="text-blue-200 text-xs">Wind Speed</p>
                <p className="text-xl font-semibold mt-1">
                  {current.wind_speed_10m} {current_units.wind_speed_10m}
                </p>
              </div>

              <div>
                <p className="text-blue-200 text-xs">Wind Direction</p>
                <p className="text-xl font-semibold mt-1">
                  {windDriectionDegree}° {" "} <span className="text-2xl">{windDriName}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sunrise / Sunset */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <h3 className="text-lg font-semibold">Sunrise & Sunset</h3>
          <p className="text-sm text-slate-400 mt-1">Today's sun schedule</p>

          <div className="mt-8 space-y-7">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-400/10 flex items-center justify-center text-2xl">
                🌅
              </div>
              <div>
                <p className="text-xs text-slate-400">Sunrise</p>
                <p className="text-xl font-semibold">
                  {formatTime(daily.sunrise[0])}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-400/10 flex items-center justify-center text-2xl">
                🌇
              </div>
              <div>
                <p className="text-xs text-slate-400">Sunset</p>
                <p className="text-xl font-semibold">
                  {formatTime(daily.sunset[0])}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-slate-800 rounded-2xl p-4">
            <p className="text-xs text-slate-400">UV Index</p>
            <p className="text-3xl font-bold mt-1">
              {daily.uv_index_max[0]}
            </p>
          </div>
        </div>
      </section>

      {/* Weather Metrics */}
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Weather Details</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {metrics.map((item) => (
            <div
              key={item.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 transition"
            >
              <div className="flex justify-between items-center">
                <p className="text-xx text-slate-400">{item.title}</p>
                <span className="text-2xl">{item.icon}</span>
              </div>

              <p className="text-2xl font-bold mt-4">
                {item.value}
                <span className="text-sm text-slate-400">{item.unit}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hourly Forecast */}
      <section className="mt-8 bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold">Hourly Forecast</h2>
            <p className="text-sm text-slate-400 mt-1">
              Weather for the next 24 hours
            </p>
          </div>
          <span className="text-2xl">🕒</span>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-3">
          {next24Hours.map((item, index) => {
            const info = weatherInfo(item.code);

            return (
              <div
                key={item.time}
                className="min-w-25 bg-slate-800/70 rounded-2xl p-4 text-center hover:bg-slate-800 transition"
              >
                <p className="text-xs text-slate-400">
                  {index === 0 ? "Now" : formatTime(item.time)}
                </p>

                <p className="text-3xl my-4">{info[1]}</p>

                <p className="text-xl font-bold">
                  {Math.round(item.temperature)}°
                </p>

                <p className="text-xs text-blue-400 mt-3">
                  💧 {item.precipitation ?? 0}%
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7 Day Forecast */}
      <section className="mt-8 bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <h2 className="text-xl font-bold">7-Day Forecast</h2>
        <p className="text-sm text-slate-400 mt-1 mb-6">
          Weather outlook for the upcoming days
        </p>

        <div className="space-y-3">
          {daily.time.map((date, index) => {
            const info = weatherInfo(daily.weather_code[index]);

            return (
              <div
                key={date}
                className="grid grid-cols-[1fr_auto_1fr] sm:grid-cols-[1fr_1fr_1fr_1fr] items-center gap-4 bg-slate-800/50 rounded-xl p-4"
              >
                <p className="font-medium text-sm">
                  {formatDay(date, index)}
                </p>

                <div className="flex items-center gap-2">
                  <span className="text-2xl">{info[1]}</span>
                  <span className="text-xs text-slate-400 hidden sm:block">
                    {info[0]}
                  </span>
                </div>

                <p className="text-sm text-slate-400 text-right sm:text-center">
                  💧 {daily.precipitation_probability_max[index] ?? 0}%
                </p>

                <p className="font-semibold text-right">
                  {Math.round(daily.temperature_2m_max[index])}°
                  <span className="text-slate-500 mx-2">
                    {Math.round(daily.temperature_2m_min[index])}°
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Location Map */}
      <section className="mt-8 bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl font-bold">Location Map</h2>
            <p className="text-sm text-slate-400 mt-1">
              Explore your current weather location
            </p>
          </div>
          <span className="text-sm text-blue-400">📍 Live Location</span>
        </div>

        <div className="h-87.5 md:h-112.5 rounded-2xl overflow-hidden border border-slate-700">
          <WeatherMap />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-xs text-slate-500 mt-10 pb-4">
        Weather data powered by Open-Meteo
      </footer>
    </main>
  );
}

export default React.memo(Dashboard);