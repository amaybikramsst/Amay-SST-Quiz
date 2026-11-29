export type MapRegionId =
  | "thar_desert"
  | "rajasthan"
  | "gujarat"
  | "punjab_haryana"
  | "himachal_uttarakhand"
  | "jammu_ladakh"
  | "uttar_pradesh"
  | "bihar"
  | "jharkhand"
  | "west_bengal"
  | "sundarbans"
  | "odisha_chilika"
  | "chhattisgarh"
  | "madhya_pradesh"
  | "maharashtra"
  | "western_ghats"
  | "deccan_plateau"
  | "telangana_ap"
  | "karnataka"
  | "kerala"
  | "tamil_nadu"
  | "northeast_india"
  | "chota_nagpur"
  | "ganga_plain"
  | "narmada_tapti";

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
  {
    id: "thar_desert",
    label: "Thar Desert",
    xPct: 13.4,
    yPct: 37.2,
    radiusPct: 9.5,
    aliases: ["thar", "great indian desert", "desert", "marusthali"],
    explanation: "The Thar Desert lies mainly in western Rajasthan, northwest of the Aravalli Range.",
  },
  {
    id: "rajasthan",
    label: "Rajasthan",
    xPct: 21.9,
    yPct: 37.8,
    radiusPct: 10.5,
    aliases: ["rajasthan", "jaipur", "aravalli", "aravalis", "mount abu"],
    explanation: "Rajasthan is India's largest state by area, home to the Thar Desert and Aravalli hills.",
  },
  {
    id: "gujarat",
    label: "Gujarat",
    xPct: 14.7,
    yPct: 51.1,
    radiusPct: 9.5,
    aliases: ["gujarat", "rann of kutch", "kachchh", "gir", "ahmedabad", "gandhinagar"],
    explanation: "Gujarat sits on India's western coast with the Rann of Kutch in the north and Kathiawar peninsula in the south.",
  },
  {
    id: "jammu_ladakh",
    label: "Jammu, Kashmir & Ladakh",
    xPct: 30.4,
    yPct: 13.7,
    radiusPct: 11,
    aliases: ["ladakh", "jammu", "kashmir", "srinagar", "leh", "karakoram", "siachen", "wular"],
    explanation: "Located in the far northern Himalayan and trans-Himalayan region of India.",
  },
  {
    id: "himachal_uttarakhand",
    label: "Himachal Pradesh & Uttarakhand",
    xPct: 35.1,
    yPct: 23.7,
    radiusPct: 8.5,
    aliases: ["himachal", "shimla", "uttarakhand", "dehradun", "gangotri", "yamunotri", "nanda devi"],
    explanation: "Situated in the western/central Himalayas with major glacier headwaters like Gangotri.",
  },
  {
    id: "punjab_haryana",
    label: "Punjab & Haryana",
    xPct: 28.2,
    yPct: 26.3,
    radiusPct: 8,
    aliases: ["punjab", "haryana", "chandigarh", "amritsar", "sutlej", "satluj", "beas", "ravi"],
    explanation: "Fertile Indo-Gangetic plain states drained by the Sutlej, Beas, and Ravi rivers.",
  },
  {
    id: "uttar_pradesh",
    label: "Uttar Pradesh",
    xPct: 43.3,
    yPct: 37.2,
    radiusPct: 9.5,
    aliases: ["uttar pradesh", "up", "lucknow", "varanasi", "prayagraj", "yamuna"],
    explanation: "Uttar Pradesh lies across the central Ganga plain and is India's most populous state.",
  },
  {
    id: "bihar",
    label: "Bihar",
    xPct: 59,
    yPct: 41.3,
    radiusPct: 7.5,
    aliases: ["bihar", "patna", "kosi", "mithila", "gaya"],
    explanation: "Bihar lies in the middle-lower Ganga plain, traversed by the Ganga and Kosi rivers.",
  },
  {
    id: "chota_nagpur",
    label: "Chota Nagpur Plateau",
    xPct: 58,
    yPct: 48,
    radiusPct: 8.5,
    aliases: ["chota nagpur", "chotanagpur", "damodar", "ranchi"],
    explanation: "Rich in minerals, the Chota Nagpur Plateau covers Jharkhand and adjoining eastern areas.",
  },
  {
    id: "jharkhand",
    label: "Jharkhand",
    xPct: 58,
    yPct: 47.4,
    radiusPct: 8,
    aliases: ["jharkhand", "ranchi", "jamshedpur"],
    explanation: "Jharkhand sits on the Chota Nagpur Plateau south of Bihar.",
  },
  {
    id: "sundarbans",
    label: "Sundarbans Delta",
    xPct: 69.3,
    yPct: 52.4,
    radiusPct: 8,
    aliases: ["sundarbans", "sunderbans", "mangrove", "hooghly", "ganga delta"],
    explanation: "The Sundarbans is the world's largest mangrove delta at the mouth of the Ganga–Brahmaputra.",
  },
  {
    id: "west_bengal",
    label: "West Bengal",
    xPct: 65.9,
    yPct: 47.7,
    radiusPct: 8.5,
    aliases: ["west bengal", "kolkata", "darjeeling", "siliguri", "bengal"],
    explanation: "West Bengal stretches from the eastern Himalayas near Darjeeling down to the Bay of Bengal coast.",
  },
  {
    id: "odisha_chilika",
    label: "Odisha & Chilika Lake",
    xPct: 58,
    yPct: 59.2,
    radiusPct: 8.5,
    aliases: ["odisha", "orissa", "chilika", "chilka", "mahanadi", "bhubaneswar", "puri"],
    explanation: "Located along the eastern coast between West Bengal and Andhra Pradesh, home to Chilika Lake and the Mahanadi delta.",
  },
  {
    id: "madhya_pradesh",
    label: "Madhya Pradesh",
    xPct: 36.4,
    yPct: 48,
    radiusPct: 10,
    aliases: ["madhya pradesh", "mp", "bhopal", "indore", "satpura", "vindhya", "malwa", "kanha"],
    explanation: "Located in central India between the Vindhya and Satpura ranges.",
  },
  {
    id: "narmada_tapti",
    label: "Narmada & Tapti Belt",
    xPct: 28.2,
    yPct: 52.6,
    radiusPct: 8.5,
    aliases: ["narmada", "tapti", "tapi", "satpura", "vindhya"],
    explanation: "The Narmada and Tapi flow westward into the Arabian Sea through rift valleys.",
  },
  {
    id: "chhattisgarh",
    label: "Chhattisgarh",
    xPct: 47.7,
    yPct: 54.4,
    radiusPct: 8.5,
    aliases: ["chhattisgarh", "raipur", "bastar"],
    explanation: "Chhattisgarh lies in east-central India with forested plateaus and the Mahanadi upper basin.",
  },
  {
    id: "western_ghats",
    label: "Western Ghats",
    xPct: 24.4,
    yPct: 71.3,
    radiusPct: 10,
    aliases: ["western ghats", "sahyadri", "malabar", "konkan", "nilgiri", "anai mudi", "anamudi"],
    explanation: "The Western Ghats run along India's western edge parallel to the Arabian Sea coast.",
  },
  {
    id: "maharashtra",
    label: "Maharashtra",
    xPct: 27.9,
    yPct: 60.1,
    radiusPct: 9.5,
    aliases: ["maharashtra", "mumbai", "pune", "nagpur", "godavari"],
    explanation: "Maharashtra covers a large part of the northwestern Deccan Plateau and Konkan coast.",
  },
  {
    id: "deccan_plateau",
    label: "Deccan Plateau",
    xPct: 33.5,
    yPct: 66.6,
    radiusPct: 11.5,
    aliases: ["deccan", "plateau", "peninsular plateau", "satmala", "ajanta"],
    explanation: "The Deccan Plateau is the elevated triangular landmass in peninsular India.",
  },
  {
    id: "telangana_ap",
    label: "Telangana & Andhra Pradesh",
    xPct: 39.5,
    yPct: 67.8,
    radiusPct: 9.5,
    aliases: ["telangana", "andhra pradesh", "andhra", "hyderabad", "amaravati", "krishna", "godavari delta", "coromandel"],
    explanation: "Spans the southeastern Deccan interior and the fertile Krishna–Godavari coastal belt.",
  },
  {
    id: "karnataka",
    label: "Karnataka",
    xPct: 28.2,
    yPct: 73.6,
    radiusPct: 8.5,
    aliases: ["karnataka", "bengaluru", "bangalore", "mysuru", "kaveri", "cauvery", "jog falls"],
    explanation: "Karnataka sits in southwestern peninsular India across the coastal belt and Malnad/Maidan plateau.",
  },
  {
    id: "kerala",
    label: "Kerala",
    xPct: 30.4,
    yPct: 86,
    radiusPct: 7.5,
    aliases: ["kerala", "kochi", "thiruvananthapuram", "vembanad", "malabar coast"],
    explanation: "Kerala forms a narrow strip along the southwestern Malabar coast between the Western Ghats and Arabian Sea.",
  },
  {
    id: "tamil_nadu",
    label: "Tamil Nadu",
    xPct: 37,
    yPct: 84.2,
    radiusPct: 8.5,
    aliases: ["tamil nadu", "tamilnadu", "chennai", "madurai", "kaveri delta", "marina"],
    explanation: "Tamil Nadu lies in the southeastern tip of peninsular India along the Coromandel coast.",
  },
  {
    id: "northeast_india",
    label: "North-East India & Brahmaputra",
    xPct: 82.8,
    yPct: 39.7,
    radiusPct: 10.5,
    aliases: ["assam", "brahmaputra", "arunachal", "meghalaya", "shillong", "cherrapunji", "mawsynram", "manipur", "mizoram", "nagaland", "tripura", "kaziranga", "north east", "northeast"],
    explanation: "North-East India ('Seven Sisters') is drained by the Brahmaputra and Barak river systems.",
  },
  {
    id: "ganga_plain",
    label: "Northern / Ganga Plain",
    xPct: 49.2,
    yPct: 39.4,
    radiusPct: 11,
    aliases: ["ganga", "ganges", "indo-gangetic", "northern plain", "alluvial plain", "terai", "bhabar"],
    explanation: "The fertile Northern Plain is formed by alluvial deposits of the Indus, Ganga, and Brahmaputra systems.",
  },
];

export function resolveGeoPresetFromText(
  text: string,
  fallbackPresetId?: MapRegionId
): GeoSpotPreset {
  const normalized = (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (fallbackPresetId) {
    const matchedExplicit = INDIA_GEO_PRESETS.find((p) => p.id === fallbackPresetId);
    if (matchedExplicit) return matchedExplicit;
  }

  let bestPreset = INDIA_GEO_PRESETS[0];
  let bestScore = 0;

  for (const preset of INDIA_GEO_PRESETS) {
    let score = 0;
    const labelLower = preset.label.toLowerCase();
    if (normalized.includes(labelLower)) {
      score += 20 + labelLower.length;
    }
    for (const alias of preset.aliases) {
      const a = alias.toLowerCase().trim();
      if (!a) continue;
      const escaped = a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const wordRegex = new RegExp(`(^|\\b|\\s)${escaped}(\\b|\\s|$)`, "i");
      if (wordRegex.test(normalized)) {
        score += 10 + a.length;
      } else if (a.length >= 5 && normalized.includes(a)) {
        score += 5 + a.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPreset = preset;
    }
  }

  return bestPreset;
}

export const BUILTIN_MAP_QUESTIONS: MapQuestionItem[] = [
  {
    id: "map_thar_1",
    prompt: "Where is the Thar Desert located?",
    targetLabel: "Thar Desert",
    category: "Physiography",
    difficulty: 0,
    xPct: 13.4,
    yPct: 37.2,
    radiusPct: 9.5,
    regionId: "thar_desert",
    hint: "Western Rajasthan along the Aravalli edge",
    explanation: "The Thar Desert lies mainly in western Rajasthan, northwest of the Aravalli Range.",
  },
  {
    id: "map_sundarbans_1",
    prompt: "Tap the Sundarbans delta region",
    targetLabel: "Sundarbans Delta",
    category: "Physiography",
    difficulty: 1,
    xPct: 69.3,
    yPct: 52.4,
    radiusPct: 8.5,
    regionId: "sundarbans",
    hint: "Southern delta of West Bengal near the Bay of Bengal",
    explanation: "The Sundarbans forms the southern deltaic region of West Bengal bordering Bangladesh.",
  },
  {
    id: "map_western_ghats_1",
    prompt: "Tap along the Western Ghats",
    targetLabel: "Western Ghats",
    category: "Physiography",
    difficulty: 1,
    xPct: 24.4,
    yPct: 71.3,
    radiusPct: 10,
    regionId: "western_ghats",
    hint: "Parallel to India's western coast",
    explanation: "The Western Ghats stretch along the western edge of the Deccan Plateau near the Arabian Sea coast.",
  },
  {
    id: "map_deccan_1",
    prompt: "Where is the Deccan Plateau located?",
    targetLabel: "Deccan Plateau",
    category: "Physiography",
    difficulty: 1,
    xPct: 33.5,
    yPct: 66.6,
    radiusPct: 11.5,
    regionId: "deccan_plateau",
    hint: "Triangular plateau in peninsular India",
    explanation: "The Deccan Plateau is a large triangular plateau south of the Satpura–Narmada belt.",
  },
  {
    id: "map_chilika_1",
    prompt: "Tap where Chilika Lake is located",
    targetLabel: "Odisha & Chilika Lake",
    category: "Rivers & Lakes",
    difficulty: 2,
    xPct: 58,
    yPct: 59.2,
    radiusPct: 8.5,
    regionId: "odisha_chilika",
    hint: "Coastal lagoon along the eastern coast",
    explanation: "Chilika Lake is India's largest coastal lagoon, located in Odisha along the Bay of Bengal.",
  },
  {
    id: "map_chota_nagpur_1",
    prompt: "Tap the Chota Nagpur Plateau",
    targetLabel: "Chota Nagpur Plateau",
    category: "Physiography",
    difficulty: 2,
    xPct: 58,
    yPct: 48,
    radiusPct: 8.5,
    regionId: "chota_nagpur",
    hint: "Covers Jharkhand and nearby eastern areas",
    explanation: "The Chota Nagpur Plateau covers much of Jharkhand along with adjacent parts of eastern India.",
  },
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
      .filter((item) => item && typeof item.prompt === "string")
      .map((item) => {
        const resolved = resolveGeoPresetFromText(
          `${item.targetLabel || ""} ${item.prompt || ""}`,
          item.regionId as MapRegionId | undefined
        );
        const hasExplicitCoords =
          typeof item.xPct === "number" &&
          Number.isFinite(item.xPct) &&
          typeof item.yPct === "number" &&
          Number.isFinite(item.yPct);

        return {
          id: String(item.id || `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`),
          prompt: String(item.prompt).trim(),
          targetLabel: String(item.targetLabel || resolved.label).trim(),
          category: (item.category || "Physiography") as MapQuestionItem["category"],
          difficulty: ([0, 1, 2, 3].includes(Number(item.difficulty))
            ? Number(item.difficulty)
            : 1) as 0 | 1 | 2 | 3,
          xPct: hasExplicitCoords ? clampPct(Number(item.xPct)) : resolved.xPct,
          yPct: hasExplicitCoords ? clampPct(Number(item.yPct)) : resolved.yPct,
          radiusPct:
            typeof item.radiusPct === "number" && Number.isFinite(item.radiusPct)
              ? Math.max(4, Math.min(22, Number(item.radiusPct)))
              : resolved.radiusPct,
          regionId: (item.regionId as MapRegionId | undefined) || resolved.id,
          hint: item.hint ? String(item.hint) : undefined,
          explanation: item.explanation ? String(item.explanation) : resolved.explanation,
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
    // ignore storage quota errors
  }
}

export function getAllMapQuestions(): MapQuestionItem[] {
  return [...loadCustomMapQuestions(), ...BUILTIN_MAP_QUESTIONS];
}

export function clampPct(val: number): number {
  if (!Number.isFinite(val)) return 50;
  return Math.max(4, Math.min(96, Number(val.toFixed(1))));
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

  if (isHit) {
    const bullseye = distancePct <= hitRadius * 0.35;
    return {
      isHit: true,
      distancePct: Number(distancePct.toFixed(1)),
      accuracyScore,
      feedbackTitle: bullseye
        ? `Pinpoint hit! (${question.targetLabel})`
        : `Spot on! (${question.targetLabel})`,
      feedbackDetail:
        question.explanation ||
        `Tapped within ${question.radiusPct}% target zone for ${question.targetLabel}.`,
    };
  }

  const dirVert = tapYPct > question.yPct ? "north" : "south";
  const dirHoriz = tapXPct > question.xPct ? "west" : "east";
  const directionHint = `${dirVert}-${dirHoriz}`;

  return {
    isHit: false,
    distancePct: Number(distancePct.toFixed(1)),
    accuracyScore,
    feedbackTitle: `Missed target (${distancePct.toFixed(1)}% off)`,
    feedbackDetail: `Look ${directionHint} of your tap for ${question.targetLabel}.${
      question.explanation ? ` ${question.explanation}` : ""
    }`,
  };
}
