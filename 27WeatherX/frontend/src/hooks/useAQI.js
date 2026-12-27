// https://air-quality-api.open-meteo.com/v1/air-quality?latitude=22.5726&longitude=88.3639&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=auto

import { useEffect, useState } from "react";
import { useCallLocation } from "../contexts/locationContext"

function useAQI() {
  const { lonLat, currnetAQI, saveCurrnetAQI } = useCallLocation()
  const { lon, lat } = lonLat;

  const cacheMatchesLocation = (cachedAQI, longitude, latitude) =>
    cachedAQI?.cacheLocation &&
    Number(cachedAQI.cacheLocation.lon) === Number(longitude) &&
    Number(cachedAQI.cacheLocation.lat) === Number(latitude);

  const [data, setdata] = useState(
    () => cacheMatchesLocation(currnetAQI, lon, lat) ? currnetAQI : undefined
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!Number.isFinite(Number(lon)) || !Number.isFinite(Number(lat))) return;
    if (cacheMatchesLocation(currnetAQI, lon, lat)) return;
    const controller = new AbortController();


    (async function fetchAqi(){

      try {
          const response = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=auto`, {
            signal: controller.signal,
      });
        if (!response.ok) {
          throw new Error(`Weather request failed (${response.status})`);
        }

        const aqiData = await response.json();
        const cachedAQI = {
          ...aqiData,
          cacheLocation: { lon: Number(lon), lat: Number(lat) },
        };
        setdata(cachedAQI);
        saveCurrnetAQI(cachedAQI);

      }
      catch (requestError) {
        if (requestError.name !== "AbortError") setError(requestError);
      } 
      finally {
        if (!controller.signal.aborted) setLoading(false);
      }

    })()

    return () => controller.abort();
  }, [lon, lat, currnetAQI, saveCurrnetAQI]);

  const activeData = cacheMatchesLocation(currnetAQI, lon, lat)
    ? currnetAQI
    : cacheMatchesLocation(data, lon, lat)
      ? data
      : undefined;

  return { data: activeData, loading, error };
} 

export default useAQI;