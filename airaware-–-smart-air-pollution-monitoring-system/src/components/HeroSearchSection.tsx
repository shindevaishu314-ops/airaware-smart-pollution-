import React, { useState, useRef, useEffect } from "react";
import { Search, MapPin, ArrowRight, Info } from "lucide-react";
import {
  CityAirProfile,
  DEMO_CITIES,
  CATEGORY_META,
} from "../data/airQualityDemoData";

interface HeroSearchSectionProps {
  selectedCity: CityAirProfile;
  onSelectCity: (city: CityAirProfile) => void;
  onSearchCustomCity: (cityName: string) => void;
}

const FEATURED_SAMPLE_IDS = ["zurich", "bengaluru", "mumbai", "new-delhi"];

export const HeroSearchSection: React.FC<HeroSearchSectionProps> = ({
  selectedCity,
  onSelectCity,
  onSearchCustomCity,
}) => {
  const [query, setQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  const categoryMeta = CATEGORY_META[selectedCity.category];

  const matchingCities = query.trim()
    ? DEMO_CITIES.filter(
        (c) =>
          c.city.toLowerCase().includes(query.trim().toLowerCase()) ||
          c.country.toLowerCase().includes(query.trim().toLowerCase())
      )
    : DEMO_CITIES.slice(0, 6);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearchCustomCity(trimmed);
    setIsDropdownOpen(false);
    const dashboardEl = document.getElementById("dashboard");
    dashboardEl?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePickSuggestion = (city: CityAirProfile) => {
    setQuery(city.city);
    onSelectCity(city);
    setIsDropdownOpen(false);
  };

  const featuredCities = FEATURED_SAMPLE_IDS.map((id) =>
    DEMO_CITIES.find((c) => c.id === id)
  ).filter((c): c is CityAirProfile => Boolean(c));

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Branding, Explanation & Interactive City Search */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-700 mb-3">
                <span>AirAware</span>
                <span aria-hidden="true">·</span>
                <span>Smart Air Pollution Monitoring System</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-semibold">DEMO DATA Prototype</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance] max-w-2xl">
                Understand the air you breathe, clearly.
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Explore Air Quality Index (AQI) levels, inspect pollutants like PM2.5, PM10, and CO₂, and ask our Google Gemini-powered AI guide what today’s readings mean for your daily routine.
              </p>
            </div>

            {/* City Search Form */}
            <div ref={searchWrapperRef} className="relative max-w-xl">
              <label
                htmlFor="city-search-input"
                className="block text-sm font-semibold text-slate-800 mb-2"
              >
                Search your city (loads sample demo readings)
              </label>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="city-search-input"
                    type="text"
                    value={query}
                    onFocus={() => setIsDropdownOpen(true)}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setIsDropdownOpen(true);
                    }}
                    placeholder="Enter a city (e.g., Bengaluru, Seattle, Mumbai, Tokyo)..."
                    className="w-full h-11 pl-10 pr-4 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 transition-colors"
                    autoComplete="off"
                  />
                </div>

                <button
                  type="submit"
                  className="h-11 px-5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  <span>Check Air</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              {/* Autocomplete Suggestions Dropdown */}
              {isDropdownOpen && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-lg shadow-lg z-20 overflow-hidden">
                  <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {matchingCities.length > 0
                        ? "Sample Demo Cities"
                        : "Press Check Air to generate a demo profile"}
                    </span>
                    <span className="font-mono">DEMO DATA</span>
                  </div>
                  <ul className="max-h-60 overflow-y-auto divide-y divide-slate-100">
                    {matchingCities.map((city) => {
                      const meta = CATEGORY_META[city.category];
                      return (
                        <li key={city.id}>
                          <button
                            type="button"
                            onClick={() => handlePickSuggestion(city)}
                            className="w-full px-3.5 py-2.5 text-left hover:bg-sky-50/70 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <MapPin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                              <span className="text-sm font-medium text-slate-900 truncate">
                                {city.city}, {city.country}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs shrink-0">
                              <span className="font-mono tabular-nums font-semibold text-slate-800">
                                AQI {city.aqi}
                              </span>
                              <span aria-hidden="true" className="text-slate-300">
                                ·
                              </span>
                              <span className={`font-semibold ${meta.textColor}`}>
                                {city.category}
                              </span>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                    {query.trim() &&
                      !DEMO_CITIES.some(
                        (c) => c.city.toLowerCase() === query.trim().toLowerCase()
                      ) && (
                        <li>
                          <button
                            type="button"
                            onClick={handleSubmit}
                            className="w-full px-3.5 py-2.5 text-left bg-sky-50/50 hover:bg-sky-50 flex items-center justify-between gap-3 text-sm text-sky-800 font-medium cursor-pointer"
                          >
                            <span>Load DEMO profile for “{query.trim()}”</span>
                            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </button>
                        </li>
                      )}
                  </ul>
                </div>
              )}

              {/* Quick Sample Switchers Covering All 4 Categories */}
              <div className="mt-4">
                <div className="text-xs text-slate-500 mb-2">
                  Try sample cities across all 4 air quality categories:
                </div>
                <div className="flex flex-wrap gap-2">
                  {featuredCities.map((city) => {
                    const isActive = selectedCity.id === city.id;
                    const meta = CATEGORY_META[city.category];
                    return (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => {
                          setQuery(city.city);
                          onSelectCity(city);
                        }}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? "bg-sky-600 text-white border-sky-600"
                            : "bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50/60"
                        }`}
                      >
                        {city.city} ·{" "}
                        <span className={isActive ? "text-sky-100" : meta.textColor}>
                          {city.category}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Visual Asset & Active Snapshot Overlay */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[280px] lg:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-br from-sky-100 via-emerald-50 to-white">
              {!imageError ? (
                <img
                  src="/src/assets/images/airaware_clean_skyline_1797066660799.jpg"
                  alt="Modern green urban skyline surrounded by lush park trees beneath a bright clear blue sky"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <div>
                    <div className="text-lg font-bold text-slate-800">AirAware Clean Sky View</div>
                    <div className="text-sm text-slate-600 mt-1">
                      Visualizing urban air quality &amp; environmental health
                    </div>
                  </div>
                </div>
              )}

              {/* Measured Bottom Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                <div className="flex items-center justify-between gap-4 text-xs text-sky-200 mb-1.5">
                  <span className="truncate">{selectedCity.station}</span>
                  <span className="font-mono font-semibold tracking-wide shrink-0">
                    DEMO DATA
                  </span>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold tracking-tight">
                      {selectedCity.city}, {selectedCity.country}
                    </div>
                    <div className="text-sm text-slate-200 mt-0.5">
                      Category:{" "}
                      <span className="font-semibold text-white">
                        {selectedCity.category} ({categoryMeta.shortStatus})
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-slate-300">Demo AQI</div>
                    <div className="text-3xl font-mono tabular-nums font-bold leading-none mt-0.5">
                      {selectedCity.aqi}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clear DEMO DATA Disclosure Strip */}
        <div
          role="note"
          aria-label="Demo data notice"
          className="mt-8 px-4 py-3 rounded-lg bg-sky-50/70 border border-sky-200 flex items-start sm:items-center gap-3 text-sm text-slate-700"
        >
          <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <p className="leading-snug">
            <strong className="font-semibold text-slate-900">DEMO DATA Notice:</strong>{" "}
            All AQI scores, pollutant concentrations, and trend graphs in this prototype use realistic sample data for demonstration and learning. They are not live sensor feeds.
          </p>
        </div>
      </div>
    </section>
  );
};
