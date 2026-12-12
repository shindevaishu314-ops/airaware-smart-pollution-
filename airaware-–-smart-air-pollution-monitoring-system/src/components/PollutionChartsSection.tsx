import React, { useState } from "react";
import {
  CityAirProfile,
  CATEGORY_META,
} from "../data/airQualityDemoData";

interface PollutionChartsSectionProps {
  selectedCity: CityAirProfile;
}

type TrendMetric = "aqi" | "pm25" | "pm10" | "co2";

const METRIC_CONFIG: Record<
  TrendMetric,
  { label: string; unit: string; stroke: string; fillId: string }
> = {
  aqi: { label: "AQI", unit: "AQI", stroke: "#0284C7", fillId: "aqiGrad" },
  pm25: { label: "PM2.5", unit: "µg/m³", stroke: "#059669", fillId: "pm25Grad" },
  pm10: { label: "PM10", unit: "µg/m³", stroke: "#0369A1", fillId: "pm10Grad" },
  co2: { label: "CO₂", unit: "ppm", stroke: "#0D9488", fillId: "co2Grad" },
};

export const PollutionChartsSection: React.FC<PollutionChartsSectionProps> = ({
  selectedCity,
}) => {
  const [metric, setMetric] = useState<TrendMetric>("aqi");
  const [hoverHourIdx, setHoverHourIdx] = useState<number | null>(null);
  const [hoverDayIdx, setHoverDayIdx] = useState<number | null>(null);

  const hourly = selectedCity.hourlyTrend;
  const weekly = selectedCity.weeklyTrend;
  const cfg = METRIC_CONFIG[metric];

  // Hourly SVG geometry
  const chartW = 680;
  const chartH = 230;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const values = hourly.map((d) => d[metric]);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const minVal = metric === "co2" ? Math.floor(rawMin - 15) : Math.max(0, Math.floor(rawMin * 0.8));
  const maxVal = Math.max(minVal + 10, Math.ceil(rawMax * 1.12));

  const points = hourly.map((d, idx) => {
    const x = padL + (idx / Math.max(1, hourly.length - 1)) * innerW;
    const ratio = (d[metric] - minVal) / (maxVal - minVal);
    const y = padT + innerH - ratio * innerH;
    return { x, y, item: d, value: d[metric] };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padT + innerH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

  const activeHourPoint =
    hoverHourIdx !== null ? points[hoverHourIdx] : points[points.length - 1];

  const yTicks = [0, 0.5, 1].map((t) => {
    const val = Math.round(minVal + t * (maxVal - minVal));
    const y = padT + innerH - t * innerH;
    return { val, y };
  });

  // Weekly Bar Chart geometry
  const maxWeeklyAqi = Math.max(100, ...weekly.map((d) => d.aqi), 260);
  const activeDayPoint =
    hoverDayIdx !== null ? weekly[hoverDayIdx] : weekly[weekly.length - 1];

  return (
    <section id="trends" className="py-10 lg:py-12 border-b border-slate-200 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <span>Pollution Trends</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-sky-700 font-semibold">DEMO DATA</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Daily &amp; weekly air patterns in {selectedCity.city}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Notice how morning and evening commute hours typically lift particle levels, while midday sun and breezes help disperse pollutants.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart 1: 24-Hour Interactive Area/Line Chart */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  24-Hour {cfg.label} Trend
                </h3>
                <div className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                  {activeHourPoint.item.hour} ·{" "}
                  <span className="font-semibold text-slate-900">
                    {activeHourPoint.value} {cfg.unit}
                  </span>{" "}
                  (Hover chart to inspect)
                </div>
              </div>

              {/* Segmented Metric Filter */}
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
                {(Object.keys(METRIC_CONFIG) as TrendMetric[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMetric(m)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      metric === m
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {METRIC_CONFIG[m].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                role="img"
                aria-label={`24-hour ${cfg.label} trend chart for ${selectedCity.city}`}
                className="w-full h-auto select-none cursor-crosshair"
                onMouseLeave={() => setHoverHourIdx(null)}
              >
                <defs>
                  <linearGradient id={cfg.fillId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={cfg.stroke} stopOpacity="0.22" />
                    <stop offset="100%" stopColor={cfg.stroke} stopOpacity="0.01" />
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
                      strokeDasharray={i === 0 ? undefined : "3 3"}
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

                {/* Area Fill & Primary Curve */}
                <path d={areaPath} fill={`url(#${cfg.fillId})`} />
                <path
                  d={linePath}
                  fill="none"
                  stroke={cfg.stroke}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Interactive Crosshair */}
                <line
                  x1={activeHourPoint.x}
                  x2={activeHourPoint.x}
                  y1={padT}
                  y2={padT + innerH}
                  stroke="#94A3B8"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={activeHourPoint.x}
                  cy={activeHourPoint.y}
                  r="5"
                  fill={cfg.stroke}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />

                {/* X-Axis Labels (every 2nd tick for crisp spacing) */}
                {points.map((p, idx) =>
                  idx % 2 === 0 ? (
                    <text
                      key={p.item.hour}
                      x={p.x}
                      y={chartH - 8}
                      textAnchor="middle"
                      className="fill-slate-500 text-[11px] font-mono"
                    >
                      {p.item.hour}
                    </text>
                  ) : null
                )}

                {/* Invisible Hover Hit Targets */}
                {points.map((p, idx) => (
                  <rect
                    key={`hit-${p.item.hour}`}
                    x={p.x - innerW / points.length / 2}
                    y={padT}
                    width={innerW / points.length}
                    height={innerH}
                    fill="transparent"
                    onMouseEnter={() => setHoverHourIdx(idx)}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Chart 2: 7-Day Daily AQI Bar Comparison */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                7-Day AQI Overview
              </h3>
              <div className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                {activeDayPoint.day} ·{" "}
                <span className="font-semibold text-slate-900">
                  AQI {activeDayPoint.aqi} ({activeDayPoint.category})
                </span>{" "}
                · PM2.5 {activeDayPoint.pm25} µg/m³
              </div>
            </div>

            <div className="flex-1 flex items-end justify-between gap-2.5 pt-4 pb-1 min-h-[210px]">
              {weekly.map((dayItem, idx) => {
                const catMeta = CATEGORY_META[dayItem.category];
                const heightPct = Math.max(12, Math.round((dayItem.aqi / maxWeeklyAqi) * 100));
                const isSelected =
                  hoverDayIdx === idx ||
                  (hoverDayIdx === null && idx === weekly.length - 1);

                return (
                  <button
                    key={dayItem.day}
                    type="button"
                    onMouseEnter={() => setHoverDayIdx(idx)}
                    onFocus={() => setHoverDayIdx(idx)}
                    onClick={() => setHoverDayIdx(idx)}
                    className="flex-1 flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
                    aria-label={`${dayItem.day}: Demo AQI ${dayItem.aqi}, ${dayItem.category}`}
                  >
                    <span
                      className={`text-xs font-mono tabular-nums font-semibold transition-opacity ${
                        isSelected ? "text-slate-900 opacity-100" : "text-slate-500 opacity-80"
                      }`}
                    >
                      {dayItem.aqi}
                    </span>

                    <div className="w-full h-36 bg-slate-100 rounded-md flex items-end overflow-hidden p-0.5">
                      <div
                        className={`w-full rounded-sm transition-all duration-300 ${
                          isSelected ? "opacity-100" : "opacity-80 group-hover:opacity-100"
                        }`}
                        style={{
                          height: `${heightPct}%`,
                          backgroundColor: catMeta.accentHex,
                        }}
                      />
                    </div>

                    <span className="text-xs font-medium text-slate-600">
                      {dayItem.day}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Category Color Legend */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" aria-hidden="true" />
                Good
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-600" aria-hidden="true" />
                Moderate
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-600" aria-hidden="true" />
                Poor
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-600" aria-hidden="true" />
                Very Poor
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
