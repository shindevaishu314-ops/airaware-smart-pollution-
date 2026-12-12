import React from "react";

interface TopBarProps {
  onAskAiClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onAskAiClick }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded"
        >
          Air<span className="text-emerald-600">Aware</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#dashboard"
            className="hover:text-sky-700 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            Dashboard
          </a>
          <a
            href="#pollutants"
            className="hover:text-sky-700 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            Pollutants
          </a>
          <a
            href="#trends"
            className="hover:text-sky-700 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            Trends
          </a>
          <a
            href="#forecast"
            className="hover:text-sky-700 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            AQI Forecast
          </a>
          <a
            href="#precautions"
            className="hover:text-sky-700 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            Precautions
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onAskAiClick}
            className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Ask AI Guide
          </button>
        </div>
      </div>
    </header>
  );
};
