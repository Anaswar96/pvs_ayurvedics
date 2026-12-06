export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  malayalamSubtitle: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  coverImage: string;
  coverAlt: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  author: string;
  relatedProductSlug: string;
  relatedProductName: string;
  keywords: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "piles-fistula-fissure-difference-ayurvedic-care",
    title: "Piles, Anal Fissure, and Fistula: Understanding Differences & Ayurvedic Care",
    seoTitle: "Piles vs Fissure vs Fistula: Ayurvedic Care | PVS Manjeri",
    malayalamSubtitle: "പൈൽസ് (മൂലക്കുരു), ഫിഷർ, ഫിസ്റ്റുല — രോഗലക്ഷണങ്ങളും ആയുർവേദ പരിചരണവും",
    excerpt:
      "Many patients confuse Piles (Hemorrhoids), Anal Fissures, and Anal Fistulas. Learn how they differ, warning signs not to ignore, and how Kerala Ayurveda approaches gentle root-level care.",
    category: "Anorectal Care",
    categorySlug: "anorectal-care",
    coverImage: "/images/products/pilesaaram-banner.jpg",
    coverAlt: "Pilesaaram herbal powder, gulika, and fresh Ayurvedic herbs",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-06",
    readTime: "5 min read",
    author: "PVS Ayurvedics Physicians, Manjeri",
    relatedProductSlug: "pilesaaram",
    relatedProductName: "Pilesaaram (പൈൽസ്സാരം)",
    keywords: [
      "Piles vs Fissure vs Fistula",
      "പൈൽസ് ഫിസ്റ്റുല ഫിഷർ ചികിത്സ",
      "മൂലക്കുരു ആയുർവേദ പരിചരണം",
      "Pilesaaram Manjeri",
      "Ayurvedic care for hemorrhoids Kerala",
    ],
    sections: [
      {
        heading: "Why Recognizing the Exact Condition Matters",
        paragraphs: [
          "പൈൽസ് (Piles), ഫിസ്റ്റുല (Fistula), ഫിഷർ (Fissure) തുടങ്ങിയ ബുദ്ധിമുട്ടുകൾ പലപ്പോഴും സമാനമായ വേദനയോ രക്തസ്രാവമോ ഉണ്ടാക്കാമെങ്കിലും ഇവ മൂന്നും വ്യത്യസ്ത ആരോഗ്യപ്രശ്നങ്ങളാണ്. ശരിയായ ആശ്വാസം ലഭിക്കുന്നതിന് കൃത്യമായ വൈദ്യപരിശോധന അത്യന്താപേക്ഷിതമാണ്.",
          "Self-medicating based on guesswork often delays recovery. Understanding the early pattern helps you seek timely consultation before discomfort worsens.",
        ],
        bullets: [
          "Piles (Hemorrhoids / മൂലക്കുരു): Swollen vascular cushions inside or around the lower rectum/anus, commonly linked to straining, prolonged sitting, or chronic constipation.",
          "Anal Fissure (ഫിഷർ): A small, sharp tear in the sensitive lining that often causes stinging or sharp pain during and after bowel movements.",
          "Anal Fistula (ഫിസ്റ്റുല): A small tunnel-like tract that can form near the perianal skin following untreated gland inflammation or abscess.",
        ],
      },
      {
        heading: "The Kerala Ayurvedic Perspective on Digestion & Apana Vata",
        paragraphs: [
          "Classical Ayurveda links anorectal discomfort closely to impaired digestive fire (Mandagni), sluggish bowel rhythm, and aggravated Apana Vata. Rather than masking pain momentarily, Ayurvedic care focuses on soothing tissue inflammation, easing bowel passage, and balancing daily dietary habits.",
          "Our flagship formulation Pilesaaram (പൈൽസ്സാരം) is prepared in accordance with traditional Kerala Ayurvedic standards alongside individualized dietary guidance from our doctors.",
        ],
      },
      {
        heading: "Everyday Supportive Habits Alongside Medical Care",
        paragraphs: [
          "Small adjustments in hydration, posture, and meal timing significantly reduce pressure during daily routines.",
        ],
        bullets: [
          "Drink lukewarm water first thing in the morning and stay well hydrated throughout the day.",
          "Avoid suppressing natural urges and limit straining during bowel movements.",
          "Reduce excessively spicy, deep-fried, and low-fiber processed snacks, especially late at night.",
          "Take short movement breaks every 45–60 minutes if your job involves long hours of sitting.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I chat with a doctor privately before visiting the Manjeri clinic?",
        answer:
          "Yes. You can discuss your symptoms confidentially 1-on-1 with our Ayurvedic doctor on WhatsApp (+91 94968 33542) to get clarity before visiting or ordering Pilesaaram.",
      },
      {
        question: "Does the same Ayurvedic routine apply to both Piles and Fistula?",
        answer:
          "No. While digestive support helps all three conditions, Piles, Fistula, and Fissure require distinct clinical evaluation so the physician can tailor your formulation and care plan safely.",
      },
    ],
  },
  {
    slug: "ayurvedic-diet-routine-for-piles-and-constipation",
    title: "Ayurvedic Diet & Daily Routine for Digestion and Piles Comfort",
    seoTitle: "Ayurvedic Diet for Digestion & Piles Relief | PVS Manjeri",
    malayalamSubtitle: "ദഹനാരോഗ്യത്തിനും മലബന്ധം തടയാനുമുള്ള ആയുർവേദ ആഹാരശീലങ്ങൾ",
    excerpt:
      "Constipation and sluggish digestion are major triggers behind Piles and Fissure flare-ups. Discover simple Kerala kitchen habits, fiber choices, and meal timings recommended in Ayurveda.",
    category: "Digestive Wellness",
    categorySlug: "digestive-wellness",
    coverImage: "/images/products/pilesaaram-herbs.jpg",
    coverAlt: "Traditional Ayurvedic herbal bowl with choornam powder, gulika, and fresh leaves",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-06",
    readTime: "4 min read",
    author: "PVS Ayurvedics Physicians, Manjeri",
    relatedProductSlug: "pilesaaram",
    relatedProductName: "Pilesaaram (പൈൽസ്സാരം)",
    keywords: [
      "Ayurvedic diet for piles",
      "മലബന്ധം മാറാൻ ആയുർവേദം",
      "ദഹനപ്രശ്നങ്ങൾക്ക് ആയുർവേദം",
      "Piles diet Kerala food",
      "Digestive health Manjeri",
    ],
    sections: [
      {
        heading: "Why Gentle Digestion Protects Anorectal Health",
        paragraphs: [
          "ദഹനവ്യവസ്ഥ ശക്തമായിരിക്കുമ്പോഴാണ് ശരീരത്തിലെ മാലിന്യങ്ങൾ തടസ്സമില്ലാതെ പുറന്തള്ളപ്പെടുന്നത്. നിരന്തരമായ മലബന്ധവും കട്ടിയുള്ള മലവിസർജ്ജനവും പൈൽസ്, ഫിഷർ തുടങ്ങിയ ബുദ്ധിമുട്ടുകൾക്ക് പ്രധാന കാരണമാകുന്നു.",
          "In Ayurveda, supporting Agni (digestive efficiency) means eating freshly prepared, warm foods at regular intervals instead of heavy, cold, or irregular late dinners.",
        ],
      },
      {
        heading: "Kerala Pantry Foods That Support Smooth Elimination",
        paragraphs: [
          "Focusing on warm cooked vegetables, soluble fiber, and soothing buttermilk helps calm internal irritation naturally.",
        ],
        bullets: [
          "Fresh buttermilk diluted with water and crushed curry leaves or ginger during lunch.",
          "Fiber-rich ripe bananas (Nendran / local varieties in moderation), papaya, cooked greens (Cheera), and drumstick leaves.",
          "Warm, freshly cooked rice gruel (Kanji) during evening discomfort or mild digestive upset.",
          "Gently soaked raisins or warm water sips rather than ice-cold beverages.",
        ],
      },
      {
        heading: "Foods Best Minimized During Flare-Ups",
        paragraphs: [
          "Temporarily cutting back heating and constipating foods gives sensitive tissues time to calm down while physician-guided herbal support works.",
        ],
        bullets: [
          "Very spicy red-chilli heavy gravies, deep-fried fast foods, and bakery maida items.",
          "Excess tea, coffee, or carbonated drinks that dehydrate the digestive tract.",
          "Heavy red meat late at night when digestive strength is naturally lower.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can diet alone manage chronic Piles symptoms?",
        answer:
          "Diet and hydration are essential foundations, but persistent discomfort, bleeding, or swelling should always be evaluated by an Ayurvedic physician for targeted care such as Pilesaaram.",
      },
    ],
  },
  {
    slug: "kerala-ayurvedic-hair-care-bhringraj-amla-ritual",
    title: "Traditional Kerala Thailam Care: How Bhringraj & Amla Nourish Hair Roots",
    seoTitle: "Bhringraj & Amla Kerala Hair Oil Guide | PVS Ayurvedics",
    malayalamSubtitle: "മുടികൊഴിച്ചിൽ കുറയ്ക്കാനും കേശാരോഗ്യത്തിനും തനത് കേരളീയ തൈലപ്രയോഗം",
    excerpt:
      "Learn the authentic Kerala approach to hair fall, premature greying, and scalp dryness using slow-simmered Bhringraj, Neeli, Brahmi, and virgin coconut oil.",
    category: "Hair & Scalp",
    categorySlug: "hair-scalp",
    coverImage: "/images/products/herbal-hair-oil.jpg",
    coverAlt: "PVS Herbal Hair Oil glass apothecary bottle with Bhringraj leaves and Amla",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-06",
    readTime: "4 min read",
    author: "PVS Ayurvedics Physicians, Manjeri",
    relatedProductSlug: "herbal-hair-oil",
    relatedProductName: "Herbal Hair Oil",
    keywords: [
      "Kerala herbal hair oil",
      "മുടികൊഴിച്ചിൽ ആയുർവേദ പരിചരണം",
      "Bhringraj Neeli hair care",
      "Ayurvedic hair fall oil Manjeri",
    ],
    sections: [
      {
        heading: "Why Slow-Simmered Thailam Beats Synthetic Serums",
        paragraphs: [
          "In authentic Kerala Ayurveda, oils (Thailams) are crafted through Thaila Paka Vidhi—slowly simmering herbal decoctions and fresh plant pastes with pure coconut oil so lipid-soluble botanicals absorb deeply into the scalp.",
          "Bhringraj (Eclipta alba) is revered as Kesharaja ('ruler of hair'), while Indian Gooseberry (Amla) and Brahmi help cool excess Pitta heat often linked with premature greying and root thinning.",
        ],
      },
      {
        heading: "The Right Weekly Scalp Oiling Technique",
        paragraphs: [
          "How you apply herbal hair oil matters just as much as the herbs inside the bottle.",
        ],
        bullets: [
          "Slightly warm the required quantity of oil indirectly in your palms—never overheat directly.",
          "Massage gently into the scalp using fingertips in circular motions for 5–10 minutes to encourage circulation.",
          "Leave on for 30–45 minutes before bathing with lukewarm water and a mild natural cleanser.",
        ],
      },
    ],
    faqs: [
      {
        question: "How often should Herbal Hair Oil be used per week?",
        answer:
          "Applying 2 to 3 times weekly works well for most hair types; if you experience frequent sinus congestion, stick to daytime oiling 30–45 minutes before bathing rather than overnight.",
      },
    ],
  },
  {
    slug: "supporting-joint-mobility-naturally-kerala-ayurveda",
    title: "Supporting Joint Comfort & Mobility Naturally with Kerala Ayurveda",
    seoTitle: "Kerala Ayurveda for Joint & Muscle Comfort | PVS Manjeri",
    malayalamSubtitle: "സന്ധിവേദനയും പേശീവേദനയും അകറ്റാൻ ആയുർവേദ പരിചരണ രീതികൾ",
    excerpt:
      "Morning knee stiffness, lower-back fatigue, and active lifestyle strains are common across age groups. Explore how classical external thailams and internal Shallaki support joint ease.",
    category: "Joint & Pain Care",
    categorySlug: "joint-pain-care",
    coverImage: "/images/products/pain-relief-oil.jpg",
    coverAlt: "PVS Pain Relief Oil Kerala Ayurvedic Thailam bottle with eucalyptus leaves",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-06",
    readTime: "4 min read",
    author: "PVS Ayurvedics Physicians, Manjeri",
    relatedProductSlug: "pain-relief-oil",
    relatedProductName: "Pain Relief Oil",
    keywords: [
      "Joint pain Ayurvedic care Kerala",
      "സന്ധിവേദന ആയുർവേദ ചികിത്സ",
      "മുട്ടുവേദന മരുന്ന്",
      "Shallaki Guggulu joint support Manjeri",
    ],
    sections: [
      {
        heading: "Understanding Vata Balance & Morning Stiffness",
        paragraphs: [
          "Ayurveda attributes joint dryness, cracking, and stiffness primarily to aggravated Vata in the Sandhi (joint spaces). Combining warm topical oil massage (Abhyanga) with gentle internal botanicals like Shallaki and Guggulu helps nourish cartilage comfort.",
        ],
      },
      {
        heading: "Warm Fomentation & Gentle Movement Routine",
        paragraphs: [
          "Pairing warm oil application with mild heat allows soothing botanicals to calm muscle tension more effectively.",
        ],
        bullets: [
          "Gently massage Pain Relief Oil over stiff knees, shoulders, or lower back for 5–10 minutes.",
          "Follow with a warm damp towel compress (Swedana) unless acute swelling/redness is present.",
          "Pair external care with short low-impact walking and doctor-guided internal Joint Care tablets if needed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I consult a doctor for long-term knee or back pain?",
        answer:
          "Yes. Persistent joint pain, swelling, or restricted movement should be assessed by an Ayurvedic physician so both internal formulations and external therapies are matched safely to your condition.",
      },
    ],
  },
];

export function getAllBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getBlogPostsForProduct(productSlug: string): BlogPost[] {
  const slugMatches = BLOG_POSTS.filter((post) => post.relatedProductSlug === productSlug);
  if (productSlug === "joint-care" && slugMatches.length === 0) {
    return BLOG_POSTS.filter(
      (post) => post.slug === "supporting-joint-mobility-naturally-kerala-ayurveda"
    );
  }
  return slugMatches;
}

export function getBlogCategories(): Array<{ name: string; slug: string }> {
  const seen = new Map<string, string>();
  for (const post of BLOG_POSTS) {
    if (!seen.has(post.categorySlug)) {
      seen.set(post.categorySlug, post.category);
    }
  }
  return Array.from(seen.entries()).map(([slug, name]) => ({ slug, name }));
}
