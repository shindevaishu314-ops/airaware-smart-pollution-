import React, { useState, useEffect } from "react";
import { Send, RotateCcw, AlertCircle, MessageSquare } from "lucide-react";
import { CityAirProfile, CATEGORY_META } from "../data/airQualityDemoData";

interface AiAssistantSectionProps {
  selectedCity: CityAirProfile;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

interface MessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  cityContext?: string;
}

const SUGGESTED_QUESTIONS = [
  "Explain today's air quality in simple words",
  "Is it safe to jog or exercise outdoors right now?",
  "What do PM2.5 and CO₂ mean for my health?",
  "How should I protect kids and older adults today?",
];

export const AiAssistantSection: React.FC<AiAssistantSectionProps> = ({
  selectedCity,
  inputRef,
}) => {
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const meta = CATEGORY_META[selectedCity.category];

  useEffect(() => {
    setErrorMsg(null);
  }, [selectedCity.id]);

  const askAssistant = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMsg: MessageItem = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      cityContext: `${selectedCity.city} (AQI ${selectedCity.aqi})`,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmed,
          cityData: {
            city: selectedCity.city,
            country: selectedCity.country,
            station: selectedCity.station,
            aqi: selectedCity.aqi,
            category: selectedCity.category,
            pm25: selectedCity.pm25,
            pm10: selectedCity.pm10,
            co2: selectedCity.co2,
            no2: selectedCity.no2,
            o3: selectedCity.o3,
            so2: selectedCity.so2,
            co: selectedCity.co,
            temperatureC: selectedCity.temperatureC,
            humidityPct: selectedCity.humidityPct,
            windKmh: selectedCity.windKmh,
            primaryPollutant: selectedCity.primaryPollutant,
          },
          history: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await response.json()) as { answer?: string; error?: string };

      if (!response.ok || !data.answer) {
        throw new Error(
          data.error || "Unable to get an explanation from the AI Assistant."
        );
      }

      const aiMsg: MessageItem = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.answer,
        cityContext: selectedCity.city,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong while contacting the AI Assistant."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askAssistant(question);
  };

  return (
    <section id="ai-guide" className="py-10 lg:py-12 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Intro, Active Context & Suggested Questions */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
                <span>AI Air Quality Assistant</span>
                <span aria-hidden="true">·</span>
                <span className="text-sky-700 font-semibold">Powered by Google Gemini</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
                Ask about air quality in plain language
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Not sure what <span className="font-mono font-medium text-slate-800">{selectedCity.pm25} µg/m³</span> of PM2.5 or an AQI of{" "}
                <span className="font-mono font-medium text-slate-800">{selectedCity.aqi}</span> actually feels like? Ask our AI guide for clear, everyday advice tailored to {selectedCity.city}’s demo profile.
              </p>
            </div>

            {/* Active City Context Summary Box */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-800">
                  Active Context · DEMO DATA
                </span>
                <span className={`font-semibold ${meta.textColor}`}>
                  {selectedCity.category}
                </span>
              </div>
              <div className="text-slate-600 font-mono tabular-nums">
                {selectedCity.city}: AQI {selectedCity.aqi} · PM2.5 {selectedCity.pm25} µg/m³ · PM10 {selectedCity.pm10} µg/m³ · CO₂ {selectedCity.co2} ppm
              </div>
            </div>

            {/* Quick Beginner Prompts */}
            <div>
              <div className="text-xs font-semibold text-slate-700 mb-2.5">
                Quick beginner questions
              </div>
              <div className="flex flex-col gap-2">
                {SUGGESTED_QUESTIONS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isLoading}
                    onClick={() => askAssistant(prompt)}
                    className="w-full text-left px-3.5 py-2.5 text-sm text-slate-700 bg-white hover:bg-sky-50/80 hover:text-sky-900 border border-slate-200 hover:border-sky-300 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Conversation Panel */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl flex flex-col min-h-[430px] max-h-[540px] overflow-hidden">
            {/* Panel Header */}
            <div className="px-5 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <MessageSquare className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                <span>AirAware Guide · {selectedCity.city}</span>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setErrorMsg(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear chat</span>
                </button>
              )}
            </div>

            {/* Chat Feed */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.length === 0 && !isLoading ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 px-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-3">
                    <MessageSquare className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Ready to explain {selectedCity.city}’s air quality
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 max-w-md">
                    Pick a quick question on the left or type your own below—for example, “Should I open my bedroom window today?”
                  </p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="text-xs text-slate-500 mb-1 px-1">
                      {msg.role === "user" ? "You" : "AirAware AI"}
                      {msg.cityContext ? ` · ${msg.cityContext}` : ""}
                    </div>
                    <div
                      className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === "user"
                          ? "bg-sky-600 text-white"
                          : "bg-white border border-slate-200 text-slate-800"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))
              )}

              {isLoading && (
                <div className="flex flex-col items-start">
                  <div className="text-xs text-slate-500 mb-1 px-1">AirAware AI</div>
                  <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-500">
                    Reading {selectedCity.city}’s demo parameters and preparing a simple explanation...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2.5"
            >
              <label htmlFor="ai-question-input" className="sr-only">
                Ask the AirAware AI Assistant a question
              </label>
              <input
                ref={inputRef}
                id="ai-question-input"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={`Ask anything about ${selectedCity.city}'s air quality...`}
                className="flex-1 h-10 px-3.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
              />
              <button
                type="submit"
                disabled={isLoading || !question.trim()}
                className="h-10 px-4 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Ask</span>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
