export interface SearchableProductFields {
  name: string;
  slug?: string | null;
  short_description?: string | null;
  full_description?: string | null;
  categoryName?: string | null;
  benefits?: string[] | null;
  ingredients?: string[] | null;
  symptoms?: string[] | null;
}

const SLUG_SYMPTOM_MAP: Record<string, string[]> = {
  pilesaaram: [
    "piles",
    "hemorrhoids",
    "haemorrhoids",
    "fistula",
    "anal fistula",
    "fissure",
    "anal fissure",
    "bleeding piles",
    "arshas",
    "bhagandara",
    "constipation",
    "പൈൽസ്",
    "പൈൽസ്സാരം",
    "മൂലക്കുരു",
    "ഫിസ്റ്റുല",
    "ഫിഷർ",
    "മലബന്ധം",
    "രക്തസ്രാവം",
  ],
  "herbal-hair-oil": [
    "hair fall",
    "hairfall",
    "hair loss",
    "dandruff",
    "scalp",
    "thinning hair",
    "premature greying",
    "hair growth",
    "മുടികൊഴിച്ചിൽ",
    "മുടി കൊഴിച്ചിൽ",
    "താരൻ",
    "മുടി വളർച്ച",
    "അകാലനര",
  ],
  "immunity-care": [
    "immunity",
    "weakness",
    "fatigue",
    "tiredness",
    "low energy",
    "seasonal fever",
    "allergy",
    "പ്രതിരോധശേഷി",
    "രോഗപ്രതിരോധം",
    "ക്ഷീണം",
    "അലർജി",
  ],
  "digestive-support": [
    "digestion",
    "digestive",
    "gas",
    "acidity",
    "bloating",
    "indigestion",
    "constipation",
    "stomach pain",
    "gut health",
    "ദഹനം",
    "ദഹനക്കേട്",
    "ഗ്യാസ്",
    "അസിഡിറ്റി",
    "വയറുവേദന",
    "മലബന്ധം",
  ],
  "skin-care-cream": [
    "skin",
    "acne",
    "pimples",
    "eczema",
    "itching",
    "rash",
    "dry skin",
    "glow",
    "ചർമ്മം",
    "ചൊറിച്ചിൽ",
    "മുഖക്കുരു",
    "ചർമ്മരോഗങ്ങൾ",
  ],
  "respiratory-care": [
    "cough",
    "cold",
    "asthma",
    "breathing",
    "sinus",
    "sinusitis",
    "phlegm",
    "throat",
    "ചുമ",
    "ജലദോഷം",
    "ശ്വാസംമുട്ടൽ",
    "കഫം",
    "സൈനസ്",
  ],
  "pain-relief-oil": [
    "pain",
    "body pain",
    "back pain",
    "neck pain",
    "muscle pain",
    "knee pain",
    "swelling",
    "sprain",
    "വേദന",
    "നടുവേദന",
    "കഴുത്തുവേദന",
    "മുട്ടുവേദന",
    "സന്ധിവേദന",
  ],
  "detox-herbal-drink": [
    "detox",
    "cleanse",
    "metabolism",
    "weight loss",
    "obesity",
    "toxins",
    "ശുദ്ധീകരണം",
    "തടി കുറയ്ക്കാൻ",
  ],
  "womens-wellness": [
    "women",
    "pcod",
    "pcos",
    "hormonal",
    "periods",
    "menstrual",
    "fatigue",
    "സ്ത്രീകൾ",
    "ആർത്തവം",
    "ഹോർമോൺ",
  ],
  "joint-care": [
    "joint pain",
    "arthritis",
    "knee pain",
    "stiffness",
    "cartilage",
    "bone pain",
    "സന്ധിവേദന",
    "മുട്ടുവേദന",
    "വാതം",
    "കാൽമുട്ട് വേദന",
  ],
  "kids-care": [
    "kids",
    "child",
    "children",
    "memory",
    "focus",
    "appetite",
    "growth",
    "കുട്ടികൾ",
    "ഓർമ്മശക്തി",
    "വിശപ്പ്",
  ],
};

const CATEGORY_SYMPTOM_MAP: Record<string, string[]> = {
  "piles-fistula-fissure": SLUG_SYMPTOM_MAP.pilesaaram,
  "hair-care": SLUG_SYMPTOM_MAP["herbal-hair-oil"],
  "immunity-care": SLUG_SYMPTOM_MAP["immunity-care"],
  "digestive-support": SLUG_SYMPTOM_MAP["digestive-support"],
  "skin-care": SLUG_SYMPTOM_MAP["skin-care-cream"],
  "respiratory-care": SLUG_SYMPTOM_MAP["respiratory-care"],
  "pain-relief": SLUG_SYMPTOM_MAP["pain-relief-oil"],
  "womens-wellness": SLUG_SYMPTOM_MAP["womens-wellness"],
  "joint-care": SLUG_SYMPTOM_MAP["joint-care"],
  "kids-care": SLUG_SYMPTOM_MAP["kids-care"],
};

export function getProductSymptomKeywords(product: {
  slug?: string | null;
  category?: { slug?: string | null } | null;
}): string[] {
  const fromSlug = product.slug ? SLUG_SYMPTOM_MAP[product.slug] || [] : [];
  const catSlug = product.category?.slug;
  const fromCategory = catSlug ? CATEGORY_SYMPTOM_MAP[catSlug] || [] : [];
  return Array.from(new Set([...fromSlug, ...fromCategory]));
}

export function matchesProductSearch(
  item: SearchableProductFields,
  rawQuery: string
): boolean {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return true;

  const corpusParts: string[] = [
    item.name,
    item.short_description || "",
    item.full_description || "",
    item.categoryName || "",
    ...(Array.isArray(item.benefits) ? item.benefits : []),
    ...(Array.isArray(item.ingredients) ? item.ingredients : []),
    ...(Array.isArray(item.symptoms) ? item.symptoms : []),
  ];

  const corpus = corpusParts.join(" ").toLowerCase();
  if (corpus.includes(normalized)) return true;

  const tokens = normalized.split(/\s+/).filter(Boolean);
  return tokens.length > 1 && tokens.every((token) => corpus.includes(token));
}
