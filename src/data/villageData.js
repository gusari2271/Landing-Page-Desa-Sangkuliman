/**
 * DATA DESA WISATA SANGKULIMAN (DATA RESMI & TERVERIFIKASI)
 * Kecamatan Kota Bangun, Kabupaten Kutai Kartanegara, Kalimantan Timur
 * 
 * Pengelola: Pokdarwis "Bertata Menata Tertata" (BMT) & Tim Desa Ramah Lingkungan
 * Penanggung Jawab Sanggar / Dokumentasi: Rojali Lie
 * 
 * CATATAN PENGELOLA:
 * - Seluruh data di file ini disesuaikan dengan profil dan arsip resmi desa.
 * - Jika ada data yang bertanda "// TODO: ISI DATA", silakan lengkapi nilainya saat data resmi sudah tersedia.
 * - Tarif resmi hanya ditampilkan pada halaman/seksi Transportasi dan Homestay (dengan catatan tarif dapat berubah); semua konsultasi langsung diarahkan ke WhatsApp resmi pengelola.
 */

// ==========================================
// 1. KONFIGURASI SITUS & IDENTITAS DESA
// ==========================================
export const siteConfig = {
  name: "Desa Wisata Sangkuliman",
  categoryName: "Desa Ekowisata",
  nickname: "The Magical of Sangkuliman",
  tagline: "The Living Heritage of Nature",
  subtitle: "Pulau unik di dataran tinggi yang diapit 2 sungai, 2 danau, dan dihuni 2 satwa langka Pesut Mahakam serta Bekantan.",
  invitation: "Jelajahi Nusantara • Singgahi Kutai Kartanegara • Kunjungi Desa Wisata Sangkuliman",
  hashtags: [
    "Desa Ekowisata",
    "Kampung Nelayan",
    "Pemukiman Terpadu 1990",
    "Desa Lestari",
    "Desa Ramah Lingkungan",
    "Keragaman Hayati"
  ],
  geographySummary: "Desa berbentuk pulau dataran tinggi yang diapit 2 sungai (Sungai Mahakam & anak Sungai Mahakam), 2 danau (Danau Saguntur & Danau Semayang), 4 luah (Palla, Caki, Kijang, Ulaman), 4 teluk (Mentaba, Garam, Kayu Pagat, Kalan Malang), 3 tanjung (Rappeh, Palla, Hallat), serta pulau penjaga kampung Gunung Tallo.",
  location: {
    village: "Desa Sangkuliman",
    district: "Kecamatan Kota Bangun",
    regency: "Kabupaten Kutai Kartanegara",
    province: "Kalimantan Timur",
    fullAddress: "Desa Sangkuliman, Kecamatan Kota Bangun, Kabupaten Kutai Kartanegara, Kalimantan Timur",
    coordinatesDisplay: "Sangkuliman, Kota Bangun, Kutai Kartanegara",
    mapsUrl: "https://maps.google.com/?q=Sangkuliman+Kota+Bangun+Kutai+Kartanegara",
  },
  // SATU SUMBER NOMOR WHATSAPP & TELEPON RESMI UNTUK SELURUH WEBSITE
  whatsapp: "6282182978318",
  whatsappDisplay: "082182978318",
  phone: "082182978318",
  instagram: "@pokdarwisbmt",
  email: "pokdarwis.bmt.sangkuliman@gmail.com", // TODO: ISI DATA bila ada email resmi
  socials: {
    // Handle Instagram resmi @pokdarwisbmt sesuai infografis desa
    instagram: "https://www.instagram.com/pokdarwisbmt/",
    tiktok: "https://www.tiktok.com/@pokdarwisbmt?is_from_webapp=1&sender_device=pc",
    youtube: "https://youtu.be/lcbPPUjJZqs?si=Ib-SfSnmPS26azbX",
    facebook: "", // TODO: ISI DATA bila ada halaman Facebook resmi
  },
  manager: {
    pokdarwis: "Kelompok Sadar Wisata Bertata Menata Tertata (Pokdarwis BMT)",
    environmentalTeam: "Tim Desa Ramah Lingkungan",
    documentationLead: "Rojali Lie",
  },
  access: [
    {
      title: "Jalur Transportasi Air",
      description: "Menyusuri keindahan sungai dan danau menggunakan perahu long boat atau ces ketinting tradisional.",
      vehicles: "Long boat, Ces ketinting"
    },
    {
      title: "Jalur Penyeberangan Feri & Darat",
      description: "Melalui penyeberangan Desa Liang Ulu menaiki kapal feri, dilanjutkan melintasi badan jalan jembatan ulin semenisasi yang nyaman dilalui sepeda motor dan mobil.",
      note: "Pengunjung juga dapat menyeberang membawa sepeda santai."
    }
  ],
  bestTime: "Saat air pasang besar dan musim kemarau.",
  logo: "/images/logo/logo-sangkuliman.webp",
  heroImage: "/images/hero/cover.webp",
  videoEmbed: "https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1",
};

// Kompatibilitas mundur untuk komponen lama yang membaca villageInfo
export const villageInfo = {
  ...siteConfig,
  contact: {
    whatsapp: siteConfig.whatsapp,
    whatsappDisplay: siteConfig.whatsappDisplay,
    email: siteConfig.email,
    address: siteConfig.location.fullAddress,
    mapsUrl: siteConfig.location.mapsUrl,
  }
};

/**
 * Helper untuk menormalisasi nomor telepon Indonesia (08... / +628... / 628...)
 * agar selalu valid digunakan pada tautan resmi https://wa.me/628...
 */
export const formatWaNumber = (raw = "") => {
  const digits = String(raw || siteConfig.whatsapp).replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
};

/**
 * Helper untuk membuat URL WhatsApp dengan pesan dinamis kontekstual
 */
export const getWhatsAppUrl = (destinationName = "") => {
  const baseNumber = formatWaNumber(siteConfig.whatsapp);
  const message = destinationName
    ? `Halo, saya ingin mendapat informasi lebih lanjut tentang ${destinationName} di Desa Wisata Sangkuliman.`
    : `Halo Pengelola Pokdarwis BMT Desa Wisata Sangkuliman, saya ingin mendapat informasi lebih lanjut mengenai kunjungan wisata.`;
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(message)}`;
};

// ==========================================
// 2. STATISTIK DESA (FAKTUAL)
// ==========================================
export const villageStats = [
  { value: "2", label: "Sungai Utama", desc: "Sungai Mahakam & Anak Sungai Mahakam" },
  { value: "2", label: "Danau Alami", desc: "Danau Saguntur & Danau Semayang (13.000 Ha)" },
  { value: "3", label: "Tanjung Eksotis", desc: "Tanjung Rappeh, Tanjung Palla, Tanjung Hallat" },
  { value: "4", label: "Luah Sungai", desc: "Luah Palla, Luah Caki, Luah Kijang, Luah Ulaman" },
  { value: "2", label: "Satwa Langka", desc: "Pesut Mahakam & Bekantan Terlindungi" },
  { value: "1990", label: "Pemukiman Terpadu", desc: "Diresmikan Menteri Sosial Prof. Haryati Soebadio" },
];

// ==========================================
// 3. TIGA KONDISI AIR DI SANGKULIMAN (SEASONS)
// ==========================================
export const waterSeasons = [
  {
    id: "pasang-besar",
    title: "Danau Air Pasang Besar",
    badge: "Panorama Lautan Tawar",
    description: "Tenggelamnya balantu (dataran) di tengah danau. Permukaan danau membentang sayup mata memandang menyerupai lautan lepas yang megah.",
    highlights: [
      "Pepohonan kokoh berdiri di dalam air danau",
      "Jalur perahu dan long boat melaju leluasa menjelajah kawasan",
      "Pemandangan negeri dongeng saat menyusuri tepian hutan terendam air"
    ],
    bestActivity: "Susur Danau & Sungai, Fotografi Panorama Air, Diskusi Santai di Tepi Sungai"
  },
  {
    id: "pasang-sedang",
    title: "Danau Air Pasang Sedang",
    badge: "Masa Penanaman Pohon",
    description: "Air tidak terlalu dalam dan tidak tuhur (surut). Balantu Tanjung Hallat timbul mengering sebagian, sementara bagian kawasan lainnya masih terendam air.",
    highlights: [
      "Waktu ideal bagi Pokdarwis BMT menanam bibit pohon tahan air (Berunai, Balik Kara, Bunghur)",
      "Pohon sempat tumbuh mencapai ketinggian sebelum pasang berikutnya",
      "Aktivitas nelayan disesuaikan dengan kadar kejernihan air"
    ],
    bestActivity: "Edukasi Konservasi Penanaman Pohon, Berkeliling Desa Pemukiman 1990"
  },
  {
    id: "kemarau",
    title: "Danau Kering (Musim Kemarau)",
    badge: "Surga Nelayan & Padang Hijau",
    description: "Danau surut menyisakan aliran sungai kecil penghubung antardesa. Permukaan danau berganti menjadi hamparan padang rumput hijau yang sangat luas berpadu pasir dan tanah liat.",
    highlights: [
      "Area perkemahan (camping) alami dengan udara sejuk",
      "Aktivitas nelayan tradisional mencapai puncaknya di Tanjung Hallat",
      "Pemanenan ikan musiman dengan alat Reba, Jala, dan Tamba Udang"
    ],
    bestActivity: "Camping di Hamparan Rumput Hijau, Edukasi Alat Tangkap Ikan, Panen Reba"
  }
];

// ==========================================
// 4. ETIKA WISATA BERTANGGUNG JAWAB
// ==========================================
export const responsibleTourism = [
  {
    title: "Jangan Mengejar atau Memburu Pesut Mahakam",
    description: "Pesut adalah mamalia pemalu yang sensitif terhadap suara. Hindari memacu mesin perahu dengan bising dan jangan berteriak agar pesut merasa aman mencari makan."
  },
  {
    title: "Dilarang Menebang Pohon & Merusak Hutan",
    description: "Pepohonan di tanjung dan danau adalah pemecah ombak alami dan penyangga gulma penyelamat kampung. Kepercayaan warga meyakini penebangan sembarangan membawa musibah."
  },
  {
    title: "Jaga Kebersihan Sungai, Danau, & Daratan",
    description: "Bawa pulang sampah Anda dan jangan membuang sampah apa pun ke perairan Mahakam demi menjaga kelestarian biota ikan air tawar konsumsi pesut."
  },
  {
    title: "Lindungi Habitat Bekantan & Satwa Hutan",
    description: "Saksikan Bekantan dari badan jalan umum tanpa mendekat berlebihan atau memberi makanan asing. Matikan mesin sepeda motor saat memotret."
  },
  {
    title: "Hormati Kearifan Lokal & Pemilik Lahan",
    description: "Dilarang menggali tanah/cacing di kawasan keramat Gunung Tallo tanpa izin pemilik (Bapak Ridwan). Junjung tinggi etika bertamu di lingkungan warga."
  }
];

// ==========================================
// 5. PILL CATEGORIES (KATEGORI DISCOVER BERANDA)
// ==========================================
export const discoverPills = [
  {
    id: "satwa",
    title: "Satwa Langka",
    subtitle: "Pesut Mahakam & Bekantan",
    icon: "Sparkles",
    slug: "pesut-mahakam",
    image: "/images/pesut-mahakam/cover.webp",
  },
  {
    id: "budaya",
    title: "Budaya & Tarian",
    subtitle: "Tari Jepen Saguntur BMT",
    icon: "Sparkles",
    slug: "tari-jepen",
    image: "/images/tari-jepen/cover.webp",
  },
  {
    id: "alam-danau",
    title: "Wisata Alam & Danau",
    subtitle: "Danau Saguntur & Hallat",
    icon: "Waves",
    slug: "danau-saguntur",
    image: "/images/danau-saguntur/cover.webp",
  },
  {
    id: "susur-sungai",
    title: "Susur Sungai & Luah",
    subtitle: "Luah Palla, Kijang & Ulaman",
    icon: "Compass",
    slug: "luah-palla",
    image: "/images/luah-palla/cover.webp",
  },
  {
    id: "sejarah",
    title: "Sejarah & Legenda",
    subtitle: "Pemukiman 1990 & Dongeng Cakki",
    icon: "BookOpen",
    slug: "pemukiman-1990",
    image: "/images/pemukiman-1990/coverpemukiman.webp",
  },
  {
    id: "kuliner-khas",
    title: "Kuliner & Oleh-oleh",
    subtitle: "Iwak Basumap & Kedai BMT",
    icon: "Utensils",
    slug: "kuliner",
    image: "/images/kuliner/cover.webp",
  },
  {
    id: "homestay-warga",
    title: "Homestay Warga",
    subtitle: "13 Rumah Singgah & 22 Kamar",
    icon: "Home",
    slug: "homestay",
    image: "/images/homestay/cover.webp",
  },
  {
    id: "transportasi-desa",
    title: "Transportasi & Rute",
    subtitle: "Feri Liang Ulu, Gubang & Long Boat",
    icon: "Ship",
    slug: "transportasi",
    image: "/images/transportasi/cover.webp",
  },
];

// ==========================================
// 6. DATA LENGKAP DESTINASI (13 ITEM SPESIFIK)
// ==========================================
export const destinations = [
  // 1. PESUT MAHAKAM
  {
    slug: "pesut-mahakam",
    name: "Pesut Mahakam (Orcaella brevirostris)",
    category: "Wisata Satwa & Edukasi",
    tagline: "Edukasi Pembelajaran Mamalia Air Tawar Langka Sungai Mahakam",
    bestTime: "Sore, pagi, maupun malam hari saat air tenang",
    cover: "/images/pesut-mahakam/cover.webp",
    coverPosition: "center 38%", // Atur fokus foto: 'center', 'center 38%', 'top', 'bottom', atau persentase misal 'center 35%'
    coverZoom: 1,                // Zoom foto: 1 (normal 100%), 1.1 (zoom in 10%), 1.25 (zoom in 25%) - selalu gunakan >= 0.8 agar tajam
    coverFit: "cover",           // 'cover' (penuh rasio layar) atau 'contain' (tampil utuh 100% tanpa crop dengan ambient blur di belakang)
    summary: "Menyaksikan sekawanan lumba-lumba air tawar langka yang dilindungi di habitat alaminya di sekitar perairan Sungai Mahakam dan anak sungainya.",
    blocks: [
      {
        type: "fulltext",
        title: "Mamalia Air Tawar Langka yang Terancam Punah",
        text: "Mamalia Pesut atau yang dikenal sebagai Pesut Mahakam adalah spesies lumba-lumba air tawar yang langka dan hanya ditemukan di Sungai Mahakam serta anak sungainya di Kalimantan Timur, termasuk di sekitar wilayah perairan Desa Wisata Sangkuliman. Pesut Mahakam merupakan salah satu spesies yang dilindungi undang-undang dan berstatus terancam punah (endangered). Satwa istimewa ini memiliki ciri khas tubuh berwarna abu-abu muda hingga putih keperakan, dengan panjang tubuh mencapai 2,5 meter."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/pesut-mahakam/1.webp"],
        title: "Menikmati Atraksi Alami Tanpa Sekat",
        text: "Pesut Mahakam dapat muncul di mana saja di perairan Sungai Mahakam desa, tidak hanya terpaku pada satu titik tertentu. Pengunjung dapat menyaksikan sekawanan pesut berenang mencari makan dari tepi sungai, serambi rumah warga, rakit apung, maupun perahu ces ketinting. Cukup sediakan kamera di tangan untuk mengabadikan momen langka saat pesut menyemburkan air dari lubang pernapasannya.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/pesut-mahakam/2.webp"],
        title: "Bermalam di Homestay & Diskusi Bersama Pokdarwis",
        text: "Bermalam di homestay warga Desa Wisata Sangkuliman memberi kesempatan istimewa menyaksikan kemunculan pesut di waktu fajar atau temaram senja. Wisatawan dapat menikmati suasana desa yang asri, duduk santai dalam diskusi ringan bersama pengurus Pokdarwis BMT sambil ditemani semburan air pesut di aliran sungai yang tenang.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "responsible",
        title: "Pedoman Etika Wisata Bertanggung Jawab",
        items: [
          "Jangan pernah mengejar, memburu, atau mengintimidasi kawanan pesut dengan perahu.",
          "Suara bising mesin perahu dan teriakan keras dapat mengakibatkan pesut merasa terancam dan menjauh dari area makan.",
          "Matikan mesin perahu atau kurangi kecepatan saat berada di dekat lokasi kemunculan pesut.",
          "Jaga perairan bebas dari sampah plastik yang berbahaya bagi mamalia air tawar."
        ]
      },
      {
        type: "fulltext",
        title: "Akses Menuju Lokasi Habitat",
        text: "Untuk menuju desa ekowisata ini, wisatawan cukup menyeberang menggunakan sepeda atau kendaraan melalui kapal feri penyeberangan Liang Ulu. Begitu tiba, Anda langsung disambut susunan rumah pemukiman desa terpadu 1990 yang bersih, teratur, dan asri sebelum memulai pengamatan pesut di tepian sungai."
      }
    ],
    quickInfo: {
      lokasi: "Aliran Sungai Mahakam & Anak Sungai Mahakam, Desa Sangkuliman",
      akses: "Kapal feri penyeberangan Liang Ulu dilanjutkan ke tepian desa, atau naik ces ketinting / long boat susur sungai",
      waktuTerbaik: "Pagi hari (06.00-08.30 WITA) dan sore hari (16.30-18.00 WITA)",
      aktivitas: [
        "Pengamatan pesut dari rakit apung & serambi rumah",
        "Fotografi satwa liar & lanskap sungai",
        "Diskusi ekowisata bersama Pokdarwis BMT",
        "Menginap di homestay pinggir sungai warga"
      ]
    }
  },

  // 2. TARI JEPEN GUNUNG TALLO
  {
    slug: "tari-jepen",
    name: "Tari Jepen Gunung Tallo",
    category: "Budaya & Tradisi",
    tagline: "Kisah Putri Penjaga Kampong di Antara Dua Danau & Dua Sungai",
    bestTime: "Saat penyambutan tamu wisata, pagelaran seni desa, & festival budaya",
    cover: "/images/tari-jepen/cover.webp",
    coverPosition: "center 30%", // Menyelaraskan fokus ke busana penari & mahkota jepen
    coverZoom: 1,                // Skala 1 (100%) menjaga ketajaman resolusi asli tanpa pecah/blur
    coverFit: "cover",           // 'cover' atau 'contain'
    summary: "Tarian khas garapan Sanggar Seni Saguntur Bertata Menata Tertata yang mengangkat mitos Putri Kuning penjaga kampung nelayan dan Gunung Tallo.",
    blocks: [
      {
        type: "fulltext",
        title: "Tari Jepen yang Menceritakan Tempat Penuh Misteri",
        text: "Tari Jepen Gunung Tallo dengan lakon 'Putri Penjaga Kampong' mengisahkan riwayat Gunung Tallo dan Danau Saguntur. Tarian ini melukiskan awal mula sebuah pulau di dataran tinggi dengan pepohonan tua menjulang puluhan meter, tanah berbatu berpasir putih dan bertanah merah, yang dikelilingi Sungai Mahakam, anak Sungai Mahakam, Danau Saguntur, dan Danau Semayang."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tari-jepen/1.webp"],
        title: "Legenda Putri Kuning & Benteng Gunung Tallo",
        text: "Alkisah, pulau ini dahulunya tidak berpenghuni dan dijaga oleh seorang putri cantik rupawan bernama Putri Kuning yang bertahta di istana megah bersama rakyat yang hidup makmur sejahtera. Ketika peradaban berganti menjadi Kampung Nelayan di mana warga mencari ikan di danau, sungai, dan luah menggunakan gubeng serta alat tangkap tradisional, Putri Kuning beserta rakyatnya berpindah menetap di Gunung Tallo. Dari sana, sang putri menjadi perisai danau, sungai, dan luah agar kampung tetap lestari.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tari-jepen/2.webp"],
        title: "Kekayaan Alam & Satwa dalam Balutan Gerak",
        text: "Gerak tari ini menyiratkan keragaman hayati Sangkuliman: ikan gabus, jilawat, repang, kendia, puyau, sepat siam, biawan, lais, lepok, kelabiri, lalang, patin, baung, keli, panang, dan papuyu di perairan; serta satwa hutan seperti kijang, babi hutan, lutung, bekantan, kera, burung enggang, burung elang, burung bekakah, cuing, dan burung hantu.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Profil Sanggar Seni Saguntur",
        text: "Tari Jepen ini dilestarikan oleh Sanggar Seni Saguntur Bertata Menata Tertata dengan 7 orang penari berbakat (2 pria dan 5 wanita). Pembina Tim: Adhwa Aqila Sarwa dan Amanah; Penggarap Tari: Reka; Penata Musik: Eka Putra; dan Penanggung Jawab Sanggar: Rojali Lie."
      }
    ],
    quickInfo: {
      lokasi: "Balai Pertemuan Warga / Panggung Seni Sanggar Saguntur, Desa Sangkuliman",
      akses: "Darat via penyeberangan Liang Ulu atau transportasi air long boat",
      waktuTerbaik: "Sore hingga malam hari pada acara penyambutan atau festival desa",
      aktivitas: [
        "Menyaksikan pementasan Tari Jepen Putri Penjaga Kampong",
        "Belajar instrumen musik gambus & tabuhan jepen tradisional",
        "Interaksi budaya bersama penari Sanggar Seni Saguntur"
      ]
    }
  },

  // 3. GUNUNG TALLO - PENJAGA KAMPONG
  {
    slug: "gunung-tallo",
    name: "Gunung Tallo (Penjaga Kampong)",
    category: "Wisata Alam & Edukasi Konservasi",
    tagline: "Pulau Tiga Gundukan Berpagar Akar Jaraya & Perlindungan Sejarah",
    bestTime: "Musim kemarau dan saat peralihan air naik",
    cover: "/images/gunung-tallo/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Pulau seluas hampir 2 hektar dengan tiga gundukan mistis, pintu gerbang akar jaraya, dan belasan jenis pohon hutan langka yang tidak pernah tenggelam banjir.",
    blocks: [
      {
        type: "fulltext",
        title: "Misteri Tiga Gundukan yang Tak Pernah Tenggelam",
        text: "Gunung Tallo memiliki arti 'Gunung Tiga'—merujuk pada tiga gundukan tanah yang tertata sangat rapi dan dikelilingi oleh jalinan akar yang menembus tanah, menyerupai sebuah pintu gerbang alami menuju ketiga gundukan tersebut. Pulau seluas hampir dua hektar ini berada di dataran tinggi yang kokoh, sehingga tidak pernah tenggelam meski dilanda banjir pasang besar. Pemilik lahan ini adalah Bapak Ridwan, yang bermitra penuh dengan Pokdarwis BMT untuk menjaga kawasan hutan tetap lestari."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/gunung-tallo/1.webp"],
        title: "Keunikan Akar Jaraya & Pohon Misterius Tanpa Kulit",
        text: "Salah satu keajaiban botani di Gunung Tallo adalah tumbuhan bernama 'Akar Jaraya'. Tumbuhan ini hidup merambat panjang dan sangat kuat mengitari gundukan tinggi, membentuk gerbang alami yang hanya ditemukan di kawasan ini. Konon di masa kerajaan dan penjajahan, gerbang akar ini menjadi tempat persembunyian pejuang pribumi dari kepungan musuh. Selain itu, terdapat sebatang pohon misterius tanpa kulit yang sangat keras, kokoh, dan hingga kini belum diketahui spesies pastinya.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/gunung-tallo/2.webp"],
        title: "Habitat Belasan Pohon Langka & Satwa Rimba",
        text: "Kawasan hutan Gunung Tallo menyimpan pohon-pohon langka seperti belikara, banglon, bunghur, rengas, berunai, ketumbu, jambu hutan, kahoy, perupuk, dan jalume. Hutan ini juga menjadi rumah bagi kawanan lutung, kera, burung bekakah, ketutupi, cuwing, buawak, serta burung elang.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Fenomena Cacing Langka & Pesan Pelestarian",
        text: "Pada saat musim air danau mulai naik, fenomena alam unik terjadi: keluarnya cacing tanah langka dari gundukan ini. Kehadiran cacing musiman ini sangat dinanti nelayan rawai dan pancing sebagai umpan ikan baung, haruan (gabus), dan patin. Warga meyakini pohon di Gunung Tallo pantang ditebang sembarangan agar tanah tidak terkena penyakit menahun. Pokdarwis BMT bersama Tim Desa Ramah Lingkungan secara aktif mengawasi kawasan agar tidak dirusak oleh penebangan liar atau perusakan gundukan tanpa izin."
      }
    ],
    quickInfo: {
      lokasi: "Pulau Hutan Gunung Tallo, sisi barat Desa Sangkuliman",
      akses: "Transportasi air perahu ces ketinting atau long boat",
      waktuTerbaik: "Musim kemarau saat eksplorasi daratan atau awal musim air naik",
      aktivitas: [
        "Eksplorasi gerbang Akar Jaraya & pohon purba tanpa kulit",
        "Identifikasi pohon kayu hutan langka Kalimantan",
        "Edukasi konservasi pohon bersama Pokdarwis BMT",
        "Pengamatan burung elang, bekakah, dan satwa primata"
      ]
    }
  },

  // 4. TANJUNG RAPPEH
  {
    slug: "tanjung-rappeh",
    name: "Tanjung Rappeh",
    category: "Spot Alam / Sunset",
    tagline: "Harmoni Lanskap Menjorok ke Danau dengan Sunset Spektakuler",
    bestTime: "Air pasang besar dan musim kemarau menjelang senja",
    cover: "/images/tanjung-rappeh/cover.webp",
    coverPosition: "center 35%", // Menyelaraskan lanskap tanjung & pantulan danau
    coverZoom: 1,
    coverFit: "cover",
    summary: "Tanjung menjorok sepanjang 400 meter berhadapan dengan Tanjung Palla, lokasi terbaik menyaksikan matahari terbenam di ufuk barat Danau Semayang.",
    blocks: [
      {
        type: "fulltext",
        title: "Pesona Ufuk Barat Danau Semayang",
        text: "Tanjung Rappeh menawarkan harmoni alam yang memukau. Tempat ini merupakan tanjung tanah yang menjorok ke perairan danau dengan lebar sekitar seratus meter dan bentang panjang hampir empat ratus meter, berseberangan langsung dengan Tanjung Palla. Diapit oleh air danau, sungai, dan luah, Tanjung Rappeh menjadi tempat favorit wisatawan dan penggiat alam untuk mengabadikan momen matahari terbenam (sunset) yang membias keemasan di perairan Danau Semayang."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-rappeh/1.webp"],
        title: "Dua Wajah di Dua Musim Berbeda",
        text: "Tanjung Rappeh menghadirkan lanskap yang kontras namun sama-sama memesona di setiap musim. Pada musim kemarau, daratan tanjung berubah menjadi hamparan padang rumput hijau yang luas dan nyaman untuk area berkemah (camping). Sementara saat musim banjir air pasang besar, panorama tanjung kian magis dengan pepohonan kokoh yang berdiri megah mencuat dari dalam permukaan air danau.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tanjung-rappeh/2.webp"],
        title: "Keceriaan Wisatawan Susur Danau Semayang",
        text: "Menyusuri perairan Danau Semayang menuju Tanjung Rappeh menghadirkan pengalaman berwisata yang tak terlupakan. Bersama perahu wisata warga dan pemandu lokal Pokdarwis BMT, para pengunjung dapat menikmati semilir angin danau, panorama terbuka yang luas, serta kehangatan keramahan masyarakat kampung nelayan.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-rappeh/3.webp"],
        title: "Penjaga Alami Terpaan Ombak Danau",
        text: "Tanjung Rappeh merupakan titik terdepan yang menahan hantaman ombak Danau Semayang. Terpaan ombak yang berkala mengikis tepi tanjung hingga membentuk hamparan pasir pantai tepi danau yang unik. Pepohonan kokoh yang tumbuh berjejer di bibir tanjung menjadi benteng alami penahan abrasi sekaligus saksi bisu keindahan lanskap air danau yang magis.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Akses & Dokumentasi",
        text: "Menuju ke Tanjung Rappeh ditempuh dengan menyusuri danau dan sungai menggunakan transportasi long boat atau ces ketinting. Dokumentasi foto keindahan tanjung ini dirintis dan diabadikan oleh penggiat desa, Rojali Lie."
      }
    ],
    quickInfo: {
      lokasi: "Tanjung Rappeh, menghadap Danau Semayang, Desa Sangkuliman",
      akses: "Perahu ces ketinting atau long boat dari dermaga desa",
      waktuTerbaik: "Pukul 17.00 - 18.30 WITA untuk melihat sunset, atau musim kemarau untuk camping",
      aktivitas: [
        "Menyaksikan matahari terbenam di ufuk barat Danau Semayang",
        "Berkemah (camping) di padang rumput hijau saat kemarau",
        "Fotografi lanskap pohon dalam air saat pasang besar",
        "Susur danau dengan ces ketinting"
      ]
    }
  },

  // 5. TANJUNG PALLA
  {
    slug: "tanjung-palla",
    name: "Tanjung Palla",
    category: "Spot Alam & Edukasi Peternakan",
    tagline: "Benteng Penyangga Ombak & Edukasi Gembala Sapi Kalang",
    bestTime: "Air pasang besar dan musim kemarau",
    cover: "/images/tanjung-palla/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Dataran tinggi sepanjang 2 km dengan barisan pohon kayu tahan air berakar kokoh, pemecah gulma Danau Semayang, serta lokasi unik gembala sapi kalang.",
    blocks: [
      {
        type: "fulltext",
        title: "Benteng Alami Menghalau Gelombang & Gulma Danau",
        text: "Tanjung Palla adalah sebuah tanjung dataran tinggi yang menjorok ke perairan danau dengan panjang hampir dua kilometer dan lebar sekitar seratus meter. Di kawasan ini tumbuh subur pohon-pohon kayu berakar kuat tahan air yang menjulang tinggi, seperti rengas, berunai, perepat, halaban, perupuk, bungur, balikkara, ketumbu, bangkal, dan maranga. Vegetasi kokoh ini menjadi benteng pertahanan pertama terhadap ombak Danau Semayang sekaligus penyangga hantaman tumbuhan gulma (ambul) yang hanyut saat banjir besar."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-palla/1.webp"],
        title: "Wisata Edukasi Gembala Sapi Kalang",
        text: "Selain menjadi tempat teduh untuk menikmati indahnya matahari terbenam Danau Semayang, Tanjung Palla menyuguhkan daya tarik edukasi peternakan sapi kalang. Di sini wisatawan dapat belajar bagaimana warga memelihara dan menggembalakan sapi yang tangguh berhadapan dengan musim banjir. Tumbuhan gulma yang tersangkut dan tumbuh subur di lahan tanjung dimanfaatkan sebagai pakan alami melimpah, meringankan peternak yang sebelumnya harus mencari rumput jauh ke Desa Kedang Murung, Kota Bangun Seberang, atau Sebelimbingan.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tanjung-palla/2.webp"],
        title: "Gerakan Kolaborasi Tanam Pohon Tahan Air",
        text: "Mengingat pentingnya fungsi Tanjung Palla sebagai penahan abrasi dan gelombang, Pokdarwis BMT terus mendorong program penanaman pohon tahan air berkelanjutan. Inisiatif komunitas ini berkolaborasi erat dengan Pemerintahan Desa Sangkuliman, Dinas Lingkungan Hidup dan Kehutanan (DLHK) Kabupaten Kutai Kartanegara, serta DLHK Provinsi Kalimantan Timur.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Transportasi Menuju Tanjung Palla",
        text: "Akses menuju Tanjung Palla dapat dijangkau menggunakan perahu long boat atau ces ketinting tradisional, baik di waktu air pasang besar maupun saat musim kemarau tiba."
      }
    ],
    quickInfo: {
      lokasi: "Tanjung Palla, berseberangan dengan Tanjung Rappeh, Desa Sangkuliman",
      akses: "Transportasi air ces ketinting atau long boat",
      waktuTerbaik: "Sore hari untuk pengamatan sapi kalang dan panorama senja",
      aktivitas: [
        "Edukasi kearifan lokal peternakan sapi kalang musim banjir",
        "Edukasi penanaman pohon kayu tahan air bersama Pokdarwis",
        "Menikmati teduhnya bentang alam pepohonan tua dan sunset",
        "Susur danau dan sungai"
      ]
    }
  },

  // 6. TANJUNG HALLAT / PULAU HALLAT (DESTINASI UTAMA)
  {
    slug: "tanjung-hallat",
    name: "Tanjung Hallat (Pulau Hallat)",
    category: "Petualangan & Edukasi Nelayan",
    tagline: "Sahabat Sejati Para Nelayan di Tengah Bentang Danau Semayang 13.000 Hektar",
    bestTime: "Air pasang besar, pasang sedang, dan musim kemarau",
    cover: "/images/tanjung-hallat/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Satu-satunya pulau di tengah Danau Semayang seluas 13.000 hektar. Tempat berteduh nelayan saat badai, pusat edukasi 5 alat tangkap tradisional, konservasi pohon tahan air, dan spot camping terbaik.",
    blocks: [
      {
        type: "fulltext",
        title: "Satu-Satunya Pulau di Tengah Lautan Danau Semayang",
        text: "Tanjung Hallat, atau yang dikenal juga sebagai Pulau Hallat, berada persis di hamparan Danau Semayang yang memiliki bentangan luas sekitar 13.000 hektar. Saat musim air pasang besar tiba, danau ini tampak tak berpenghujung menyerupai lautan lepas yang agung. Sebaliknya saat musim kemarau panjang, danau mengering menyisakan aliran sungai kecil sebagai urat nadi transportasi. Di tengah bentang alam mahaluas tersebut, Pulau Hallat berdiri kokoh dilingkupi pepohonan rimbun sebagai satu-satunya pulau sekaligus sahabat sejati bagi para nelayan."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-hallat/1.webp"],
        title: "Peneduh Nelayan dari Amukan Badai & Gelombang",
        text: "Tanjung Hallat memiliki peran vital bagi keselamatan nelayan Danau Semayang. Nelayan sejati diuji mental dan kesabarannya oleh alam saat bertarung melawan ombak besar, terik panas, dan hujan lebat. Ketika angin kencang mendadak turun dan gelombang mengombang-ambingkan perahu di tengah danau, Pulau Hallat adalah tempat perlindungan utama bagi perahu nelayan untuk bersandar dan berteduh hingga cuaca kembali tenang.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "water-seasons",
        title: "Tiga Fase Perubahan Air Danau Semayang",
        subtitle: "Kelompok Sadar Wisata BMT membagi siklus kehidupan air danau menjadi tiga fase utama:"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tanjung-hallat/2.webp"],
        title: "Pesona Padang Rumput Kemarau & Aktivitas Camping",
        text: "Saat musim kemarau, permukaan Tanjung Hallat bertransformasi menjadi padang rumput hijau yang luas memukau dengan perpaduan dasar tanah liat, lumpur, dan pasir. Kawasan ini menjadi tempat favorit bagi wisatawan untuk mendirikan tenda perkemahan (camping) dan memasang hammock di bawah rindangnya pepohonan, menikmati heningnya malam dan gemerlap langit bintang di tengah danau.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fishing-gears",
        title: "Kearifan Alat Tangkap Tradisional Nelayan Sangkuliman",
        subtitle: "Wisata edukasi nelayan bersama pemandu lokal Pokdarwis BMT memperkenalkan berbagai teknik penangkapan ikan ramah lingkungan warisan leluhur:",
        gears: [
          {
            name: "Rawai Pakal",
            target: "Udang Sungai",
            operation: "Dipasang sore hari dan diangkat malam hari",
            tools: "Tali rawai panjang, sodok udang, lentera / lampu sorot aki, umpan kelapa tua dipotong kecil-kecil.",
            desc: "Nelayan menyusuri bentangan tali rawai di kegelapan malam dengan lampu sorot aki. Diuji ketabahan saat angin dan gelombang tiba-tiba datang di tengah danau."
          },
          {
            name: "Reba",
            target: "Ikan Belida, Kakap, Lais, Tauman, & Baung",
            operation: "Tangkapan musiman tahunan",
            tools: "Pagar tancapan ranting kayu (±6x4 m), jaring trol haris bertali jurai atas & pemberat bawah.",
            desc: "Ranting kayu ditancapkan rapat di dalam air sebagai jebakan alami. Saat panen, jaring dipasang menutup rapat, ranting dibuang keluar perlahan, dan ikan dipanen melimpah—bahkan dapat mencapai satu ton dalam sekali masa panen."
          },
          {
            name: "Tamba Udang",
            target: "Udang Sungai Segar",
            operation: "Pemasangan menggunakan turus bambu",
            tools: "Anyaman bilah-bilah bambu halus, tali panjang turus / bambu kecil, umpan potongan kelapa tua.",
            desc: "Perangkap ramah lingkungan dari bambu dijalin rapat untuk menangkap udang sungai berukuran sedang dan besar."
          },
          {
            name: "Melantung Rengge",
            target: "Ikan Sungai (Istimewa: Patin Kuning)",
            operation: "Dilarutkan di perairan berkedalaman hingga 6 meter",
            tools: "Jaring sepanjang hampir 50 meter, pelampung/penimbul dari bambu atau botol plastik bekas.",
            desc: "Alat penghalau ikan yang dihanyutkan perlahan mengikuti arus danau untuk menangkap ikan bernilai tinggi seperti patin kuning."
          },
          {
            name: "Mengumpan Udang",
            target: "Udang Kecil & Udang Galah",
            operation: "Menabur umpan beras disusul lemparan jala",
            tools: "Jala mata 1 cm (udang kecil), jala mata 2 cm (udang galah), bambu kecil penanda (ciri), pakan beras.",
            desc: "Perahu nelayan minimal membawa dua jala. Pakan beras ditaburkan, dipasang penanda bambu kecil, lalu berselang 5-10 menit jala dilemparkan dengan cermat."
          }
        ]
      },
      {
        type: "gallery",
        images: [
          "/images/tanjung-hallat/1.webp",
          "/images/tanjung-hallat/2.webp",
          "/images/tanjung-hallat/3.webp",
          "/images/tanjung-hallat/cover.webp"
        ],
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover",
        caption: "Dokumentasi keasrian Tanjung Hallat, plang kayu identitas pulau, suasana camping tenda, dan penanaman pohon bersama Pokdarwis BMT."
      },
      {
        type: "fulltext",
        title: "Aksi Konservasi & Masa Depan Ekowisata",
        text: "Kini Tanjung Hallat dikelola aktif oleh Pokdarwis BMT sebagai destinasi ekowisata unggulan. Mengingat pohon-pohon kokoh di pulau kerap terancam tumbang akibat hantaman ombak berkala, Pokdarwis bersama Tim Desa Ramah Lingkungan secara mandiri dan berkelanjutan menanam anak pohon tahan air seperti berunai, balik kara, dan bunghur, didukung bantuan bibit dari Dinas Lingkungan Hidup Kab. Kutai Kartanegara. Harapan besar tertuju agar destinasi ini terus berkembang memberi edukasi nyata tentang kehidupan nelayan dan mendongkrak ekonomi warga melalui olahan berbahan dasar ikan segar."
      }
    ],
    quickInfo: {
      lokasi: "Pulau di tengah Danau Semayang (13.000 Ha), wilayah Desa Sangkuliman",
      akses: "Transportasi air perahu long boat atau ces ketinting (waktu pasang besar maupun kemarau)",
      waktuTerbaik: "Musim kemarau (aktivitas nelayan & camping) dan pasang besar (panorama lautan tawar)",
      aktivitas: [
        "Edukasi praktik penangkapan ikan tradisional (Reba, Rawai Pakal, Tamba, Rengge, Jala)",
        "Camping di padang rumput hijau luas dan pasang hammock di pohon rindang",
        "Aksi penanaman pohon tahan air bersama Pokdarwis BMT",
        "Menikmati olahan ikan segar khas nelayan Danau Semayang"
      ]
    }
  },

  // 7. LUAH PALLA
  {
    slug: "luah-palla",
    name: "Luah Palla",
    category: "Susur Sungai",
    tagline: "Percabangan Sungai Alami Menghubungkan Danau, Luah, & Tanjung",
    bestTime: "Saat air pasang besar dan musim kemarau",
    cover: "/images/luah-palla/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Percabangan sungai alami sepanjang hampir 3 km dengan air tenang dan jernih, jalur utama feri dan long boat berpayung pepohonan asri.",
    blocks: [
      {
        type: "fulltext",
        title: "Urat Nadi Perairan Alami Sangkuliman",
        text: "Luah Palla di Desa Ekowisata Sangkuliman merupakan percabangan sungai alami yang berada tepat di tengah aliran anak Sungai Mahakam. Luah ini terhubung langsung dengan Danau Semayang, Danau Saguntur, Luah Kijang, Luah Ulaman, Luah Caki, Tanjung Rappeh, dan Tanjung Palla dengan bentang aliran mencapai hampir tiga kilometer. Keberadaannya mencerminkan keterikatan mendalam masyarakat Sangkuliman dengan alam perairan."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/luah-palla/1.webp"],
        title: "Jalur Transportasi Air Berair Jernih & Tenang",
        text: "Dengan air yang tenang dan jernih serta deretan pepohonan kokoh yang asri di sisi kanan dan kiri, Luah Palla menjadi jalur favorit transportasi perahu nelayan, kapal feri penyeberangan, hingga perahu long boat wisata. Jalur ini menjadi andalan utama Pokdarwis BMT dalam mengusung paket bertajuk 'Susuri Danau, Sungai, dan Luah' yang banyak memukau wisatawan lokal maupun mancanegara.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/luah-palla/2.webp"],
        title: "Gotong Royong Mengurai Gulma & Konservasi Hijau",
        text: "Pada musim air pasang besar, jalur aliran luah terkadang tertutup oleh rumpun gulma air (ambul). Warga bersama komunitas Pokdarwis bergotong royong membelah dan mengurainya bersama agar jalur perahu kembali terbuka. Menjaga kelestarian Luah Palla adalah bagian dari komitmen ekonomi hijau desa untuk mendukung pariwisata berkelanjutan, perikanan air tawar, dan UMKM.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      }
    ],
    quickInfo: {
      lokasi: "Percabangan anak Sungai Mahakam, Desa Sangkuliman",
      akses: "Perahu ces ketinting atau long boat",
      waktuTerbaik: "Pagi hari saat kabut air mulai terangkat atau sore hari menjelang senja",
      aktivitas: [
        "Susur sungai alami konsep 'Susuri Danau, Sungai, dan Luah'",
        "Menikmati keteduhan kanopi pepohonan tepi luah",
        "Fotografi pantulan air sungai jernih",
        "Edukasi konservasi perairan bersama Pokdarwis BMT"
      ]
    }
  },

  // 8. LUAH ULAMAN
  {
    slug: "luah-ulaman",
    name: "Luah Ulaman",
    category: "Susur Sungai & Ekologi",
    tagline: "Aliran Surga Nelayan saat Surut & Fenomena Sapi Berenang",
    bestTime: "Saat air surut / musim kemarau dan waktu air pasang besar",
    cover: "/images/luah-ulaman/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Spot mencari ikan saat surut ketika air danau mengalir ke sini. Tempat melihat alat tangkap Sangga rakit, satwa primata, dan pemandangan langka sapi berenang.",
    blocks: [
      {
        type: "fulltext",
        title: "Muara Pertemuan Aliran Air Danau",
        text: "Luah Ulaman adalah salah satu spot perairan istimewa di Desa Wisata Sangkuliman. Lokasi ini menjadi tempat favorit bagi nelayan mencari ikan saat air danau surut atau di musim kemarau, ketika limpasan ikan dari Danau Semayang dan Danau Saguntur mengalir deras menuju area luah ini. Berdekatan posisinya dengan Tanjung Rappeh dan Tanjung Palla, kawasan ini menawarkan susur danau dan sungai mengitari desa berbentuk pulau."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/luah-ulaman/1.webp"],
        title: "Alat Tangkap 'Sangga' & Fenomena Sapi Berenang",
        text: "Saat menyusuri Luah Ulaman, pengunjung dapat menyaksikan langsung warga menangkap ikan menggunakan alat tangkap tradisional bernama 'Sangga' yang memiliki struktur rakit apung sebagai tempat penyangganya. Pemandangan kian unik dengan keberadaan kawanan sapi yang berenang menyeberangi tepian danau untuk mencari makan, ditemani riuhnya lutung dan kera yang bergelantungan di dahan pohon tepian.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Edukasi Ekologi & Lanskap Mengagumkan",
        text: "Selain menyuguhkan panorama air yang memukau, Luah Ulaman menghadirkan edukasi ekologi yang sangat kaya mengenai siklus hidup ikan air tawar pedalaman dan interaksi harmonis warga dengan ekosistem perairan Mahakam."
      }
    ],
    quickInfo: {
      lokasi: "Kawasan aliran Luah Ulaman, dekat Tanjung Rappeh & Palla, Desa Sangkuliman",
      akses: "Transportasi air perahu long boat atau ces ketinting",
      waktuTerbaik: "Musim kemarau (saat ikan bermigrasi) atau pagi hari",
      aktivitas: [
        "Melihat pengoperasian alat tangkap rakit 'Sangga'",
        "Menyaksikan fenomena unik sapi berenang mencari makan",
        "Pengamatan satwa primata lutung dan kera",
        "Susur perairan melingkari pulau desa"
      ]
    }
  },

  // 9. LUAH KIJANG
  {
    slug: "luah-kijang",
    name: "Luah Kijang",
    category: "Susur Sungai",
    tagline: "Aliran Sungai Kecil Membelah Hutan Rimbun & Jejak Tradisi Reba",
    bestTime: "Saat air pasang besar dan musim kemarau",
    cover: "/images/luah-kijang/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Aliran sungai kecil berhawa sejuk membelah hutan lebat, dipagari jajaran jebakan ranting kayu Reba warisan leluhur.",
    blocks: [
      {
        type: "fulltext",
        title: "Kesejukan Sungai di Tengah Kerimbunan Hutan",
        text: "Luah Kijang adalah aliran sungai kecil alami yang membelah keheningan hutan rimbun Sangkuliman. Aliran airnya menghadirkan suasana yang sangat tenang, teduh, dan sejuk, jauh dari hiruk-pikuk keramaian. Nama 'Luah Kijang' konon berakar dari sejarah masa lalu di mana kawasan hutan ini dihuni oleh populasi kijang yang berlimpah, memberi nilai historis tersendiri bagi masyarakat desa."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/luah-kijang/1.webp"],
        title: "Pagar Ranting Reba di Sepanjang Aliran",
        text: "Di sepanjang tepian aliran Luah Kijang, terlihat pepohonan kayu rimbun dan pagar-pagar ranting kayu yang ditancapkan rapi sebagai perangkap ikan tradisional bernama 'Reba'. Keberadaan jebakan Reba di sepanjang luah ini menjadi bukti otentik kearifan lokal nelayan yang terus dirawat dan diwariskan turun-temurun hingga saat ini.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      }
    ],
    quickInfo: {
      lokasi: "Aliran sungai kecil Luah Kijang, Desa Sangkuliman",
      akses: "Perahu long boat atau ces ketinting",
      waktuTerbaik: "Pagi hingga siang hari saat sinar matahari menembus kanopi hutan",
      aktivitas: [
        "Susur sungai hutan alami yang tenang dan sejuk",
        "Melihat struktur perangkap ranting Reba dari dekat",
        "Fotografi lanskap sungai hutan hujan tropis",
        "Menikmati heningnya alam tanpa polusi suara"
      ]
    }
  },

  // 10. DANAU SAGUNTUR & LEGENDA CAKKI
  {
    slug: "danau-saguntur",
    name: "Danau Saguntur & Legenda Cakki",
    category: "Danau, Legenda & Konservasi",
    tagline: "Penyelamat Kampong Nelayan, Pohon Penunggu Danau 40 Meter, & Mitos Sakti Cakki",
    bestTime: "Air pasang besar dan musim kemarau",
    cover: "/images/danau-saguntur/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Danau luas penghubung 8 luah dan jalur pintas 5 desa. Memiliki pohon penunggu setinggi 40m di tengah danau, pemecah gelombang pemukiman, serta legenda sakti pemuda Cakki.",
    blocks: [
      {
        type: "fulltext",
        title: "Danau Luas Penyelamat Pemukiman Kampong Nelayan",
        text: "Danau Saguntur merupakan perairan danau yang luas dan kaya akan aneka ragam ikan air tawar. Tepi barat danau berbatasan dengan lahan Gunung Tallo, sedangkan tepi timurnya menyatu dengan Danau Semayang serta terhubung langsung ke Sungai Mahakam. Danau ini menghubungkan delapan luah alami dan menjadi jalur pintas air menuju ibu kota Kecamatan Kota Bangun bagi warga Desa Melintang, Muara Enggelam, Semayang, Tubuhun, dan Pela. Di sini para nelayan menambatkan keramba budidaya dengan aman dari terpaan ombak besar dan hanyutan gulma."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/danau-saguntur/1.webp"],
        title: "Pohon Berusia Ratusan Tahun & Penahan Gelombang",
        text: "Tepat di tengah Danau Saguntur, berdiri sebatang pohon tua 'penunggu danau' yang menjulang setinggi hampir 40 meter dengan lingkar batang 4 meter dan dedaunan sangat lebat yang menaungi area seluas lapangan sepak bola. Pohon-pohon besar dan pulau pulau kecil di Danau Saguntur ini berfungsi sebagai pemecah gelombang dan penyangga gulma besar Danau Semayang seluas 13.000 hektar agar tidak langsung menyeruak tumpah menghantam pemukiman warga di bantaran Sungai Mahakam.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "legend",
        title: "Legenda / Cerita Rakyat: Asal Mula Danau Saguntur & Pendekar Cakki",
        badge: "Cerita Rakyat & Mitos Lokal",
        text: "Dahulu kala, danau ini dipercaya sebagai tempat pemandian para putri jelita bersama ratusan pengawal yang rupawan. Karena banyaknya nelayan yang memasang lukah dan alat tangkap di danau, kegembiraan para putri mandi pun terganggu. Alat-alat tangkap nelayan kemudian dilepaskan secara gaib oleh buaya sakti penunggu danau, hingga nelayan gagal memperoleh ikan.\n\nAlkisah, seorang pemuda bernama Cakki yang memiliki kepekaan batin mengintai pada tengah malam pukul 00:00 di balik semak kumpai miyang. Ia melihat sekelompok pemuda dan seorang perempuan membawa ikan hasil tangkapan menuju Gunung Tallo. Cakki menghadang di pintu gerbang akar Gunung Tallo dengan senjata tombak berukir motif Dayak berlambang Ular Sawa dengan ujung permata tembus bandang. Seketika, sekelompok penghuni itu berubah wujud menjadi buaya raksasa!\n\nPertarungan sengit terjadi di tengah kilatan cahaya. Dengan ketangkasannya, Cakki mengayunkan mandau dan berhasil menebas ekor buaya jantan. Ekor yang putus membuat buaya melarikan diri kembali ke danau diiringi suara menggelegar dahsyat laksana guntur bersahutan. Sang buaya betina merapal mantra 'Geleger-Gelugur-Geligir' hingga seluruh kawanan lenyap. Cakki segera menancapkan ekor buaya jantan tersebut di tengah danau, yang seketika berubah wujud menjadi pohon kokoh penunggu danau. Sejak saat itu, Cakki menamai danau tersebut 'Danau Saguntur' (dari suara guntur yang menggelegar)."
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/danau-saguntur/2.webp"],
        title: "Kearifan Perahu Tradisional Ulin",
        text: "Perahu tradisional warga dibuat dari batang pohon pilihan seperti kayu ulin, bengkitai, dan amring. Perahu dibuat dengan lunas kokoh, berlantai kayu yang dapat menyimpan perbekalan makanan, dilengkapi kemudi berbentuk bulan sabit yang khas, beratap daun nipah, serta dihiasi ukiran tradisional indah di bagian depan dan belakang perahu.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Aksi Tanam Pohon Pokdarwis BMT & Tim Desa Ramah Lingkungan",
        text: "Menyadari peran vital ekologis danau sebagai penyangga hidup biota air konsumsi Pesut Mahakam dan habitat satwa rimba (lutung, kera, bekantan), Pokdarwis BMT bersama Tim Desa Ramah Lingkungan secara konsisten mengedukasi pemilik lahan dan menanam pohon tahan air di pulau-pulau kecil Danau Saguntur."
      }
    ],
    quickInfo: {
      lokasi: "Danau Saguntur, penghubung Sungai Mahakam dan Danau Semayang, Desa Sangkuliman",
      akses: "Transportasi air perahu long boat atau ces ketinting",
      waktuTerbaik: "Musim pasang besar (menjelajah danau bagai negeri dongeng) dan kemarau (aktivitas mereba, menjala, mendanau)",
      aktivitas: [
        "Menyaksikan Pohon Penunggu Danau setinggi hampir 40 meter di tengah air",
        "Mendengarkan penuturan hikayat Legenda Cakki dari tetua desa",
        "Melihat budidaya ikan di keramba terapung yang terlindung",
        "Susur danau dengan perahu tradisional kayu ulin berukir"
      ]
    }
  },

  // 11. PEMUKIMAN TERPADU 1990
  {
    slug: "pemukiman-1990",
    name: "Pemukiman Terpadu 1990",
    category: "Sejarah & Kehidupan Desa",
    tagline: "Tata Kelola Pemukiman Rapi, Air Bersih Mandiri 1988, & Jejak Relokasi 220 KK",
    bestTime: "Sepanjang tahun (pagi atau sore hari untuk jalan santai)",
    cover: "/images/pemukiman-1990/coverpemukiman.webp",
    coverPosition: "center 45%", // Menyelaraskan deretan rumah pemukiman & pekarangan bunga
    coverZoom: 1,
    coverFit: "cover",
    summary: "Sejarah pemindahan 220 KK dari Desa Pela sejak 1986, diresmikan 30 Mei 1990 oleh Mensos Prof. Haryati Soebadio, penataan seragam mahasiswa KKN Haryono, dan pelopor air bersih mandiri 1988.",
    blocks: [
      {
        type: "fulltext",
        title: "Jejak Sejarah Relokasi Menuju Dataran Tinggi Bebas Banjir",
        text: "Sebelum dikenal sebagai Desa Sangkuliman, wilayah ini merupakan hasil perpindahan penduduk dari Desa Pela ke kawasan baru bernama Desa Pela Baru. Program permukiman terpadu ini dirancang pemerintah sejak 1986 dan mulai direalisasikan pada tahun 1987 dengan tujuan memindahkan warga ke wilayah dataran tinggi karena desa lama kerap dilanda banjir bandang. Keberhasilan program relokasi ini ditandai dengan berpindahnya 220 kepala keluarga (KK) dipimpin oleh almarhum M. Ainie selaku Petinggi Desa kala itu."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/pemukiman-1990/1.webp"],
        title: "Pembangunan Awal & Desain Tata Letak KKN Haryono",
        text: "Pembangunan pemukiman dimulai tahun 1986 setelah pembersihan lahan, sempat terhenti, dan dilanjutkan kembali tahun 1987 dengan dana awal Rp 600.000 untuk 15 unit rumah pertama, disusul pembangunan 45 unit rumah tambahan. Keunikan desa ini terletak pada rancangan tata letak rumah yang dirancang oleh Haryono, seorang mahasiswa Kuliah Kerja Nyata (KKN). Berkat rancangannya, setiap rumah memiliki ukuran kapling dan posisi yang teratur seragam menghadap jalan, menjadikan pemukiman sangat rapi dan tertata.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/pemukiman-1990/2.webp"],
        title: "Peresmian Mensos 1990 & Pemekaran 2012",
        text: "Melalui proses panjang, pemukiman terpadu ini akhirnya diresmikan secara resmi pada 30 Mei 1990 oleh Menteri Sosial RI Prof. Dr. Haryati Soebadio. Sempat menyandang nama 'Nusa Indah' sebagai desa persiapan, wilayah ini kemudian resmi menjadi Desa Sangkuliman pada pemekaran tahun 2012. Dalam pemekaran tersebut, Bupati Kutai Kartanegara Rita Widyasari menetapkan nama jalan dan gang dengan nama 'Nusa Indah' sebagai penghormatan abadi terhadap identitas awal mula berdirinya desa.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/pemukiman-1990/3.webp"],
        title: "Pelopor Pengelolaan Air Bersih Mandiri Sejak 1988",
        text: "Fakta sejarah yang membanggakan: pada tahun 1988, Desa Sangkuliman tercatat sebagai satu-satunya desa di Kecamatan Kota Bangun yang berhasil memiliki fasilitas pengelolaan air bersih mandiri untuk mencukupi kebutuhan sekitar 220 kepala keluarga. Kemandirian ini terus berlanjut hingga kini dengan hadirnya fasilitas instalasi air bersih bantuan hibah Pemerintah Provinsi Kalimantan Timur Tahun Anggaran 2024.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Menuju Desa Ekowisata 2025",
        text: "Diiringi kekayaan nilai sejarah, budaya, dan legenda leluhur yang melahirkan julukan 'The Magical of Sangkuliman', pada tahun 2025 desa ini resmi melangkah sebagai Desa Wisata Sangkuliman (Desa Ekowisata). Wisatawan dapat menjelajahi jalan jembatan ulin semenisasi, mengagumi rumah-rumah panggung kayu berpekarangan bunga asri, dan merasakan ketenangan hidup bermasyarakat yang hangat."
      }
    ],
    quickInfo: {
      lokasi: "Jalan Nusa Indah, Kawasan Pemukiman Terpadu, Desa Sangkuliman",
      akses: "Penyeberangan Liang Ulu naik kapal feri, dilanjutkan melintasi jembatan ulin semenisasi (motor & mobil)",
      waktuTerbaik: "Pagi hari (06.30 - 09.00 WITA) atau sore hari",
      aktivitas: [
        "Menyusuri jalan pemukiman 1990 yang rapi dengan sepeda santai",
        "Melihat arsitektur rumah panggung kayu seragam berpekarangan bunga",
        "Melihat fasilitas instalasi air bersih mandiri bersejarah",
        "Interaksi ramah dengan sesepuh dan warga kampung nelayan"
      ]
    }
  },

  // 12. BEKANTAN - KERAGAMAN HAYATI
  {
    slug: "bekantan",
    name: "Bekantan (Nasalis larvatus)",
    category: "Wisata Satwa & Konservasi",
    tagline: "Keragaman Hayati Primata Hidung Panjang Endemik Kalimantan di RT 001",
    bestTime: "Pagi hari saat berangkat aktivitas & sore hari menjelang petang",
    cover: "/images/bekantan/cover.webp",
    summary: "Kelompok sekitar 22 ekor bekantan yang hidup alami di koridor hutan sepanjang 1 km dekat pintu gerbang desa RT 001, mudah diamati langsung dari badan jalan umum.",
    coverPosition: "center 25%", // Menyelaraskan fokus ke kepala & tubuh bekantan agar tidak terpotong
    coverZoom: 1,                // Skala 1 (100%) menjaga ketajaman resolusi asli tanpa pecah/blur
    coverFit: "cover",           // 'cover' atau 'contain'
    blocks: [
      {
        type: "fulltext",
        title: "Koloni Primata Endemik yang Bertahan di Tepi Desa",
        text: "Desa Ekowisata Sangkuliman merupakan habitat alami bagi kawanan satwa langka dilindungi, Bekantan (Nasalis larvatus). Berdasarkan pemantauan Pokdarwis BMT dan Tim Desa Ramah Lingkungan, saat ini tersisa sekitar 22 ekor bekantan yang hidup berkelompok dan berpindah-pindah mencari makan di koridor hutan desa dengan panjang sekitar 1 kilometer dan lebar 40 meter, tepatnya di titik lokasi dekat pintu gerbang desa (ujung jalan RT 001)."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/bekantan/cover.webp"],
        title: "Pakan Alami Tumbuhan Hutan",
        text: "Kawanan bekantan ini hidup dari berbagai tumbuhan hutan alami di ujung jalan RT 001, antara lain buah pohon kayu duri (disebut tumbuhan putri malu dengan buah duri), pohon kayu parupuk dengan buah yang dinamakan 'caping', serta pohon kayu bangalon dengan buah unik menyerupai kerantongan. Keberadaan pohon-pohon pakan inilah yang menjadi kunci bertahannya koloni bekantan di Sangkuliman.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/bekantan/2.webp"],
        title: "Mudah Diamati dari Jalan Umum Desa",
        text: "Salah satu keistimewaan wisata satwa di Sangkuliman adalah kemudahan pengamatan. Wisatawan tidak perlu masuk jauh ke dalam rimba liar; cukup berdiri tenang di badan jalan umum desa dengan kamera atau ponsel di tangan. Kerap kali warga yang berangkat kerja di pagi hari disambut pemandangan langka kawanan bekantan bergelantungan di pucuk pohon, mematikan mesin sepeda motor sejenak untuk mengabadikan foto dan video dengan penuh rasa bangga.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Harapan Bantuan Bibit Pohon Habitat Asli",
        text: "Pokdarwis BMT dan Tim Desa Ramah Lingkungan terus memantau pergerakan kawanan bekantan ini demi memastikan habitatnya tidak terganggu. Komunitas sangat berharap adanya dukungan bantuan bibit penanaman pohon pakan sesuai habitat aslinya dari dinas terkait, demi melestarikan kekayaan alam 'Pulau yang memiliki 2 sungai, 2 danau, dan 2 hewan langka'."
      }
    ],
    quickInfo: {
      lokasi: "Koridor hutan tepi jalan RT 001, dekat pintu gerbang Desa Sangkuliman",
      akses: "Jalan umum desa (dapat diakses sepeda motor, sepeda, dan jalan kaki)",
      waktuTerbaik: "Pagi hari (06.30 - 08.00 WITA) dan sore hari (16.00 - 17.30 WITA)",
      aktivitas: [
        "Pengamatan satwa liar bekantan dari pinggir jalan umum",
        "Fotografi satwa endemik hidung panjang Kalimantan",
        "Edukasi vegetasi pakan alami bekantan (buah caping, duri, bangalon)",
        "Dukungan kampanye konservasi satwa dilindungi"
      ]
    }
  },

  // 13. SPORT TOURISM - SEPAK BOLA
  {
    slug: "sport-tourism",
    name: "Sport Tourism — Sepak Bola Dataran Tinggi",
    category: "Aktivitas & Olahraga",
    tagline: "Bermain Bola di Dataran Tinggi Bebas Banjir & Menyantap Iwak Basumap",
    bestTime: "Sore hari sepanjang tahun",
    cover: "/images/sport-tourism/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Daya tarik sport tourism lapangan sepak bola berkualitas di dataran tinggi yang tak pernah terendam pasang besar, telah dikunjungi lebih dari 200 wisatawan.",
    blocks: [
      {
        type: "fulltext",
        title: "Sensasi Bermain Sepak Bola di Tengah Pulau Sungai & Danau",
        text: "Salah satu daya tarik unik Desa Wisata Sangkuliman adalah wisata olahraga (sport tourism). Wisatawan datang berkunjung untuk bertanding dan bermain sepak bola sambil menikmati panorama alam pedesaan, keteraturan pemukiman terpadu 1990 yang rapi, serta mencicipi kuliner khas desa 'Iwak Basumap'. Lapangan sepak bola desa ini terletak di atas pulau dataran tinggi, sehingga tidak pernah terendam air meski air danau sedang mengalami pasang besar."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/sport-tourism/1.webp"],
        title: "Telah Dikunjungi Lebih dari 200 Wisatawan",
        text: "Kualitas rumput dan kontur lapangan yang sangat baik membuat pengunjung merasa puas dan kagum. Tercatat lebih dari 200 wisatawan dari berbagai daerah telah berkunjung untuk merasakan pengalaman berolahraga di desa ini. Mereka kagum menyaksikan bagaimana sebuah desa di tengah perairan sungai dan danau memiliki fasilitas lapangan sepak bola yang begitu prima dan tidak pernah tergenang air.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },

      {
        type: "split",
        imagePosition: "right",
        images: ["/images/sport-tourism/1.webp"],
        title: "Telah Dikunjungi Lebih dari 200 Wisatawan",
        text: "Kualitas rumput dan kontur lapangan yang sangat baik membuat pengunjung merasa puas dan kagum. Tercatat lebih dari 200 wisatawan dari berbagai daerah telah berkunjung untuk merasakan pengalaman berolahraga di desa ini. Mereka kagum menyaksikan bagaimana sebuah desa di tengah perairan sungai dan danau memiliki fasilitas lapangan sepak bola yang begitu prima dan tidak pernah tergenang air.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Akses Menuju Lapangan Bola Desa",
        text: "Wisatawan dapat menuju lokasi lapangan melalui dua jalur: jalur perairan menggunakan long boat atau ces ketinting, ataupun jalur penyeberangan Liang Ulu dengan kapal feri dilanjutkan berkendara roda dua atau roda empat melintasi jembatan ulin semenisasi."
      }
    ],
    quickInfo: {
      lokasi: "Lapangan Sepak Bola Dataran Tinggi, Desa Sangkuliman",
      akses: "Feri Liang Ulu dilanjutkan jalan jembatan ulin semenisasi, atau perahu long boat",
      waktuTerbaik: "Pukul 15.30 - 18.00 WITA untuk bermain sepak bola santai",
      aktivitas: [
        "Bermain sepak bola persahabatan bersama warga desa",
        "Menikmati udara segar dataran tinggi di tengah pulau",
        "Mencicipi hidangan kuliner khas Iwak Basumap setelah berolahraga",
        "Jalan-jalan santai mengitari pemukiman terpadu 1990"
      ]
    }
  }
];

// ==========================================
// 7. DATA KULINER & OLEH-OLEH KHAS
// ==========================================
export const culinaryData = {
  title: "Kuliner Tradisional & Oleh-Oleh Sangkuliman",
  subtitle: "Cita rasa otentik warisan kampung nelayan serta sajian istimewa Kedai BMT.",
  iconic: {
    name: "Iwak Basumap",
    title: "Iwak Basumap Danau Saguntur",
    category: "Ikon Kuliner Utama",
    // sumber: Data Sangkuliman/DWS KULINER/IWAK BASUMAP SAGUNTUR.docx & referensi kuliner tradisional Kutai/Kalimantan Timur
    // TODO: verifikasi dengan tim desa mengenai takaran bumbu rempah khusus
    description: "Sajian ikan air tawar segar (seperti ikan kakap sungai, jelawat, ikan mas, atau patin dari Danau Saguntur) yang dimasak dengan teknik kukus/tim tertutup (basumap) bersama bumbu rempah tradisional. Teknik memasak tanpa digoreng ini membuat bumbu meresap lembut ke dalam daging ikan dengan cita rasa gurih dan aroma rempah yang harum.",
    isGeneralDescription: true,
    photo: "/images/kuliner/iwak-basumap.webp",
    gallery: [
      "/images/kuliner/iwak-basumap.webp",
      "/images/kuliner/iwak-basumap-2.webp",
      "/images/kuliner/iwak-basumap-3.webp",
      "/images/kuliner/iwak-basumap-4.webp"
    ]
  },
  kueBasah: [
    {
      name: "Kue Kikicak",
      category: "Kue Basah Pembuka Tamu",
      // sumber: Data Sangkuliman/DWS KULINER/KUE KIKICAK 1990.docx & referensi kuliner tradisional Kalimantan
      // TODO: verifikasi dengan tim desa
      description: "Kue basah tradisional pembuka tamu berbahan dasar tepung beras pulut (ketan), santan, dan aroma daun pandan dengan sedikit air kapur sirih sehingga menghasilkan tekstur kenyal berlekuk di tengah. Disajikan dengan baluran ampas kelapa parut gurih serta kucuran air gula merah yang manis legit.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kikicak.webp"
    },
    {
      name: "Kue Kalalapon",
      category: "Kue Basah Pembuka Tamu",
      // sumber: Data Sangkuliman/DWS KULINER/KUE KALALAPON 1990.docx & referensi kuliner tradisional Nusantara
      // TODO: verifikasi dengan tim desa
      description: "Kue tradisional berbentuk bola-bola kecil berwarna hijau pandan dari adonan tepung beras pulut (ketan) yang direbus hingga matang dan dibalut kelapa parut kukus. Di bagian tengahnya terdapat isian gula merah yang mencair manis saat digigit, disajikan sebagai kudapan pembuka tamu.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kalalapon.webp"
    }
  ],
  kueKering: [
    {
      name: "Kue Sampret Mak Jaleha",
      category: "Kue Kering Khas",
      // sumber: Data Sangkuliman/DWS KULINER/KUE SAMPRET MAK JALEHA.docx & referensi umum kue semprit tradisional Indonesia
      // TODO: verifikasi dengan tim desa mengenai komposisi resep Mak Jaleha
      description: "Kue kering tradisional sejenis kue semprit yang dicetak berbentuk bunga atau ulir dari adonan tepung, mentega, gula, dan santan lalu dipanggang hingga matang. Memiliki tekstur renyah yang langsung lumer di mulut dengan perpaduan rasa manis dan gurih.",
      isGeneralDescription: true,
      photo: "/images/kuliner/sampret.webp"
    },
    {
      name: "Kue Baulu",
      category: "Kue Tradisional",
      // sumber: Referensi kuliner Melayu-Kalimantan (Wikipedia Bahasa Indonesia: Bahulu / Kue Bolu Tradisional)
      // TODO: verifikasi dengan tim desa
      description: "Kue bolu tradisional berukuran kecil yang dibuat dari kocokan telur, tepung terigu, dan gula pasir, kemudian dipanggang menggunakan cetakan khusus hingga berwarna kuning keemasan. Ciri khasnya terletak pada kulit luar yang agak kering namun bagian dalamnya empuk dengan rasa manis lembut, cocok disantap bersama teh atau kopi.",
      isGeneralDescription: true,
      photo: "/images/kuliner/baulu.webp"
    },
    {
      name: "Kue Ruti Balok",
      category: "Kue Tradisional",
      // sumber: Referensi umum kuliner kue/roti balok tradisional Nusantara
      // TODO: verifikasi dengan tim desa
      description: "Kudapan tradisional berbentuk persegi panjang menyerupai balok kecil yang terbuat dari adonan tepung terigu, gula, telur, dan margarin. Teksturnya padat namun lembut dengan cita rasa manis gurih yang mengenyangkan sebagai teman minum kopi atau teh hangat.",
      isGeneralDescription: true,
      photo: "/images/kuliner/ruti-balok.webp"
    },
    {
      name: "Kacang Sembunyi",
      category: "Camilan Renyah",
      // sumber: Referensi umum camilan tradisional Indonesia (kacang sembunyi karamel)
      // TODO: verifikasi dengan tim desa
      description: "Camilan kering yang dibuat dari butiran kacang tanah yang digulung dan disembunyikan di dalam lembaran kulit adonan tepung tipis, lalu digoreng bersama lapisan gula karamel. Menghadirkan sensasi tekstur sangat renyah dengan perpaduan rasa manis karamel di luar dan gurih kacang di dalam.",
      isGeneralDescription: true,
      photo: "/images/kuliner/kacang-sembunyi.webp"
    },
    {
      name: "Kue Cincin",
      category: "Kue Tradisional",
      // sumber: Data Sangkuliman/DWS KULINER/Kue Cicin.docx
      // TODO: verifikasi dengan tim desa
      description: "Jajanan tradisional berbentuk bulat berlubang di bagian tengah menyerupai cincin yang diolah dari adonan tepung beras, rebusan gula merah, santan kelapa, dan sedikit garam. Digoreng hingga cokelat keemasan sehingga menghasilkan bagian luar yang renyah, bagian dalam kenyal, serta rasa manis legit dan gurih.",
      isGeneralDescription: false,
      photo: "/images/kuliner/cincin.webp",
      gallery: ["/images/kuliner/cincin.webp", "/images/kuliner/cincin-2.webp"]
    },
    {
      name: "Kerupuk Ikan (Haruan & Pipih Belida)",
      category: "Olahan Hasil Nelayan",
      // sumber: Data Sangkuliman/DWS KULINER/Kerupuk Iwak Haruan dan Iwak pipih balida.docx
      // TODO: verifikasi dengan tim desa
      description: "Kerupuk UMKM warga berbahan daging ikan gabus (iwak haruan) dan ikan pipih belida tangkapan alami dari Danau Saguntur yang dikukus, dihaluskan bersama bawang putih, merica putih, gula, garam, serta tepung tapioka, lalu diiris tipis dan dijemur kering. Rasanya sangat gurih dengan aroma ikan air tawar asli yang renyah saat digoreng.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kerupuk-ikan.webp",
      gallery: [
        "/images/kuliner/kerupuk-haruan.webp",
        "/images/kuliner/kerupuk-belida.webp",
        "/images/kuliner/umkm-kerupuk-kue.webp"
      ]
    }
  ],
  // ITEM HASIL BUMI & HUTAN DESA (Telah dilengkapi dari dokumen resmi DWS KULINER)
  pendingItems: [
    {
      id: "buah-nyiur",
      name: "Buah Nyiur (Kelapa & Es Jel Kelapa)",
      category: "Hasil Bumi & Ikon Desa",
      // sumber: Data Sangkuliman/DWS KULINER/BUAH NYIUR.docx
      // TODO: verifikasi dengan tim desa
      description: "Buah kelapa (nyiur) menjadi ikon Desa Sangkuliman sejak tahun 1987–1990 di mana setiap rumah warga menanam 6 pohon kelapa. Selain daging kelapa tua dimanfaatkan nelayan sebagai umpan alat tangkap tamba dan rawai pakal, buah nyiur muda disajikan segar maupun diolah menjadi es jel kelapa serta bahan pembuatan kue tradisional bagi tamu.",
      isGeneralDescription: false,
      photo: "/images/kuliner/buah-nyiur.webp",
      photos: ["/images/kuliner/buah-nyiur.webp", "/images/kuliner/buah-nyiur-2.webp"]
    },
    {
      id: "madu-kelulut",
      name: "Madu Lebah Kelulut Saguntur",
      category: "Hasil Hutan Alami",
      // sumber: Data Sangkuliman/DWS KULINER/FB_IMG_1740372183730.jpg, FB_IMG_1740372177009.jpg & referensi umum madu lebah kelulut (stingless bee) Kalimantan
      // TODO: verifikasi dengan tim desa
      description: "Madu alami yang dihasilkan oleh lebah tanpa sengat (lebah kelulut / Trigona) yang dibudidayakan di kawasan bersih dan asri Danau Saguntur, tersedia dalam kemasan botol 50 ml, 100 ml, 400 ml, hingga 1 liter. Madu kelulut dikenal bertekstur lebih cair dengan perpaduan rasa manis dan sedikit asam segar alami yang kaya antioksidan untuk menjaga daya tahan tubuh.",
      isGeneralDescription: true,
      photo: "/images/kuliner/madu-kelulut.webp",
      photos: [
        "/images/kuliner/madu-kelulut.webp",
        "/images/kuliner/madu-kelulut-400ml.webp",
        "/images/kuliner/madu-kelulut-100ml.webp",
        "/images/kuliner/madu-kelulut-50ml.webp",
        "/images/kuliner/madu-kelulut-panen.webp",
        "/images/kuliner/madu-kelulut-poster.webp"
      ]
    },
    {
      id: "kalalapon-1990",
      name: "Kue Kalalapon 1990",
      category: "Kue Tradisional Warisan 1990",
      // sumber: Data Sangkuliman/DWS KULINER/KUE KALALAPON 1990.docx
      // TODO: verifikasi dengan tim desa
      description: "Sajian pembuka tamu warisan pemukiman 1990 berbahan dasar tepung beras pulut, santan kelapa, isian gula merah lumer, dan baluran ampas kelapa parut kukus beraroma daun pandan.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kalalapon.webp",
      photos: ["/images/kuliner/kalalapon.webp"]
    },
    {
      id: "kikicak-1990",
      name: "Kue Kikicak 1990",
      category: "Kue Tradisional Warisan 1990",
      // sumber: Data Sangkuliman/DWS KULINER/KUE KIKICAK 1990.docx
      // TODO: verifikasi dengan tim desa
      description: "Kue basah pembuka tamu khas warga sejak era pemukiman 1990 yang dibuat dari adonan tepung beras pulut beraroma pandan dan air kapur sirih agar tetap kenyal dan lembut saat dingin, disajikan bersama kelapa parut dan saus gula merah.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kikicak.webp",
      photos: ["/images/kuliner/kikicak.webp"]
    }
  ],
  drinks: [
    {
      name: "Kopi BMT",
      category: "Minuman Khas",
      // sumber: Data Sangkuliman/DWS KULINER/IMG_20250213_215750.jpg (Menu BMT Coffee) & referensi umum minuman kopi susu/gula aren
      // TODO: verifikasi dengan tim desa
      description: "Sajian minuman kopi dan non-kopi racikan Kedai BMT (BMT Coffee) yang meliputi varian kopi hitam klasik, espresso, cappuccino, hingga kopi susu kekinian seperti aren latte, caramel macchiato, dan matcha. Disajikan hangat maupun dingin dengan cita rasa kopi yang harum dan menyegarkan untuk menemani waktu bersantai di desa.",
      isGeneralDescription: true,
      photo: "/images/kuliner/kopi-bmt.webp",
      gallery: ["/images/kuliner/kopi-bmt.webp", "/images/kuliner/kopi-bmt-menu.webp"]
    }
  ],
  souvenirs: [
    {
      name: "Baju BMT",
      category: "Cendera Mata Resmi",
      description: "Kaos resmi berlogo Pokdarwis BMT Sangkuliman sebagai kenang-kenangan kunjungan ekowisata.",
      photo: "/images/kedai-bmt/baju-bmt.webp"
    },
    {
      name: "Sahung",
      category: "Kerajinan Tradisional",
      description: "Topi caping anyaman tradisional pelindung terik matahari dan hujan khas perlengkapan para nelayan desa.",
      photo: "/images/kedai-bmt/sahung.webp"
    },
    {
      name: "Alat-Alat Nelayan Tradisional",
      category: "Kriya Tradisional",
      description: "Replika dan kerajinan alat penangkap ikan ramah lingkungan warisan kearifan nelayan pedalaman Mahakam.",
      photo: "/images/kedai-bmt/alat-nelayan.webp"
    }
  ],
  kedaiBmt: {
    name: "Kedai BMT",
    location: "Ujung perkampungan Desa Sangkuliman",
    motto: "Belum lengkap berada di desa wisata jika tidak singgah ke Kedai BMT.",
    description: "Kedai BMT berada di ujung perkampungan Desa Sangkuliman. Tempat ini menjadi sentra yang menyediakan dan menampung aneka olahan kue warga, pusat kuliner Iwak Basumap, suvenir khas desa, serta informasi homestay bagi para pelancong.",
    facilities: ["Pusat Oleh-Oleh Kue Warga", "Sajian Kuliner Khas & Kopi BMT", "Sentra Suvenir & Kriya", "Pusat Informasi Homestay Warga"]
  },
  homestayInfo: {
    title: "Menginap di Homestay Warga & Kedai BMT",
    description: "Nikmati keramahan warga kampung nelayan dengan bermalam di 13 homestay rumah warga (total 22 kamar siap pakai, masing-masing rumah dilengkapi 2 toilet). Menginap di desa memberi Anda kesempatan langka menyaksikan Pesut Mahakam menyemburkan air tepat dari teras rumah di waktu fajar atau temaram senja.",
    note: "Untuk informasi ketersediaan kamar homestay, silakan tanyakan langsung kepada Pokdarwis BMT via WhatsApp.",
    contactWaText: "Halo Pengelola Desa Wisata Sangkuliman, saya ingin menanyakan informasi homestay warga yang tersedia."
  }
};

// ==========================================
// 7B. DATA TRANSPORTASI RESMI (UPDATE TAHAP 2)
// ==========================================
/**
 * PANDUAN EDIT TRANSPORTASI (UNTUK PENGELOLA NON-PROGRAMMER):
 * - Ubah angka tarif pada `boats`, `ferry`, atau `charterTrips` di bawah ini jika ada penyesuaian tarif resmi.
 * - Tarif di halaman ini hanya boleh menggunakan data resmi dari pengelola desa.
 */
export const transportation = {
  title: "Transportasi ke dan di Sangkuliman",
  subtitle: "Panduan resmi jalur akses darat-feri penyeberangan Liang Ulu, perahu/gubang susur danau, serta paket perjalanan long boat.",
  cover: "/images/transportasi/cover.webp",
  notes: "Tarif dapat berubah. Konfirmasi tarif terbaru melalui WhatsApp.",
  // Penjelasan 2 jalur akses utama menuju desa
  accessRoutes: [
    {
      id: "jalur-feri-darat",
      title: "Jalur Penyeberangan Feri Liang Ulu & Darat",
      badge: "Akses Kendaraan Roda 2 & Roda 4",
      description: "Pengunjung datang melalui titik penyeberangan Desa Liang Ulu menggunakan kapal feri menuju Desa Wisata Sangkuliman, dilanjutkan melintasi badan jalan jembatan ulin semenisasi desa yang nyaman dilalui sepeda motor, sepeda santai, maupun mobil.",
      image: "/images/transportasi/feri-penyeberangan.webp",
      imageAlt: "Kapal feri penyeberangan dari Desa Liang Ulu ke Desa Wisata Sangkuliman mengangkut kendaraan warga dan pengunjung"
    },
    {
      id: "jalur-air",
      title: "Jalur Transportasi Air (Long Boat & Perahu/Gubang)",
      badge: "Susur Sungai & Danau",
      description: "Menyusuri keindahan aliran Sungai Mahakam, anak sungai, luah, serta Danau Semayang dan Danau Saguntur menggunakan kapal long boat wisata beratap maupun perahu/gubang tradisional milik warga kampung nelayan.",
      image: "/images/transportasi/long-boat.webp",
      imageAlt: "Kapal long boat wisata beratap menyusuri perairan Sungai Mahakam dan danau di Desa Wisata Sangkuliman"
    }
  ],
  // 1. Kapal Feri Penyeberangan Liang Ulu - Sangkuliman
  ferry: {
    title: "Kapal Feri Penyeberangan Liang Ulu",
    route: "Desa Liang Ulu – Desa Wisata Sangkuliman (Pulang-Pergi / PP)",
    description: "Layanan kapal feri penyeberangan bagi pengunjung yang membawa kendaraan pribadi dari Desa Liang Ulu menuju Desa Wisata Sangkuliman.",
    images: [
      "/images/transportasi/feri-penyeberangan.webp",
      "/images/transportasi/kapal-feri.webp"
    ],
    tariffs: [
      {
        vehicle: "Kendaraan Roda Empat (Mobil)",
        tripType: "Pulang-Pergi (PP)",
        price: "Rp 60.000",
        unit: "per mobil"
      },
      {
        vehicle: "Kendaraan Roda Dua (Motor)",
        tripType: "Pulang-Pergi (PP)",
        price: "Rp 10.000",
        unit: "per motor"
      }
    ]
  },
  // 2. Perahu / Gubang untuk Susur Danau
  boats: {
    title: "Transportasi Perahu / Gubang Susur Danau",
    subtitle: "Perahu/gubang tradisional warga dengan lebar 80 cm untuk mengantar pengunjung menuju objek wisata di danau.",
    width: "80 cm",
    tariffFromLiangUlu: "Rp 35.000 / orang",
    tariffFromSangkuliman: "Rp 25.000 / orang",
    images: [
      "/images/transportasi/perahu-gubang.webp",
      "/images/transportasi/perahu-wisata.webp"
    ],
    sizes: [
      {
        id: "gubang-6m",
        name: "Perahu / Gubang Ukuran 6 Meter",
        length: "6 meter",
        width: "80 cm",
        capacity: "4 orang",
        tariffLiangUlu: "Rp 35.000 per orang",
        tariffSangkuliman: "Rp 25.000 per orang",
        routeNote: "Dari Desa Liang Ulu ke objek wisata di danau Rp 35.000/orang; dari Desa Wisata Sangkuliman ke danau Rp 25.000/orang."
      },
      {
        id: "gubang-7m",
        name: "Perahu / Gubang Ukuran 7 Meter",
        length: "7 meter",
        width: "80 cm",
        capacity: "6 orang",
        tariffLiangUlu: "Rp 35.000 per orang",
        tariffSangkuliman: "Rp 25.000 per orang",
        routeNote: "Dari Desa Liang Ulu ke objek wisata di danau Rp 35.000/orang; dari Desa Wisata Sangkuliman ke danau Rp 25.000/orang."
      },
      {
        id: "gubang-8m",
        name: "Perahu / Gubang Ukuran 8 Meter",
        length: "8 meter",
        width: "80 cm",
        capacity: "8 orang",
        tariffLiangUlu: "Rp 35.000 per orang",
        tariffSangkuliman: "Rp 25.000 per orang",
        routeNote: "Dari Desa Liang Ulu ke objek wisata di danau Rp 35.000/orang; dari Desa Wisata Sangkuliman ke danau Rp 25.000/orang."
      }
    ]
  },
  // 3. Paket "Susuri Danau dan Sungai" (Long Boat, dari infografis halaman 1 Transportasi.pdf)
  // TODO: KONFIRMASI apakah tarif per kapal dan beda untuk muatan 16/12 orang.
  charterTrips: {
    title: "Paket Susuri Danau dan Sungai",
    priceLabel: "Tarif paket susur (lihat infografis)",
    boatCapacities: ["Muatan 16 orang", "Muatan 12 orang"],
    capacityNote: "Infografis resmi menampilkan dua jenis kapal long boat: Muatan 16 orang dan Muatan 12 orang. Silakan konfirmasi rincian kapasitas dan tarif paket melalui WhatsApp pengelola.",
    infographicImage: "/images/transportasi/infografis-susur.webp",
    infographicAlt: "Infografis resmi Tarif Susuri Danau dan Sungai Desa Ekowisata Sangkuliman Pokdarwis BMT",
    images: [
      "/images/transportasi/long-boat.webp",
      "/images/transportasi/long-boat-penumpang.webp"
    ],
    routes: [
      { no: 1, from: "Desa Kota Bangun Ulu", to: "Desa Sangkuliman", route: "Desa Kota Bangun Ulu – Desa Sangkuliman", price: "Rp 700.000" },
      { no: 2, from: "Desa Liang Ulu", to: "Desa Sangkuliman", route: "Desa Liang Ulu – Desa Sangkuliman", price: "Rp 600.000" },
      { no: 3, from: "Desa Sangkuliman", to: "Desa Semayang", route: "Desa Sangkuliman – Desa Semayang", price: "Rp 1.200.000" },
      { no: 4, from: "Desa Sangkuliman", to: "Desa Melintang", route: "Desa Sangkuliman – Desa Melintang", price: "Rp 1.200.000" },
      { no: 5, from: "Desa Sangkuliman", to: "Desa Muara Enggelam", route: "Desa Sangkuliman – Desa Muara Enggelam", price: "Rp 1.900.000" },
      { no: 6, from: "Desa Sangkuliman", to: "Desa Muara Muntai", route: "Desa Sangkuliman – Desa Muara Muntai", price: "Rp 1.800.000" },
      { no: 7, from: "Desa Sangkuliman", to: "Muara Wis", route: "Desa Sangkuliman – Muara Wis", price: "Rp 1.500.000" },
      { no: 8, from: "Desa Sangkuliman", to: "Desa Jantur", route: "Desa Sangkuliman – Desa Jantur", price: "Rp 2.500.000" },
      { no: 9, from: "Desa Sangkuliman", to: "Desa Tanjung Isuy", route: "Desa Sangkuliman – Desa Tanjung Isuy", price: "Rp 3.000.000" }
    ]
  },
  // Galeri aktivitas transportasi air
  gallery: [
    "/images/transportasi/aktivitas-perahu-2.webp",
    "/images/transportasi/aktivitas-perahu-1.webp",
    "/images/transportasi/aktivitas-perahu-3.webp",
    "/images/transportasi/aktivitas-perahu-4.webp",
    "/images/transportasi/perahu-gubang.webp",
    "/images/transportasi/perahu-wisata.webp",
    "/images/transportasi/long-boat.webp",
    "/images/transportasi/long-boat-penumpang.webp",
    "/images/transportasi/feri-penyeberangan.webp",
    "/images/transportasi/kapal-feri.webp"
  ],
  // Tips hanya dari data resmi
  tips: [
    {
      title: "Waktu Terbaik Berkunjung",
      text: "Waktu terbaik menyusuri danau dan sungai adalah saat air pasang besar (danau membentang luas menyerupai lautan tawar) serta saat musim kemarau (hamparan padang rumput hijau luas), terutama pagi hari (06.00–08.30 WITA) dan sore hari menjelang matahari terbenam (16.30–18.00 WITA)."
    },
    {
      title: "Etika Suara Mesin di Dekat Habitat Pesut Mahakam",
      text: "Saat perahu melintasi perairan kemunculan Pesut Mahakam, kurangi kecepatan atau matikan mesin perahu dan jangan berteriak. Suara bising mesin perahu dapat membuat pesut merasa terancam dan menjauh dari area mencari makan."
    }
  ]
};

// ==========================================
// 7C. DATA HOMESTAY WARGA RESMI (UPDATE TAHAP 2)
// ==========================================
/**
 * PANDUAN EDIT HOMESTAY (UNTUK PENGELOLA NON-PROGRAMMER):
 * - Untuk menambah homestay baru, salin salah satu objek di dalam `homestays.list` dan sesuaikan `slug`, `name`, `size`, `rooms`, serta `photos`.
 * - Untuk mengubah tarif menginap/makan, edit bagian `homestays.pricing`.
 */
export const homestays = {
  summary: {
    title: "Homestay Rumah Warga Desa Wisata Sangkuliman",
    description: "Homestay adalah rumah warga yang siap menjadi tempat singgah pengunjung. Total 13 homestay dengan 22 kamar yang dapat digunakan. Setiap rumah memiliki 2 toilet.",
    totalHomestays: 13,
    totalRooms: 22,
    toiletsPerHouse: 2,
    generalFacilities: [
      "Pendingin ruangan AC atau Kipas Angin",
      "Kasur, Bantal, dan Selimut",
      "2 Buah Toilet di setiap rumah",
      "Area ruang tamu / lesehan luas (bantal, hambal, kipas angin)",
      "Opsi layanan makan-minum & sarapan pagi warga"
    ]
  },
  priceNote: "Tarif dapat berubah. Konfirmasi tarif terbaru melalui WhatsApp.",
  pricing: [
    {
      id: "kamar",
      title: "Kamar per Malam",
      price: "Rp 100.000 – Rp 200.000",
      unit: "per kamar / malam",
      capacity: "Satu kamar untuk 2 orang atau satu keluarga",
      facilities: "AC atau kipas angin, selimut, bantal, dan kasur"
    },
    {
      id: "lesehan",
      title: "Ruang Tamu / Lesehan di Luar Kamar",
      price: "Rp 50.000",
      unit: "per orang / malam",
      capacity: "Area ruang tamu / lesehan di luar kamar",
      facilities: "Bantal, hambal, dan kipas angin"
    },
    {
      id: "makan-minum",
      title: "Makan dan Minum",
      price: "Rp 35.000",
      unit: "per orang",
      capacity: "Sajian makan dan minum warga",
      facilities: "Hidangan masakan rumahan khas kampung nelayan"
    },
    {
      id: "sarapan",
      title: "Sarapan Pagi (Makan dan Minum)",
      price: "Rp 20.000",
      unit: "per orang",
      capacity: "Paket sarapan pagi",
      facilities: "Makan dan minum sarapan pagi"
    }
  ],
  interiorPhotos: [
    {
      src: "/images/homestay/interior-ruang-tamu-1.webp",
      caption: "Ruang tamu rumah warga yang nyaman untuk menerima pengunjung"
    },
    {
      src: "/images/homestay/interior-ruang-tamu-2.webp",
      caption: "Area tengah rumah dan akses kamar tidur homestay warga"
    },
    {
      src: "/images/homestay/interior-ruang-makan.webp",
      caption: "Area ruang makan keluarga di dalam homestay warga"
    },
    {
      src: "/images/homestay/interior-dapur-toilet.webp",
      caption: "Area dapur bersih dan 2 pintu fasilitas toilet di rumah homestay"
    }
  ],
  list: [
    {
      id: 1,
      slug: "homestay-buah-belimbing-tunjuk",
      name: "Homestay Buah Belimbing Tunjuk (BMT)",
      fruitName: "Buah Belimbing Tunjuk",
      size: "5 x 12 m",
      width: 5,
      length: 12,
      floors: 2,
      floorsLabel: "Dua Lantai",
      rooms: 1,
      toilets: 2,
      photos: ["/images/homestay/belimbing-tunjuk-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Belimbing Tunjuk (BMT)
    },
    {
      id: 2,
      slug: "homestay-buah-cermai",
      name: "Homestay Buah Cermai",
      fruitName: "Buah Cermai",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/cermai-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Cermai
    },
    {
      id: 3,
      slug: "homestay-buah-mangga-golek",
      name: "Homestay Buah Mangga Golek",
      fruitName: "Buah Mangga Golek",
      size: "6 x 16 m",
      width: 6,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/mangga-golek-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Mangga Golek
    },
    {
      id: 4,
      slug: "homestay-buah-kelengkeng",
      name: "Homestay Buah Kelengkeng",
      fruitName: "Buah Kelengkeng",
      size: "8 x 16 m",
      width: 8,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/kelengkeng-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Kelengkeng
    },
    {
      id: 5,
      slug: "homestay-buah-belimbing",
      name: "Homestay Buah Belimbing",
      fruitName: "Buah Belimbing",
      size: "10 x 12 m",
      width: 10,
      length: 12,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/belimbing-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Belimbing
    },
    {
      id: 6,
      slug: "homestay-buah-langsat",
      name: "Homestay Buah Langsat",
      fruitName: "Buah Langsat",
      size: "10 x 16 m",
      width: 10,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/langsat-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Langsat
    },
    {
      id: 7,
      slug: "homestay-buah-mangga",
      name: "Homestay Buah Mangga",
      fruitName: "Buah Mangga",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: [
        "/images/homestay/mangga-1.webp",
        "/images/homestay/mangga-2.webp"
      ],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Mangga
    },
    {
      id: 8,
      slug: "homestay-buah-kuini",
      name: "Homestay Buah Kuini",
      fruitName: "Buah Kuini",
      size: "8 x 20 m",
      width: 8,
      length: 20,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 1,
      toilets: 2,
      photos: [
        "/images/homestay/kuini-1.webp",
        "/images/homestay/kuini-2.webp"
      ],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Kuini
    },
    {
      id: 9,
      slug: "homestay-buah-kelapa",
      name: "Homestay Buah Kelapa",
      fruitName: "Buah Kelapa",
      size: "7 x 20 m",
      width: 7,
      length: 20,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 1,
      toilets: 2,
      photos: ["/images/homestay/kelapa-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Kelapa
    },
    {
      id: 10,
      slug: "homestay-buah-koyakan",
      name: "Homestay Buah Koyakan",
      fruitName: "Buah Koyakan",
      size: "8 x 16 m",
      width: 8,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/koyakan-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Koyakan
    },
    {
      id: 11,
      slug: "homestay-buah-rambutan",
      name: "Homestay Buah Rambutan",
      fruitName: "Buah Rambutan",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: [
        "/images/homestay/rambutan-1.webp",
        "/images/homestay/rambutan-2.webp"
      ],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Rambutan
    },
    {
      id: 12,
      slug: "homestay-buah-naga",
      name: "Homestay Buah Naga",
      fruitName: "Buah Naga",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/naga-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Naga
    },
    {
      id: 13,
      slug: "homestay-buah-sauwo",
      name: "Homestay Buah Sauwo",
      fruitName: "Buah Sauwo",
      size: "8 x 16 m",
      width: 8,
      length: 16,
      floors: 1,
      floorsLabel: "Satu Lantai",
      rooms: 1,
      toilets: 2,
      photos: ["/images/homestay/sauwo-1.webp"],
      description: null // TODO: ISI DATA deskripsi khusus Homestay Buah Sauwo
    }
  ]
};

// ==========================================
// 8. DATA PENGALAMAN NYATA (LOCAL EXPERIENCES)
// ==========================================
export const localExperiences = [
  {
    id: 1,
    title: "Melihat Pesut Mahakam di Perairan Bebas",
    category: "Wisata Satwa Langka",
    slug: "pesut-mahakam",
    image: "/images/pesut-mahakam/cover.webp",
    description: "Menyaksikan mamalia air tawar langka menyemburkan air dari lubang napasnya di tepi sungai atau serambi rumah.",
  },
  {
    id: 2,
    title: "Susur Danau, Sungai, & Luah Naik Long Boat",
    category: "Petualangan Perairan",
    slug: "luah-palla",
    image: "/images/luah-palla/cover.webp",
    description: "Mengitari pulau desa menyusuri percabangan alami Luah Palla, Danau Saguntur, dan Danau Semayang berair jernih.",
  },
  {
    id: 3,
    title: "Belajar Alat Tangkap Tradisional Nelayan",
    category: "Edukasi Kearifan Lokal",
    slug: "tanjung-hallat",
    image: "/images/tanjung-hallat/cover.webp",
    description: "Mengenal teknik penangkapan ikan ramah lingkungan: Rawai Pakal, Reba, Tamba Udang, Melantung Rengge, dan Jala.",
  },
  {
    id: 4,
    title: "Menonton Pagelaran Tari Jepen Putri Penjaga Kampong",
    category: "Seni Budaya Tradisi",
    slug: "tari-jepen",
    image: "/images/tari-jepen/cover.webp",
    description: "Menghayati riwayat Putri Kuning dan Gunung Tallo lewat alunan gambus Sanggar Seni Saguntur BMT.",
  },
  {
    id: 5,
    title: "Matahari Terbenam di Tanjung Rappeh & Tanjung Palla",
    category: "Panorama Sunset",
    slug: "tanjung-rappeh",
    image: "/images/tanjung-rappeh/cover.webp",
    description: "Menyaksikan guratan senja emas di ufuk barat Danau Semayang dan keunikan gembala sapi kalang.",
  },
  {
    id: 6,
    title: "Bermain Sepak Bola & Menikmati Iwak Basumap",
    category: "Sport Tourism & Kuliner",
    slug: "sport-tourism",
    image: "/images/sport-tourism/cover.webp",
    description: "Bertanding di lapangan dataran tinggi bebas banjir yang telah dikunjungi lebih dari 200 wisatawan, diakhiri santapan ikan bakar rempah.",
  },
];

// ==========================================
// 9. CENTRAL LINK HUB
// ==========================================
export const linkHubItems = [
  {
    id: "wa-info",
    title: "Tanyakan & Rencanakan Kunjungan via WhatsApp",
    subtitle: "Konsultasi rencana kunjungan, homestay warga, transportasi perahu, dan informasi langsung dengan Pokdarwis BMT",
    icon: "MessageSquareText",
    badge: "Respon Cepat",
    highlight: true,
    actionType: "inquiry",
    context: "Rencana Kunjungan ke Desa Wisata Sangkuliman",
    url: getWhatsAppUrl(),
  },
  {
    id: "gmaps-route",
    title: "Petunjuk Arah & Google Maps",
    subtitle: "Titik koordinat Desa Sangkuliman, Kec. Kota Bangun, Kab. Kutai Kartanegara",
    icon: "MapPin",
    badge: "Navigasi",
    highlight: false,
    actionType: "link",
    url: siteConfig.location.mapsUrl,
  },
  {
    id: "instagram",
    title: "Instagram Resmi @pokdarwisbmt",
    subtitle: "Dokumentasi foto harian alam desa, agenda penanaman pohon, dan kegiatan pokdarwis",
    icon: "Instagram",
    badge: "Foto & Cerita",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.instagram,
  },
  {
    id: "tiktok",
    title: "TikTok Desa Wisata",
    subtitle: "Video reels keindahan pesut mahakam, bekantan, dan bentang alam danau",
    icon: "Video",
    badge: "Video Pendek",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.tiktok,
  },
  {
    id: "youtube",
    title: "YouTube Channel Desa Sangkuliman",
    subtitle: "Dokumenter pesona alam, Tari Jepen Saguntur, dan sejarah pemukiman terpadu 1990",
    icon: "Youtube",
    badge: "Dokumenter",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.youtube,
  },
  {
    id: "facebook",
    title: "Facebook Fanpage Desa Wisata",
    subtitle: "Kabar komunitas peduli lingkungan dan informasi kegiatan ekowisata",
    icon: "Facebook",
    badge: "Komunitas",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.facebook,
  },
  {
    id: "download-pdf",
    title: "Unduh E-Brochure & Panduan Wisata (PDF)",
    subtitle: "Ringkasan direktori destinasi, panduan etika wisata bertanggung jawab, dan akses jalur desa",
    icon: "FileDown",
    badge: "Buku Saku",
    highlight: true,
    actionType: "download",
    url: "#unduh-brosur",
  },
];

// ==========================================
// 10. DAFTAR MITRA RESMI DESA (FAKTUAL)
// ==========================================
export const partnersList = [
  { name: "Pokdarwis BMT", role: "Bertata Menata Tertata", code: "POKDARWIS" },
  { name: "Tim Desa Ramah Lingkungan", role: "Pelestari Ekologi Desa", code: "ECO-TEAM" },
  { name: "Sanggar Seni Saguntur", role: "Seni Tari Jepen BMT", code: "SANGGAR" },
  { name: "Pemerintah Desa Sangkuliman", role: "Pemerintahan Desa", code: "PEMDES" },
  { name: "Dinas Lingkungan Hidup Kab. Kukar", role: "Dukungan Bibit & Konservasi", code: "DLH KUKAR" },
  { name: "DLHK Provinsi Kaltim", role: "Pembina Lingkungan Hidup", code: "DLHK KALTIM" },
  { name: "Kedai BMT Sangkuliman", role: "Sentra Kuliner & Homestay", code: "KEDAI BMT" },
];

// ==========================================
// 11. FAQ & KNOWLEDGE BASE AI CHATBOT
// ==========================================
export const chatbotKnowledge = [
  {
    keywords: ["pesut", "lumba", "mamalia", "melihat pesut", "satwa"],
    answer: "Pesut Mahakam adalah lumba-lumba air tawar langka dan dilindungi yang kerap muncul di perairan Sungai Mahakam sekitar Desa Sangkuliman. Anda dapat menyaksikannya dari tepi sungai, rakit apung, atau serambi rumah saat pagi, sore, maupun malam hari. Harap tidak mengejar atau membuat suara bising mesin yang mengganggu pesut."
  },
  {
    keywords: ["bekantan", "kera", "monyet", "hidung panjang", "rt 01"],
    answer: "Terdapat koloni sekitar 22 ekor Bekantan yang hidup alami di hutan sepanjang 1 km dekat pintu gerbang desa (ujung jalan RT 001). Wisatawan dapat mengamatinya langsung dengan berdiri tenang di badan jalan umum desa pada pagi atau sore hari saat mereka mencari makan buah parupuk (caping), duri, dan bangalon."
  },
  {
    keywords: ["homestay", "menginap", "kamar", "penginapan", "tidur", "toilet", "lesehan", "sarapan"],
    answer: "Tersedia 13 Homestay rumah warga dengan total 22 kamar siap pakai, dan masing-masing rumah memiliki 2 buah toilet. Tarif resmi: (1) Kamar: Rp 100.000–Rp 200.000/malam (1 kamar untuk 2 orang/keluarga, fasilitas AC/kipas angin, kasur, bantal, selimut); (2) Ruang tamu/lesehan: Rp 50.000/orang/malam (bantal, hambal, kipas angin); (3) Makan & minum: Rp 35.000/orang; (4) Sarapan pagi: Rp 20.000/orang. Catatan: Tarif dapat berubah. Untuk mengecek ketersediaan kamar, silakan konfirmasi melalui WhatsApp Pokdarwis BMT."
  },
  {
    keywords: ["transportasi", "perahu", "gubang", "feri", "verry", "long boat", "long bout", "kapal", "tarif perahu", "susur"],
    answer: "Data tarif transportasi resmi: (1) Kapal Feri Penyeberangan Liang Ulu – Sangkuliman (PP): Mobil Rp 60.000/mobil, Motor Rp 10.000/motor; (2) Perahu/Gubang susur danau (lebar 80 cm, tersedia panjang 6m muatan 4 orang, 7m muatan 6 orang, dan 8m muatan 8 orang): dari Liang Ulu ke danau Rp 35.000/orang, dari Sangkuliman ke danau Rp 25.000/orang; (3) Paket Susuri Danau & Sungai (Long Boat): Liang Ulu–Sangkuliman Rp 600.000, Kota Bangun Ulu–Sangkuliman Rp 700.000, Sangkuliman–Semayang/Melintang Rp 1.200.000, Muara Wis Rp 1.500.000, Muara Muntai Rp 1.800.000, Muara Enggelam Rp 1.900.000, Jantur Rp 2.500.000, Tanjung Isuy Rp 3.000.000. Catatan: Tarif dapat berubah, konfirmasi jadwal & tarif terbaru melalui WhatsApp."
  },
  {
    keywords: ["harga", "biaya", "tarif", "bayar"],
    answer: "Tarif resmi di Desa Wisata Sangkuliman meliputi: Homestay kamar Rp 100.000–200.000/malam, lesehan Rp 50.000/orang, makan-minum Rp 35.000/orang, sarapan Rp 20.000/orang; Feri PP mobil Rp 60.000 & motor Rp 10.000; Perahu/gubang ke danau Rp 25.000/orang (dari Sangkuliman) atau Rp 35.000/orang (dari Liang Ulu); serta Paket Susur Danau & Sungai mulai Rp 600.000 hingga Rp 3.000.000. Catatan: Tarif dapat berubah sewaktu-waktu, silakan konfirmasi langsung via WhatsApp Pokdarwis BMT."
  },
  {
    keywords: ["lokasi", "alamat", "dimana", "peta", "maps", "rute", "akses", "jalan", "menyeberang"],
    answer: "Desa Wisata Sangkuliman terletak di Kecamatan Kota Bangun, Kabupaten Kutai Kartanegara, Kalimantan Timur. Akses dapat ditempuh melalui: (1) Transportasi air: perahu long boat atau perahu/gubang; (2) Jalur darat/feri: penyeberangan Liang Ulu naik kapal feri (motor Rp 10.000 PP, mobil Rp 60.000 PP), lalu melintasi jalan jembatan ulin semenisasi desa."
  },
  {
    keywords: ["waktu", "kapan", "musim", "terbaik", "kunjung", "pasang", "kemarau"],
    answer: "Waktu terbaik berkunjung ke Sangkuliman adalah saat air pasang besar (danau menyerupai lautan lepas dan pohon berdiri di air) serta pada musim kemarau (danau surut menjadi hamparan padang rumput hijau luas untuk camping dan aktivitas nelayan)."
  },
  {
    keywords: ["sejarah", "latar belakang", "pela", "nusa indah", "1990", "asal usul", "mensos"],
    answer: "Desa Sangkuliman berawal dari relokasi 220 KK warga Desa Pela ke dataran tinggi bebas banjir sejak 1986. Diresmikan pada 30 Mei 1990 oleh Menteri Sosial Prof. Haryati Soebadio dengan nama Pela Baru/Nusa Indah. Tata letak rumah seragam dirancang mahasiswa KKN Haryono. Pada 2012 pemekaran wilayah resmi bernama Sangkuliman. Sejak 1988, desa ini menjadi pelopor mandiri air bersih di Kecamatan Kota Bangun."
  },
  {
    keywords: ["kuliner", "makan", "makanan", "iwak basumap", "kikicak", "kalalapon", "kue", "madu", "kelulut", "nyiur", "kerupuk"],
    answer: "Kuliner ikonik kami adalah Iwak Basumap Danau Saguntur. Tersedia pula kue basah pembuka tamu (Kikicak & Kalalapon), aneka kue kering & camilan (Kue Sampret Mak Jaleha, Kue Cincin, Baulu, Ruti Balok, Kacang Sembunyi, Kerupuk Ikan Haruan & Pipih Belida), hasil bumi Buah Nyiur (es jel kelapa), Madu Lebah Kelulut Saguntur, serta Kopi BMT di Kedai BMT."
  },
  {
    keywords: ["kedai bmt", "kedai", "kopi bmt", "suvenir", "baju bmt", "sahung"],
    answer: "Kedai BMT berada di ujung perkampungan Desa Sangkuliman, menampung olahan kue warga serta menyediakan sajian Kopi BMT, suvenir Baju BMT, Sahung (topi nelayan), replika alat nelayan, dan pusat informasi homestay."
  },
  {
    keywords: ["tanjung", "hallat", "rappeh", "palla", "sunset", "camping"],
    answer: "Sangkuliman memiliki 3 tanjung memikat: (1) Tanjung Rappeh: spot sunset ufuk barat dan padang camping kemarau; (2) Tanjung Palla: benteng pohon tahan air dan edukasi gembala sapi kalang; (3) Tanjung Hallat / Pulau Hallat: satu-satunya pulau di tengah Danau Semayang seluas 13.000 ha, tempat berteduh nelayan, edukasi 5 alat tangkap tradisional, dan camping."
  },
  {
    keywords: ["cakki", "legenda", "saguntur", "mitos", "putri"],
    answer: "Menurut legenda rakyat, Danau Saguntur dahulu merupakan pemandian para putri jelita. Pemuda sakti bernama Cakki berhasil menebas ekor buaya penunggu dan menancapkannya di tengah danau, yang kemudian bertransformasi menjadi Pohon Penunggu Danau setinggi 40 meter. Dari peristiwa itu lahirlah nama Danau Saguntur (dari suara guntur)."
  }
];

// Fallback jika tidak ditemukan kecocokan di chatbot
export const getChatbotFallback = (query = "") => {
  return `Terima kasih atas pertanyaannya! Untuk informasi lebih lengkap mengenai "${query}", silakan tanyakan langsung kepada pengurus Pokdarwis BMT via WhatsApp di nomor ${siteConfig.whatsappDisplay}.`;
};

