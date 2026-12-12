import { useState, useRef } from "react";
import { TopBar } from "./components/TopBar";
import { HeroSearchSection } from "./components/HeroSearchSection";
import { AqiDashboardSection } from "./components/AqiDashboardSection";
import { PollutantsGridSection } from "./components/PollutantsGridSection";
import { PollutionChartsSection } from "./components/PollutionChartsSection";
import { AqiForecastSection } from "./components/AqiForecastSection";
import { AiAssistantSection } from "./components/AiAssistantSection";
import { PrecautionsSection } from "./components/PrecautionsSection";
import {
  DEMO_CITIES,
  CityAirProfile,
  buildDemoCityProfile,
} from "./data/airQualityDemoData";

export default function App() {
  // Default to Bengaluru (Moderate) as a balanced realistic sample profile
  const [selectedCity, setSelectedCity] = useState<CityAirProfile>(
    () => DEMO_CITIES.find((c) => c.id === "bengaluru") ?? DEMO_CITIES[0]
  );

  const aiInputRef = useRef<HTMLInputElement | null>(null);

  const handleSearchCustomCity = (cityName: string) => {
    const profile = buildDemoCityProfile(cityName);
    setSelectedCity(profile);
  };

  const handleAskAiClick = () => {
    const el = document.getElementById("ai-guide");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      aiInputRef.current?.focus();
    }, 350);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar onAskAiClick={handleAskAiClick} />

      <main className="flex-1">
        <HeroSearchSection
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          onSearchCustomCity={handleSearchCustomCity}
        />

        <AqiDashboardSection
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
        />

        <PollutantsGridSection selectedCity={selectedCity} />

        <PollutionChartsSection selectedCity={selectedCity} />

        <AqiForecastSection selectedCity={selectedCity} />

        <AiAssistantSection
          selectedCity={selectedCity}
          inputRef={aiInputRef}
        />

        <PrecautionsSection selectedCity={selectedCity} />
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-800">
              AirAware – Smart Air Pollution Monitoring System
            </span>{" "}
            · Educational prototype displaying DEMO DATA only · AI explanations powered by Google Gemini
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#dashboard" className="hover:text-slate-800 transition-colors">
              Dashboard
            </a>
            <a href="#pollutants" className="hover:text-slate-800 transition-colors">
              Pollutants
            </a>
            <a href="#trends" className="hover:text-slate-800 transition-colors">
              Trends
            </a>
            <a href="#forecast" className="hover:text-slate-800 transition-colors">
              AQI Forecast
            </a>
            <a href="#ai-guide" className="hover:text-slate-800 transition-colors">
              AI Assistant
            </a>
            <a href="#precautions" className="hover:text-slate-800 transition-colors">
              Precautions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
