import React from "react";
import { Trees, Home, Shield, HeartPulse } from "lucide-react";
import {
  BEGINNER_AWARENESS_TIPS,
  CATEGORY_META,
  CityAirProfile,
} from "../data/airQualityDemoData";

interface PrecautionsSectionProps {
  selectedCity: CityAirProfile;
}

export const PrecautionsSection: React.FC<PrecautionsSectionProps> = ({
  selectedCity,
}) => {
  const meta = CATEGORY_META[selectedCity.category];

  const actionItems = [
    {
      title: "Outdoor Activity",
      icon: Trees,
      advice: meta.outdoorAdvice,
    },
    {
      title: "Indoor Air & Windows",
      icon: Home,
      advice: meta.indoorAdvice,
    },
    {
      title: "Mask & Commute",
      icon: Shield,
      advice: meta.maskAdvice,
    },
    {
      title: "Sensitive Groups",
      icon: HeartPulse,
      advice: meta.sensitiveAdvice,
    },
  ];

  return (
    <section id="precautions" className="py-10 lg:py-12 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Part 1: Tailored Precautions for Selected City Category */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
                <span>Daily Health Precautions</span>
                <span aria-hidden="true">·</span>
                <span className={`font-semibold ${meta.textColor}`}>
                  For {selectedCity.category} Air ({meta.range})
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
                Recommended precautions for {selectedCity.city}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {actionItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.advice}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Pollution Awareness Tips for Beginners */}
        <div className="pt-8 border-t border-slate-200">
          <div className="mb-6">
            <div className="text-xs font-medium text-slate-500">
              Pollution Awareness Guide
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
              6 simple habits to breathe cleaner air every day
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {BEGINNER_AWARENESS_TIPS.map((tip, index) => (
              <div key={tip.title} className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">
                  <span className="font-mono text-sky-700 mr-1.5">
                    0{index + 1}.
                  </span>
                  {tip.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{tip.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
