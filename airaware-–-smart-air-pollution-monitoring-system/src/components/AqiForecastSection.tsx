import React, { useState, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  Info,
} from "lucide-react";
import {
  CityAirProfile,
  CATEGORY_META,
  generateCityForecast,
} from "../data/airQualityDemoData";

interface AqiForecastSectionProps {
  selectedCity: CityAirProfile;
}

type ForecastMetric = "aqi" | "pm25";

export const AqiForecastSection: React.FC<AqiForecastSectionProps> = ({
  selectedCity,
}) => {
  const [metric, setMetric] = useState<ForecastMetric>("aqi");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const forecast = useMemo(
    () => generateCityForecast(selectedCity),
    [selectedCity]
  );

  const currentMeta = CATEGORY_META[selectedCity.category];
  const predictedMeta = CATEGORY_META[forecast.predictedCategory];

  // SVG chart dimensions
  const chartW = 760;
  const chartH = 250;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const seriesValues = forecast.points.map((p) =>
    metric === "aqi" ? p.predictedAqi : p.predictedPm25
  );
  const currentBaseline =
    metric === "aqi" ? selectedCity.aqi : selectedCity.pm25;

  const minRaw = Math.min(...seriesValues, currentBaseline);
  const maxRaw = Math.max(...seriesValues, currentBaseline);
  const minVal = Math.max(0, Math.floor(minRaw * 0.78));
  const maxVal = Math.max(minVal + 12, Math.ceil(maxRaw * 1.15));

  const plotted = forecast.points.map((p, idx) => {
    const val = metric === "aqi" ? p.predictedAqi : p.predictedPm25;
    const x = padL + (idx / Math.max(1, forecast.points.length - 1)) * innerW;
    const ratio = (val - minVal) / (maxVal - minVal);
    const y = padT + innerH - ratio * innerH;
    return { x, y, val, point: p };
  });

  const baselineY =
    padT +
    innerH -
    ((currentBaseline - minVal) / (maxVal - minVal)) * innerH;

  const linePath = plotted
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${plotted[plotted.length - 1].x.toFixed(1)} ${(
    padT + innerH
  ).toFixed(1)} L ${plotted[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

  const activePoint =
    hoverIdx !== null ? plotted[hoverIdx] : plotted[plotted.length - 1];

  const yTicks = [0, 0.5, 1].map((t) => {
    const val = Math.round(minVal + t * (maxVal - minVal));
    const y = padT + innerH - t * innerH;
    return { val, y };
  });

  const strokeColor =
    forecast.direction === "decrease"
      ? "#059669"
      : forecast.direction === "increase"
        ? "#D97706"
        : "#0284C7";

  return (
    <section id="forecast" className="py-10 lg:py-12 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
              <span>AQI Forecast</span>
              <span aria-hidden="true">·</span>
              <span>Next 24 Hours</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-sky-700">
                DEMO / SIMULATED
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              24-Hour AQI Forecast for {selectedCity.city}
            </h2>
          </div>

          <div className="text-xs text-slate-500">
            Simulated from {selectedCity.city}’s sample wind ({selectedCity.windKmh} km/h) &amp; daily pattern
          </div>
        </div>

        {/* Explicit DEMO / SIMULATED Forecast Disclaimer */}
        <div
          role="note"
          aria-label="Simulated forecast disclaimer"
          className="mb-6 px-4 py-3 rounded-lg bg-sky-50/70 border border-sky-200 flex items-start sm:items-center gap-3 text-sm text-slate-700"
        >
          <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <p className="leading-snug">
            <strong className="font-semibold text-slate-900">DEMO / SIMULATED Forecast:</strong>{" "}
            These next-24-hour predictions are calculated from AirAware’s sample dataset to demonstrate how air pollution forecasts work. They are not real meteorological forecasts.
          </p>
        </div>

        {/* Separate Current AQI vs Predicted AQI Comparison Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Card 1: Current Demo AQI */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2">
            <div className="text-xs font-medium text-slate-500">
              Current AQI (DEMO DATA)
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-mono tabular-nums font-bold text-slate-900">
                {forecast.currentAqi}
              </span>
              <span className={`text-xs font-semibold ${currentMeta.textColor}`}>
                {selectedCity.category}
              </span>
            </div>
            <div className="text-xs text-slate-500">Baseline starting point now</div>
          </div>

          {/* Card 2: Predicted +24h AQI */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2">
            <div className="text-xs font-medium text-slate-500">
              Predicted +24h AQI (SIMULATED)
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-mono tabular-nums font-bold text-slate-900">
                {forecast.predicted24hAqi}
              </span>
              <span className={`text-xs font-semibold ${predictedMeta.textColor}`}>
                {forecast.predictedCategory}
              </span>
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              24h Avg: {forecast.predictedAvgAqi} · Peak: {forecast.predictedPeakAqi}
            </div>
          </div>

          {/* Card 3: Direction (Increase / Decrease / Steady) */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2">
            <div className="text-xs font-medium text-slate-500">
              24-Hour Expected Trend
            </div>
            <div className="flex items-center gap-2">
              {forecast.direction === "increase" && (
                <TrendingUp className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
              )}
              {forecast.direction === "decrease" && (
                <TrendingDown className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
              )}
              {forecast.direction === "steady" && (
                <Minus className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
              )}
              <span
                className={`text-base font-bold leading-snug ${
                  forecast.direction === "increase"
                    ? "text-amber-800"
                    : forecast.direction === "decrease"
                      ? "text-emerald-800"
                      : "text-sky-800"
                }`}
              >
                {forecast.direction === "increase"
                  ? "Pollution Increasing"
                  : forecast.direction === "decrease"
                    ? "Pollution Decreasing"
                    : "Steady Levels"}
              </span>
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-600">
              {forecast.directionLabel}
            </div>
          </div>

          {/* Card 4: Cleanest Outdoor Window */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2">
            <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>Cleanest Window (Simulated)</span>
            </div>
            <div className="text-base font-bold text-slate-900 font-mono tabular-nums">
              {forecast.bestWindow}
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              Peak around {forecast.peakWindow}
            </div>
          </div>
        </div>

        {/* Hourly Forecast Graph + Simple Explanation Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Hourly Forecast SVG Chart */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Hourly Forecast Graph (Next 24 Hours · DEMO / SIMULATED)
                </h3>
                <div className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                  {activePoint.point.offsetLabel} ({activePoint.point.clockLabel}) ·{" "}
                  <span className="font-semibold text-slate-900">
                    {metric === "aqi"
                      ? `Predicted AQI ${activePoint.val} (${activePoint.point.category})`
                      : `Predicted PM2.5 ${activePoint.val} µg/m³`}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setMetric("aqi")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    metric === "aqi"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Predicted AQI
                </button>
                <button
                  type="button"
                  onClick={() => setMetric("pm25")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    metric === "pm25"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Predicted PM2.5
                </button>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                role="img"
                aria-label={`Simulated next 24-hour ${metric === "aqi" ? "AQI" : "PM2.5"} forecast graph for ${selectedCity.city}`}
                className="w-full h-auto select-none cursor-crosshair"
                onMouseLeave={() => setHoverIdx(null)}
              >
                <defs>
                  <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={strokeColor} stopOpacity="0.18" />
                    <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines & Y Labels */}
                {yTicks.map((t, i) => (
                  <g key={i}>
                    <line
                      x1={padL}
                      x2={chartW - padR}
                      y1={t.y}
                      y2={t.y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={t.y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[11px] font-mono"
                    >
                      {t.val}
                    </text>
                  </g>
                ))}

                {/* Current Baseline Reference Line */}
                <line
                  x1={padL}
                  x2={chartW - padR}
                  y1={baselineY}
                  y2={baselineY}
                  stroke="#64748B"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <text
                  x={chartW - padR}
                  y={baselineY - 6}
                  textAnchor="end"
                  className="fill-slate-500 text-[10px] font-mono"
                >
                  Current: {currentBaseline} {metric === "aqi" ? "AQI" : "µg/m³"}
                </text>

                {/* Forecast Area & Dashed Prediction Curve */}
                <path d={areaPath} fill="url(#forecastGrad)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Category-colored Forecast Dots */}
                {plotted.map((pt, idx) => {
                  const ptMeta = CATEGORY_META[pt.point.category];
                  const isActive =
                    hoverIdx === idx ||
                    (hoverIdx === null && idx === plotted.length - 1);
                  return (
                    <circle
                      key={pt.point.offsetLabel}
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 5.5 : 3.5}
                      fill={ptMeta.accentHex}
                      stroke="#FFFFFF"
                      strokeWidth="1.75"
                    />
                  );
                })}

                {/* Interactive Crosshair */}
                <line
                  x1={activePoint.x}
                  x2={activePoint.x}
                  y1={padT}
                  y2={padT + innerH}
                  stroke="#94A3B8"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* X-Axis Labels */}
                {plotted.map((pt, idx) =>
                  idx % 2 === 0 ? (
                    <text
                      key={`x-${pt.point.offsetLabel}`}
                      x={pt.x}
                      y={chartH - 10}
                      textAnchor="middle"
                      className="fill-slate-500 text-[11px] font-mono"
                    >
                      {pt.point.offsetLabel}
                    </text>
                  ) : null
                )}

                {/* Hover Targets */}
                {plotted.map((pt, idx) => (
                  <rect
                    key={`hit-${pt.point.offsetLabel}`}
                    x={pt.x - innerW / plotted.length / 2}
                    y={padT}
                    width={innerW / plotted.length}
                    height={innerH}
                    fill="transparent"
                    onMouseEnter={() => setHoverIdx(idx)}
                  />
                ))}
              </svg>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-5 border-t-2 border-dashed inline-block"
                    style={{ borderColor: strokeColor }}
                    aria-hidden="true"
                  />
                  Predicted 24h path (Simulated)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-5 border-t border-dashed border-slate-500 inline-block"
                    aria-hidden="true"
                  />
                  Current Demo AQI baseline
                </span>
              </div>
              <span className="font-mono text-slate-500">Hover points to inspect</span>
            </div>
          </div>

          {/* Right Column: Simple Explanation of the Prediction */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-sky-700">
                Simple Explanation · DEMO / SIMULATED
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-snug">
                Why is pollution {forecast.direction === "increase"
                  ? "expected to increase"
                  : forecast.direction === "decrease"
                    ? "expected to decrease"
                    : "expected to stay steady"}?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {forecast.simpleExplanation}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2.5 text-xs">
              <div className="font-semibold text-slate-800">
                Key factors used in this demo simulation:
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Sample Wind Speed</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {selectedCity.windKmh} km/h
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Sample Humidity</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {selectedCity.humidityPct}%
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Primary Pollutant</span>
                <span className="font-semibold text-slate-900">
                  {selectedCity.primaryPollutant}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Net 24h Change</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {forecast.deltaAqi >= 0 ? `+${forecast.deltaAqi}` : forecast.deltaAqi} AQI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
