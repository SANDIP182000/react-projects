import { useEffect, useState } from "react";
import { useCallLocation } from "../contexts/locationContext";

const currentVariables = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "precipitation",
  "rain",
  "showers",
  "snowfall",
  "weather_code",
  "cloud_cover",
  "pressure_msl",
  "surface_pressure",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
  "uv_index",
];

const hourlyVariables = [
  "temperature_2m",
  "relative_humidity_2m",
  "dew_point_2m",
  "apparent_temperature",
  "precipitation_probability",
  "precipitation",
  "rain",
  "showers",
  "snowfall",
  "snow_depth",
  "weather_code",
  "cloud_cover",
  "cloud_cover_low",
  "cloud_cover_mid",
  "cloud_cover_high",
  "pressure_msl",
  "surface_pressure",
  "visibility",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
  "uv_index",
  "is_day",
  "sunshine_duration",
  "cape",
];

const dailyVariables = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "apparent_temperature_max",
  "apparent_temperature_min",
  "sunrise",
  "sunset",
  "daylight_duration",
  "sunshine_duration",
  "uv_index_max",
  "uv_index_clear_sky_max",
  "precipitation_sum",
  "rain_sum",
  "showers_sum",
  "snowfall_sum",
  "precipitation_hours",
  "precipitation_probability_max",
  "wind_speed_10m_max",
  "wind_gusts_10m_max",
  "wind_direction_10m_dominant",
  "shortwave_radiation_sum",
  "et0_fao_evapotranspiration",
];

function useWeather() {
  const { lonLat, currnetWeather, saveCurrnetWeather } = useCallLocation();
  const { lon, lat } = lonLat;

  const cacheMatchesLocation = (cachedWeather, longitude, latitude) =>
    cachedWeather?.cacheLocation &&
    Number(cachedWeather.cacheLocation.lon) === Number(longitude) &&
    Number(cachedWeather.cacheLocation.lat) === Number(latitude);

  const [weather, setWeather] = useState(
    () => cacheMatchesLocation(currnetWeather, lon, lat) ? currnetWeather : null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!Number.isFinite(Number(lon)) || !Number.isFinite(Number(lat))) return;
    if (cacheMatchesLocation(currnetWeather, lon, lat)) return;

    const controller = new AbortController();
    const params = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      current: currentVariables.join(","),
      hourly: hourlyVariables.join(","),
      daily: dailyVariables.join(","),
      timezone: "auto",
      forecast_days: "7",
      wind_speed_unit: "kmh",
      temperature_unit: "celsius",
      precipitation_unit: "mm",
    });

    (async function fetchWeather(){
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Weather request failed (${response.status})`);
        }
        const weatherData = await response.json();
        const cachedWeather = {
          ...weatherData,
          cacheLocation: { lon: Number(lon), lat: Number(lat) },
        };
        setWeather(cachedWeather);
        saveCurrnetWeather(cachedWeather);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })()
    

    return () => controller.abort();
  }, [lon, lat, currnetWeather, saveCurrnetWeather]);

  const activeWeather = cacheMatchesLocation(currnetWeather, lon, lat)
    ? currnetWeather
    : cacheMatchesLocation(weather, lon, lat)
      ? weather
      : null;

  return { weather: activeWeather, loading, error };
}

export default useWeather;
