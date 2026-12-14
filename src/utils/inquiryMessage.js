/**
 * Utilitas Form Pertanyaan WhatsApp (InquiryFormModal)
 * - Mengelola perhitungan tanggal & malam secara lokal (tanpa pergeseran zona waktu)
 * - Membaca seluruh data homestay, perahu, rute, dan feri dari villageData / villageDataEn
 * - Menyusun pesan WhatsApp bergaya surat yang sopan, kondisional, tanpa emoji, dan tanpa harga (ID & EN)
 */

export const SERVICE_OPTIONS = [
  "Homestay",
  "Transportasi perahu",
  "Penyeberangan feri dengan kendaraan",
  "Makan dan minum",
  "Pemandu",
];

export const RECOMMENDED_OPTION = "Ikut rekomendasi pengelola";
export const OTHER_ROUTE_OPTION = "Rute lain / tanyakan ke pengelola";

export const SLEEP_OPTIONS = [
  "Kamar",
  "Ruang tamu/lesehan",
  "Keduanya",
];

export const MEAL_OPTIONS = [
  "Sarapan",
  "Makan dan minum",
];

export const BOAT_TYPES = {
  GUBANG: "Perahu/gubang ke danau",
  CHARTER: "Paket Susuri Danau dan Sungai (long boat)",
};

export const BOAT_DEPARTURE_OPTIONS = [
  {
    id: "liang-ulu",
    label: "Dari Desa Liang Ulu",
    labelEn: "From Liang Ulu Village",
    placeName: "Desa Liang Ulu",
    placeNameEn: "Liang Ulu Village",
  },
  {
    id: "sangkuliman",
    label: "Dari Desa Wisata Sangkuliman",
    labelEn: "From Sangkuliman Tourism Village",
    placeName: "Desa Wisata Sangkuliman",
    placeNameEn: "Sangkuliman Tourism Village",
  },
];

const SERVICE_LABELS_EN = {
  "Homestay": "Homestay",
  "Transportasi perahu": "Boat transport",
  "Penyeberangan feri dengan kendaraan": "Vehicle ferry crossing",
  "Makan dan minum": "Meals & drinks",
  "Pemandu": "Local guide",
};

const SLEEP_LABELS_EN = {
  "Kamar": "Private room",
  "Ruang tamu/lesehan": "Living room / floor mat",
  "Keduanya": "Both",
};

const MEAL_LABELS_EN = {
  "Sarapan": "Breakfast",
  "Makan dan minum": "Meals & drinks",
};

const BOAT_TYPE_LABELS_EN = {
  [BOAT_TYPES.GUBANG]: "Wooden boat / gubang to the lake",
  [BOAT_TYPES.CHARTER]: "Lake & River Cruise Package (long boat)",
};

export function getServiceLabel(service, lang = "id") {
  if (lang === "en") return SERVICE_LABELS_EN[service] || service;
  return service;
}

export function getSleepLabel(option, lang = "id") {
  if (lang === "en") return SLEEP_LABELS_EN[option] || option;
  return option;
}

export function getMealLabel(meal, lang = "id") {
  if (lang === "en") return MEAL_LABELS_EN[meal] || meal;
  return meal;
}

export function getBoatTypeLabel(boatType, lang = "id") {
  if (lang === "en") return BOAT_TYPE_LABELS_EN[boatType] || boatType;
  return boatType;
}

export function getRecommendedLabel(lang = "id") {
  return lang === "en" ? "Let the village team recommend" : RECOMMENDED_OPTION;
}

export function getOtherRouteLabel(lang = "id") {
  return lang === "en" ? "Other route / ask the village team" : OTHER_ROUTE_OPTION;
}

const DEFAULT_TOPICS = new Set([
  "",
  "kunjungan ke desa wisata sangkuliman",
  "rencana kunjungan ke desa wisata sangkuliman",
  "link hub resmi desa wisata sangkuliman",
  "kontak pengelola pokdarwis bmt",
  "desa wisata sangkuliman",
  "rencana kunjungan wisata",
  "visit to sangkuliman tourism village",
  "visit plan to sangkuliman tourism village",
  "official link hub of sangkuliman tourism village",
  "contact pokdarwis bmt team",
  "sangkuliman tourism village",
]);

/**
 * Mengembalikan tanggal hari ini dalam format YYYY-MM-DD sesuai waktu lokal perangkat
 */
export function getTodayLocalDateString(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Mem-parse string YYYY-MM-DD menjadi objek Date lokal (tanpa pergeseran UTC)
 */
export function parseLocalDate(dateStr) {
  if (!dateStr || typeof dateStr !== "string") return null;
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  return new Date(year, month - 1, day);
}

/**
 * Menghitung selisih hari (jumlah malam) antara tanggal kedatangan dan kepulangan
 */
export function calculateNights(arrivalDate, departureDate) {
  if (!arrivalDate || !departureDate) return null;
  const arr = parseLocalDate(arrivalDate);
  const dep = parseLocalDate(departureDate);
  if (!arr || !dep) return null;

  const utcArr = Date.UTC(arr.getFullYear(), arr.getMonth(), arr.getDate());
  const utcDep = Date.UTC(dep.getFullYear(), dep.getMonth(), dep.getDate());
  return Math.round((utcDep - utcArr) / 86400000);
}

/**
 * Memformat YYYY-MM-DD menjadi format tanggal sesuai bahasa
 */
export function formatIndonesianDate(dateStr, lang = "id") {
  const dateObj = parseLocalDate(dateStr);
  if (!dateObj) return "";
  return dateObj.toLocaleDateString(lang === "en" ? "en-US" : "id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Menentukan salam berdasarkan jam perangkat pengguna
 */
export function getTimeGreeting(now = new Date(), lang = "id") {
  const hour = now.getHours();
  if (lang === "en") {
    if (hour >= 4 && hour <= 11) return "Good morning";
    if (hour >= 12 && hour <= 17) return "Good afternoon";
    return "Good evening";
  }
  if (hour >= 4 && hour <= 10) return "Selamat pagi";
  if (hour >= 11 && hour <= 14) return "Selamat siang";
  if (hour >= 15 && hour <= 17) return "Selamat sore";
  return "Selamat malam";
}

/**
 * Cek apakah topik adalah topik umum default (bukan halaman spesifik)
 */
export function isDefaultTopic(topic = "") {
  return DEFAULT_TOPICS.has(topic.trim().toLowerCase());
}

/**
 * Mencocokkan konteks halaman dengan salah satu homestay di homestays.list
 */
export function findMatchedHomestay(context = "", homestayList = []) {
  const normalized = (context || "").trim().toLowerCase();
  if (!normalized || !Array.isArray(homestayList)) return null;

  const exact = homestayList.find(
    (h) =>
      h.name.toLowerCase() === normalized ||
      h.slug.toLowerCase() === normalized
  );
  if (exact) return exact;

  const sortedByLength = [...homestayList].sort(
    (a, b) => b.name.length - a.name.length
  );
  return (
    sortedByLength.find(
      (h) =>
        normalized.includes(h.name.toLowerCase()) ||
        normalized.includes(h.slug.toLowerCase())
    ) || null
  );
}

/**
 * Menghasilkan state awal form yang bersih dengan preselect sesuai halaman asal
 */
export function createInitialFormState(context = "", homestayList = []) {
  const matchedHomestay = findMatchedHomestay(context, homestayList);
  const lowerCtx = (context || "").toLowerCase();

  const selectedServices = [];
  let boatTypes = [];

  if (matchedHomestay || lowerCtx.includes("homestay")) {
    selectedServices.push("Homestay");
  } else if (
    (lowerCtx.includes("feri") || lowerCtx.includes("ferry")) &&
    !lowerCtx.includes("perahu") &&
    !lowerCtx.includes("boat") &&
    !lowerCtx.includes("susur") &&
    !lowerCtx.includes("transport")
  ) {
    selectedServices.push("Penyeberangan feri dengan kendaraan");
  } else if (
    lowerCtx.includes("transport") ||
    lowerCtx.includes("perahu") ||
    lowerCtx.includes("gubang") ||
    lowerCtx.includes("boat") ||
    lowerCtx.includes("susur") ||
    lowerCtx.includes("lake tour")
  ) {
    selectedServices.push("Transportasi perahu");
    if (
      lowerCtx.includes("long boat") ||
      lowerCtx.includes("paket susur") ||
      lowerCtx.includes("cruise")
    ) {
      boatTypes = [BOAT_TYPES.CHARTER];
    } else {
      boatTypes = [BOAT_TYPES.GUBANG];
    }
  }

  return {
    name: "",
    origin: "",
    topic: context || "",
    purpose: "",
    arrivalDate: "",
    departureDate: "",
    adults: 1,
    childrenCount: 0,
    selectedServices,
    // Detail Homestay
    homestayNights: 1,
    homestayRooms: 1,
    homestaySleepType: "Kamar",
    homestayPreferences: matchedHomestay
      ? [matchedHomestay.name]
      : [RECOMMENDED_OPTION],
    homestayMeals: [],
    homestayNote: "",
    // Detail Transportasi Perahu
    boatTypes,
    boatDeparture: BOAT_DEPARTURE_OPTIONS[0].id,
    boatSizes: [RECOMMENDED_OPTION],
    boatCount: 0,
    charterRoute: OTHER_ROUTE_OPTION,
    // Detail Penyeberangan Feri
    ferryCars: 0,
    ferryMotorbikes: 0,
    // Pesan Tambahan
    additionalMessage: "",
  };
}

function stripTrailingPeriod(text = "") {
  return String(text).trim().replace(/\.+$/, "");
}

function ensureEndingPunctuation(text = "") {
  const cleaned = String(text).trim();
  if (!cleaned) return "";
  if (/[.!?]$/.test(cleaned)) return cleaned;
  return `${cleaned}.`;
}

function formatSleepTypeForLetter(sleepType, lang = "id") {
  if (lang === "en") {
    if (sleepType === "Ruang tamu/lesehan") return "living room / floor mat";
    if (sleepType === "Keduanya") return "both room and living room";
    return "private room";
  }
  if (sleepType === "Ruang tamu/lesehan") return "ruang tamu/lesehan";
  if (sleepType === "Keduanya") return "keduanya";
  return "kamar";
}

function buildEnglishInquiryMessage(formState, options = {}) {
  const { now = new Date(), boatSizesData = [] } = options;
  const paragraphs = [];

  const greeting = getTimeGreeting(now, "en");
  paragraphs.push(`${greeting}, Sangkuliman Tourism Village team.`);

  const cleanName = formState.name.trim();
  const cleanOrigin = formState.origin.trim();
  const cleanTopic = (formState.topic || "").trim();

  const introSentences = [
    `My name is ${cleanName}${cleanOrigin ? ` from ${cleanOrigin}` : ""}.`,
    "I would like to ask about planning a visit to Sangkuliman Tourism Village.",
  ];
  if (cleanTopic && !isDefaultTopic(cleanTopic)) {
    introSentences.push(
      `I read about ${stripTrailingPeriod(cleanTopic)} on your website.`
    );
  }
  paragraphs.push(introSentences.join(" "));

  const planSentences = [];
  const arrivalText = formatIndonesianDate(formState.arrivalDate, "en");
  const departureText = formatIndonesianDate(formState.departureDate, "en");
  const diffDays = calculateNights(formState.arrivalDate, formState.departureDate);

  if (arrivalText && departureText && diffDays !== null && diffDays >= 0) {
    if (diffDays > 0) {
      const nightWord = diffDays === 1 ? "night" : "nights";
      planSentences.push(
        `We plan to arrive on ${arrivalText} and leave on ${departureText} (${diffDays} ${nightWord}).`
      );
    } else {
      planSentences.push(
        `We plan to visit on ${arrivalText} (day trip).`
      );
    }
  } else if (arrivalText) {
    planSentences.push(`We plan to arrive on ${arrivalText}.`);
  }

  const adults = Math.max(1, Number(formState.adults) || 1);
  const childrenCount = Math.max(0, Number(formState.childrenCount) || 0);
  if (adults === 1 && childrenCount === 0) {
    planSentences.push("I will be visiting alone.");
  } else if (childrenCount === 0) {
    planSentences.push(
      `There are ${adults} ${adults === 1 ? "adult" : "adults"} in our group.`
    );
  } else {
    planSentences.push(
      `There are ${adults} ${adults === 1 ? "adult" : "adults"} and ${childrenCount} ${childrenCount === 1 ? "child" : "children"} in our group.`
    );
  }

  const cleanPurpose = stripTrailingPeriod(formState.purpose);
  if (cleanPurpose) {
    planSentences.push(`Our visit interests: ${ensureEndingPunctuation(cleanPurpose)}`);
  }

  if (planSentences.length > 0) {
    paragraphs.push(planSentences.join(" "));
  }

  const activeServices = Array.isArray(formState.selectedServices)
    ? formState.selectedServices
    : [];
  const serviceLines = [];

  if (activeServices.includes("Homestay")) {
    const nightsCount = Math.max(1, Number(formState.homestayNights) || 1);
    const roomsCount = Math.max(1, Number(formState.homestayRooms) || 1);
    const sleepLower = formatSleepTypeForLetter(formState.homestaySleepType, "en");

    const parts = [
      `Homestay for ${nightsCount} ${nightsCount === 1 ? "night" : "nights"}, ${roomsCount} ${roomsCount === 1 ? "room" : "rooms"} (${sleepLower}).`,
    ];

    const prefs =
      Array.isArray(formState.homestayPreferences) &&
      formState.homestayPreferences.length > 0
        ? formState.homestayPreferences
        : [RECOMMENDED_OPTION];

    if (prefs.includes(RECOMMENDED_OPTION)) {
      parts.push("Homestay choice: please recommend one for us.");
    } else {
      parts.push(`Homestay choice: ${prefs.join(", ")}.`);
    }

    if (Array.isArray(formState.homestayMeals) && formState.homestayMeals.length > 0) {
      const mealsText = formState.homestayMeals
        .map((m) => getMealLabel(m, "en").toLowerCase())
        .join(", ");
      parts.push(`Meals: ${mealsText}.`);
    }

    const cleanNote = ensureEndingPunctuation(formState.homestayNote);
    if (cleanNote) {
      parts.push(`Note: ${cleanNote}`);
    }

    serviceLines.push(parts.join(" "));
  }

  if (activeServices.includes("Transportasi perahu")) {
    const chosenBoatTypes = Array.isArray(formState.boatTypes)
      ? formState.boatTypes
      : [];
    const boatSegments = [];

    if (chosenBoatTypes.includes(BOAT_TYPES.GUBANG)) {
      const departureObj =
        BOAT_DEPARTURE_OPTIONS.find((d) => d.id === formState.boatDeparture) ||
        BOAT_DEPARTURE_OPTIONS[0];

      const selectedSizes =
        Array.isArray(formState.boatSizes) && formState.boatSizes.length > 0
          ? formState.boatSizes
          : [RECOMMENDED_OPTION];

      let sizeDesc = "";
      if (selectedSizes.includes(RECOMMENDED_OPTION)) {
        sizeDesc = "please recommend the best size";
      } else {
        sizeDesc = selectedSizes
          .map((sizeId) => {
            const found = boatSizesData.find((b) => b.id === sizeId);
            return found ? `${found.length} (fits ${found.capacity})` : sizeId;
          })
          .join(", ");
      }

      const boatCountNum = Math.max(0, Number(formState.boatCount) || 0);
      const countPart =
        boatCountNum > 0
          ? `, ${boatCountNum} ${boatCountNum === 1 ? "boat" : "boats"}`
          : "";
      boatSegments.push(
        `Wooden boat/gubang from ${departureObj.placeNameEn}, size: ${sizeDesc}${countPart}`
      );
    }

    if (chosenBoatTypes.includes(BOAT_TYPES.CHARTER)) {
      const route = (formState.charterRoute || "").trim();
      if (!route || route === OTHER_ROUTE_OPTION) {
        boatSegments.push(
          "Lake & River Cruise Package (other route / please recommend)"
        );
      } else {
        boatSegments.push(`Lake & River Cruise Package: ${route}`);
      }
    }

    if (boatSegments.length > 0) {
      serviceLines.push(`${boatSegments.join(" and ")}.`);
    } else {
      serviceLines.push("Boat transport (please recommend the boat type and route).");
    }
  }

  if (activeServices.includes("Penyeberangan feri dengan kendaraan")) {
    const cars = Math.max(0, Number(formState.ferryCars) || 0);
    const motors = Math.max(0, Number(formState.ferryMotorbikes) || 0);
    const vehicleParts = [];
    if (cars > 0) vehicleParts.push(`${cars} ${cars === 1 ? "car" : "cars"}`);
    if (motors > 0) {
      vehicleParts.push(`${motors} ${motors === 1 ? "motorbike" : "motorbikes"}`);
    }

    if (vehicleParts.length > 0) {
      serviceLines.push(
        `Liang Ulu to Sangkuliman ferry crossing (round-trip): ${vehicleParts.join(" and ")}.`
      );
    }
  }

  if (activeServices.includes("Makan dan minum")) {
    serviceLines.push("Meals and drinks during our visit.");
  }

  if (activeServices.includes("Pemandu")) {
    serviceLines.push("Local tour guide.");
  }

  if (serviceLines.length > 0) {
    const numbered = serviceLines
      .map((line, idx) => `${idx + 1}. ${line}`)
      .join("\n");
    paragraphs.push(`*What we need:*\n${numbered}`);
  }

  const cleanExtra = ensureEndingPunctuation(formState.additionalMessage);
  if (cleanExtra) {
    paragraphs.push(`Additional questions or notes: ${cleanExtra}`);
  }

  paragraphs.push(
    "Could you please share availability and cost details? Thank you very much for your help."
  );
  paragraphs.push(`Best regards,\n${cleanName}`);

  return paragraphs.join("\n\n");
}

/**
 * Menyusun pesan WhatsApp bergaya surat resmi yang sopan, hangat, dan kondisional.
 * Tidak mencantumkan harga dan tidak memakai emoji.
 */
export function buildInquiryWhatsAppMessage(formState, options = {}) {
  const { now = new Date(), boatSizesData = [], lang = "id" } = options;

  if (lang === "en") {
    return buildEnglishInquiryMessage(formState, { now, boatSizesData });
  }

  const paragraphs = [];

  // 1. Salam sesuai jam perangkat
  const greeting = getTimeGreeting(now, "id");
  paragraphs.push(`${greeting}, Pengelola Desa Wisata Sangkuliman.`);

  // 2. Perkenalan (+ topik halaman bila bukan topik default)
  const cleanName = formState.name.trim();
  const cleanOrigin = formState.origin.trim();
  const cleanTopic = (formState.topic || "").trim();

  const introSentences = [
    `Perkenalkan, saya ${cleanName}${cleanOrigin ? ` dari ${cleanOrigin}` : ""}.`,
    "Saya ingin bertanya tentang rencana kunjungan ke Desa Wisata Sangkuliman.",
  ];
  if (cleanTopic && !isDefaultTopic(cleanTopic)) {
    introSentences.push(
      `Saya membaca informasi tentang ${stripTrailingPeriod(cleanTopic)} di website.`
    );
  }
  paragraphs.push(introSentences.join(" "));

  // 3. Rencana tanggal, jumlah orang, dan tujuan kunjungan
  const planSentences = [];
  const arrivalText = formatIndonesianDate(formState.arrivalDate, "id");
  const departureText = formatIndonesianDate(formState.departureDate, "id");
  const diffDays = calculateNights(formState.arrivalDate, formState.departureDate);

  if (arrivalText && departureText && diffDays !== null && diffDays >= 0) {
    if (diffDays > 0) {
      planSentences.push(
        `Kami berencana datang pada ${arrivalText} dan pulang pada ${departureText} (${diffDays} malam).`
      );
    } else {
      planSentences.push(
        `Kami berencana datang pada ${arrivalText} (kunjungan sehari).`
      );
    }
  } else if (arrivalText) {
    planSentences.push(`Kami berencana datang pada ${arrivalText}.`);
  }

  const adults = Math.max(1, Number(formState.adults) || 1);
  const childrenCount = Math.max(0, Number(formState.childrenCount) || 0);
  if (adults === 1 && childrenCount === 0) {
    planSentences.push("Saya akan berkunjung sendiri.");
  } else if (childrenCount === 0) {
    planSentences.push(`Rombongan kami berjumlah ${adults} orang dewasa.`);
  } else {
    planSentences.push(
      `Rombongan kami berjumlah ${adults} orang dewasa dan ${childrenCount} anak.`
    );
  }

  const cleanPurpose = stripTrailingPeriod(formState.purpose);
  if (cleanPurpose) {
    planSentences.push(`Tujuan kunjungan kami: ${ensureEndingPunctuation(cleanPurpose)}`);
  }

  if (planSentences.length > 0) {
    paragraphs.push(planSentences.join(" "));
  }

  // 4. Kebutuhan layanan (hanya untuk chip yang sedang aktif)
  const activeServices = Array.isArray(formState.selectedServices)
    ? formState.selectedServices
    : [];
  const serviceLines = [];

  if (activeServices.includes("Homestay")) {
    const nightsCount = Math.max(1, Number(formState.homestayNights) || 1);
    const roomsCount = Math.max(1, Number(formState.homestayRooms) || 1);
    const sleepLower = formatSleepTypeForLetter(formState.homestaySleepType, "id");

    const parts = [
      `Homestay selama ${nightsCount} malam, ${roomsCount} kamar (${sleepLower}).`,
    ];

    const prefs =
      Array.isArray(formState.homestayPreferences) &&
      formState.homestayPreferences.length > 0
        ? formState.homestayPreferences
        : [RECOMMENDED_OPTION];

    if (prefs.includes(RECOMMENDED_OPTION)) {
      parts.push("Preferensi homestay: ikut rekomendasi pengelola.");
    } else {
      parts.push(`Preferensi homestay: ${prefs.join(", ")}.`);
    }

    if (Array.isArray(formState.homestayMeals) && formState.homestayMeals.length > 0) {
      const mealsText = formState.homestayMeals
        .map((m) => m.toLowerCase())
        .join(", ");
      parts.push(`Makan: ${mealsText}.`);
    }

    const cleanNote = ensureEndingPunctuation(formState.homestayNote);
    if (cleanNote) {
      parts.push(`Catatan: ${cleanNote}`);
    }

    serviceLines.push(parts.join(" "));
  }

  if (activeServices.includes("Transportasi perahu")) {
    const chosenBoatTypes = Array.isArray(formState.boatTypes)
      ? formState.boatTypes
      : [];
    const boatSegments = [];

    if (chosenBoatTypes.includes(BOAT_TYPES.GUBANG)) {
      const departureObj =
        BOAT_DEPARTURE_OPTIONS.find((d) => d.id === formState.boatDeparture) ||
        BOAT_DEPARTURE_OPTIONS[0];

      const selectedSizes =
        Array.isArray(formState.boatSizes) && formState.boatSizes.length > 0
          ? formState.boatSizes
          : [RECOMMENDED_OPTION];

      let sizeDesc = "";
      if (selectedSizes.includes(RECOMMENDED_OPTION)) {
        sizeDesc = "ikut rekomendasi pengelola";
      } else {
        sizeDesc = selectedSizes
          .map((sizeId) => {
            const found = boatSizesData.find((b) => b.id === sizeId);
            return found
              ? `${found.length} (muatan ${found.capacity})`
              : sizeId;
          })
          .join(", ");
      }

      const boatCountNum = Math.max(0, Number(formState.boatCount) || 0);
      const countPart = boatCountNum > 0 ? `, ${boatCountNum} perahu` : "";
      boatSegments.push(
        `Perahu/gubang dari ${departureObj.placeName}, ukuran ${sizeDesc}${countPart}`
      );
    }

    if (chosenBoatTypes.includes(BOAT_TYPES.CHARTER)) {
      const route = (formState.charterRoute || "").trim();
      if (!route || route === OTHER_ROUTE_OPTION) {
        boatSegments.push(
          "Paket Susuri Danau dan Sungai (rute lain / mohon rekomendasi pengelola)"
        );
      } else {
        boatSegments.push(`Paket Susuri Danau dan Sungai rute ${route}`);
      }
    }

    if (boatSegments.length > 0) {
      serviceLines.push(`${boatSegments.join(" dan ")}.`);
    } else {
      serviceLines.push(
        "Transportasi perahu (jenis dan rute mohon rekomendasi pengelola)."
      );
    }
  }

  if (activeServices.includes("Penyeberangan feri dengan kendaraan")) {
    const cars = Math.max(0, Number(formState.ferryCars) || 0);
    const motors = Math.max(0, Number(formState.ferryMotorbikes) || 0);
    const vehicleParts = [];
    if (cars > 0) vehicleParts.push(`${cars} mobil`);
    if (motors > 0) vehicleParts.push(`${motors} motor`);

    if (vehicleParts.length > 0) {
      serviceLines.push(
        `Penyeberangan feri Liang Ulu ke Sangkuliman (pulang-pergi): ${vehicleParts.join(" dan ")}.`
      );
    }
  }

  if (activeServices.includes("Makan dan minum")) {
    serviceLines.push("Makan dan minum selama kunjungan.");
  }

  if (activeServices.includes("Pemandu")) {
    serviceLines.push("Pemandu wisata.");
  }

  if (serviceLines.length > 0) {
    const numbered = serviceLines
      .map((line, idx) => `${idx + 1}. ${line}`)
      .join("\n");
    paragraphs.push(`*Yang kami butuhkan:*\n${numbered}`);
  }

  // 5. Pesan tambahan
  const cleanExtra = ensureEndingPunctuation(formState.additionalMessage);
  if (cleanExtra) {
    paragraphs.push(`Pertanyaan atau catatan tambahan: ${cleanExtra}`);
  }

  // 6. Penutup
  paragraphs.push(
    "Mohon informasi mengenai ketersediaan dan rincian biayanya. Terima kasih banyak atas bantuannya."
  );
  paragraphs.push(`Hormat saya,\n${cleanName}`);

  return paragraphs.join("\n\n");
}

/**
 * Menyusun pesan pembuka singkat untuk tombol "Lewati dan Chat Langsung"
 */
export function buildSkipWhatsAppMessage(topic = "", lang = "id") {
  const cleanTopic = stripTrailingPeriod(topic);
  if (lang === "en") {
    const topicLabel = cleanTopic || "visiting Sangkuliman Tourism Village";
    return `Hello, Sangkuliman Tourism Village team. I would like to ask about ${topicLabel}. Thank you.`;
  }
  const topicLabel = cleanTopic || "rencana kunjungan ke Desa Wisata Sangkuliman";
  return `Halo, Pengelola Desa Wisata Sangkuliman. Saya ingin bertanya tentang ${topicLabel}. Terima kasih.`;
}
