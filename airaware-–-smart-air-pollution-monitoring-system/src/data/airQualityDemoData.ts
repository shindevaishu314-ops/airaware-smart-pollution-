export type AqiCategory = "Good" | "Moderate" | "Poor" | "Very Poor";

export interface HourlyDataPoint {
  hour: string;
  aqi: number;
  pm25: number;
  pm10: number;
  co2: number;
}

export interface DailyDataPoint {
  day: string;
  aqi: number;
  pm25: number;
  category: AqiCategory;
}

export interface CityAirProfile {
  id: string;
  city: string;
  country: string;
  station: string;
  aqi: number;
  category: AqiCategory;
  pm25: number;
  pm10: number;
  co2: number;
  no2: number;
  o3: number;
  so2: number;
  co: number;
  temperatureC: number;
  humidityPct: number;
  windKmh: number;
  primaryPollutant: string;
  summary: string;
  isCustomSimulated?: boolean;
  hourlyTrend: HourlyDataPoint[];
  weeklyTrend: DailyDataPoint[];
}

export interface CategoryMeta {
  label: AqiCategory;
  range: string;
  shortStatus: string;
  description: string;
  textColor: string;
  bgSurface: string;
  borderColor: string;
  accentHex: string;
  barClass: string;
  outdoorAdvice: string;
  indoorAdvice: string;
  maskAdvice: string;
  sensitiveAdvice: string;
}

export interface PollutantGuide {
  key: "pm25" | "pm10" | "co2" | "no2" | "o3" | "so2" | "co";
  name: string;
  formula: string;
  unit: string;
  guideline: number;
  guidelineLabel: string;
  simpleTitle: string;
  plainExplanation: string;
  commonSources: string;
}

export const CATEGORY_META: Record<AqiCategory, CategoryMeta> = {
  Good: {
    label: "Good",
    range: "0 – 50 AQI",
    shortStatus: "Clean & Fresh",
    description:
      "Air quality is crisp and clean with minimal airborne particles. Great conditions for outdoor activities and natural ventilation.",
    textColor: "text-emerald-800",
    bgSurface: "bg-emerald-50",
    borderColor: "border-emerald-200",
    accentHex: "#059669",
    barClass: "bg-emerald-600",
    outdoorAdvice: "Ideal for running, cycling, playground time, and long walks.",
    indoorAdvice: "Open windows to bring fresh outdoor air inside and keep indoor CO2 low.",
    maskAdvice: "No pollution mask needed for everyday outdoor travel.",
    sensitiveAdvice: "Safe for children, seniors, and people with mild respiratory conditions.",
  },
  Moderate: {
    label: "Moderate",
    range: "51 – 100 AQI",
    shortStatus: "Acceptable",
    description:
      "Air quality is generally acceptable for most people, though slight haze or traffic emissions may affect very sensitive individuals.",
    textColor: "text-sky-800",
    bgSurface: "bg-sky-50",
    borderColor: "border-sky-200",
    accentHex: "#0284C7",
    barClass: "bg-sky-600",
    outdoorAdvice: "Outdoor exercise is fine for most people; avoid busy traffic intersections during rush hour.",
    indoorAdvice: "Ventilate rooms during midday or early afternoon when air circulation improves.",
    maskAdvice: "Optional for commuters on high-traffic roads or anyone sensitive to dust.",
    sensitiveAdvice: "People with asthma should keep reliever inhalers handy during intense outdoor workouts.",
  },
  Poor: {
    label: "Poor",
    range: "101 – 200 AQI",
    shortStatus: "Sensitive Alert",
    description:
      "Fine particles and urban gases are elevated enough to irritate airways during prolonged outdoor exertion.",
    textColor: "text-amber-800",
    bgSurface: "bg-amber-50",
    borderColor: "border-amber-200",
    accentHex: "#D97706",
    barClass: "bg-amber-600",
    outdoorAdvice: "Shorten intense outdoor workouts and shift strenuous cardio indoors.",
    indoorAdvice: "Keep street-facing windows closed during peak traffic; run a HEPA air purifier if available.",
    maskAdvice: "Wear a snug N95 or KN95 mask when commuting along dusty or congested streets.",
    sensitiveAdvice: "Children, older adults, and anyone with asthma or heart disease should limit outdoor exposure.",
  },
  "Very Poor": {
    label: "Very Poor",
    range: "201+ AQI",
    shortStatus: "Health Warning",
    description:
      "High pollution levels affect everyone. Prolonged exposure can cause coughing, throat irritation, and breathing fatigue.",
    textColor: "text-rose-800",
    bgSurface: "bg-rose-50",
    borderColor: "border-rose-200",
    accentHex: "#DC2626",
    barClass: "bg-rose-600",
    outdoorAdvice: "Avoid outdoor workouts and minimize unnecessary time outside until air clears.",
    indoorAdvice: "Seal window gaps, use indoor air filtration on medium-high, and avoid burning candles or incense.",
    maskAdvice: "Wear a well-fitted N95 / FFP2 respirator whenever stepping outdoors.",
    sensitiveAdvice: "Sensitive groups should stay indoors, monitor symptoms closely, and follow medical guidance.",
  },
};

export function getCategoryFromAqi(aqi: number): AqiCategory {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 200) return "Poor";
  return "Very Poor";
}

export const POLLUTANT_GUIDES: PollutantGuide[] = [
  {
    key: "pm25",
    name: "Fine Particulate Matter",
    formula: "PM2.5",
    unit: "µg/m³",
    guideline: 15,
    guidelineLabel: "WHO 24h ref: 15 µg/m³",
    simpleTitle: "Tiny invisible dust & smoke specks",
    plainExplanation:
      "Microscopic particles about 30 times thinner than a human hair. Because they are so tiny, they can travel deep into lungs when breathed in.",
    commonSources: "Vehicle exhaust, power plants, wood smoke, and cooking fumes.",
  },
  {
    key: "pm10",
    name: "Coarse Particulate Matter",
    formula: "PM10",
    unit: "µg/m³",
    guideline: 45,
    guidelineLabel: "WHO 24h ref: 45 µg/m³",
    simpleTitle: "Road dust, pollen & construction grit",
    plainExplanation:
      "Larger airborne specks you might notice as light haze or dust on windowsills. They mostly irritate the nose, throat, and eyes.",
    commonSources: "Unpaved roads, construction sites, windblown soil, and pollen.",
  },
  {
    key: "co2",
    name: "Carbon Dioxide",
    formula: "CO₂",
    unit: "ppm",
    guideline: 450,
    guidelineLabel: "Ambient baseline: ~420 ppm",
    simpleTitle: "Air freshness & ventilation indicator",
    plainExplanation:
      "A natural gas exhaled when we breathe and released when fuel burns. Outdoors it averages ~420 ppm; higher levels indoors make rooms feel stuffy and tiring.",
    commonSources: "Fossil fuel combustion, dense city traffic, and poorly ventilated rooms.",
  },
  {
    key: "no2",
    name: "Nitrogen Dioxide",
    formula: "NO₂",
    unit: "ppb",
    guideline: 25,
    guidelineLabel: "24h guideline: 25 ppb",
    simpleTitle: "Traffic & engine exhaust gas",
    plainExplanation:
      "A sharp-smelling gas created whenever fuel burns at high temperatures. High amounts near busy roads can irritate airways.",
    commonSources: "Cars, diesel trucks, buses, and gas-powered heating.",
  },
  {
    key: "o3",
    name: "Ground-Level Ozone",
    formula: "O₃",
    unit: "ppb",
    guideline: 50,
    guidelineLabel: "8h guideline: 50 ppb",
    simpleTitle: "Sun-baked urban smog",
    plainExplanation:
      "Unlike the helpful ozone layer high in the sky, ground-level ozone forms on sunny afternoons when traffic fumes react with sunlight.",
    commonSources: "Sunlight reacting with vehicle exhaust and industrial vapors.",
  },
  {
    key: "so2",
    name: "Sulfur Dioxide",
    formula: "SO₂",
    unit: "ppb",
    guideline: 15,
    guidelineLabel: "24h guideline: 15 ppb",
    simpleTitle: "Industrial & fuel-burning gas",
    plainExplanation:
      "A colorless gas released when coal or heavy oil containing sulfur is burned. Even brief spikes can feel harsh on sensitive lungs.",
    commonSources: "Coal power stations, shipping ports, and metal refineries.",
  },
  {
    key: "co",
    name: "Carbon Monoxide",
    formula: "CO",
    unit: "ppm",
    guideline: 4,
    guidelineLabel: "24h guideline: 4 ppm",
    simpleTitle: "Incomplete fuel-burning gas",
    plainExplanation:
      "An odorless gas formed when fuel does not burn completely. Outdoors it stays low except near idling traffic jams or tunnels.",
    commonSources: "Idling vehicles, generators, and charcoal or gas heaters.",
  },
];

function createHourlySeries(
  baseAqi: number,
  basePm25: number,
  basePm10: number,
  baseCo2: number,
  seed: number
): HourlyDataPoint[] {
  const labels = [
    "00:00", "02:00", "04:00", "06:00", "08:00", "10:00",
    "12:00", "14:00", "16:00", "18:00", "20:00", "22:00",
  ];
  // Realistic diurnal curve: lower pre-dawn, morning commute bump, midday dip, evening commute peak
  const curve = [0.84, 0.8, 0.78, 0.88, 1.08, 1.03, 0.94, 0.91, 0.98, 1.14, 1.1, 0.96];

  return labels.map((hour, idx) => {
    const wave = 1 + Math.sin(idx * 0.9 + seed) * 0.05;
    const factor = curve[idx] * wave;
    return {
      hour,
      aqi: Math.max(8, Math.round(baseAqi * factor)),
      pm25: Math.max(2, Number((basePm25 * factor).toFixed(1))),
      pm10: Math.max(4, Number((basePm10 * factor).toFixed(1))),
      co2: Math.max(395, Math.round(baseCo2 + (factor - 1) * 45)),
    };
  });
}

function createWeeklySeries(baseAqi: number, basePm25: number, seed: number): DailyDataPoint[] {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const offsets = [-0.12, -0.06, 0.04, 0.1, 0.08, -0.09, 0];

  return days.map((day, idx) => {
    const wave = 1 + offsets[idx] + Math.cos(idx + seed) * 0.04;
    const aqi = Math.max(10, Math.round(baseAqi * wave));
    const pm25 = Math.max(2.5, Number((basePm25 * wave).toFixed(1)));
    return {
      day,
      aqi,
      pm25,
      category: getCategoryFromAqi(aqi),
    };
  });
}

export const DEMO_CITIES: CityAirProfile[] = [
  {
    id: "zurich",
    city: "Zurich",
    country: "Switzerland",
    station: "Lakefront Botanical Station (Sample)",
    aqi: 24,
    category: "Good",
    pm25: 5.4,
    pm10: 11.2,
    co2: 416,
    no2: 9,
    o3: 28,
    so2: 2,
    co: 0.3,
    temperatureC: 14,
    humidityPct: 58,
    windKmh: 16,
    primaryPollutant: "O₃ (Ozone)",
    summary: "Alpine breeze keeps particulate matter very low across parks and lakeside neighborhoods.",
    hourlyTrend: createHourlySeries(24, 5.4, 11.2, 416, 1),
    weeklyTrend: createWeeklySeries(24, 5.4, 1),
  },
  {
    id: "seattle",
    city: "Seattle",
    country: "United States",
    station: "Puget Sound Canopy Monitor (Sample)",
    aqi: 34,
    category: "Good",
    pm25: 7.8,
    pm10: 15.6,
    co2: 422,
    no2: 12,
    o3: 31,
    so2: 3,
    co: 0.4,
    temperatureC: 16,
    humidityPct: 68,
    windKmh: 19,
    primaryPollutant: "PM2.5",
    summary: "Coastal marine air and light rainfall keep fine dust minimal throughout the city.",
    hourlyTrend: createHourlySeries(34, 7.8, 15.6, 422, 2),
    weeklyTrend: createWeeklySeries(34, 7.8, 2),
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    country: "India",
    station: "Cubbon Park Civic Station (Sample)",
    aqi: 68,
    category: "Moderate",
    pm25: 21.5,
    pm10: 46.8,
    co2: 448,
    no2: 24,
    o3: 38,
    so2: 6,
    co: 0.8,
    temperatureC: 24,
    humidityPct: 54,
    windKmh: 13,
    primaryPollutant: "PM10 & PM2.5",
    summary: "Tree cover helps disperse emissions, though afternoon traffic corridors add moderate road dust.",
    hourlyTrend: createHourlySeries(68, 21.5, 46.8, 448, 3),
    weeklyTrend: createWeeklySeries(68, 21.5, 3),
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    station: "Thames Valley Urban Site (Sample)",
    aqi: 58,
    category: "Moderate",
    pm25: 15.2,
    pm10: 28.4,
    co2: 438,
    no2: 27,
    o3: 35,
    so2: 4,
    co: 0.6,
    temperatureC: 13,
    humidityPct: 71,
    windKmh: 17,
    primaryPollutant: "NO₂",
    summary: "Generally comfortable air with slightly higher nitrogen dioxide near central commuter avenues.",
    hourlyTrend: createHourlySeries(58, 15.2, 28.4, 438, 4),
    weeklyTrend: createWeeklySeries(58, 15.2, 4),
  },
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    station: "Shinjuku Green Belt Station (Sample)",
    aqi: 62,
    category: "Moderate",
    pm25: 17.4,
    pm10: 32.0,
    co2: 441,
    no2: 22,
    o3: 41,
    so2: 5,
    co: 0.6,
    temperatureC: 19,
    humidityPct: 56,
    windKmh: 14,
    primaryPollutant: "O₃ & PM2.5",
    summary: "Clear visibility with mild afternoon ozone formation from sunny urban skies.",
    hourlyTrend: createHourlySeries(62, 17.4, 32.0, 441, 5),
    weeklyTrend: createWeeklySeries(62, 17.4, 5),
  },
  {
    id: "singapore",
    city: "Singapore",
    country: "Singapore",
    station: "Marina Garden Sensor Hub (Sample)",
    aqi: 72,
    category: "Moderate",
    pm25: 22.4,
    pm10: 41.2,
    co2: 446,
    no2: 21,
    o3: 39,
    so2: 8,
    co: 0.7,
    temperatureC: 30,
    humidityPct: 78,
    windKmh: 11,
    primaryPollutant: "PM2.5",
    summary: "Warm tropical humidity slows vertical mixing slightly, keeping particulate levels moderate.",
    hourlyTrend: createHourlySeries(72, 22.4, 41.2, 446, 6),
    weeklyTrend: createWeeklySeries(72, 22.4, 6),
  },
  {
    id: "mumbai",
    city: "Mumbai",
    country: "India",
    station: "Bandra Coastal Corridor (Sample)",
    aqi: 142,
    category: "Poor",
    pm25: 53.6,
    pm10: 108.4,
    co2: 479,
    no2: 39,
    o3: 48,
    so2: 14,
    co: 1.4,
    temperatureC: 29,
    humidityPct: 67,
    windKmh: 9,
    primaryPollutant: "PM2.5 & PM10",
    summary: "Coastal humidity mixed with construction dust and heavy traffic pushes particulates into the Poor tier.",
    hourlyTrend: createHourlySeries(142, 53.6, 108.4, 479, 7),
    weeklyTrend: createWeeklySeries(142, 53.6, 7),
  },
  {
    id: "los-angeles",
    city: "Los Angeles",
    country: "United States",
    station: "Basin Foothill Monitor (Sample)",
    aqi: 128,
    category: "Poor",
    pm25: 44.2,
    pm10: 82.5,
    co2: 468,
    no2: 37,
    o3: 68,
    so2: 7,
    co: 1.2,
    temperatureC: 26,
    humidityPct: 39,
    windKmh: 8,
    primaryPollutant: "O₃ (Ground Ozone)",
    summary: "Warm sunshine and mountain basin geography trap highway exhaust and elevate afternoon ozone.",
    hourlyTrend: createHourlySeries(128, 44.2, 82.5, 468, 8),
    weeklyTrend: createWeeklySeries(128, 44.2, 8),
  },
  {
    id: "mexico-city",
    city: "Mexico City",
    country: "Mexico",
    station: "Chapultepec Valley Station (Sample)",
    aqi: 156,
    category: "Poor",
    pm25: 61.0,
    pm10: 116.0,
    co2: 486,
    no2: 44,
    o3: 71,
    so2: 11,
    co: 1.6,
    temperatureC: 23,
    humidityPct: 44,
    windKmh: 7,
    primaryPollutant: "O₃ & PM2.5",
    summary: "High-altitude valley inversions hold morning traffic emissions close to street level.",
    hourlyTrend: createHourlySeries(156, 61.0, 116.0, 486, 9),
    weeklyTrend: createWeeklySeries(156, 61.0, 9),
  },
  {
    id: "new-delhi",
    city: "New Delhi",
    country: "India",
    station: "Central Urban Observatory (Sample)",
    aqi: 264,
    category: "Very Poor",
    pm25: 138.4,
    pm10: 242.0,
    co2: 534,
    no2: 58,
    o3: 54,
    so2: 19,
    co: 2.3,
    temperatureC: 18,
    humidityPct: 64,
    windKmh: 5,
    primaryPollutant: "PM2.5",
    summary: "Calm winter winds and trapped regional smoke create dense particulate haze near ground level.",
    hourlyTrend: createHourlySeries(264, 138.4, 242.0, 534, 10),
    weeklyTrend: createWeeklySeries(264, 138.4, 10),
  },
  {
    id: "lahore",
    city: "Lahore",
    country: "Pakistan",
    station: "Canal Park Monitoring Post (Sample)",
    aqi: 248,
    category: "Very Poor",
    pm25: 126.8,
    pm10: 218.5,
    co2: 522,
    no2: 52,
    o3: 49,
    so2: 17,
    co: 2.1,
    temperatureC: 17,
    humidityPct: 69,
    windKmh: 4,
    primaryPollutant: "PM2.5",
    summary: "Low wind speeds and evening temperature inversions concentrate fine smoke particles.",
    hourlyTrend: createHourlySeries(248, 126.8, 218.5, 522, 11),
    weeklyTrend: createWeeklySeries(248, 126.8, 11),
  },
  {
    id: "cairo",
    city: "Cairo",
    country: "Egypt",
    station: "Nile Delta Urban Site (Sample)",
    aqi: 216,
    category: "Very Poor",
    pm25: 94.5,
    pm10: 236.0,
    co2: 505,
    no2: 49,
    o3: 57,
    so2: 16,
    co: 1.9,
    temperatureC: 25,
    humidityPct: 41,
    windKmh: 10,
    primaryPollutant: "PM10 & PM2.5",
    summary: "Desert dust plumes combined with dense urban traffic raise both coarse and fine particle readings.",
    hourlyTrend: createHourlySeries(216, 94.5, 236.0, 505, 12),
    weeklyTrend: createWeeklySeries(216, 94.5, 12),
  },
];

export function buildDemoCityProfile(rawCityInput: string): CityAirProfile {
  const cleaned = rawCityInput.trim().replace(/\s+/g, " ");
  const normalized = cleaned.toLowerCase();

  const existing = DEMO_CITIES.find(
    (c) =>
      c.city.toLowerCase() === normalized ||
      `${c.city}, ${c.country}`.toLowerCase() === normalized
  );
  if (existing) return existing;

  // Deterministic hash so searching a custom city always produces consistent sample data
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) % 10000;
  }

  const displayCity = cleaned
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  // Spread deterministic demo values across Good / Moderate / Poor ranges
  const buckets = [38, 76, 134, 218];
  const baseBucket = buckets[hash % buckets.length];
  const aqi = Math.max(18, baseBucket + (hash % 23) - 10);
  const category = getCategoryFromAqi(aqi);

  const pm25 = Number((aqi * 0.42 + (hash % 7)).toFixed(1));
  const pm10 = Number((pm25 * 1.95 + 6).toFixed(1));
  const co2 = Math.round(415 + aqi * 0.45);
  const no2 = Math.round(10 + aqi * 0.21);
  const o3 = Math.round(25 + (hash % 32));
  const so2 = Math.round(3 + aqi * 0.06);
  const co = Number((0.3 + aqi * 0.008).toFixed(1));

  return {
    id: `custom-${normalized.replace(/[^a-z0-9]+/g, "-")}`,
    city: displayCity,
    country: "Custom City Search",
    station: `Simulated Sample Profile for ${displayCity}`,
    aqi,
    category,
    pm25,
    pm10,
    co2,
    no2,
    o3,
    so2,
    co,
    temperatureC: 16 + (hash % 15),
    humidityPct: 42 + (hash % 34),
    windKmh: 6 + (hash % 14),
    primaryPollutant: pm25 > 35 ? "PM2.5" : "O₃ & PM10",
    summary: `Sample educational profile generated for ${displayCity}. Values illustrate how ${category.toLowerCase()} air quality behaves across daily rush hours.`,
    isCustomSimulated: true,
    hourlyTrend: createHourlySeries(aqi, pm25, pm10, co2, hash % 15),
    weeklyTrend: createWeeklySeries(aqi, pm25, hash % 15),
  };
}

export const BEGINNER_AWARENESS_TIPS = [
  {
    title: "Check AQI before outdoor exercise",
    detail:
      "When you run or cycle, you breathe 10 to 20 times more air per minute. Shifting workouts to early morning or indoors on Poor days protects your lungs.",
  },
  {
    title: "Watch indoor CO₂ in closed rooms",
    detail:
      "Even when outdoor dust is low, crowded bedrooms or study rooms can exceed 1,000 ppm CO₂. Cracking two opposite windows for 10 minutes refreshes indoor air.",
  },
  {
    title: "Step back from idling traffic",
    detail:
      "Pollution levels drop sharply just 50–100 meters away from major highways. Walking along tree-lined side streets cuts exhaust exposure significantly.",
  },
  {
    title: "Choose N95 or KN95 over cloth masks for haze",
    detail:
      "Standard cloth or loose surgical masks let tiny PM2.5 particles slip around the edges. Properly fitted N95/KN95 respirators filter at least 95% of fine particles.",
  },
  {
    title: "Ventilate when cooking indoors",
    detail:
      "Frying or gas stove cooking creates sharp indoor spikes in PM2.5 and NO₂. Turning on a kitchen exhaust hood or opening a window clears fumes quickly.",
  },
  {
    title: "Support urban trees and clean transit",
    detail:
      "Street trees trap coarse dust on leaves while shaded corridors reduce ground-level ozone formation. Walking, cycling, or shared transit cuts local emissions.",
  },
];
