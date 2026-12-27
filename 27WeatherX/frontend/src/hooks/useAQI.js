// https://air-quality-api.open-meteo.com/v1/air-quality?latitude=22.5726&longitude=88.3639&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=auto

import { useEffect, useState } from "react";
import { useCallLocation } from "../contexts/locationContext"

function useAQI() {
  const [data, setdata] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { lonLat } = useCallLocation()
  const { lon, lat } = lonLat;

  useEffect(() => {
    if (!Number.isFinite(Number(lon)) || !Number.isFinite(Number(lat))) return;
    const controller = new AbortController();


    (async function fetchAqi(){

      try {
          const response = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=auto`, {
            signal: controller.signal,
      });
        if (!response.ok) {
          throw new Error(`Weather request failed (${response.status})`);
        }

        setdata( await response.json())

      }
      catch (requestError) {
        if (requestError.name !== "AbortError") setError(requestError);
      } 
      finally {
        if (!controller.signal.aborted) setLoading(false);
      }

    })()

    return () => controller.abort();
  }, [lon, lat]);

  return { data, loading, error };
} 

export default useAQI;