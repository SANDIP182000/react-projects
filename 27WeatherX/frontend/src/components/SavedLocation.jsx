import React from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  ArrowUpRight,
  Globe2,
  BookmarkX,
} from "lucide-react";

import { useCallLocation } from "../contexts/locationContext";

function SavedLocation() {
  const { location, setLonLat } = useCallLocation();
  const navigate = useNavigate();

  const handleLocationClick = (item) => {
    setLonLat(
      item.lon,
      item.lat,
      item.locationName,
      item.state,
      item.country,
      item.pin
    );

    navigate("/");
  };

  if (!location.length) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-14 px-4 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40">
        <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
          <BookmarkX size={26} className="text-slate-500" />
        </div>

        <h3 className="text-lg font-semibold text-slate-200">
          No saved locations yet
        </h3>

        <p className="text-sm text-slate-500 mt-2 max-w-sm">
          Search for a city and save it to access its weather information quickly.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {location.map((item, index) => (
        <button
          key={`${item.lat}-${item.lon}-${index}`}
          onClick={() => handleLocationClick(item)}
          className="group text-left relative overflow-hidden p-5 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800/80 hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1"
        >
          {/* Background decoration */}
          <div className="absolute -right-8 -top-8 w-28 h-28 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all" />

          <div className="relative flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 transition-colors">
              <MapPin size={22} />
            </div>

            <ArrowUpRight
              size={19}
              className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
            />
          </div>

          <div className="relative mt-5">
            <h3 className="text-lg font-semibold text-white truncate">
              {item.locationName || "Unknown Location"}
            </h3>

            <p className="text-sm text-slate-400 mt-1 truncate">
              {[item.state, item.country].filter(Boolean).join(", ") ||
                "Location details unavailable"}
            </p>

          <div className="flex items-center gap-1.5 mt-4 text-xs text-slate-500">
            <Globe2 size={13} />
            <span>{item.pin || "Not Specified"}</span>
          </div>
          </div>
        </button>
      ))}
    </div>
  );
}

export default React.memo(SavedLocation);