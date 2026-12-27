import { useEffect, useState } from "react";

// /**
//  * @typedef {Object} GeolocationResult
//  * @property {string} [town]
//  * @property {string} [state]
//  * @property {string} [country]
//  * @property {string} [postcode]
//  */

// /**
//  * @param {string} location
//  * @returns {GeolocationResult[]}
//  */
function useGeolocation(location) {
  const [result, setResult] = useState({ query: "", locations: [] });

  useEffect(() => {
    const query = location.trim();
    if (!query) {
      return;
    }

    const controller = new AbortController();

    const fetchLocations = async () => {
      try {
        const params = new URLSearchParams({
          q: query,
          format: "jsonv2",
          addressdetails: "1",
          limit: "5",
        });

        const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Location search failed (${response.status})`);
        }

        const data = await response.json();

        setResult({
          query,
          locations: Array.isArray(data) ? data : [],
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error(error);
        setResult({ query, locations: [] });
      }
    };

    fetchLocations();
    return () => controller.abort();
  }, [location]);

  return result.query === location.trim() ? result.locations : [];
}

export default useGeolocation;
