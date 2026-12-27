import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCallLocation } from "../contexts/locationContext.js";
import useGeolocation from "../hooks/useGeolocation.js";

function SearchInput() {
  const [input, setInput] = useState("");
  const searchRef = useRef(null);

  const navigate = useNavigate();
  const { location, setLonLat, setLocation, savePreLocation } = useCallLocation();

  const locationArr = useGeolocation(input);
  const results = Array.isArray(locationArr) ? locationArr : [];

  const isLoading = input.trim().length > 0 && locationArr == null;

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const handleSearch = (e) => {
    setInput(e.target.value);
  };

  const selectLocation = (location1) => {
    if (!location1) return;


    const isExist =
     location.some((item) =>
       (location1.lon == item.lon && location1.lat == item.lat)
    );

    if (location.length >= 5) {
      setLocation(pre=> {
        pre.shift();
        return pre
      })
    }

    if (!isExist) {
      savePreLocation(
        location1.lon,
        location1.lat,
        input,
        location1["address"].state,
        location1["address"].country,
        location1["address"].postcode
      )
    }

    // console.log(location);
    

    setLonLat(
      location1.lon,
      location1.lat,
      input,
      location1["address"].state,
      location1["address"].country,
      location1["address"].postcode
    );
    navigate("/");
  };

  const getLocationName = (item) => {
    const address = item.address ?? {};

    return (
      address.city ||
      address.town ||
      address.village ||
      address.municipality ||
      item.name ||
      "Unknown Location"
    );
  };

  const getLocationDetails = (item) => {
    const address = item.address ?? {};

    return [
      address.suburb,
      address.state,
      address.country,
      address.postcode,
    ]
      .filter(Boolean)
      .join(", ");
  };

  return (
    <div className="max-w-2xl mx-auto">

      {/* Search Box */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-500" />

        <div className="relative flex items-center bg-slate-900 border border-slate-700 group-focus-within:border-blue-500 rounded-2xl px-5 py-2 transition">
          <svg
            className="w-6 h-6 text-slate-400 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="2" />
            <path
              d="m16 16 4 4"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <input
            ref={searchRef}
            value={input}
            onChange={handleSearch}
            type="text"
            placeholder="Search city, town or location..."
            className="w-full bg-transparent outline-none px-4 py-4 text-white placeholder:text-slate-500 text-sm md:text-base"
          />

          {input && (
            <button
              onClick={() => setInput("")}
              className="text-slate-400 hover:text-white text-xl px-2 transition"
              aria-label="Clear search"
              type="button"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Search Suggestions */}
      <div className="mt-4">

        {/* Loading */}
        {isLoading && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
            <div className="text-3xl animate-pulse mb-3">🌤️</div>
            <p className="text-slate-400 text-sm">
              Searching locations...
            </p>
          </div>
        )}

        {/* Empty Search */}
        {!input.trim() && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-lg font-semibold text-slate-300">
              Where do you want to go?
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Start typing to find your location.
            </p>
          </div>
        )}

        {/* No Results */}
        {input.trim() && !isLoading && results.length === 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-lg font-semibold">
              No locations found
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Try another city or check your spelling.
            </p>
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3 px-1">
              <p className="text-sm text-slate-400">
                Search Results
              </p>

              <p className="text-xs text-slate-500">
                {results.length} locations found
              </p>
            </div>

            <div className="space-y-3">
              {results.map((item, index) => (
                <button
                  key={`${item.lat}-${item.lon}`}
                  onClick={() => selectLocation(item)}
                  type="button"
                  className="w-full flex items-center gap-4 text-left bg-slate-900 border border-slate-800 rounded-2xl p-4 hover:bg-slate-800 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  {/* Location Icon */}
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-500/10 flex items-center justify-center text-2xl group-hover:bg-blue-500/20 transition">
                    📍
                  </div>

                  {/* Location Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white group-hover:text-blue-400 transition truncate">
                      {getLocationName(item)}
                    </h3>

                    <p className="text-sm text-slate-400 mt-1 truncate">
                      {getLocationDetails(item) || item.display_name || "Location details unavailable"}
                    </p>

                    <p className="text-xs text-slate-600 mt-2">
                      {Number(item.lat).toFixed(4)},{" "}
                      {Number(item.lon).toFixed(4)}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition">
                    →
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default React.memo(SearchInput);