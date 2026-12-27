import React from "react";
import { Search as SearchIcon, Globe2 } from "lucide-react";
import SavedLocation from "../components/SavedLocation.jsx";
import SearchInput from "../components/SearchInput.jsx";

function Search() {
  return (
    <main className="min-h-screen bg-[#080f20] text-white px-4 py-10 md:py-16 pb-24 lg:pb-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 text-blue-400 text-sm mb-6">
            <Globe2 size={16} />
            <span>Explore weather worldwide</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Find Your{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-300">
              Location
            </span>
          </h1>

          <p className="text-slate-400 mt-5 max-w-lg mx-auto leading-relaxed">
            Search for any city, town or location to discover its current
            weather conditions and forecast.
          </p>
        </div>

        {/* Search */}
        <SearchInput />

        {/* Saved Locations */}
        <section className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <SearchIcon size={20} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                Saved Locations
              </h2>
              <p className="text-sm text-slate-500">
                Quickly access your favourite places
              </p>
            </div>
          </div>

          <SavedLocation />
        </section>

        {/* Footer */}
        <div className="text-center mt-16 text-xs text-slate-600">
          Weather data powered by Open-Meteo
        </div>

      </div>
    </main>
  );
}

export default React.memo(Search);