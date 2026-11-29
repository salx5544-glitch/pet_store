const itemsData = {
  // القطط
  CAT1: {
    ar: {
      name: "قط شيرازي",
      priceLYD: "2,200 د.ل",
      priceUSD: "200$",
      description: "قط شيرازي أليف وهادئ يتميز بفراء ناعم وكثيف وملامح لطيفة مناسبة جداً للتربية المنزلية.",
      features: ["الطباع: هادئ وودود", "الفراء: ناعم وكثيف", "مناسب للمنازل والشقق"]
    },
    en: {
      name: "Persian Cat",
      priceLYD: "2,200 LYD",
      priceUSD: "$200",
      description: "A calm and affectionate Persian cat with a soft, thick coat and gentle features well suited for indoor living.",
      features: ["Temperament: Calm & friendly", "Coat: Soft & dense", "Great for houses & apartments"]
    },
    image: "Gemini_Generated_Image_tip6aqtip6aqtip6.avif"
  },
  CAT2: {
    ar: {
      name: "قط بريتش",
      priceLYD: "3,500 د.ل",
      priceUSD: "320$",
      description: "قط بريتش شorthair متوازن ومحبوب، يجمع بين الهدوء والجاذبية مع بنية قوية وفراء مريح.",
      features: ["الطباع: هادئ ومتوازن", "الفراء: كثيف وسهل العناية", "مناسب للعائلات"]
    },
    en: {
      name: "British Shorthair",
      priceLYD: "3,500 LYD",
      priceUSD: "$320",
      description: "A well-balanced, endearing British Shorthair combining calm charm with a sturdy build and plush coat.",
      features: ["Temperament: Calm & balanced", "Coat: Plush & easy to groom", "Family-friendly"]
    },
    image: "Gemini_Generated_Image_tip6aqtip6aqtip6 (1).avif"
  },
  CAT3: {
    ar: {
      name: "قط سكوتش فولد",
      priceLYD: "4,000 د.ل",
      priceUSD: "365$",
      description: "يتميز بأذنيه المطويتين ووجهه المستدير اللطيف، ذكي واجتماعي ويتأقلم بسرعة مع محيطه.",
      features: ["الطباع: ذكي واجتماعي", "المظهر: أذنان مطويتان مميزتان", "سهل الألفة"]
    },
    en: {
      name: "Scottish Fold",
      priceLYD: "4,000 LYD",
      priceUSD: "$365",
      description: "Known for its folded ears and sweet round face, intelligent, social, and quick to adapt to its surroundings.",
      features: ["Temperament: Smart & social", "Appearance: Signature folded ears", "Adapts easily"]
    },
    image: "Gemini_Generated_Image_tip6aqtip6aqtip6 (2).avif"
  },
  CAT4: {
    ar: {
      name: "قط سيامي",
      priceLYD: "2,800 د.ل",
      priceUSD: "255$",
      description: "قط نشيط وذكي بعيون جذابة وأطراف مميزة، يحب التفاعل واللعب مع أصحابه.",
      features: ["الطباع: نشيط وذكي", "العيون: واضحة ومميزة", "محب للتفاعل"]
    },
    en: {
      name: "Siamese Cat",
      priceLYD: "2,800 LYD",
      priceUSD: "$255",
      description: "An active, clever cat with striking eyes and distinct points that loves interacting and playing with its owners.",
      features: ["Temperament: Active & smart", "Eyes: Clear & distinctive", "Loves interaction"]
    },
    image: "Gemini_Generated_Image_tip6aqtip6aqtip6 (3).avif"
  },
  CAT5: {
    ar: {
      name: "قط ماين كون",
      priceLYD: "11,000 د.ل",
      priceUSD: "1,000$",
      description: "يُعرف بحجمه المميز وطباعه اللطيفة والودودة، يجمع بين الحضور القوي والهدوء مع الأسرة.",
      features: ["الطباع: ودود ولطيف", "الحجم: كبير وقوي", "فراء كثيف"]
    },
    en: {
      name: "Maine Coon",
      priceLYD: "11,000 LYD",
      priceUSD: "$1,000",
      description: "Famous for its impressive size and gentle, friendly nature, pairing strong presence with a calm family bond.",
      features: ["Temperament: Friendly & gentle", "Size: Large & sturdy", "Dense coat"]
    },
    image: "Gemini_Generated_Image_tip6aqtip6aqtip6 (4).avif"
  },
  CAT6: {
    ar: {
      name: "قط بنغالي",
      priceLYD: "6,500 د.ل",
      priceUSD: "595$",
      description: "يتمتع بنقشة مميزة وطاقة حيوية عالية وذكاء واضح، مناسب لمحبي القطط النشطة والمرحة.",
      features: ["المظهر: نقشة مميزة", "الطباع: حيوي وذكي", "فراء قصير لامع"]
    },
    en: {
      name: "Bengal Cat",
      priceLYD: "6,500 LYD",
      priceUSD: "$595",
      description: "Features a bold coat pattern, high energy, and sharp intelligence—ideal for fans of active, playful cats.",
      features: ["Appearance: Distinctive pattern", "Temperament: Energetic & smart", "Glossy short coat"]
    },
    image: "Gemini_Generated_Image_tip6aqtip6aqtip6 (5).avif"
  },

  // الكلاب
  DOG1: {
    ar: {
      name: "جولدن ريتريفر (Golden Retriever)",
      priceLYD: "4,800 د.ل",
      priceUSD: "440$",
      description: "ودود وصبور جداً مع العائلة، سهل التدريب، ومناسب للتربية المنزلية والحدائق.",
      features: ["الطباع: ودود واجتماعي", "التدريب: سريع الاستجابة", "مناسب للعائلات"]
    },
    en: {
      name: "Golden Retriever",
      priceLYD: "4,800 LYD",
      priceUSD: "$440",
      description: "Very friendly and patient with family, easy to train, and well suited for homes and yards.",
      features: ["Temperament: Friendly & social", "Training: Quick to respond", "Family-friendly"]
    },
    image: "Screenshot 2026-11-23 8.10.10 PM.avif"
  },
  DOG2: {
    ar: {
      name: "جيرمن شيبرد (German Shepherd)",
      priceLYD: "5,500 د.ل",
      priceUSD: "500$",
      description: "ذكي، يقظ، ووفيّ للغاية؛ مثالي للحراسة والتدريب اليومي والأنشطة الحركية.",
      features: ["الطباع: ذكي ومخلص", "النشاط: عالٍ ويحب المهام", "بنية قوية"]
    },
    en: {
      name: "German Shepherd",
      priceLYD: "5,500 LYD",
      priceUSD: "$500",
      description: "Intelligent, alert, and deeply loyal; ideal for protection, daily training, and active routines.",
      features: ["Temperament: Smart & loyal", "Activity: High & task-driven", "Strong build"]
    },
    image: "Screenshot 2026-11-23 8.14.23 PM.avif"
  },
  DOG3: {
    ar: {
      name: "هاسكي سيبيري (Siberian Husky)",
      priceLYD: "6,200 د.ل",
      priceUSD: "565$",
      description: "نشيط، اجتماعي، وذو مظهر لافت؛ يحتاج إلى مساحة حركة واهتمام مستمر.",
      features: ["المظهر: فراء كثيف وعيون مميزة", "الطباع: مرح واجتماعي", "يحتاج حركة يومية"]
    },
    en: {
      name: "Siberian Husky",
      priceLYD: "6,200 LYD",
      priceUSD: "$565",
      description: "Energetic, outgoing, and eye-catching; needs room to move and consistent engagement.",
      features: ["Appearance: Thick coat & striking eyes", "Temperament: Playful & social", "Needs daily exercise"]
    },
    image: "Screenshot 2026-11-23 8.16.58 PM.avif"
  },
  DOG4: {
    ar: {
      name: "بوميرانيان (Pomeranian)",
      priceLYD: "3,900 د.ل",
      priceUSD: "355$",
      description: "صغير الحجم، مرح، وبفراء كثيف منفوش؛ مناسب جداً للشقق والغرف.",
      features: ["الحجم: صغير ومناسب للشقق", "الطباع: حيوي ومحب للانتباه", "فراء كثيف"]
    },
    en: {
      name: "Pomeranian",
      priceLYD: "3,900 LYD",
      priceUSD: "$355",
      description: "Compact, playful, and fluffy-coated; a great fit for apartments and indoor spaces.",
      features: ["Size: Small & apartment-friendly", "Temperament: Lively & attention-loving", "Fluffy coat"]
    },
    image: "GOGY.avif"
  },
  DOG5: {
    ar: {
      name: "فرينش بولدوج (French Bulldog)",
      priceLYD: "5,200 د.ل",
      priceUSD: "475$",
      description: "هادئ نسبياً، قليل النباح، ومحب للرفقة؛ يفضّل الأجواء المعتدلة.",
      features: ["الطباع: هادئ ومحب للرفقة", "الصوت: قليل النباح", "مناسب للمنازل"]
    },
    en: {
      name: "French Bulldog",
      priceLYD: "5,200 LYD",
      priceUSD: "$475",
      description: "Relatively calm, quiet, and affectionate; prefers moderate temperatures.",
      features: ["Temperament: Calm & companionable", "Barking: Low", "Home-friendly"]
    },
    image: "Screenshot 2026-11-23 8.24.59 PM.avif"
  },
  DOG6: {
    ar: {
      name: "لابرادور ريتريفر (Labrador Retriever)",
      priceLYD: "4,500 د.ل",
      priceUSD: "410$",
      description: "لطيف، نشيط، ومحب للعب والماء؛ يرتبط بسرعة بأفراد المنزل.",
      features: ["الطباع: لطيف وودود", "النشاط: يحب اللعب والحركة", "سهل الألفة"]
    },
    en: {
      name: "Labrador Retriever",
      priceLYD: "4,500 LYD",
      priceUSD: "$410",
      description: "Gentle, energetic, and fond of play and water; bonds quickly with household members.",
      features: ["Temperament: Gentle & friendly", "Activity: Loves play & movement", "Easygoing"]
    },
    image: "Screenshot 2026-11-23 8.25.56 PM.avif"
  },

  // الأسماك
  FISH1: {
    ar: {
      name: "سمك بيتا (Betta Fish)",
      priceLYD: "65 د.ل",
      priceUSD: "6$",
      description: "ألوان زاهية وزعانف انسيابية؛ مناسب للأحواض الصغيرة الفردية وسهل العناية.",
      features: ["المظهر: ألوان وزعانف مميزة", "الحوض: مناسب للأحواض الفردية", "العناية: سهلة"]
    },
    en: {
      name: "Betta Fish",
      priceLYD: "65 LYD",
      priceUSD: "$6",
      description: "Vibrant colors and flowing fins; suited to solo small tanks and easy to care for.",
      features: ["Appearance: Vivid colors & fins", "Tank: Best for solo setups", "Care: Easy"]
    },
    image: "Screenshot 2026-11-23 10.36.23 PM.avif"
  },
  FISH2: {
    ar: {
      name: "سمك جولدفيش (Goldfish)",
      priceLYD: "50 د.ل",
      priceUSD: "5$",
      description: "كلاسيكي، هادئ، ومحبوب للمبتدئين؛ يفضّل حوضاً واسعاً مع تهوية جيدة.",
      features: ["الطباع: هادئ ومسالم", "المستوى: مناسب للمبتدئين", "يحتاج مساحة وتهوية"]
    },
    en: {
      name: "Goldfish",
      priceLYD: "50 LYD",
      priceUSD: "$5",
      description: "Classic, calm, and popular with beginners; prefers a roomy tank with good aeration.",
      features: ["Temperament: Calm & peaceful", "Level: Beginner-friendly", "Needs space & aeration"]
    },
    image: "Screenshot 2026-11-23 10.37.28 PM.avif"
  },
  FISH3: {
    ar: {
      name: "نيون تترا (Neon Tetra)",
      priceLYD: "35 د.ل",
      priceUSD: "3$",
      description: "صغير، مسالم، ويتحرك في جماعات بلمعة زرقاء وحمراء جذابة داخل الحوض.",
      features: ["الحركة: يفضّل العيش في مجموعات", "الطباع: مسالم جداً", "المظهر: إضاءة لونية جذابة"]
    },
    en: {
      name: "Neon Tetra",
      priceLYD: "35 LYD",
      priceUSD: "$3",
      description: "Small and peaceful, schooling in the tank with eye-catching blue and red highlights.",
      features: ["Behavior: Prefers schooling", "Temperament: Very peaceful", "Appearance: Bright color accents"]
    },
    image: "Screenshot 2026-11-23 10.37.44 PM.avif"
  },
  FISH4: {
    ar: {
      name: "سمك أنجل (Angelfish)",
      priceLYD: "90 د.ل",
      priceUSD: "8$",
      description: "شكل هندسي أنيق وزعانف طويلة؛ يضفي حركة راقية في الأحواض المتوسطة.",
      features: ["المظهر: شكل انسيابي مميز", "الحوض: أحواض متوسطة إلى كبيرة", "حركة هادئة"]
    },
    en: {
      name: "Angelfish",
      priceLYD: "90 LYD",
      priceUSD: "$8",
      description: "Graceful silhouette and long fins; brings serene movement to medium and larger tanks.",
      features: ["Appearance: Distinct graceful shape", "Tank: Medium to large aquariums", "Calm movement"]
    },
    image: "DAN.avif"
  },
  FISH5: {
    ar: {
      name: "سمك جوبي (Guppy)",
      priceLYD: "30 د.ل",
      priceUSD: "3$",
      description: "نشيط، ملون، وسريع التكيف؛ مثالي للأحواض المجتمعية الهادئة.",
      features: ["الطباع: نشيط ومسالم", "المظهر: ألوان متنوعة", "سهل التكيف"]
    },
    en: {
      name: "Guppy",
      priceLYD: "30 LYD",
      priceUSD: "$3",
      description: "Active, colorful, and adaptable; well suited for peaceful community aquariums.",
      features: ["Temperament: Active & peaceful", "Appearance: Varied colors", "Adaptable"]
    },
    image: "GOOO.avif"
  },
  FISH6: {
    ar: {
      name: "سمك ديسكس (Discus)",
      priceLYD: "240 د.ل",
      priceUSD: "22$",
      description: "يُلقب بملك أحواض المياه العذبة؛ ألوانه غنية ويحتاج لاستقرار حرارة وجودة الماء.",
      features: ["المظهر: ألوان غنية وشكل دائري", "العناية: يحتاج استقرار الماء", "مناسب للأحواض المتقدمة"]
    },
    en: {
      name: "Discus",
      priceLYD: "240 LYD",
      priceUSD: "$22",
      description: "Often called a centerpiece of freshwater tanks, with rich coloration requiring stable water quality and temperature.",
      features: ["Appearance: Rich colors & disc shape", "Care: Needs stable water parameters", "Best for experienced setups"]
    },
    image: "fishh.avif"
  },

  // الطيور
  BIRD1: {
    ar: {
      name: "ببغاء الكوكاتيل (Cockatiel)",
      priceLYD: "450 د.ل",
      priceUSD: "41$",
      description: "أليف، يصفّر بلطف، ويتميز بعُرف رأسه وبقع الخدود البرتقالية.",
      features: ["الطباع: أليف وودود", "الصوت: تصفير لطيف", "مظهر مميز"]
    },
    en: {
      name: "Cockatiel",
      priceLYD: "450 LYD",
      priceUSD: "$41",
      description: "Affectionate and softly whistling, recognized by its head crest and orange cheek patches.",
      features: ["Temperament: Tame & friendly", "Sound: Gentle whistles", "Distinctive look"]
    },
    image: "Screenshot 2026-11-23 10.56.56 PM.avif"
  },
  BIRD2: {
    ar: {
      name: "طائر البادجي / الدرة (Budgerigar)",
      priceLYD: "120 د.ل",
      priceUSD: "11$",
      description: "صغير، نشيط، وسهل الألفة؛ يتوفر بألوان متعددة ومناسب للمبتدئين.",
      features: ["الطباع: نشيط ومرح", "المستوى: مناسب للمبتدئين", "ألوان متعددة"]
    },
    en: {
      name: "Budgerigar (Budgie)",
      priceLYD: "120 LYD",
      priceUSD: "$11",
      description: "Small, lively, and easy to tame; comes in many color varieties and suits beginners.",
      features: ["Temperament: Active & playful", "Level: Beginner-friendly", "Multiple colors"]
    },
    image: "Screenshot 2026-11-23 10.57.53 PM.avif"
  },
  BIRD3: {
    ar: {
      name: "طائر الحب (Lovebird)",
      priceLYD: "220 د.ل",
      priceUSD: "20$",
      description: "حيوي، اجتماعي، وشديد النشاط؛ يفضّل التفاعل اليومي أو وجود رفيق.",
      features: ["الطباع: حيوي واجتماعي", "النشاط: عالٍ ومحب للاستكشاف", "يحب التفاعل"]
    },
    en: {
      name: "Lovebird",
      priceLYD: "220 LYD",
      priceUSD: "$20",
      description: "Spirited, social, and full of energy; enjoys daily interaction or a companion.",
      features: ["Temperament: Lively & social", "Activity: High & curious", "Loves interaction"]
    },
    image: "Screenshot 2026-11-23 10.58.58 PM.avif"
  },
  BIRD4: {
    ar: {
      name: "طائر الكناري (Canary)",
      priceLYD: "380 د.ل",
      priceUSD: "35$",
      description: "معروف بتغريده العذب والهادئ؛ مثالي لمن يبحث عن صوت جميل داخل المنزل.",
      features: ["الصوت: تغريد عذب", "الطباع: هادئ", "مناسب للتربية المنزلية"]
    },
    en: {
      name: "Canary",
      priceLYD: "380 LYD",
      priceUSD: "$35",
      description: "Known for a melodic, pleasant song; ideal for bringing gentle birdsong indoors.",
      features: ["Sound: Melodic singing", "Temperament: Calm", "Great for indoor cages"]
    },
    image: "Screenshot 2026-11-23 10.59.38 PM.avif"
  },
  BIRD5: {
    ar: {
      name: "ببغاء الكونيور (Conure)",
      priceLYD: "950 د.ل",
      priceUSD: "87$",
      description: "مرح، ذكي، ومتعلق بصاحبه؛ يتميز بألوان زاهية وحركة مستمرة.",
      features: ["الطباع: مرح وذكي", "المظهر: ألوان زاهية", "اجتماعي جداً"]
    },
    en: {
      name: "Conure",
      priceLYD: "950 LYD",
      priceUSD: "$87",
      description: "Playful, clever, and bonds closely with its owner, with bright feathers and steady activity.",
      features: ["Temperament: Playful & smart", "Appearance: Bright plumage", "Very social"]
    },
    image: "Screenshot 2026-11-23 11.00.33 PM.avif"
  },
  BIRD6: {
    ar: {
      name: "طائر الزيبرا فينش (Zebra Finch)",
      priceLYD: "80 د.ل",
      priceUSD: "7$",
      description: "صغير، هادئ، وسريع التأقلم؛ جميل في الأقفاص المزودة بأغصان وألعاب بسيطة.",
      features: ["الطباع: هادئ ونشيط", "الحجم: صغير", "سهل التأقلم"]
    },
    en: {
      name: "Zebra Finch",
      priceLYD: "80 LYD",
      priceUSD: "$7",
      description: "Small, calm, and quick to settle in; lovely in cages with perches and simple toys.",
      features: ["Temperament: Calm & lively", "Size: Small", "Easy to adapt"]
    },
    image: "Screenshot 2026-11-23 11.00.53 PM.avif"
  }
};

const uiLabels = {
  ar: {
    backToGallery: "→ رجوع إلى صفحة المعرض",
    productCode: "رمز المنتج",
    featuresTitle: "أبرز المميزات",
    orderWhatsapp: "اطلب الآن عبر واتساب",
    whatsappMessage: (name, id, price) => `مرحباً، أود الاستفسار عن ${name} (${id}) - السعر: ${price}`
  },
  en: {
    backToGallery: "← Back to gallery",
    productCode: "Item ID",
    featuresTitle: "Key Highlights",
    orderWhatsapp: "Order via WhatsApp",
    whatsappMessage: (name, id, price) => `Hello, I would like to ask about ${name} (${id}) - Price: ${price}`
  }
};

const STORAGE_KEY = "site_lang";
let translations = {};

function getCurrentLang() {
  return document.documentElement.lang === "en" ? "en" : "ar";
}

function getLocalizedProduct(entry, lang = getCurrentLang()) {
  if (!entry) return null;
  if (entry[lang] || entry.ar) {
    const localized = entry[lang] || entry.ar;
    return {
      name: localized.name,
      priceLYD: localized.priceLYD,
      priceUSD: localized.priceUSD,
      description: localized.description,
      features: localized.features || [],
      image: entry.image
    };
  }
  return entry;
}

async function loadTranslations() {
  try {
    const response = await fetch("translations.json");
    translations = await response.json();
  } catch (err) {
    console.warn("Could not load translations.json:", err);
  }

  const savedLang = localStorage.getItem(STORAGE_KEY) || "ar";
  applyLanguage(savedLang);
}

function applyLanguage(lang) {
  const dict = translations[lang] || {};
  const isArabic = lang === "ar";

  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) {
      el.setAttribute("alt", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (dict[key]) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = isArabic ? "English" : "العربية";
  }

  localStorage.setItem(STORAGE_KEY, lang);
  document.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
}

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const currentLang = document.documentElement.lang || "ar";
      const nextLang = currentLang === "ar" ? "en" : "ar";
      applyLanguage(nextLang);
    });
  }

  loadTranslations();

  // شاشة التحميل وتقدم تحميل الصور
  const preloader = document.getElementById("preloader");
  const emojiEl = document.getElementById("preloader-emoji");
  const progressBar = document.getElementById("preloader-progress-bar");
  const percentText = document.getElementById("preloader-percent");

  const petEmojis = ["🐱", "🐶", "🐟", "🐦"];
  let emojiIndex = 0;
  let emojiTimer = null;
  let preloaderHidden = false;
  let displayedPercent = 0;

  function cyclePetEmoji() {
    if (!emojiEl || preloaderHidden) return;
    emojiIndex = (emojiIndex + 1) % petEmojis.length;
    emojiEl.classList.remove("is-morphing");
    void emojiEl.offsetWidth;
    emojiEl.textContent = petEmojis[emojiIndex];
    emojiEl.classList.add("is-morphing");
  }

  function updateProgressUI(targetPercent) {
    const clamped = Math.max(0, Math.min(100, Math.round(targetPercent)));
    if (clamped < displayedPercent && !preloaderHidden) return;
    displayedPercent = clamped;

    if (progressBar) progressBar.style.width = `${displayedPercent}%`;
    if (percentText) percentText.textContent = `${displayedPercent}%`;
  }

  function trackRealImageProgress() {
    const imgs = Array.from(document.querySelectorAll("img"));
    if (!imgs.length) {
      updateProgressUI(100);
      return;
    }

    let loadedCount = 0;

    const recalculate = () => {
      const ratio = (loadedCount / imgs.length) * 100;
      updateProgressUI(document.readyState === "complete" ? 100 : Math.min(95, ratio));
    };

    imgs.forEach((img) => {
      if (img.complete) {
        loadedCount += 1;
      } else {
        const onDone = () => {
          loadedCount += 1;
          recalculate();
        };
        img.addEventListener("load", onDone, { once: true });
        img.addEventListener("error", onDone, { once: true });
      }
    });

    recalculate();
  }

  function hidePreloader() {
    if (!preloader || preloaderHidden) return;
    preloaderHidden = true;

    clearInterval(emojiTimer);
    updateProgressUI(100);

    setTimeout(() => {
      preloader.classList.add("is-hidden");
      setTimeout(() => {
        preloader.remove();
      }, 400);
    }, 180);
  }

  if (preloader) {
    if (emojiEl) {
      emojiEl.textContent = petEmojis[0];
      emojiEl.classList.add("is-morphing");
    }

    trackRealImageProgress();
    emojiTimer = setInterval(cyclePetEmoji, 950);

    if (document.readyState === "complete") {
      hidePreloader();
    } else {
      window.addEventListener("load", hidePreloader, { once: true });
      setTimeout(hidePreloader, 5000);
    }
  }

  // عرض تفاصيل العناصر
  const thingsContainer = document.querySelector(".Things");
  const arrowBtn = document.querySelector(".big-arrow-btn");
  const cards = document.querySelectorAll(".Things .cards");

  if (!thingsContainer || !cards.length) return;

  let activeItemId = null;
  window.currentActivePetId = null;

  const fullPageView = document.createElement("main");
  fullPageView.id = "standalone-product-page";
  fullPageView.className = "product-detail-page";

  fullPageView.innerHTML = `
    <div class="product-detail-card">
      <div class="product-detail-header">
        <button type="button" id="back-to-main-page" class="product-back-btn"></button>
        <span id="product-code-badge" class="product-code-badge"></span>
      </div>

      <div class="product-detail-grid">
        <div class="product-media-box">
          <img id="full-cat-img" src="" alt="" class="product-detail-img" />
        </div>

        <div class="product-info-box">
          <h1 id="full-cat-name" class="product-detail-title"></h1>

          <div class="product-price-box">
            <span id="full-cat-lyd" class="product-price-lyd"></span>
            <span class="product-price-sep">•</span>
            <span id="full-cat-usd" class="product-price-usd"></span>
          </div>

          <p id="full-cat-desc" class="product-detail-desc"></p>

          <div class="product-features-wrap">
            <h2 id="product-features-heading" class="product-features-heading"></h2>
            <ul id="full-cat-features" class="product-features-list"></ul>
          </div>

          <div class="product-actions-row" style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
            <a id="full-cat-whatsapp" href="#" target="_blank" rel="noopener" class="product-whatsapp-btn"></a>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(fullPageView);

  const originalTitle = document.title;
  const backBtn = document.getElementById("back-to-main-page");

  function renderProductDetails(itemId) {
    const entry = itemsData[itemId];
    if (!entry) return;

    const lang = getCurrentLang();
    const item = getLocalizedProduct(entry, lang);
    const labels = uiLabels[lang] || uiLabels.ar;

    document.title = `${item.name} | ${originalTitle}`;
    document.getElementById("product-code-badge").textContent = `${labels.productCode}: ${itemId}`;
    document.getElementById("product-features-heading").textContent = labels.featuresTitle;
    backBtn.textContent = labels.backToGallery;

    const imgEl = document.getElementById("full-cat-img");
    imgEl.src = item.image;
    imgEl.alt = item.name;

    document.getElementById("full-cat-name").textContent = item.name;
    document.getElementById("full-cat-lyd").textContent = item.priceLYD;
    document.getElementById("full-cat-usd").textContent = item.priceUSD;
    document.getElementById("full-cat-desc").textContent = item.description;
    document.getElementById("full-cat-features").innerHTML = (item.features || [])
      .map((f) => `<li class="product-feature-chip">${f}</li>`)
      .join("");

    const waBtn = document.getElementById("full-cat-whatsapp");
    waBtn.textContent = labels.orderWhatsapp;

    const phone = "218911020908";
    const msg = encodeURIComponent(labels.whatsappMessage(item.name, itemId, item.priceLYD));
    waBtn.href = `https://wa.me/${phone}?text=${msg}`;

    document.dispatchEvent(new CustomEvent("productRendered", { detail: { itemId, lang } }));
  }

  function openStandaloneProductPage(itemId, updateHash = true) {
    if (!itemsData[itemId]) return;

    activeItemId = itemId;
    window.currentActivePetId = itemId;
    renderProductDetails(itemId);

    thingsContainer.style.display = "none";
    if (arrowBtn) arrowBtn.style.display = "none";
    fullPageView.style.display = "block";

    if (updateHash) {
      window.location.hash = itemId;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function returnToMainPage(clearHash = true) {
    activeItemId = null;
    window.currentActivePetId = null;
    document.title = originalTitle;
    fullPageView.style.display = "none";
    thingsContainer.style.display = "";
    if (arrowBtn) arrowBtn.style.display = "";

    if (clearHash && window.location.hash) {
      history.pushState("", document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.addEventListener("languageChanged", () => {
    if (activeItemId) {
      renderProductDetails(activeItemId);
    }
  });

  cards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
      openStandaloneProductPage(card.id, true);
    });
  });

  backBtn.addEventListener("click", () => {
    returnToMainPage(true);
  });

  window.addEventListener("hashchange", () => {
    const hashId = window.location.hash.replace("#", "");
    if (hashId && itemsData[hashId]) {
      openStandaloneProductPage(hashId, false);
    } else if (!hashId) {
      returnToMainPage(false);
    }
  });

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash && itemsData[initialHash]) {
    openStandaloneProductPage(initialHash, false);
  }
});

// سلة التسوق التفاعلية + ربط Supabase
(function () {
  const SUPABASE_URL = "https://akqjccwkugkhjvdepzrp.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_RE8PfpCyTb-tkrvs376JcQ_4ODPKKIB"; // ضع مفتاح anon public من Supabase هنا
  const ORDERS_TABLE = "orders";
  const CART_STORAGE_KEY = "pet_store_demo_cart_v1";
  const WHATSAPP_PHONE = "218911020908";

  function getCatalog() {
    if (typeof itemsData !== "undefined") return itemsData;
    if (typeof petsData !== "undefined") return petsData;
    if (typeof catsData !== "undefined") return catsData;
    return {};
  }

  function parsePrice(priceText) {
    if (!priceText) return 0;
    const cleaned = String(priceText).replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cartData) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartData));
    } catch (e) {}
  }

  let cart = loadCart();

  function getActiveProductId() {
    const candidates = [
      window.currentActivePetId,
      window.location.hash ? decodeURIComponent(window.location.hash.replace(/^#/, "")) : "",
      document.getElementById("product-code-badge") ? document.getElementById("product-code-badge").textContent : ""
    ];

    for (const raw of candidates) {
      if (!raw) continue;
      const match = String(raw).match(/\b(CAT|DOG|FISH|BIRD)\d+\b/i);
      if (match) {
        return match[0].toUpperCase();
      }
    }

    return "";
  }

  function showToast(text) {
    let toast = document.getElementById("cart-toast-msg");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "cart-toast-msg";
      toast.style.cssText = `
        position: fixed;
        bottom: 88px;
        inset-inline-start: 20px;
        background: #1b5e20;
        color: #fff;
        padding: 10px 18px;
        border-radius: 10px;
        font-size: 0.9rem;
        font-weight: bold;
        box-shadow: 0 6px 20px rgba(0,0,0,0.2);
        z-index: 99999;
        opacity: 0;
        transition: opacity 0.25s ease;
        pointer-events: none;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.style.opacity = "1";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = "0";
    }, 2200);
  }

  function addToCart(rawId) {
    const productId = String(rawId || getActiveProductId()).trim().toUpperCase();
    const rawEntry = getCatalog()[productId];
    const product = getLocalizedProduct(rawEntry, getCurrentLang());

    if (!product) {
      showToast("تعذّر تحديد المنتج، تأكد من رمز البطاقة.");
      return false;
    }

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
      existing.name = product.name;
      existing.priceLYD = product.priceLYD;
      existing.priceUSD = product.priceUSD;
      existing.numLYD = parsePrice(product.priceLYD);
      existing.numUSD = parsePrice(product.priceUSD);
      existing.image = product.image;
    } else {
      cart.push({
        id: productId,
        name: product.name,
        image: product.image,
        priceLYD: product.priceLYD,
        priceUSD: product.priceUSD,
        numLYD: parsePrice(product.priceLYD),
        numUSD: parsePrice(product.priceUSD),
        qty: 1
      });
    }

    saveCart(cart);
    updateCartUI();
    showToast(`تمت إضافة "${product.name}" إلى السلة`);
    return true;
  }

  function changeQty(productId, delta) {
    const index = cart.findIndex((item) => item.id === productId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }

    saveCart(cart);
    updateCartUI();
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveCart(cart);
    updateCartUI();
  }

  function clearCart() {
    cart = [];
    saveCart(cart);
    updateCartUI();
  }

  function generateSerialNumber() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `ORD-${y}${m}${d}-${rand}`;
  }

  function generateUniqueOrderCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let p1 = "";
    let p2 = "";
    for (let i = 0; i < 4; i++) {
      p1 += chars[Math.floor(Math.random() * chars.length)];
      p2 += chars[Math.floor(Math.random() * chars.length)];
    }
    return `CODE-${p1}-${p2}`;
  }

  async function saveOrderToSupabase(orderRecord) {
    if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY === "YOUR_SUPABASE_ANON_KEY") {
      return { ok: false, reason: "missing_key" };
    }

    const res = await fetch(`${SUPABASE_URL}/rest/v1/${ORDERS_TABLE}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=representation"
      },
      body: JSON.stringify([orderRecord])
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || "Supabase insert failed");
    }

    return { ok: true };
  }

  function loadQrLibrary(callback) {
    if (window.QRCode) {
      callback();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    script.onload = callback;
    script.onerror = callback;
    document.head.appendChild(script);
  }

  function openOrderQrModal({ serialNumber, orderCode, whatsappUrl }) {
    let modal = document.getElementById("order-qr-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "order-qr-modal";
      modal.style.cssText = `
        display: none;
        position: fixed;
        inset: 0;
        z-index: 100000;
        background: rgba(0, 0, 0, 0.55);
        align-items: center;
        justify-content: center;
        padding: 16px;
        box-sizing: border-box;
      `;

      modal.innerHTML = `
        <div style="width: min(380px, 94vw); background: #fff; border-radius: 18px; padding: 22px; text-align: center; box-shadow: 0 16px 40px rgba(0,0,0,0.25);">
          <h3 style="margin: 0 0 12px; color: #1b5e20; font-size: 1.15rem;">تم إنشاء كود الطلب</h3>
          <div style="background: #f3f9f4; border: 1px solid #d4e8d7; border-radius: 12px; padding: 10px; margin-bottom: 14px; font-size: 0.92rem; text-align: start;">
            <div><strong>الرقم التسلسلي:</strong> <span id="qr-modal-serial" style="color:#1b5e20; font-family: monospace;"></span></div>
            <div style="margin-top: 4px;"><strong>الكود:</strong> <span id="qr-modal-code" style="color:#1b5e20; font-family: monospace;"></span></div>
          </div>
          <div id="qr-canvas-box" style="display: flex; justify-content: center; margin: 12px 0 16px;"></div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <a id="qr-modal-wa-link" href="#" target="_blank" rel="noopener" style="display: block; padding: 11px; border-radius: 11px; background: #2e7d32; color: #fff; text-decoration: none; font-weight: 800;">إرسال الرقم التسلسلي والكود عبر واتساب</a>
            <button type="button" id="qr-modal-close" style="padding: 9px; border-radius: 10px; border: 1px solid #ccc; background: #f7f7f7; color: #333; font-weight: 700; cursor: pointer;">إغلاق</button>
          </div>
        </div>
      `;

      document.body.appendChild(modal);

      document.getElementById("qr-modal-close").addEventListener("click", () => {
        modal.style.display = "none";
      });
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
      });
    }

    document.getElementById("qr-modal-serial").textContent = serialNumber;
    document.getElementById("qr-modal-code").textContent = orderCode;
    document.getElementById("qr-modal-wa-link").href = whatsappUrl;

    const qrBox = document.getElementById("qr-canvas-box");
    qrBox.innerHTML = "";

    loadQrLibrary(() => {
      if (window.QRCode) {
        new window.QRCode(qrBox, {
          text: orderCode,
          width: 180,
          height: 180
        });
      } else {
        qrBox.innerHTML = `<strong style="font-family: monospace; font-size: 1.1rem;">${orderCode}</strong>`;
      }
    });

    modal.style.display = "flex";
  }

  async function handleCheckoutProcess(event) {
    if (!cart.length) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    const serialNumber = generateSerialNumber();
    const orderCode = generateUniqueOrderCode();
    const sumLYD = cart.reduce((acc, item) => acc + (Number(item.numLYD) || 0) * (Number(item.qty) || 1), 0);
    const sumUSD = cart.reduce((acc, item) => acc + (Number(item.numUSD) || 0) * (Number(item.qty) || 1), 0);

    // رسالة واتساب تحتوي فقط على الرقم التسلسلي والكود
    const waText = `الرقم التسلسلي: ${serialNumber}\nالكود: ${orderCode}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waText)}`;

    try {
      await saveOrderToSupabase({
        serial_number: serialNumber,
        order_code: orderCode,
        items: cart,
        total_lyd: sumLYD,
        total_usd: sumUSD,
        status: "pending"
      });
    } catch (err) {
      console.error("Failed to save order in Supabase:", err);
      showToast("تعذّر حفظ الطلب في السحابة، تم إنشاء الكود محلياً.");
    }

    clearCart();
    const drawer = document.getElementById("cart-drawer");
    if (drawer) drawer.style.display = "none";

    openOrderQrModal({ serialNumber, orderCode, whatsappUrl });
  }

  function refreshDetailButtonLabel() {
    const addBtn = document.getElementById("full-cat-add-cart");
    if (!addBtn) return;
    const activeId = getActiveProductId();
    const inCart = cart.find((i) => i.id === activeId);
    addBtn.textContent = inCart
      ? `🛒 أضف إلى السلة (${inCart.qty} في السلة)`
      : "🛒 أضف إلى السلة";
  }

  function ensureAddToCartButton() {
    const whatsappBtn = document.getElementById("full-cat-whatsapp");
    if (!whatsappBtn) return;

    let addBtn = document.getElementById("full-cat-add-cart");
    if (!addBtn) {
      addBtn = document.createElement("button");
      addBtn.id = "full-cat-add-cart";
      addBtn.type = "button";
      addBtn.style.cssText = `
        padding: 12px 22px;
        border-radius: 12px;
        border: 2px solid #2e7d32;
        background: #ffffff;
        color: #2e7d32;
        font-weight: bold;
        font-size: 1rem;
        cursor: pointer;
      `;
      whatsappBtn.parentNode.insertBefore(addBtn, whatsappBtn);
    }

    addBtn.onclick = function () {
      addToCart();
    };

    refreshDetailButtonLabel();
  }

  function ensureCartWidget() {
    if (!document.getElementById("cart-floating-btn")) {
      const btn = document.createElement("button");
      btn.id = "cart-floating-btn";
      btn.type = "button";
      btn.setAttribute("aria-label", "سلة التسوق");
      btn.style.cssText = `
        position: fixed;
        bottom: 20px;
        inset-inline-start: 20px;
        z-index: 9998;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 12px 18px;
        border-radius: 999px;
        border: none;
        background: #2e7d32;
        color: #ffffff;
        font-weight: 800;
        font-size: 0.95rem;
        cursor: pointer;
        box-shadow: 0 8px 24px rgba(27, 94, 32, 0.3);
      `;
      btn.innerHTML = `<span>🛒</span><span>السلة</span><span id="cart-count-badge" style="background: #ffffff; color: #1b5e20; border-radius: 999px; padding: 2px 8px; font-size: 0.85rem;">0</span>`;
      document.body.appendChild(btn);
    }

    if (!document.getElementById("cart-drawer")) {
      const drawer = document.createElement("aside");
      drawer.id = "cart-drawer";
      drawer.style.cssText = `
        display: none;
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(0, 0, 0, 0.45);
        justify-content: flex-start;
      `;

      drawer.innerHTML = `
        <div style="width: min(400px, 92vw); height: 100%; background: #ffffff; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; overflow-y: auto; box-shadow: 0 12px 36px rgba(0,0,0,0.2);">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1px solid #e5ece6;">
              <strong style="color: #1b5e20; font-size: 1.05rem;">🛒 سلة الطلبات</strong>
              <div style="display: flex; gap: 8px;">
                <button type="button" id="cart-clear-btn" style="padding: 5px 10px; border-radius: 8px; border: 1px solid #d32f2f; background: #fff; color: #d32f2f; font-size: 0.8rem; font-weight: bold; cursor: pointer;">تفريغ</button>
                <button type="button" id="cart-close-btn" style="padding: 5px 10px; border-radius: 8px; border: 1px solid #ccc; background: #f5f5f5; color: #333; font-size: 0.85rem; font-weight: bold; cursor: pointer;">✕</button>
              </div>
            </div>

            <div id="cart-items-list" style="margin-top: 14px; display: flex; flex-direction: column; gap: 10px;"></div>
          </div>

          <div style="border-top: 1px solid #e5ece6; padding-top: 14px; margin-top: 16px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-weight: 800; color: #1b5e20;">
              <span>الإجمالي:</span>
              <span><span id="cart-total-lyd">0 د.ل</span> | <span id="cart-total-usd">0$</span></span>
            </div>
            <a id="cart-checkout-btn" href="#" target="_blank" rel="noopener" style="display: block; text-align: center; padding: 12px; border-radius: 12px; background: #2e7d32; color: #fff; text-decoration: none; font-weight: 800;">إرسال الطلب عبر واتساب</a>
          </div>
        </div>
      `;

      document.body.appendChild(drawer);

      const floatBtn = document.getElementById("cart-floating-btn");
      const closeBtn = document.getElementById("cart-close-btn");
      const clearBtn = document.getElementById("cart-clear-btn");

      floatBtn.addEventListener("click", () => {
        drawer.style.display = "flex";
        updateCartUI();
      });

      closeBtn.addEventListener("click", () => {
        drawer.style.display = "none";
      });

      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) {
          drawer.style.display = "none";
        }
      });

      clearBtn.addEventListener("click", clearCart);
    }
  }

  function updateCartUI() {
    ensureCartWidget();
    ensureAddToCartButton();

    const badge = document.getElementById("cart-count-badge");
    const listEl = document.getElementById("cart-items-list");
    const totalLydEl = document.getElementById("cart-total-lyd");
    const totalUsdEl = document.getElementById("cart-total-usd");
    const checkoutBtn = document.getElementById("cart-checkout-btn");

    refreshDetailButtonLabel();

    if (!badge || !listEl) return;

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = totalCount;

    if (cart.length === 0) {
      listEl.innerHTML = `<p style="text-align: center; color: #777; margin: 30px 0;">السلة فارغة حالياً</p>`;
      totalLydEl.textContent = "0 د.ل";
      totalUsdEl.textContent = "0$";
      checkoutBtn.href = "#";
      checkoutBtn.onclick = (e) => {
        e.preventDefault();
        showToast("السلة فارغة!");
      };
      return;
    }

    checkoutBtn.onclick = null;

    let sumLYD = 0;
    let sumUSD = 0;

    listEl.innerHTML = cart
      .map((item) => {
        sumLYD += item.numLYD * item.qty;
        sumUSD += item.numUSD * item.qty;

        return `
          <div style="display: flex; gap: 10px; align-items: center; background: #f7faf7; padding: 10px; border-radius: 12px; border: 1px solid #e3ede4;">
            <img src="${item.image}" alt="${item.name}" style="width: 56px; height: 56px; object-fit: cover; border-radius: 8px;" />
            <div style="flex: 1; min-width: 0;">
              <div style="font-weight: bold; color: #1b5e20; font-size: 0.92rem;">${item.name}</div>
              <div style="font-size: 0.82rem; color: #555;">${item.priceLYD} | ${item.priceUSD}</div>
              <div style="display: flex; align-items: center; gap: 6px; margin-top: 6px;">
                <button type="button" data-cart-dec="${item.id}" style="width: 24px; height: 24px; border-radius: 6px; border: 1px solid #2e7d32; background: #fff; color: #2e7d32; font-weight: bold; cursor: pointer;">-</button>
                <span style="font-weight: bold; font-size: 0.88rem; min-width: 18px; text-align: center;">${item.qty}</span>
                <button type="button" data-cart-inc="${item.id}" style="width: 24px; height: 24px; border-radius: 6px; border: 1px solid #2e7d32; background: #2e7d32; color: #fff; font-weight: bold; cursor: pointer;">+</button>
                <button type="button" data-cart-del="${item.id}" style="margin-inline-start: auto; border: none; background: transparent; color: #d32f2f; font-weight: bold; cursor: pointer; font-size: 0.82rem;">حذف</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    totalLydEl.textContent = `${sumLYD.toLocaleString()} د.ل`;
    totalUsdEl.textContent = `$${sumUSD.toLocaleString()}`;

    const summaryLines = cart.map((i) => `- ${i.name} (${i.id}) × ${i.qty} (${i.priceLYD})`).join("\n");
    const fullMessage = `مرحباً، أود طلب المنتجات التالية:\n${summaryLines}\nالإجمالي: ${sumLYD.toLocaleString()} د.ل | $${sumUSD.toLocaleString()}`;
    checkoutBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(fullMessage)}`;

    listEl.querySelectorAll("[data-cart-inc]").forEach((b) => {
      b.addEventListener("click", () => changeQty(b.getAttribute("data-cart-inc"), 1));
    });
    listEl.querySelectorAll("[data-cart-dec]").forEach((b) => {
      b.addEventListener("click", () => changeQty(b.getAttribute("data-cart-dec"), -1));
    });
    listEl.querySelectorAll("[data-cart-del]").forEach((b) => {
      b.addEventListener("click", () => removeFromCart(b.getAttribute("data-cart-del")));
    });
  }

  document.addEventListener("click", (event) => {
    const checkoutBtn = event.target.closest("#cart-checkout-btn");
    if (checkoutBtn) {
      handleCheckoutProcess(event);
    }
  }, true);

  document.addEventListener("DOMContentLoaded", () => {
    updateCartUI();
  });

  document.addEventListener("productRendered", () => {
    ensureAddToCartButton();
    refreshDetailButtonLabel();
  });

  document.addEventListener("languageChanged", () => {
    const lang = getCurrentLang();
    const catalog = getCatalog();
    cart = cart.map((item) => {
      const localized = getLocalizedProduct(catalog[item.id], lang);
      if (!localized) return item;
      return {
        ...item,
        name: localized.name,
        priceLYD: localized.priceLYD,
        priceUSD: localized.priceUSD,
        numLYD: parsePrice(localized.priceLYD),
        numUSD: parsePrice(localized.priceUSD),
        image: localized.image
      };
    });
    saveCart(cart);
    updateCartUI();
  });
})();