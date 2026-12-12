import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import {
  CityAirProfile,
  POLLUTANT_GUIDES,
  PollutantGuide,
} from "../data/airQualityDemoData";

interface PollutantsGridSectionProps {
  selectedCity: CityAirProfile;
}

function getRatioStatus(value: number, guideline: number): {
  label: string;
  textClass: string;
  barClass: string;
  pct: number;
} {
  const ratio = value / guideline;
  const pct = Math.min(100, Math.max(8, Math.round(ratio * 45)));

  if (ratio <= 0.75) {
    return {
      label: "Low",
      textClass: "text-emerald-700",
      barClass: "bg-emerald-600",
      pct,
    };
  }
  if (ratio <= 1.2) {
    return {
      label: "Moderate",
      textClass: "text-sky-700",
      barClass: "bg-sky-600",
      pct,
    };
  }
  if (ratio <= 2.4) {
    return {
      label: "Elevated",
      textClass: "text-amber-700",
      barClass: "bg-amber-600",
      pct,
    };
  }
  return {
    label: "High",
    textClass: "text-rose-700",
    barClass: "bg-rose-600",
    pct,
  };
}

export const PollutantsGridSection: React.FC<PollutantsGridSectionProps> = ({
  selectedCity,
}) => {
  const [expandedKey, setExpandedKey] = useState<string | null>("pm25");

  const getValue = (key: PollutantGuide["key"]): number => {
    return selectedCity[key];
  };

  return (
    <section id="pollutants" className="py-10 lg:py-12 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
              <span>Pollutant Breakdown</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-sky-700 font-semibold">DEMO DATA</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              What is in {selectedCity.city}’s air?
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Tap “What is this?” on any parameter below to learn in plain language where each pollutant comes from and how it compares to health guidelines.
            </p>
          </div>
        </div>

        {/* Clean Hairline Grid of 7 Key Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {POLLUTANT_GUIDES.map((item) => {
            const val = getValue(item.key);
            const status = getRatioStatus(val, item.guideline);
            const isOpen = expandedKey === item.key;

            return (
              <div
                key={item.key}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {item.formula}
                      </div>
                      <div className="text-xs text-slate-500">{item.name}</div>
                    </div>
                    <span className={`text-xs font-semibold ${status.textClass} shrink-0`}>
                      {status.label}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-mono tabular-nums font-bold text-slate-900">
                      {val}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{item.unit}</span>
                  </div>

                  {/* Guideline Progress Bar */}
                  <div className="mt-3">
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${status.barClass}`}
                        style={{ width: `${status.pct}%` }}
                      />
                    </div>
                    <div className="mt-1.5 text-xs text-slate-500 font-mono">
                      {item.guidelineLabel}
                    </div>
                  </div>
                </div>

                {/* Beginner-Friendly Expandable Explanation */}
                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setExpandedKey(isOpen ? null : item.key)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer py-1"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>What is {item.formula}?</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-2.5 text-xs text-slate-600 leading-relaxed space-y-1.5">
                      <div className="font-semibold text-slate-800">
                        {item.simpleTitle}
                      </div>
                      <p>{item.plainExplanation}</p>
                      <p className="text-slate-500">
                        <strong className="font-medium text-slate-700">Common sources:</strong>{" "}
                        {item.commonSources}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
