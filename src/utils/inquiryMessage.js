/**
 * Utilitas Form Pertanyaan WhatsApp (InquiryFormModal)
 * - Mengelola perhitungan tanggal & malam secara lokal (tanpa pergeseran zona waktu)
 * - Membaca seluruh data homestay, perahu, rute, dan feri dari villageData.js
 * - Menyusun pesan WhatsApp bergaya surat yang sopan, kondisional, tanpa emoji, dan tanpa harga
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
    placeName: "Desa Liang Ulu",
  },
  {
    id: "sangkuliman",
    label: "Dari Desa Wisata Sangkuliman",
    placeName: "Desa Wisata Sangkuliman",
  },
];

const DEFAULT_TOPICS = new Set([
  "",
  "kunjungan ke desa wisata sangkuliman",
  "rencana kunjungan ke desa wisata sangkuliman",
  "link hub resmi desa wisata sangkuliman",
  "kontak pengelola pokdarwis bmt",
  "desa wisata sangkuliman",
  "rencana kunjungan wisata",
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
 * Memformat YYYY-MM-DD menjadi format tanggal Indonesia: "Minggu, 10 Januari 2027"
 */
export function formatIndonesianDate(dateStr) {
  const dateObj = parseLocalDate(dateStr);
  if (!dateObj) return "";
  return dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Menentukan salam berdasarkan jam perangkat pengguna
 * 04.00 - 10.59: Selamat pagi
 * 11.00 - 14.59: Selamat siang
 * 15.00 - 17.59: Selamat sore
 * Lainnya: Selamat malam
 */
export function getTimeGreeting(now = new Date()) {
  const hour = now.getHours();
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
 * (Mencocokkan nama persis terlebih dahulu, lalu urutan nama terpanjang agar tidak salah cocok)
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
    lowerCtx.includes("feri") &&
    !lowerCtx.includes("perahu") &&
    !lowerCtx.includes("susur") &&
    !lowerCtx.includes("transportasi")
  ) {
    selectedServices.push("Penyeberangan feri dengan kendaraan");
  } else if (
    lowerCtx.includes("transportasi") ||
    lowerCtx.includes("perahu") ||
    lowerCtx.includes("gubang") ||
    lowerCtx.includes("long boat") ||
    lowerCtx.includes("susur")
  ) {
    selectedServices.push("Transportasi perahu");
    if (lowerCtx.includes("long boat") || lowerCtx.includes("paket susur")) {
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

function formatSleepTypeForLetter(sleepType) {
  if (sleepType === "Ruang tamu/lesehan") return "ruang tamu/lesehan";
  if (sleepType === "Keduanya") return "keduanya";
  return "kamar";
}

/**
 * Menyusun pesan WhatsApp bergaya surat resmi yang sopan, hangat, dan kondisional.
 * Tidak mencantumkan harga dan tidak memakai emoji.
 */
export function buildInquiryWhatsAppMessage(formState, options = {}) {
  const { now = new Date(), boatSizesData = [] } = options;
  const paragraphs = [];

  // 1. Salam sesuai jam perangkat
  const greeting = getTimeGreeting(now);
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
  const arrivalText = formatIndonesianDate(formState.arrivalDate);
  const departureText = formatIndonesianDate(formState.departureDate);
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
    const sleepLower = formatSleepTypeForLetter(formState.homestaySleepType);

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
export function buildSkipWhatsAppMessage(topic = "") {
  const cleanTopic = stripTrailingPeriod(topic);
  const topicLabel = cleanTopic || "rencana kunjungan ke Desa Wisata Sangkuliman";
  return `Halo, Pengelola Desa Wisata Sangkuliman. Saya ingin bertanya tentang ${topicLabel}. Terima kasih.`;
}
