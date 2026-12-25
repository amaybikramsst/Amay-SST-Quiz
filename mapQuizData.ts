import { INDIA_MAP_QUESTIONS_100 } from "../data/indiaMapQuestions100";
export type MapRegionId =
  | "thar_desert" | "rajasthan" | "gujarat" | "punjab_haryana" | "himachal_uttarakhand"
  | "jammu_ladakh" | "uttar_pradesh" | "bihar" | "jharkhand" | "west_bengal" | "sundarbans"
  | "odisha_chilika" | "chhattisgarh" | "madhya_pradesh" | "maharashtra" | "western_ghats"
  | "deccan_plateau" | "telangana_ap" | "karnataka" | "kerala" | "tamil_nadu"
  | "northeast_india" | "chota_nagpur" | "ganga_plain" | "narmada_tapti";

export interface GeoSpotPreset {
  id: MapRegionId;
  label: string;
  xPct: number;
  yPct: number;
  radiusPct: number;
  aliases: string[];
  explanation: string;
}

export interface MapQuestionItem {
  id: string;
  prompt: string;
  targetLabel: string;
  category: "Physiography" | "States & Capitals" | "Rivers & Lakes" | "Borders & Coasts";
  difficulty: 0 | 1 | 2 | 3;
  xPct: number;
  yPct: number;
  radiusPct: number;
  regionId?: MapRegionId;
  hint?: string;
  explanation?: string;
  isCustom?: boolean;
}

export interface MapTapMatchResult {
  isHit: boolean;
  distancePct: number;
  accuracyScore: number;
  feedbackTitle: string;
  feedbackDetail: string;
}

export const INDIA_GEO_PRESETS: GeoSpotPreset[] = [
  { id: "thar_desert", label: "Thar Desert", xPct: 13.4, yPct: 37.2, radiusPct: 9.5, aliases: ["thar", "great indian desert", "desert"], explanation: "Western Rajasthan, northwest of Aravalli." },
  { id: "rajasthan", label: "Rajasthan", xPct: 21.9, yPct: 37.8, radiusPct: 10.5, aliases: ["rajasthan", "jaipur", "aravalli"], explanation: "Largest state by area in India." },
  { id: "gujarat", label: "Gujarat", xPct: 14.7, yPct: 51.1, radiusPct: 9.5, aliases: ["gujarat", "rann of kutch", "gir", "ahmedabad"], explanation: "Western coast state with Kutch and Kathiawar." },
  { id: "jammu_ladakh", label: "Jammu, Kashmir & Ladakh", xPct: 30.4, yPct: 13.7, radiusPct: 11, aliases: ["ladakh", "jammu", "kashmir", "srinagar", "leh"], explanation: "Northern Himalayan and trans-Himalayan region." },
  { id: "himachal_uttarakhand", label: "Himachal Pradesh & Uttarakhand", xPct: 35.1, yPct: 23.7, radiusPct: 8.5, aliases: ["himachal", "shimla", "uttarakhand", "dehradun"], explanation: "Western/central Himalayan states." },
  { id: "punjab_haryana", label: "Punjab & Haryana", xPct: 28.2, yPct: 26.3, radiusPct: 8, aliases: ["punjab", "haryana", "chandigarh", "amritsar"], explanation: "Indo-Gangetic plain states." },
  { id: "uttar_pradesh", label: "Uttar Pradesh", xPct: 43.3, yPct: 37.2, radiusPct: 9.5, aliases: ["uttar pradesh", "lucknow", "varanasi", "prayagraj"], explanation: "Central Ganga plain state." },
  { id: "bihar", label: "Bihar", xPct: 59, yPct: 41.3, radiusPct: 7.5, aliases: ["bihar", "patna", "champaran", "buxar"], explanation: "Middle-lower Ganga plain state." },
  { id: "chota_nagpur", label: "Chota Nagpur Plateau", xPct: 58, yPct: 48, radiusPct: 8.5, aliases: ["chota nagpur", "damodar"], explanation: "Mineral-rich plateau in eastern India." },
  { id: "jharkhand", label: "Jharkhand", xPct: 58, yPct: 47.4, radiusPct: 8, aliases: ["jharkhand", "ranchi", "jamshedpur", "bokaro"], explanation: "Chota Nagpur Plateau state south of Bihar." },
  { id: "sundarbans", label: "Sundarbans Delta", xPct: 69.3, yPct: 52.4, radiusPct: 8, aliases: ["sundarbans", "mangrove", "hooghly"], explanation: "Mangrove delta at the Ganga-Brahmaputra mouth." },
  { id: "west_bengal", label: "West Bengal", xPct: 65.9, yPct: 47.7, radiusPct: 8.5, aliases: ["west bengal", "kolkata", "calcutta", "haldia"], explanation: "Eastern state stretching from Himalayas to Bay of Bengal." },
  { id: "odisha_chilika", label: "Odisha & Chilika Lake", xPct: 58, yPct: 59.2, radiusPct: 8.5, aliases: ["odisha", "chilika", "hirakud", "paradip", "bhubaneswar"], explanation: "Eastern coast state with Chilika Lake and Mahanadi." },
  { id: "madhya_pradesh", label: "Madhya Pradesh", xPct: 36.4, yPct: 48, radiusPct: 10, aliases: ["madhya pradesh", "bhopal", "indore", "sanchi", "kanha"], explanation: "Central Indian state between Vindhya and Satpura." },
  { id: "narmada_tapti", label: "Narmada & Tapti Belt", xPct: 28.2, yPct: 52.6, radiusPct: 8.5, aliases: ["narmada", "tapti", "sardar sarovar"], explanation: "West-flowing rift valley rivers." },
  { id: "chhattisgarh", label: "Chhattisgarh", xPct: 47.7, yPct: 54.4, radiusPct: 8.5, aliases: ["chhattisgarh", "raipur", "bhilai", "bailadila"], explanation: "East-central plateau state." },
  { id: "western_ghats", label: "Western Ghats", xPct: 24.4, yPct: 71.3, radiusPct: 10, aliases: ["western ghats", "sahyadri", "goa", "marmagao"], explanation: "Mountain range parallel to Arabian Sea coast." },
  { id: "maharashtra", label: "Maharashtra", xPct: 27.9, yPct: 60.1, radiusPct: 9.5, aliases: ["maharashtra", "mumbai", "pune", "nagpur"], explanation: "Northwestern Deccan Plateau and Konkan coast." },
  { id: "deccan_plateau", label: "Deccan Plateau", xPct: 33.5, yPct: 66.6, radiusPct: 11.5, aliases: ["deccan", "peninsular plateau"], explanation: "Elevated triangular plateau of peninsular India." },
  { id: "telangana_ap", label: "Telangana & Andhra Pradesh", xPct: 39.5, yPct: 67.8, radiusPct: 9.5, aliases: ["telangana", "andhra pradesh", "hyderabad", "visakhapatnam", "nagarjuna sagar"], explanation: "Southeastern Deccan and Krishna-Godavari coast." },
  { id: "karnataka", label: "Karnataka", xPct: 28.2, yPct: 73.6, radiusPct: 8.5, aliases: ["karnataka", "bengaluru", "mangalore", "hampi", "kudremukh"], explanation: "Southwestern peninsular state." },
  { id: "kerala", label: "Kerala", xPct: 30.4, yPct: 86, radiusPct: 7.5, aliases: ["kerala", "kochi", "thiruvananthapuram", "lakshadweep"], explanation: "Malabar coast strip in southwest India." },
  { id: "tamil_nadu", label: "Tamil Nadu", xPct: 37, yPct: 84.2, radiusPct: 8.5, aliases: ["tamil nadu", "chennai", "madras", "tuticorin", "mettur", "kanyakumari"], explanation: "Southeastern tip along Coromandel coast." },
  { id: "northeast_india", label: "North-East India & Brahmaputra", xPct: 82.8, yPct: 39.7, radiusPct: 10.5, aliases: ["assam", "brahmaputra", "arunachal", "meghalaya", "manipur", "mizoram", "nagaland", "tripura", "digboi"], explanation: "North-Eastern states drained by Brahmaputra." },
  { id: "ganga_plain", label: "Northern / Ganga Plain", xPct: 49.2, yPct: 39.4, radiusPct: 11, aliases: ["ganga", "northern plain", "alluvial plain"], explanation: "Fertile alluvial plain of northern India." },
];

const INDIA_MERC_KX = 3.1485284052019167;
const INDIA_MERC_KRAD = 180.39738929512575;
const INDIA_MERC_X0 = -210.6666666666667;
const INDIA_MERC_Y0 = 129.5705359666137;
const INDIA_SVG_H = 112;

export function clampPct(val: number): number {
  if (!Number.isFinite(val)) return 50;
  return Math.max(4, Math.min(96, Number(val.toFixed(1))));
}

export function latLonToMapPct(lat: number, lon: number): { xPct: number; yPct: number } {
  const safeLat = Math.max(5, Math.min(39, lat));
  const safeLon = Math.max(66, Math.min(99, lon));
  const mercY = Math.log(Math.tan(Math.PI / 4 + (safeLat * Math.PI) / 360));
  const svgX = INDIA_MERC_X0 + INDIA_MERC_KX * safeLon;
  const svgY = INDIA_MERC_Y0 - INDIA_MERC_KRAD * mercY;
  return { xPct: clampPct(svgX), yPct: clampPct((svgY / INDIA_SVG_H) * 100) };
}

interface LandmarkEntry {
  label: string;
  lat: number;
  lon: number;
  radiusPct: number;
  regionId: MapRegionId;
  category: MapQuestionItem["category"];
  explanation: string;
}

const INDIA_LANDMARK_GAZETTEER: LandmarkEntry[] = [
  { label: "Champaran (Bihar)", lat: 26.65, lon: 84.91, radiusPct: 6.5, regionId: "bihar", category: "States & Capitals", explanation: "Gandhi's 1917 Indigo Satyagraha in northern Bihar." },
  { label: "Kheda (Gujarat)", lat: 22.75, lon: 72.69, radiusPct: 6.5, regionId: "gujarat", category: "States & Capitals", explanation: "1918 peasant Satyagraha in Gujarat." },
  { label: "Ahmedabad (Gujarat)", lat: 23.02, lon: 72.57, radiusPct: 6.5, regionId: "gujarat", category: "States & Capitals", explanation: "1918 Cotton Mill Workers Satyagraha & Sabarmati." },
  { label: "Amritsar (Punjab)", lat: 31.63, lon: 74.87, radiusPct: 6.5, regionId: "punjab_haryana", category: "States & Capitals", explanation: "Jallianwala Bagh site (1919) in Punjab." },
  { label: "Chauri Chaura (Uttar Pradesh)", lat: 26.65, lon: 83.59, radiusPct: 6.5, regionId: "uttar_pradesh", category: "States & Capitals", explanation: "1922 movement event near Gorakhpur, UP." },
  { label: "Dandi (Gujarat)", lat: 20.89, lon: 72.81, radiusPct: 6.5, regionId: "gujarat", category: "Borders & Coasts", explanation: "Salt March endpoint (1930) on Gujarat coast." },
  { label: "Calcutta / Kolkata (West Bengal)", lat: 22.57, lon: 88.36, radiusPct: 6.5, regionId: "west_bengal", category: "States & Capitals", explanation: "September 1920 INC session." },
  { label: "Nagpur (Maharashtra)", lat: 21.15, lon: 79.09, radiusPct: 6.5, regionId: "maharashtra", category: "States & Capitals", explanation: "December 1920 INC session." },
  { label: "Madras / Chennai (Tamil Nadu)", lat: 13.08, lon: 80.27, radiusPct: 6.5, regionId: "tamil_nadu", category: "Borders & Coasts", explanation: "1927 INC session and major port." },
  { label: "Hirakud Dam (Odisha)", lat: 21.57, lon: 83.87, radiusPct: 6.5, regionId: "odisha_chilika", category: "Rivers & Lakes", explanation: "Dam across Mahanadi River in Odisha." },
  { label: "Bhakra Nangal Dam (HP / Punjab)", lat: 31.41, lon: 76.43, radiusPct: 6.5, regionId: "himachal_uttarakhand", category: "Rivers & Lakes", explanation: "Dam on Sutlej River." },
  { label: "Tehri Dam (Uttarakhand)", lat: 30.38, lon: 78.48, radiusPct: 6.5, regionId: "himachal_uttarakhand", category: "Rivers & Lakes", explanation: "Tallest dam in India on Bhagirathi." },
  { label: "Sardar Sarovar Dam (Gujarat)", lat: 21.83, lon: 73.75, radiusPct: 6.5, regionId: "gujarat", category: "Rivers & Lakes", explanation: "Dam on Narmada River." },
  { label: "Nagarjuna Sagar Dam (Telangana / AP)", lat: 16.57, lon: 79.31, radiusPct: 6.5, regionId: "telangana_ap", category: "Rivers & Lakes", explanation: "Dam across Krishna River." },
  { label: "Kandla Port (Gujarat)", lat: 23.03, lon: 70.22, radiusPct: 6.5, regionId: "gujarat", category: "Borders & Coasts", explanation: "Tidal port in Gulf of Kutch." },
  { label: "Mumbai Port (Maharashtra)", lat: 18.95, lon: 72.84, radiusPct: 6.5, regionId: "maharashtra", category: "Borders & Coasts", explanation: "Major western seaport." },
  { label: "Visakhapatnam Port (Andhra Pradesh)", lat: 17.69, lon: 83.28, radiusPct: 6.5, regionId: "telangana_ap", category: "Borders & Coasts", explanation: "Deepest landlocked port of India." },
  { label: "Paradip Port (Odisha)", lat: 20.26, lon: 86.67, radiusPct: 6.5, regionId: "odisha_chilika", category: "Borders & Coasts", explanation: "Major eastern port in Odisha." },
  { label: "Patna (Bihar)", lat: 25.59, lon: 85.14, radiusPct: 6.5, regionId: "bihar", category: "States & Capitals", explanation: "Capital of Bihar on the Ganga." },
  { label: "New Delhi", lat: 28.61, lon: 77.21, radiusPct: 6.5, regionId: "punjab_haryana", category: "States & Capitals", explanation: "Capital of India." },
  { label: "Digboi Oilfield (Assam)", lat: 27.39, lon: 95.62, radiusPct: 7, regionId: "northeast_india", category: "Physiography", explanation: "Oldest operating oilfield in India." },
  { label: "Bokaro (Jharkhand)", lat: 23.67, lon: 86.15, radiusPct: 6.5, regionId: "jharkhand", category: "Physiography", explanation: "Steel and coal hub in Jharkhand." },
  { label: "Bhilai (Chhattisgarh)", lat: 21.19, lon: 81.35, radiusPct: 6.5, regionId: "chhattisgarh", category: "Physiography", explanation: "Major steel plant in Chhattisgarh." },
  { label: "Bengaluru (Karnataka)", lat: 12.97, lon: 77.59, radiusPct: 6.5, regionId: "karnataka", category: "States & Capitals", explanation: "Capital of Karnataka." },
  { label: "Kanyakumari (Tamil Nadu)", lat: 8.09, lon: 77.54, radiusPct: 6.5, regionId: "tamil_nadu", category: "Borders & Coasts", explanation: "Southernmost tip of mainland India." },
];

let cachedBundled100: MapQuestionItem[] | null = null;

export function getBundled100MapQuestions(): MapQuestionItem[] {
  if (cachedBundled100) return cachedBundled100;
  const templates = [
    (l: string) => `Locate ${l} on the map of India`,
    (l: string) => `Tap the exact spot for ${l}`,
    (l: string) => `CBSE Map Work: Identify ${l}`,
    (l: string) => `Where is ${l} situated?`,
  ];
  const items: MapQuestionItem[] = [];
  for (let i = 0; i < 100; i++) {
    const lm = INDIA_LANDMARK_GAZETTEER[i % INDIA_LANDMARK_GAZETTEER.length];
    const cycle = Math.floor(i / INDIA_LANDMARK_GAZETTEER.length);
    const proj = latLonToMapPct(lm.lat, lm.lon);
    const base = templates[i % templates.length](lm.label);
    items.push({
      id: `map_100_${String(i + 1).padStart(3, "0")}`,
      prompt: cycle === 0 ? base : `${base} (${cycle === 1 ? "Board Set" : "Revision"})`,
      targetLabel: lm.label,
      category: lm.category,
      difficulty: (i % 4) as 0 | 1 | 2 | 3,
      xPct: proj.xPct,
      yPct: proj.yPct,
      radiusPct: lm.radiusPct,
      regionId: lm.regionId,
      hint: lm.label,
      explanation: lm.explanation,
    });
  }
  cachedBundled100 = items;
  return items;
}

export const BUILTIN_MAP_QUESTIONS: MapQuestionItem[] = [
  { id: "map_thar_1", prompt: "Where is the Thar Desert located?", targetLabel: "Thar Desert", category: "Physiography", difficulty: 0, xPct: 13.4, yPct: 37.2, radiusPct: 9.5, regionId: "thar_desert", explanation: "Western Rajasthan, northwest of Aravalli." },
  { id: "map_sundarbans_1", prompt: "Tap the Sundarbans delta region", targetLabel: "Sundarbans Delta", category: "Physiography", difficulty: 1, xPct: 69.3, yPct: 52.4, radiusPct: 8.5, regionId: "sundarbans", explanation: "Southern delta of West Bengal." },
  { id: "map_western_ghats_1", prompt: "Tap along the Western Ghats", targetLabel: "Western Ghats", category: "Physiography", difficulty: 1, xPct: 24.4, yPct: 71.3, radiusPct: 10, regionId: "western_ghats", explanation: "Parallel to India's western coast." },
];

const CUSTOM_MAP_STORAGE_KEY = "amaysst_custom_map_questions_v1";

export function loadCustomMapQuestions(): MapQuestionItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_MAP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && (typeof item.prompt === "string" || typeof item.Map_Question === "string"))
      .map((item, idx) => {
        const prompt = String(item.prompt || item.Map_Question || "").trim();
        const label = String(item.targetLabel || item.Answer || item.State_or_UT || "India Spot").trim();
        const preset = INDIA_GEO_PRESETS.find((p) => label.toLowerCase().includes(p.label.toLowerCase())) || INDIA_GEO_PRESETS[idx % INDIA_GEO_PRESETS.length];
        return {
          id: String(item.id || `custom_map_${idx}`),
          prompt,
          targetLabel: label,
          category: (item.category || "Physiography") as MapQuestionItem["category"],
          difficulty: ([0, 1, 2, 3].includes(Number(item.difficulty)) ? Number(item.difficulty) : 1) as 0 | 1 | 2 | 3,
          xPct: typeof item.xPct === "number" ? clampPct(item.xPct) : preset.xPct,
          yPct: typeof item.yPct === "number" ? clampPct(item.yPct) : preset.yPct,
          radiusPct: typeof item.radiusPct === "number" ? item.radiusPct : preset.radiusPct,
          regionId: preset.id,
          hint: item.hint ? String(item.hint) : undefined,
          explanation: item.explanation ? String(item.explanation) : preset.explanation,
          isCustom: true,
        };
      });
  } catch {
    return [];
  }
}

export function saveCustomMapQuestions(questions: MapQuestionItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CUSTOM_MAP_STORAGE_KEY, JSON.stringify(questions));
  } catch {
    // ignore storage errors
  }
}

export function getAllMapQuestions(): MapQuestionItem[] {
  const custom = loadCustomMapQuestions();
  const bundled100 = getBundled100MapQuestions();
  const seen = new Set<string>();
  const out: MapQuestionItem[] = [];
  for (const q of [...custom, ...INDIA_MAP_QUESTIONS_100, ...bundled100, ...BUILTIN_MAP_QUESTIONS]) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      out.push(q);
    }
  }
  return out;
}

export function evaluateMapTap(
  tapXPct: number,
  tapYPct: number,
  question: MapQuestionItem,
  aspectRatio = 100 / 112
): MapTapMatchResult {
  const dx = (tapXPct - question.xPct) * aspectRatio;
  const dy = tapYPct - question.yPct;
  const distancePct = Math.hypot(dx, dy);
  const hitRadius = Math.max(4, question.radiusPct);
  const isHit = distancePct <= hitRadius;
  const accuracyScore = isHit
    ? Math.max(60, Math.round(100 - (distancePct / hitRadius) * 35))
    : Math.max(0, Math.round(55 - Math.min(55, (distancePct - hitRadius) * 2.2)));

  return {
    isHit,
    distancePct: Number(distancePct.toFixed(1)),
    accuracyScore,
    feedbackTitle: isHit ? `Spot on! (${question.targetLabel})` : `Missed target (${distancePct.toFixed(1)}% off)`,
    feedbackDetail: question.explanation || `Target: ${question.targetLabel}.`,
  };
}
