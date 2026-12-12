import React from "react";
import { Wind, Droplets, Thermometer, CheckCircle2, AlertTriangle, ShieldAlert, OctagonAlert } from "lucide-react";
import {
  AqiCategory,
  CATEGORY_META,
  CityAirProfile,
  DEMO_CITIES,
} from "../data/airQualityDemoData";

interface AqiDashboardSectionProps {
  selectedCity: CityAirProfile;
  onSelectCity: (city: CityAirProfile) => void;
}

const ORDERED_CATEGORIES: AqiCategory[] = ["Good", "Moderate", "Poor", "Very Poor"];

function CategoryIcon({ category }: { category: AqiCategory }) {
  if (category === "Good") return <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />;
  if (category === "Moderate") return <AlertTriangle className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />;
  if (category === "Poor") return <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />;
  return <OctagonAlert className="w-5 h-5 text-rose-700 shrink-0" aria-hidden="true" />;
}

export const AqiDashboardSection: React.FC<AqiDashboardSectionProps> = ({
  selectedCity,
  onSelectCity,
}) => {
  const meta = CATEGORY_META[selectedCity.category];

  // Map AQI (0..320+) onto 0..100% gauge position across 4 equal visual segments
  const getGaugePercent = (aqi: number): number => {
    if (aqi <= 50) return (aqi / 50) * 25;
    if (aqi <= 100) return 25 + ((aqi - 50) / 50) * 25;
    if (aqi <= 200) return 50 + ((aqi - 100) / 100) * 25;
    return Math.min(98, 75 + ((aqi - 200) / 150) * 25);
  };

  const markerPercent = getGaugePercent(selectedCity.aqi);

  const handlePreviewCategory = (category: AqiCategory) => {
    const sample = DEMO_CITIES.find((c) => c.category === category);
    if (sample) onSelectCity(sample);
  };

  return (
    <section id="dashboard" className="py-10 lg:py-12 border-b border-slate-200 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
              <span>Air Quality Index Dashboard</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-sky-700 font-semibold">DEMO DATA</span>
              <span aria-hidden="true">·</span>
              <span>{selectedCity.station}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              {selectedCity.city}, {selectedCity.country}
            </h2>
          </div>

          <div className="text-xs text-slate-500">
            Primary driver:{" "}
            <span className="font-semibold text-slate-800">{selectedCity.primaryPollutant}</span>
          </div>
        </div>

        {/* Main Single-Elevation Dashboard Surface */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Left: Primary AQI Score & Plain Explanation */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Overall Air Quality Index (Demo)
                  </div>
                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="text-5xl sm:text-6xl font-mono tabular-nums font-bold tracking-tight text-slate-900">
                      {selectedCity.aqi}
                    </span>
                    <span className="text-sm font-mono text-slate-500">AQI</span>
                  </div>
                </div>

                <div
                  className={`px-3.5 py-2 rounded-lg border ${meta.bgSurface} ${meta.borderColor} flex items-center gap-2 shrink-0`}
                >
                  <CategoryIcon category={selectedCity.category} />
                  <div>
                    <div className={`text-sm font-bold leading-tight ${meta.textColor}`}>
                      {selectedCity.category}
                    </div>
                    <div className="text-xs text-slate-600">{meta.shortStatus}</div>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedCity.summary}
              </p>

              {/* Weather Context Strip */}
              <div className="pt-5 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Thermometer className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                    <span>Temp</span>
                  </div>
                  <div className="mt-1 text-base font-mono tabular-nums font-semibold text-slate-900">
                    {selectedCity.temperatureC}°C
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Droplets className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                    <span>Humidity</span>
                  </div>
                  <div className="mt-1 text-base font-mono tabular-nums font-semibold text-slate-900">
                    {selectedCity.humidityPct}%
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Wind className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Wind</span>
                  </div>
                  <div className="mt-1 text-base font-mono tabular-nums font-semibold text-slate-900">
                    {selectedCity.windKmh} km/h
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 4-Category Scale Spectrum & Interactive Category Explorer */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-slate-900">
                    Where {selectedCity.city} sits on the 4 AirAware Categories
                  </h3>
                  <span className="text-xs text-slate-500">
                    Click any category to preview a sample city
                  </span>
                </div>

                {/* Spectrum Bar with Pointer */}
                <div className="relative pt-7 pb-2">
                  {/* Marker */}
                  <div
                    className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
                    style={{ left: `${markerPercent}%` }}
                  >
                    <span className="px-2 py-0.5 text-xs font-mono tabular-nums font-semibold bg-slate-900 text-white rounded">
                      {selectedCity.aqi}
                    </span>
                    <span className="w-0.5 h-3 bg-slate-900" aria-hidden="true" />
                  </div>

                  {/* 4 Segmented Color Bands */}
                  <div className="grid grid-cols-4 h-3 rounded-md overflow-hidden gap-0.5 bg-slate-100">
                    <div className="bg-emerald-500" title="Good: 0–50 AQI" />
                    <div className="bg-sky-500" title="Moderate: 51–100 AQI" />
                    <div className="bg-amber-500" title="Poor: 101–200 AQI" />
                    <div className="bg-rose-600" title="Very Poor: 201+ AQI" />
                  </div>
                </div>
              </div>

              {/* 4 Category Interactive Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ORDERED_CATEGORIES.map((cat) => {
                  const cMeta = CATEGORY_META[cat];
                  const isCurrent = selectedCity.category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handlePreviewCategory(cat)}
                      className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? `${cMeta.bgSurface} ${cMeta.borderColor}`
                          : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-sm font-bold ${cMeta.textColor}`}>
                          {cat}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-slate-500">
                          {cMeta.range}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {cMeta.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
