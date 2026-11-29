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

const INDIA_MERC_KX = 3.1485284052019167;
const INDIA_MERC_KRAD = 180.39738929512575;
const INDIA_MERC_X0 = -210.6666666666667;
const INDIA_MERC_Y0 = 129.5705359666137;
const INDIA_SVG_H = 112;

export function latLonToMapPct(lat: number, lon: number): { xPct: number; yPct: number } {
  const safeLat = Math.max(5, Math.min(39, lat));
  const safeLon = Math.max(66, Math.min(99, lon));
  const mercY = Math.log(Math.tan(Math.PI / 4 + (safeLat * Math.PI) / 360));
  const svgX = INDIA_MERC_X0 + INDIA_MERC_KX * safeLon;
  const svgY = INDIA_MERC_Y0 - INDIA_MERC_KRAD * mercY;
  return {
    xPct: clampPct(svgX),
    yPct: clampPct((svgY / INDIA_SVG_H) * 100),
  };
}

interface LandmarkEntry {
  label: string;
  lat: number;
  lon: number;
  radiusPct?: number;
  regionId?: MapRegionId;
  category?: MapQuestionItem["category"];
  aliases: string[];
  explanation: string;
}

const INDIA_LANDMARK_GAZETTEER: LandmarkEntry[] = [
  // CBSE Class 10 History — INC Sessions & National Movement Centres
  {
    label: "Champaran (Bihar)",
    lat: 26.65,
    lon: 84.91,
    radiusPct: 6.5,
    regionId: "bihar",
    category: "States & Capitals",
    aliases: ["champaran", "indigo satyagraha", "indigo planters", "motihari"],
    explanation: "Champaran in northern Bihar was the site of Gandhi's first Satyagraha (1917) for indigo farmers.",
  },
  {
    label: "Kheda (Gujarat)",
    lat: 22.75,
    lon: 72.69,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "States & Capitals",
    aliases: ["kheda", "kaira", "peasant satyagraha"],
    explanation: "Kheda in central Gujarat hosted the 1918 peasant Satyagraha against high revenue demands.",
  },
  {
    label: "Ahmedabad (Gujarat)",
    lat: 23.02,
    lon: 72.57,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "States & Capitals",
    aliases: ["ahmedabad", "cotton mill workers", "sabarmati", "gandhinagar"],
    explanation: "Ahmedabad in Gujarat was the site of the 1918 Cotton Mill Workers Satyagraha and Sabarmati Ashram.",
  },
  {
    label: "Amritsar (Punjab)",
    lat: 31.63,
    lon: 74.87,
    radiusPct: 6.5,
    regionId: "punjab_haryana",
    category: "States & Capitals",
    aliases: ["amritsar", "jallianwala", "jallianwala bagh", "golden temple"],
    explanation: "Amritsar in Punjab was the site of the Jallianwala Bagh massacre on 13 April 1919.",
  },
  {
    label: "Chauri Chaura (Uttar Pradesh)",
    lat: 26.65,
    lon: 83.59,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "States & Capitals",
    aliases: ["chauri chaura", "chauri-chaura", "gorakhpur"],
    explanation: "Chauri Chaura near Gorakhpur in eastern UP led Gandhi to call off the Non-Cooperation Movement in 1922.",
  },
  {
    label: "Dandi (Gujarat)",
    lat: 20.89,
    lon: 72.81,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "Borders & Coasts",
    aliases: ["dandi", "salt march", "salt satyagraha", "civil disobedience"],
    explanation: "Dandi on the southern Gujarat coast was where Gandhi broke the Salt Law on 6 April 1930.",
  },
  {
    label: "Calcutta / Kolkata (West Bengal)",
    lat: 22.57,
    lon: 88.36,
    radiusPct: 6.5,
    regionId: "west_bengal",
    category: "States & Capitals",
    aliases: ["calcutta", "kolkata", "sept 1920", "september 1920", "inc 1920 calcutta"],
    explanation: "Kolkata (Calcutta) hosted the special Indian National Congress session in September 1920.",
  },
  {
    label: "Nagpur (Maharashtra)",
    lat: 21.15,
    lon: 79.09,
    radiusPct: 6.5,
    regionId: "maharashtra",
    category: "States & Capitals",
    aliases: ["nagpur", "dec 1920", "december 1920"],
    explanation: "Nagpur in eastern Maharashtra hosted the December 1920 INC session that adopted Non-Cooperation.",
  },
  {
    label: "Madras / Chennai (Tamil Nadu)",
    lat: 13.08,
    lon: 80.27,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "States & Capitals",
    aliases: ["madras", "chennai", "1927 session", "chennai port"],
    explanation: "Chennai (formerly Madras) on the Tamil Nadu coast hosted the 1927 INC session and is a major eastern port.",
  },
  {
    label: "Lahore / Attari Border (Punjab)",
    lat: 31.6,
    lon: 74.57,
    radiusPct: 7,
    regionId: "punjab_haryana",
    category: "Borders & Coasts",
    aliases: ["wagah", "attari"],
    explanation: "Located along the India–Pakistan border in Punjab near Amritsar.",
  },
  {
    label: "Meerut (Uttar Pradesh)",
    lat: 28.98,
    lon: 77.71,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "States & Capitals",
    aliases: ["meerut", "revolt of 1857"],
    explanation: "Meerut in western Uttar Pradesh was where the Revolt of 1857 began on 10 May 1857.",
  },
  {
    label: "Jhansi (Uttar Pradesh)",
    lat: 25.45,
    lon: 78.57,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "States & Capitals",
    aliases: ["jhansi", "rani lakshmibai", "lakshmibai"],
    explanation: "Jhansi in the Bundelkhand region of Uttar Pradesh was a key centre of the 1857 uprising.",
  },
  {
    label: "Kanpur (Uttar Pradesh)",
    lat: 26.45,
    lon: 80.33,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "States & Capitals",
    aliases: ["kanpur", "cawnpore"],
    explanation: "Kanpur sits along the Ganga in central Uttar Pradesh.",
  },
  {
    label: "Lucknow (Uttar Pradesh)",
    lat: 26.85,
    lon: 80.95,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "States & Capitals",
    aliases: ["lucknow", "awadh", "oudh"],
    explanation: "Lucknow is the capital of Uttar Pradesh, located along the Gomti River.",
  },
  {
    label: "Varanasi (Uttar Pradesh)",
    lat: 25.32,
    lon: 82.97,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "States & Capitals",
    aliases: ["varanasi", "banaras", "benaras", "kashi"],
    explanation: "Varanasi is an ancient city on the banks of the Ganga in eastern Uttar Pradesh.",
  },
  {
    label: "Prayagraj / Allahabad (Uttar Pradesh)",
    lat: 25.44,
    lon: 81.85,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "Rivers & Lakes",
    aliases: ["prayagraj", "allahabad", "sangam", "triveni"],
    explanation: "Prayagraj lies at the confluence of the Ganga and Yamuna rivers in Uttar Pradesh.",
  },
  {
    label: "Agra (Uttar Pradesh)",
    lat: 27.18,
    lon: 78.01,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "States & Capitals",
    aliases: ["agra", "taj mahal", "fatehpur sikri"],
    explanation: "Agra lies on the Yamuna River in western Uttar Pradesh.",
  },
  {
    label: "Plassey / Palashi (West Bengal)",
    lat: 23.8,
    lon: 88.25,
    radiusPct: 6.5,
    regionId: "west_bengal",
    category: "States & Capitals",
    aliases: ["plassey", "palashi", "battle of plassey"],
    explanation: "Plassey (Palashi) in Nadia district, West Bengal, was the site of the 1757 battle.",
  },
  {
    label: "Buxar (Bihar)",
    lat: 25.56,
    lon: 83.98,
    radiusPct: 6.5,
    regionId: "bihar",
    category: "States & Capitals",
    aliases: ["buxar", "battle of buxar"],
    explanation: "Buxar in western Bihar was the site of the 1764 Battle of Buxar.",
  },
  {
    label: "Panipat (Haryana)",
    lat: 29.39,
    lon: 76.97,
    radiusPct: 6.5,
    regionId: "punjab_haryana",
    category: "States & Capitals",
    aliases: ["panipat", "battle of panipat"],
    explanation: "Panipat in Haryana was the site of three historic battles in Indian history.",
  },
  {
    label: "Lothal (Gujarat)",
    lat: 22.52,
    lon: 72.25,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "Borders & Coasts",
    aliases: ["lothal", "harappan dockyard"],
    explanation: "Lothal in Gujarat was a prominent Harappan port city with a brick dockyard.",
  },
  {
    label: "Kalibangan (Rajasthan)",
    lat: 29.47,
    lon: 74.13,
    radiusPct: 6.5,
    regionId: "rajasthan",
    category: "Physiography",
    aliases: ["kalibangan"],
    explanation: "Kalibangan is an Indus Valley Civilization site on the Ghaggar river in northern Rajasthan.",
  },
  {
    label: "Sanchi (Madhya Pradesh)",
    lat: 23.48,
    lon: 77.74,
    radiusPct: 6.5,
    regionId: "madhya_pradesh",
    category: "States & Capitals",
    aliases: ["sanchi", "sanchi stupa"],
    explanation: "Sanchi in central Madhya Pradesh is famous for the Great Stupa built under Ashoka.",
  },
  {
    label: "Hampi (Karnataka)",
    lat: 15.34,
    lon: 76.46,
    radiusPct: 6.5,
    regionId: "karnataka",
    category: "States & Capitals",
    aliases: ["hampi", "vijayanagara"],
    explanation: "Hampi on the Tungabhadra river in Karnataka was the capital of the Vijayanagara Empire.",
  },

  // CBSE Class 10 Geography — Major Dams
  {
    label: "Salal Dam (Jammu & Kashmir)",
    lat: 33.15,
    lon: 74.81,
    radiusPct: 6.5,
    regionId: "jammu_ladakh",
    category: "Rivers & Lakes",
    aliases: ["salal", "salal dam", "chenab dam"],
    explanation: "Salal Dam is built on the Chenab River in Reasi district of Jammu & Kashmir.",
  },
  {
    label: "Bhakra Nangal Dam (Himachal / Punjab)",
    lat: 31.41,
    lon: 76.43,
    radiusPct: 6.5,
    regionId: "himachal_uttarakhand",
    category: "Rivers & Lakes",
    aliases: ["bhakra", "bhakra nangal", "nangal", "govind sagar"],
    explanation: "Bhakra Nangal Dam sits on the Sutlej River along the Himachal Pradesh–Punjab border.",
  },
  {
    label: "Tehri Dam (Uttarakhand)",
    lat: 30.38,
    lon: 78.48,
    radiusPct: 6.5,
    regionId: "himachal_uttarakhand",
    category: "Rivers & Lakes",
    aliases: ["tehri", "tehri dam", "bhagirathi"],
    explanation: "Tehri Dam is India's tallest dam, built on the Bhagirathi River in Uttarakhand.",
  },
  {
    label: "Rana Pratap Sagar Dam (Rajasthan)",
    lat: 24.92,
    lon: 75.58,
    radiusPct: 6.5,
    regionId: "rajasthan",
    category: "Rivers & Lakes",
    aliases: ["rana pratap sagar", "rana pratap", "chambal dam", "rawatbhata"],
    explanation: "Rana Pratap Sagar Dam is built on the Chambal River in southeastern Rajasthan.",
  },
  {
    label: "Sardar Sarovar Dam (Gujarat)",
    lat: 21.83,
    lon: 73.75,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "Rivers & Lakes",
    aliases: ["sardar sarovar", "narmada dam", "kevadia"],
    explanation: "Sardar Sarovar Dam is built on the Narmada River in eastern Gujarat.",
  },
  {
    label: "Hirakud Dam (Odisha)",
    lat: 21.57,
    lon: 83.87,
    radiusPct: 6.5,
    regionId: "odisha_chilika",
    category: "Rivers & Lakes",
    aliases: ["hirakud", "hirakud dam", "sambalpur"],
    explanation: "Hirakud Dam is built across the Mahanadi River in northwestern Odisha.",
  },
  {
    label: "Nagarjuna Sagar Dam (Telangana / AP)",
    lat: 16.57,
    lon: 79.31,
    radiusPct: 6.5,
    regionId: "telangana_ap",
    category: "Rivers & Lakes",
    aliases: ["nagarjuna sagar", "nagarjunasagar", "krishna dam"],
    explanation: "Nagarjuna Sagar Dam sits across the Krishna River between Telangana and Andhra Pradesh.",
  },
  {
    label: "Tungabhadra Dam (Karnataka)",
    lat: 15.26,
    lon: 76.33,
    radiusPct: 6.5,
    regionId: "karnataka",
    category: "Rivers & Lakes",
    aliases: ["tungabhadra", "tungabhadra dam", "hosapete"],
    explanation: "Tungabhadra Dam is constructed across the Tungabhadra River in Karnataka.",
  },
  {
    label: "Mettur Dam (Tamil Nadu)",
    lat: 11.8,
    lon: 77.81,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "Rivers & Lakes",
    aliases: ["mettur", "mettur dam"],
    explanation: "Mettur Dam is built across the Kaveri River in northwestern Tamil Nadu.",
  },

  // CBSE Class 10 Geography — Major Seaports
  {
    label: "Kandla / Deendayal Port (Gujarat)",
    lat: 23.03,
    lon: 70.22,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "Borders & Coasts",
    aliases: ["kandla", "deendayal port", "kandla port"],
    explanation: "Kandla (Deendayal Port) is a major tidal port in the Gulf of Kutch, Gujarat.",
  },
  {
    label: "Mumbai / Jawaharlal Nehru Port (Maharashtra)",
    lat: 18.95,
    lon: 72.84,
    radiusPct: 6.5,
    regionId: "maharashtra",
    category: "Borders & Coasts",
    aliases: ["mumbai", "bombay", "mumbai port", "jnpt", "nhava sheva"],
    explanation: "Mumbai is India's largest natural harbour on the western Arabian Sea coast in Maharashtra.",
  },
  {
    label: "Marmagao Port (Goa)",
    lat: 15.41,
    lon: 73.8,
    radiusPct: 6.5,
    regionId: "western_ghats",
    category: "Borders & Coasts",
    aliases: ["marmagao", "mormugao", "goa", "panaji", "panjim"],
    explanation: "Marmagao in Goa is India's premier iron-ore exporting port on the Konkan coast.",
  },
  {
    label: "New Mangalore Port (Karnataka)",
    lat: 12.92,
    lon: 74.82,
    radiusPct: 6.5,
    regionId: "karnataka",
    category: "Borders & Coasts",
    aliases: ["mangalore", "new mangalore", "mangaluru"],
    explanation: "New Mangalore Port sits on the Karnataka coast and exports Kudremukh iron ore.",
  },
  {
    label: "Kochi Port (Kerala)",
    lat: 9.96,
    lon: 76.27,
    radiusPct: 6.5,
    regionId: "kerala",
    category: "Borders & Coasts",
    aliases: ["kochi", "cochin", "kochi port"],
    explanation: "Kochi is a natural lagoon harbour at the southwestern Malabar coast in Kerala.",
  },
  {
    label: "Tuticorin / Thoothukudi Port (Tamil Nadu)",
    lat: 8.76,
    lon: 78.16,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "Borders & Coasts",
    aliases: ["tuticorin", "thoothukudi", "v o chidambaranar"],
    explanation: "Tuticorin (Thoothukudi) is the southernmost major port on Tamil Nadu's southeastern coast.",
  },
  {
    label: "Visakhapatnam Port (Andhra Pradesh)",
    lat: 17.69,
    lon: 83.28,
    radiusPct: 6.5,
    regionId: "telangana_ap",
    category: "Borders & Coasts",
    aliases: ["visakhapatnam", "vishakhapatnam", "vizag"],
    explanation: "Visakhapatnam is India's deepest landlocked and well-protected port on the Andhra Pradesh coast.",
  },
  {
    label: "Paradip Port (Odisha)",
    lat: 20.26,
    lon: 86.67,
    radiusPct: 6.5,
    regionId: "odisha_chilika",
    category: "Borders & Coasts",
    aliases: ["paradip", "paradeep"],
    explanation: "Paradip Port on the Odisha coast specializes in iron-ore exports from eastern India.",
  },
  {
    label: "Haldia Port (West Bengal)",
    lat: 22.03,
    lon: 88.06,
    radiusPct: 6.5,
    regionId: "west_bengal",
    category: "Borders & Coasts",
    aliases: ["haldia", "haldia port"],
    explanation: "Haldia is a subsidiary riverine port on the Hooghly estuary in West Bengal.",
  },

  // Minerals, Power Plants & Steel Plants (CBSE Class 10)
  {
    label: "Digboi Oilfield (Assam)",
    lat: 27.39,
    lon: 95.62,
    radiusPct: 7,
    regionId: "northeast_india",
    category: "Physiography",
    aliases: ["digboi", "naharkatiya", "assam oil"],
    explanation: "Digboi in upper Assam is India's oldest operating oilfield.",
  },
  {
    label: "Mumbai High (Arabian Sea)",
    lat: 19.42,
    lon: 71.35,
    radiusPct: 7.5,
    regionId: "maharashtra",
    category: "Borders & Coasts",
    aliases: ["mumbai high", "bombay high", "bassein"],
    explanation: "Mumbai High is India's largest offshore oilfield in the Arabian Sea off Maharashtra.",
  },
  {
    label: "Raniganj Coalfield (West Bengal)",
    lat: 23.62,
    lon: 87.13,
    radiusPct: 6.5,
    regionId: "west_bengal",
    category: "Physiography",
    aliases: ["raniganj", "durgapur"],
    explanation: "Raniganj in western West Bengal is India's oldest coalfield.",
  },
  {
    label: "Bokaro (Jharkhand)",
    lat: 23.67,
    lon: 86.15,
    radiusPct: 6.5,
    regionId: "jharkhand",
    category: "Physiography",
    aliases: ["bokaro", "jharia"],
    explanation: "Bokaro in Jharkhand is a major steel plant and coal-mining region on the Chota Nagpur Plateau.",
  },
  {
    label: "Jamshedpur (Jharkhand)",
    lat: 22.8,
    lon: 86.2,
    radiusPct: 6.5,
    regionId: "jharkhand",
    category: "Physiography",
    aliases: ["jamshedpur", "tisco", "tata steel"],
    explanation: "Jamshedpur in southeastern Jharkhand is home to India's first major integrated steel plant.",
  },
  {
    label: "Bhilai (Chhattisgarh)",
    lat: 21.19,
    lon: 81.35,
    radiusPct: 6.5,
    regionId: "chhattisgarh",
    category: "Physiography",
    aliases: ["bhilai", "durg", "korba"],
    explanation: "Bhilai in Chhattisgarh is one of India's major public-sector iron and steel centres.",
  },
  {
    label: "Rourkela (Odisha)",
    lat: 22.26,
    lon: 84.85,
    radiusPct: 6.5,
    regionId: "odisha_chilika",
    category: "Physiography",
    aliases: ["rourkela", "mayurbhanj", "talcher"],
    explanation: "Rourkela in northern Odisha is a major steel-producing centre near mineral belts.",
  },
  {
    label: "Salem (Tamil Nadu)",
    lat: 11.66,
    lon: 78.15,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "Physiography",
    aliases: ["salem", "neyveli"],
    explanation: "Salem in Tamil Nadu is known for its specialty steel plant.",
  },
  {
    label: "Kudremukh (Karnataka)",
    lat: 13.22,
    lon: 75.25,
    radiusPct: 6.5,
    regionId: "karnataka",
    category: "Physiography",
    aliases: ["kudremukh", "bellary", "ballari"],
    explanation: "Kudremukh in the Western Ghats of Karnataka is a renowned iron-ore deposit.",
  },
  {
    label: "Bailadila (Chhattisgarh)",
    lat: 18.72,
    lon: 81.23,
    radiusPct: 6.5,
    regionId: "chhattisgarh",
    category: "Physiography",
    aliases: ["bailadila", "bastar iron"],
    explanation: "Bailadila in southern Chhattisgarh holds high-grade hematite iron-ore reserves.",
  },
  {
    label: "Narora Nuclear Plant (UP)",
    lat: 28.16,
    lon: 78.41,
    radiusPct: 6.5,
    regionId: "uttar_pradesh",
    category: "Physiography",
    aliases: ["narora"],
    explanation: "Narora Atomic Power Station sits along the Ganga in western Uttar Pradesh.",
  },
  {
    label: "Tarapur Nuclear Plant (Maharashtra)",
    lat: 19.83,
    lon: 72.66,
    radiusPct: 6.5,
    regionId: "maharashtra",
    category: "Physiography",
    aliases: ["tarapur"],
    explanation: "Tarapur on the northern Maharashtra coast is India's first commercial nuclear power station.",
  },
  {
    label: "Kakrapara Nuclear Plant (Gujarat)",
    lat: 21.24,
    lon: 73.35,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "Physiography",
    aliases: ["kakrapara", "kakrapar", "surat"],
    explanation: "Kakrapara Atomic Power Station is located in southern Gujarat near Surat.",
  },
  {
    label: "Kalpakkam Nuclear Plant (Tamil Nadu)",
    lat: 12.56,
    lon: 80.17,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "Physiography",
    aliases: ["kalpakkam"],
    explanation: "Kalpakkam Atomic Power Station sits on the Coromandel coast south of Chennai.",
  },
  {
    label: "Singrauli (Madhya Pradesh)",
    lat: 24.2,
    lon: 82.67,
    radiusPct: 6.5,
    regionId: "madhya_pradesh",
    category: "Physiography",
    aliases: ["singrauli"],
    explanation: "Singrauli on the MP–UP border is a major coal and thermal power hub.",
  },

  // All Remaining States, UTs, Capitals & Major Cities
  {
    label: "New Delhi (NCT Delhi)",
    lat: 28.61,
    lon: 77.21,
    radiusPct: 6.5,
    regionId: "punjab_haryana",
    category: "States & Capitals",
    aliases: ["new delhi", "delhi", "nct delhi", "indraprastha", "red fort"],
    explanation: "New Delhi is the capital of India, located on the banks of the Yamuna River.",
  },
  {
    label: "Chandigarh",
    lat: 30.73,
    lon: 76.78,
    radiusPct: 6.5,
    regionId: "punjab_haryana",
    category: "States & Capitals",
    aliases: ["chandigarh"],
    explanation: "Chandigarh is a Union Territory and the shared capital of Punjab and Haryana.",
  },
  {
    label: "Srinagar (Jammu & Kashmir)",
    lat: 34.08,
    lon: 74.8,
    radiusPct: 7,
    regionId: "jammu_ladakh",
    category: "States & Capitals",
    aliases: ["srinagar", "dal lake", "wular lake", "wular"],
    explanation: "Srinagar lies in the Kashmir Valley along the Jhelum River, near Dal and Wular lakes.",
  },
  {
    label: "Leh (Ladakh)",
    lat: 34.15,
    lon: 77.58,
    radiusPct: 7.5,
    regionId: "jammu_ladakh",
    category: "States & Capitals",
    aliases: ["leh", "pangong", "karakoram pass"],
    explanation: "Leh is the high-altitude capital of the Union Territory of Ladakh in the trans-Himalayas.",
  },
  {
    label: "Shimla (Himachal Pradesh)",
    lat: 31.1,
    lon: 77.17,
    radiusPct: 6.5,
    regionId: "himachal_uttarakhand",
    category: "States & Capitals",
    aliases: ["shimla", "manali", "dharamshala"],
    explanation: "Shimla is the capital of Himachal Pradesh in the western Himalayas.",
  },
  {
    label: "Dehradun (Uttarakhand)",
    lat: 30.32,
    lon: 78.03,
    radiusPct: 6.5,
    regionId: "himachal_uttarakhand",
    category: "States & Capitals",
    aliases: ["dehradun", "haridwar", "rishikesh", "corbett", "jim corbett", "nanda devi"],
    explanation: "Dehradun is the capital of Uttarakhand in the Doon Valley of the Shiwalik foothills.",
  },
  {
    label: "Jaipur (Rajasthan)",
    lat: 26.91,
    lon: 75.79,
    radiusPct: 6.5,
    regionId: "rajasthan",
    category: "States & Capitals",
    aliases: ["jaipur", "pink city", "sambhar", "sambhar lake", "ranthambore"],
    explanation: "Jaipur is the capital of Rajasthan, located in eastern Rajasthan near Sambhar Lake.",
  },
  {
    label: "Bhopal (Madhya Pradesh)",
    lat: 23.26,
    lon: 77.41,
    radiusPct: 6.5,
    regionId: "madhya_pradesh",
    category: "States & Capitals",
    aliases: ["bhopal", "indore", "ujjain"],
    explanation: "Bhopal is the capital of Madhya Pradesh in central India.",
  },
  {
    label: "Patna (Bihar)",
    lat: 25.59,
    lon: 85.14,
    radiusPct: 6.5,
    regionId: "bihar",
    category: "States & Capitals",
    aliases: ["patna", "pataliputra", "nalanda", "bodh gaya"],
    explanation: "Patna (ancient Pataliputra) is the capital of Bihar on the southern bank of the Ganga.",
  },
  {
    label: "Ranchi (Jharkhand)",
    lat: 23.34,
    lon: 85.31,
    radiusPct: 6.5,
    regionId: "jharkhand",
    category: "States & Capitals",
    aliases: ["ranchi"],
    explanation: "Ranchi is the capital of Jharkhand, situated on the Chota Nagpur Plateau near the Tropic of Cancer.",
  },
  {
    label: "Raipur (Chhattisgarh)",
    lat: 21.25,
    lon: 81.63,
    radiusPct: 6.5,
    regionId: "chhattisgarh",
    category: "States & Capitals",
    aliases: ["raipur"],
    explanation: "Raipur is the capital of Chhattisgarh in the fertile Mahanadi plain.",
  },
  {
    label: "Bhubaneswar (Odisha)",
    lat: 20.3,
    lon: 85.82,
    radiusPct: 6.5,
    regionId: "odisha_chilika",
    category: "States & Capitals",
    aliases: ["bhubaneswar", "cuttack", "puri", "konark", "simlipal"],
    explanation: "Bhubaneswar is the capital of Odisha along India's eastern coastal plain.",
  },
  {
    label: "Pune (Maharashtra)",
    lat: 18.52,
    lon: 73.86,
    radiusPct: 6.5,
    regionId: "maharashtra",
    category: "States & Capitals",
    aliases: ["pune", "poona"],
    explanation: "Pune lies on the Deccan Plateau east of the Western Ghats in Maharashtra.",
  },
  {
    label: "Hyderabad (Telangana)",
    lat: 17.39,
    lon: 78.49,
    radiusPct: 6.5,
    regionId: "telangana_ap",
    category: "States & Capitals",
    aliases: ["hyderabad", "golconda", "secunderabad"],
    explanation: "Hyderabad is the capital of Telangana on the Deccan Plateau.",
  },
  {
    label: "Bengaluru (Karnataka)",
    lat: 12.97,
    lon: 77.59,
    radiusPct: 6.5,
    regionId: "karnataka",
    category: "States & Capitals",
    aliases: ["bengaluru", "bangalore", "mysuru", "mysore"],
    explanation: "Bengaluru is the capital of Karnataka on the Mysore Plateau in southern India.",
  },
  {
    label: "Thiruvananthapuram (Kerala)",
    lat: 8.52,
    lon: 76.94,
    radiusPct: 6.5,
    regionId: "kerala",
    category: "States & Capitals",
    aliases: ["thiruvananthapuram", "trivandrum", "vembanad", "periyar"],
    explanation: "Thiruvananthapuram is the capital of Kerala near India's southwestern tip.",
  },
  {
    label: "Puducherry",
    lat: 11.94,
    lon: 79.81,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "States & Capitals",
    aliases: ["puducherry", "pondicherry"],
    explanation: "Puducherry is a coastal Union Territory along Tamil Nadu's Coromandel coast.",
  },
  {
    label: "Kanyakumari (Tamil Nadu)",
    lat: 8.09,
    lon: 77.54,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "Borders & Coasts",
    aliases: ["kanyakumari", "cape comorin", "southernmost mainland"],
    explanation: "Kanyakumari is the southernmost tip of mainland India where three seas meet.",
  },
  {
    label: "Sikkim / Gangtok",
    lat: 27.53,
    lon: 88.51,
    radiusPct: 6.5,
    regionId: "west_bengal",
    category: "States & Capitals",
    aliases: ["sikkim", "gangtok", "kanchenjunga", "kanchendzonga", "nathu la"],
    explanation: "Sikkim is a Himalayan state nestled between Nepal, Bhutan, and Tibet, home to Kanchenjunga.",
  },
  {
    label: "Assam / Dispur",
    lat: 26.2,
    lon: 92.94,
    radiusPct: 7.5,
    regionId: "northeast_india",
    category: "States & Capitals",
    aliases: ["assam", "dispur", "guwahati", "kaziranga", "manas", "majuli"],
    explanation: "Assam spans the fertile Brahmaputra Valley in North-East India.",
  },
  {
    label: "Arunachal Pradesh / Itanagar",
    lat: 28.22,
    lon: 94.73,
    radiusPct: 8,
    regionId: "northeast_india",
    category: "States & Capitals",
    aliases: ["arunachal", "arunachal pradesh", "itanagar", "tawang", "namcha barwa"],
    explanation: "Arunachal Pradesh is India's northeasternmost state along the Eastern Himalayas.",
  },
  {
    label: "Meghalaya / Shillong",
    lat: 25.47,
    lon: 91.37,
    radiusPct: 6.5,
    regionId: "northeast_india",
    category: "States & Capitals",
    aliases: ["meghalaya", "shillong", "cherrapunji", "mawsynram", "garo", "khasi", "jaintia"],
    explanation: "Meghalaya ('abode of clouds') lies south of Assam and includes Mawsynram and Cherrapunji.",
  },
  {
    label: "Nagaland / Kohima",
    lat: 26.16,
    lon: 94.56,
    radiusPct: 6.5,
    regionId: "northeast_india",
    category: "States & Capitals",
    aliases: ["nagaland", "kohima"],
    explanation: "Nagaland is a mountainous northeastern state bordering Myanmar.",
  },
  {
    label: "Manipur / Imphal",
    lat: 24.66,
    lon: 93.91,
    radiusPct: 6.5,
    regionId: "northeast_india",
    category: "States & Capitals",
    aliases: ["manipur", "imphal", "loktak", "loktak lake"],
    explanation: "Manipur lies in North-East India and is famous for Loktak Lake.",
  },
  {
    label: "Mizoram / Aizawl",
    lat: 23.16,
    lon: 92.94,
    radiusPct: 6.5,
    regionId: "northeast_india",
    category: "States & Capitals",
    aliases: ["mizoram", "aizawl", "mizo hills"],
    explanation: "Mizoram is a hilly state in the southern part of North-East India.",
  },
  {
    label: "Tripura / Agartala",
    lat: 23.94,
    lon: 91.99,
    radiusPct: 6.5,
    regionId: "northeast_india",
    category: "States & Capitals",
    aliases: ["tripura", "agartala"],
    explanation: "Tripura is a northeastern state bordered on three sides by Bangladesh.",
  },
  {
    label: "Andaman & Nicobar Islands",
    lat: 11.62,
    lon: 92.73,
    radiusPct: 8.5,
    regionId: "tamil_nadu",
    category: "Borders & Coasts",
    aliases: ["andaman", "nicobar", "port blair", "indira point", "barren island"],
    explanation: "The Andaman & Nicobar Islands form an archipelago in the southeastern Bay of Bengal.",
  },
  {
    label: "Lakshadweep Islands",
    lat: 10.57,
    lon: 72.64,
    radiusPct: 8,
    regionId: "kerala",
    category: "Borders & Coasts",
    aliases: ["lakshadweep", "kavaratti"],
    explanation: "Lakshadweep is a coral archipelago in the Arabian Sea off the Kerala coast.",
  },

  // Peaks, Lakes & Parks
  {
    label: "K2 / Godwin Austen (Ladakh)",
    lat: 35.88,
    lon: 76.51,
    radiusPct: 7,
    regionId: "jammu_ladakh",
    category: "Physiography",
    aliases: ["k2", "godwin austen", "karakoram", "siachen"],
    explanation: "K2 (Mount Godwin Austen) lies in the Karakoram Range in Ladakh.",
  },
  {
    label: "Anai Mudi (Kerala)",
    lat: 10.17,
    lon: 77.06,
    radiusPct: 6.5,
    regionId: "kerala",
    category: "Physiography",
    aliases: ["anai mudi", "anamudi"],
    explanation: "Anai Mudi in Kerala's Western Ghats is the highest peak in peninsular India.",
  },
  {
    label: "Doddabetta / Nilgiri Hills (Tamil Nadu)",
    lat: 11.4,
    lon: 76.74,
    radiusPct: 6.5,
    regionId: "tamil_nadu",
    category: "Physiography",
    aliases: ["doddabetta", "nilgiri", "nilgiris", "ooty"],
    explanation: "Doddabetta is the highest peak in the Nilgiri Hills where Eastern and Western Ghats meet.",
  },
  {
    label: "Mahendragiri (Odisha)",
    lat: 18.97,
    lon: 84.37,
    radiusPct: 6.5,
    regionId: "odisha_chilika",
    category: "Physiography",
    aliases: ["mahendragiri", "eastern ghats"],
    explanation: "Mahendragiri is a prominent peak of the Eastern Ghats in southern Odisha.",
  },
  {
    label: "Pulicat Lake (AP / Tamil Nadu)",
    lat: 13.56,
    lon: 80.17,
    radiusPct: 6.5,
    regionId: "telangana_ap",
    category: "Rivers & Lakes",
    aliases: ["pulicat", "pulicat lake", "sriharikota"],
    explanation: "Pulicat Lake is India's second-largest brackish lagoon on the Andhra–Tamil Nadu border.",
  },
  {
    label: "Gir National Park (Gujarat)",
    lat: 21.12,
    lon: 70.82,
    radiusPct: 6.5,
    regionId: "gujarat",
    category: "Physiography",
    aliases: ["gir", "gir forest", "gir national park", "asiatic lion"],
    explanation: "Gir National Park in Saurashtra, Gujarat is the only natural habitat of the Asiatic lion.",
  },
  {
    label: "Kanha National Park (Madhya Pradesh)",
    lat: 22.33,
    lon: 80.61,
    radiusPct: 6.5,
    regionId: "madhya_pradesh",
    category: "Physiography",
    aliases: ["kanha", "kanha national park"],
    explanation: "Kanha National Park is a major tiger reserve in eastern Madhya Pradesh.",
  },
];

export interface AutoLocationResolution {
  xPct: number;
  yPct: number;
  radiusPct: number;
  targetLabel: string;
  regionId?: MapRegionId;
  category?: MapQuestionItem["category"];
  explanation: string;
  confidence: "exact_coords" | "matched" | "fallback";
  matchedSource: string;
}

function normalizeLookupText(text: string): string {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreAliasList(normalized: string, label: string, aliases: string[]): number {
  if (!normalized) return 0;
  let score = 0;
  const labelLower = normalizeLookupText(label);
  if (labelLower && normalized.includes(labelLower)) {
    score += 24 + labelLower.length;
  }
  for (const alias of aliases) {
    const a = normalizeLookupText(alias);
    if (!a) continue;
    const escaped = a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const wordRegex = new RegExp(`(^|\\b|\\s)${escaped}(\\b|\\s|$)`, "i");
    if (wordRegex.test(normalized)) {
      score += 14 + a.length;
    } else if (a.length >= 5 && normalized.includes(a)) {
      score += 6 + a.length;
    }
  }
  return score;
}

export function resolveAutoMapLocation(options: {
  prompt: string;
  locationText?: string;
  lat?: number;
  lon?: number;
  xPct?: number;
  yPct?: number;
  radiusPct?: number;
  fallbackPresetId?: MapRegionId;
}): AutoLocationResolution {
  const { prompt, locationText, lat, lon, xPct, yPct, radiusPct, fallbackPresetId } = options;

  if (
    typeof xPct === "number" &&
    Number.isFinite(xPct) &&
    typeof yPct === "number" &&
    Number.isFinite(yPct) &&
    xPct >= 0 &&
    xPct <= 100 &&
    yPct >= 0 &&
    yPct <= 100
  ) {
    return {
      xPct: clampPct(xPct),
      yPct: clampPct(yPct),
      radiusPct: radiusPct && Number.isFinite(radiusPct) ? Math.max(4, Math.min(22, radiusPct)) : 7.5,
      targetLabel: (locationText || prompt).trim().slice(0, 60),
      regionId: fallbackPresetId,
      explanation: `Custom map spot for ${(locationText || prompt).trim()}.`,
      confidence: "exact_coords",
      matchedSource: "CSV x/y coordinates",
    };
  }

  if (
    typeof lat === "number" &&
    Number.isFinite(lat) &&
    typeof lon === "number" &&
    Number.isFinite(lon) &&
    lat >= 5 &&
    lat <= 39 &&
    lon >= 66 &&
    lon <= 99
  ) {
    const projected = latLonToMapPct(lat, lon);
    return {
      xPct: projected.xPct,
      yPct: projected.yPct,
      radiusPct: radiusPct && Number.isFinite(radiusPct) ? Math.max(4, Math.min(22, radiusPct)) : 7,
      targetLabel: (locationText || prompt).trim().slice(0, 60),
      regionId: fallbackPresetId,
      explanation: `Auto-projected from coordinates (${lat.toFixed(2)}°N, ${lon.toFixed(2)}°E).`,
      confidence: "exact_coords",
      matchedSource: `Lat/Lon (${lat.toFixed(2)}, ${lon.toFixed(2)})`,
    };
  }

  if (fallbackPresetId) {
    const matchedExplicit = INDIA_GEO_PRESETS.find((p) => p.id === fallbackPresetId);
    if (matchedExplicit) {
      return {
        xPct: matchedExplicit.xPct,
        yPct: matchedExplicit.yPct,
        radiusPct: radiusPct || matchedExplicit.radiusPct,
        targetLabel: (locationText || matchedExplicit.label).trim(),
        regionId: matchedExplicit.id,
        explanation: matchedExplicit.explanation,
        confidence: "matched",
        matchedSource: matchedExplicit.label,
      };
    }
  }

  const locNorm = normalizeLookupText(locationText || "");
  const promptNorm = normalizeLookupText(prompt || "");

  let bestLandmark: LandmarkEntry | null = null;
  let bestLandmarkScore = 0;
  for (const lm of INDIA_LANDMARK_GAZETTEER) {
    const score =
      scoreAliasList(locNorm, lm.label, lm.aliases) * 2 +
      scoreAliasList(promptNorm, lm.label, lm.aliases);
    if (score > bestLandmarkScore) {
      bestLandmarkScore = score;
      bestLandmark = lm;
    }
  }

  let bestPreset: GeoSpotPreset | null = null;
  let bestPresetScore = 0;
  for (const preset of INDIA_GEO_PRESETS) {
    const score =
      scoreAliasList(locNorm, preset.label, preset.aliases) * 2 +
      scoreAliasList(promptNorm, preset.label, preset.aliases);
    if (score > bestPresetScore) {
      bestPresetScore = score;
      bestPreset = preset;
    }
  }

  if (bestLandmark && bestLandmarkScore >= bestPresetScore && bestLandmarkScore > 0) {
    const projected = latLonToMapPct(bestLandmark.lat, bestLandmark.lon);
    return {
      xPct: projected.xPct,
      yPct: projected.yPct,
      radiusPct: radiusPct || bestLandmark.radiusPct || 6.5,
      targetLabel: (locationText || "").trim() || bestLandmark.label,
      regionId: bestLandmark.regionId,
      category: bestLandmark.category,
      explanation: bestLandmark.explanation,
      confidence: "matched",
      matchedSource: bestLandmark.label,
    };
  }

  if (bestPreset && bestPresetScore > 0) {
    return {
      xPct: bestPreset.xPct,
      yPct: bestPreset.yPct,
      radiusPct: radiusPct || bestPreset.radiusPct,
      targetLabel: (locationText || "").trim() || bestPreset.label,
      regionId: bestPreset.id,
      explanation: bestPreset.explanation,
      confidence: "matched",
      matchedSource: bestPreset.label,
    };
  }

  // Fallback to center of India, clearly flagged for admin review
  return {
    xPct: 36.4,
    yPct: 48,
    radiusPct: radiusPct || 9,
    targetLabel: (locationText || "").trim() || "Adjust Spot",
    regionId: "madhya_pradesh",
    explanation: "",
    confidence: "fallback",
    matchedSource: "Needs manual placement",
  };
}

export interface ParsedCsvMapRow {
  tempId: string;
  rowNumber: number;
  prompt: string;
  targetLabel: string;
  category: MapQuestionItem["category"];
  difficulty: 0 | 1 | 2 | 3;
  xPct: number;
  yPct: number;
  radiusPct: number;
  regionId?: MapRegionId;
  hint?: string;
  explanation?: string;
  confidence: AutoLocationResolution["confidence"];
  matchedSource: string;
}

function parseCsvMatrix(raw: string): string[][] {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n") {
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) {
        rows.push(row);
      }
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((c) => c.length > 0)) {
    rows.push(row);
  }
  return rows;
}

function normalizeCategory(raw: string | undefined, fallback?: MapQuestionItem["category"]): MapQuestionItem["category"] {
  const v = (raw || "").toLowerCase().trim();
  if (!v) return fallback || "Physiography";
  if (v.includes("state") || v.includes("capital") || v.includes("history") || v.includes("city")) {
    return "States & Capitals";
  }
  if (v.includes("river") || v.includes("lake") || v.includes("dam") || v.includes("water")) {
    return "Rivers & Lakes";
  }
  if (v.includes("border") || v.includes("coast") || v.includes("port") || v.includes("island") || v.includes("sea")) {
    return "Borders & Coasts";
  }
  if (v.includes("physio") || v.includes("mountain") || v.includes("plateau") || v.includes("mineral") || v.includes("geo")) {
    return "Physiography";
  }
  return fallback || "Physiography";
}

function normalizeDifficulty(raw: string | undefined): 0 | 1 | 2 | 3 {
  const v = (raw || "").toLowerCase().trim();
  if (!v) return 1;
  if (v === "0" || v.includes("easy")) return 0;
  if (v === "1" || v.includes("med")) return 1;
  if (v === "2" || v.includes("hard")) return 2;
  if (v === "3" || v.includes("amay") || v.includes("special") || v.includes("board")) return 3;
  return 1;
}

function parseOptionalNumber(raw: string | undefined): number | undefined {
  if (!raw) return undefined;
  const cleaned = raw.replace(/[°%NnEe\s]/g, "");
  if (!cleaned) return undefined;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : undefined;
}

export function parseMapQuestionsCsv(csvText: string): {
  rows: ParsedCsvMapRow[];
  skippedCount: number;
} {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length === 0) return { rows: [], skippedCount: 0 };

  const headerCandidates = matrix[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
  const knownHeaders = new Set([
    "question",
    "prompt",
    "q",
    "title",
    "text",
    "location",
    "answer",
    "target",
    "place",
    "spot",
    "label",
    "state",
    "city",
    "targetlabel",
    "category",
    "topic",
    "subject",
    "type",
    "difficulty",
    "level",
    "hint",
    "clue",
    "explanation",
    "detail",
    "note",
    "notes",
    "lat",
    "latitude",
    "lon",
    "lng",
    "longitude",
    "x",
    "xpct",
    "y",
    "ypct",
    "radius",
    "radiuspct",
  ]);

  const hasHeader = headerCandidates.some((h) => knownHeaders.has(h));
  const findCol = (names: string[]): number => {
    if (!hasHeader) return -1;
    return headerCandidates.findIndex((h) => names.includes(h));
  };

  const colPrompt = hasHeader ? findCol(["question", "prompt", "q", "title", "text"]) : 0;
  const colLocation = hasHeader
    ? findCol(["location", "answer", "target", "targetlabel", "place", "spot", "label", "state", "city"])
    : 1;
  const colCategory = hasHeader ? findCol(["category", "topic", "subject", "type"]) : 2;
  const colDifficulty = hasHeader ? findCol(["difficulty", "level"]) : 3;
  const colHint = hasHeader ? findCol(["hint", "clue"]) : 4;
  const colExplanation = hasHeader ? findCol(["explanation", "detail", "note", "notes"]) : 5;
  const colLat = findCol(["lat", "latitude"]);
  const colLon = findCol(["lon", "lng", "longitude"]);
  const colX = findCol(["xpct", "x"]);
  const colY = findCol(["ypct", "y"]);
  const colRadius = findCol(["radiuspct", "radius"]);

  const dataRows = hasHeader ? matrix.slice(1) : matrix;
  const parsed: ParsedCsvMapRow[] = [];
  let skippedCount = 0;

  dataRows.forEach((cols, idx) => {
    const promptVal = (colPrompt >= 0 ? cols[colPrompt] : cols[0]) || "";
    const locationVal = (colLocation >= 0 ? cols[colLocation] : "") || "";
    const finalPrompt = promptVal.trim() || (locationVal.trim() ? `Locate ${locationVal.trim()} on the map of India` : "");

    if (!finalPrompt) {
      skippedCount++;
      return;
    }

    const latVal = parseOptionalNumber(colLat >= 0 ? cols[colLat] : undefined);
    const lonVal = parseOptionalNumber(colLon >= 0 ? cols[colLon] : undefined);
    const xVal = parseOptionalNumber(colX >= 0 ? cols[colX] : undefined);
    const yVal = parseOptionalNumber(colY >= 0 ? cols[colY] : undefined);
    const radiusVal = parseOptionalNumber(colRadius >= 0 ? cols[colRadius] : undefined);

    const resolved = resolveAutoMapLocation({
      prompt: finalPrompt,
      locationText: locationVal.trim() || undefined,
      lat: latVal,
      lon: lonVal,
      xPct: xVal,
      yPct: yVal,
      radiusPct: radiusVal,
    });

    const rawCat = colCategory >= 0 ? cols[colCategory] : undefined;
    const rawDiff = colDifficulty >= 0 ? cols[colDifficulty] : undefined;
    const rawHint = (colHint >= 0 ? cols[colHint] : "")?.trim() || undefined;
    const rawExp = (colExplanation >= 0 ? cols[colExplanation] : "")?.trim() || resolved.explanation || undefined;

    parsed.push({
      tempId: `csv_row_${Date.now().toString(36)}_${idx}`,
      rowNumber: hasHeader ? idx + 2 : idx + 1,
      prompt: finalPrompt,
      targetLabel: resolved.targetLabel,
      category: normalizeCategory(rawCat, resolved.category),
      difficulty: normalizeDifficulty(rawDiff),
      xPct: resolved.xPct,
      yPct: resolved.yPct,
      radiusPct: resolved.radiusPct,
      regionId: resolved.regionId,
      hint: rawHint,
      explanation: rawExp,
      confidence: resolved.confidence,
      matchedSource: resolved.matchedSource,
    });
  });

  return { rows: parsed, skippedCount };
}

function escapeCsvCell(val: string | number | undefined): string {
  const s = val === undefined || val === null ? "" : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportMapQuestionsToCsv(questions: MapQuestionItem[]): string {
  const header = [
    "question",
    "location",
    "category",
    "difficulty",
    "hint",
    "explanation",
    "xPct",
    "yPct",
    "radiusPct",
  ];
  const lines = [
    header.join(","),
    ...questions.map((q) =>
      [
        escapeCsvCell(q.prompt),
        escapeCsvCell(q.targetLabel),
        escapeCsvCell(q.category),
        escapeCsvCell(q.difficulty),
        escapeCsvCell(q.hint),
        escapeCsvCell(q.explanation),
        escapeCsvCell(q.xPct),
        escapeCsvCell(q.yPct),
        escapeCsvCell(q.radiusPct),
      ].join(",")
    ),
  ];
  return lines.join("\n");
}

export const SAMPLE_MAP_CSV = [
  "question,location,category,difficulty,hint,explanation",
  '"Locate Hirakud Dam on the Mahanadi River",Hirakud Dam,Rivers & Lakes,1,"Northwestern Odisha","Hirakud Dam is built across the Mahanadi River in Odisha."',
  '"Where did Gandhi launch the 1917 Indigo Satyagraha?",Champaran,States & Capitals,1,"Northern Bihar","Champaran in Bihar was the site of Gandhi\'s first Satyagraha in 1917."',
  '"Locate Kandla (Deendayal) tidal seaport",Kandla Port,Borders & Coasts,2,"Gulf of Kutch in Gujarat","Kandla is a major tidal port on Gujarat\'s western coast."',
  '"Locate Bhakra Nangal Dam",Bhakra Nangal,Rivers & Lakes,1,"Sutlej River on HP-Punjab border","Bhakra Nangal Dam is built across the Sutlej River."',
  '"Tap where the 1927 INC session took place",Madras,States & Capitals,2,"Tamil Nadu coast","Chennai (Madras) hosted the 1927 Indian National Congress session."',
].join("\n");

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
