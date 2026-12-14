/**
 * SANGKULIMAN TOURISM VILLAGE DATA (ENGLISH VERSION)
 * Kota Bangun District, Kutai Kartanegara Regency, East Kalimantan
 *
 * Written in clear, simple, everyday English with proper grammar.
 */

import { formatWaNumber } from './villageData.js';
export { formatWaNumber };

// ==========================================
// 1. SITE CONFIGURATION & VILLAGE IDENTITY
// ==========================================
export const siteConfig = {
  name: "Sangkuliman Tourism Village",
  categoryName: "Eco-Tourism Village",
  nickname: "The Magical of Sangkuliman",
  tagline: "The Living Heritage of Nature",
  subtitle: "A unique highland island village between 2 rivers and 2 lakes, home to 2 rare animals: the Mahakam Dolphin (Pesut) and the Proboscis Monkey (Bekantan).",
  invitation: "Explore Indonesia • Visit Kutai Kartanegara • Discover Sangkuliman Tourism Village",
  hashtags: [
    "Eco-Tourism Village",
    "Fishing Village",
    "1990 Settlement",
    "Green Village",
    "Eco-Friendly Village",
    "Wildlife"
  ],
  geographySummary: "A highland island village surrounded by 2 rivers (the Mahakam River and its branch), 2 lakes (Saguntur Lake and Semayang Lake), 4 river channels (Luah Palla, Caki, Kijang, Ulaman), 4 bays (Mentaba, Garam, Kayu Pagat, Kalan Malang), 3 capes (Tanjung Rappeh, Palla, Hallat), and the village guardian island of Gunung Tallo.",
  location: {
    village: "Sangkuliman Village",
    district: "Kota Bangun District",
    regency: "Kutai Kartanegara Regency",
    province: "East Kalimantan",
    fullAddress: "Sangkuliman Village, Kota Bangun District, Kutai Kartanegara Regency, East Kalimantan",
    coordinatesDisplay: "Sangkuliman, Kota Bangun, Kutai Kartanegara",
    mapsUrl: "https://maps.google.com/?q=Sangkuliman+Kota+Bangun+Kutai+Kartanegara",
  },
  whatsapp: "6282182978318",
  whatsappDisplay: "082182978318",
  phone: "082182978318",
  instagram: "@pokdarwisbmt",
  email: "pokdarwis.bmt.sangkuliman@gmail.com",
  socials: {
    instagram: "https://www.instagram.com/pokdarwisbmt/",
    tiktok: "https://www.tiktok.com/@pokdarwisbmt?is_from_webapp=1&sender_device=pc",
    youtube: "https://youtu.be/lcbPPUjJZqs?si=Ib-SfSnmPS26azbX",
    facebook: "",
  },
  manager: {
    pokdarwis: "Tourism Group \"Bertata Menata Tertata\" (Pokdarwis BMT)",
    environmentalTeam: "Eco-Friendly Village Team",
    documentationLead: "Rojali Lie",
  },
  access: [
    {
      title: "Water Route",
      description: "Enjoy the scenic rivers and lakes by traditional long boat or small wooden motorboat (ces ketinting).",
      vehicles: "Long boat, Ces ketinting"
    },
    {
      title: "Ferry Crossing & Land Route",
      description: "Cross by ferry from Liang Ulu Village, then travel along a smooth paved ironwood bridge road that fits both motorbikes and cars.",
      note: "Visitors can also cross the river with bicycles."
    }
  ],
  bestTime: "During the high-water season and the dry season.",
  logo: "/images/logo/logo-sangkuliman.webp",
  heroImage: "/images/hero/cover.webp",
  videoEmbed: "https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1",
};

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

export const getWhatsAppUrl = (destinationName = "") => {
  const baseNumber = formatWaNumber(siteConfig.whatsapp);
  const message = destinationName
    ? `Hello, I would like to get more information about ${destinationName} at Sangkuliman Tourism Village.`
    : `Hello Pokdarwis BMT Sangkuliman Tourism Village, I would like to get more information about visiting the village.`;
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(message)}`;
};

// ==========================================
// 2. VILLAGE STATS (FACTUAL)
// ==========================================
export const villageStats = [
  { value: "2", label: "Main Rivers", desc: "Mahakam River & Its River Branch" },
  { value: "2", label: "Natural Lakes", desc: "Saguntur Lake & Semayang Lake (13,000 Ha)" },
  { value: "3", label: "Scenic Capes", desc: "Tanjung Rappeh, Tanjung Palla, Tanjung Hallat" },
  { value: "4", label: "River Channels", desc: "Luah Palla, Luah Caki, Luah Kijang, Luah Ulaman" },
  { value: "2", label: "Rare Animals", desc: "Protected Mahakam Dolphin & Proboscis Monkey" },
  { value: "1990", label: "Planned Village", desc: "Officially opened by Social Minister Prof. Haryati Soebadio" },
];

// ==========================================
// 3. THREE WATER SEASONS IN SANGKULIMAN
// ==========================================
export const waterSeasons = [
  {
    id: "pasang-besar",
    title: "High-Water Season",
    badge: "Vast Freshwater Sea View",
    description: "The flat land in the middle of the lake goes underwater. The lake stretches out as far as the eye can see, looking like an open sea.",
    highlights: [
      "Strong trees stand right in the middle of the lake water",
      "Boats and long boats can sail freely across the area",
      "A magical fairy-tale view along the flooded forest edge"
    ],
    bestActivity: "Lake & River Boat Tours, Water Photography, Relaxing by the River"
  },
  {
    id: "pasang-sedang",
    title: "Medium-Water Season",
    badge: "Tree Planting Time",
    description: "The water is neither too deep nor too dry. Part of the land at Tanjung Hallat rises and dries out, while other areas stay underwater.",
    highlights: [
      "The best time for Pokdarwis BMT to plant water-resistant tree saplings (Berunai, Balik Kara, Bunghur)",
      "Young trees have time to grow tall before the next high-water season",
      "Local fishing activities follow the clarity of the water"
    ],
    bestActivity: "Tree Planting & Nature Learning, Walking Around the 1990 Village"
  },
  {
    id: "kemarau",
    title: "Dry Lake (Dry Season)",
    badge: "Fishermen's Hub & Green Meadow",
    description: "The lake water drops and leaves small streams connecting nearby villages. The lakebed turns into a wide green grassy field with patches of sand and clay.",
    highlights: [
      "A natural camping area with fresh, cool air",
      "Traditional fishing reaches its busiest time at Tanjung Hallat",
      "Seasonal fish harvests using Reba, cast nets (Jala), and shrimp traps (Tamba Udang)"
    ],
    bestActivity: "Camping on the Green Meadow, Learning Traditional Fishing Tools, Reba Fish Harvest"
  }
];

// ==========================================
// 4. RESPONSIBLE TOURISM CODE OF CONDUCT
// ==========================================
export const responsibleTourism = [
  {
    title: "Do Not Chase or Disturb the Mahakam Dolphins",
    description: "Mahakam dolphins are shy animals that are sensitive to noise. Avoid loud boat engines and do not shout so they feel safe while feeding."
  },
  {
    title: "Do Not Cut Down Trees or Damage the Forest",
    description: "The trees along the capes and lakes act as natural wave breakers and block floating weeds to protect the village. Locals believe cutting trees carelessly brings bad luck."
  },
  {
    title: "Keep the Rivers, Lakes, and Land Clean",
    description: "Take your trash back with you and never throw anything into the water. Clean rivers protect the freshwater fish that Mahakam dolphins eat."
  },
  {
    title: "Protect the Proboscis Monkeys and Forest Wildlife",
    description: "Watch the Proboscis Monkeys from the public village road. Do not get too close or feed them, and turn off your motorbike engine when taking photos."
  },
  {
    title: "Respect Local Traditions and Landowners",
    description: "Do not dig soil or worms in the sacred Gunung Tallo area without permission from the landowner (Mr. Ridwan). Always be polite when visiting local homes."
  }
];

// ==========================================
// 5. PILL CATEGORIES (HOMEPAGE DISCOVER BAR)
// ==========================================
export const discoverPills = [
  {
    id: "satwa",
    title: "Rare Wildlife",
    subtitle: "Mahakam Dolphin & Bekantan",
    icon: "Sparkles",
    slug: "pesut-mahakam",
    image: "/images/pesut-mahakam/cover.webp",
  },
  {
    id: "budaya",
    title: "Culture & Dance",
    subtitle: "Saguntur BMT Jepen Dance",
    icon: "Sparkles",
    slug: "tari-jepen",
    image: "/images/tari-jepen/cover.webp",
  },
  {
    id: "alam-danau",
    title: "Nature & Lakes",
    subtitle: "Saguntur Lake & Hallat",
    icon: "Waves",
    slug: "danau-saguntur",
    image: "/images/danau-saguntur/cover.webp",
  },
  {
    id: "susur-sungai",
    title: "River Cruises",
    subtitle: "Luah Palla, Kijang & Ulaman",
    icon: "Compass",
    slug: "luah-palla",
    image: "/images/luah-palla/cover.webp",
  },
  {
    id: "sejarah",
    title: "History & Legends",
    subtitle: "1990 Village & Cakki Legend",
    icon: "BookOpen",
    slug: "pemukiman-1990",
    image: "/images/pemukiman-1990/coverpemukiman.webp",
  },
  {
    id: "kuliner-khas",
    title: "Food & Souvenirs",
    subtitle: "Iwak Basumap & Kedai BMT",
    icon: "Utensils",
    slug: "kuliner",
    image: "/images/kuliner/cover.webp",
  },
  {
    id: "homestay-warga",
    title: "Local Homestays",
    subtitle: "13 Local Homes & 22 Rooms",
    icon: "Home",
    slug: "homestay",
    image: "/images/homestay/cover.webp",
  },
  {
    id: "transportasi-desa",
    title: "Transport & Routes",
    subtitle: "Liang Ulu Ferry, Boats & Long Boat",
    icon: "Ship",
    slug: "transportasi",
    image: "/images/transportasi/cover.webp",
  },
];

// ==========================================
// 6. FULL DESTINATION DATA (13 DESTINATIONS)
// ==========================================
export const destinations = [
  // 1. PESUT MAHAKAM
  {
    slug: "pesut-mahakam",
    name: "Mahakam Dolphin (Pesut Mahakam)",
    category: "Wildlife & Learning",
    tagline: "Meet the Rare Freshwater Dolphin of the Mahakam River",
    bestTime: "Afternoon, morning, or evening when the water is calm",
    cover: "/images/pesut-mahakam/cover.webp",
    coverPosition: "center 38%",
    coverZoom: 1,
    coverFit: "cover",
    summary: "Watch a group of rare, protected freshwater dolphins swimming in their natural home around the Mahakam River and its branches.",
    blocks: [
      {
        type: "fulltext",
        title: "A Rare and Endangered Freshwater Dolphin",
        text: "The Mahakam Dolphin (locally called Pesut Mahakam, scientific name Orcaella brevirostris) is a rare freshwater dolphin found only in the Mahakam River and its branches in East Kalimantan, including the waters around Sangkuliman Tourism Village. It is protected by law and listed as endangered. This special animal has light gray to silvery-white skin and can grow up to 2.5 meters long."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/pesut-mahakam/1.webp"],
        title: "Watch Wildlife Naturally in the Open River",
        text: "Mahakam dolphins can appear anywhere along the village river, not just in one spot. Visitors can watch them swim and look for fish right from the riverbank, a local house porch, a floating raft, or a small wooden boat (ces ketinting). Keep your camera ready to capture the special moment when a dolphin sprays water as it comes up to breathe.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/pesut-mahakam/2.webp"],
        title: "Stay at a Local Homestay & Chat with Pokdarwis",
        text: "Staying overnight at a local homestay in Sangkuliman gives you a great chance to see the dolphins at sunrise or sunset. You can enjoy the peaceful village atmosphere, have a friendly chat with the Pokdarwis BMT team, and watch the dolphins surface in the calm river.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "responsible",
        title: "Responsible Wildlife Watching Guidelines",
        items: [
          "Never chase, crowd, or scare the dolphins with your boat.",
          "Loud boat engines and shouting can frighten the dolphins and drive them away from their feeding area.",
          "Turn off the boat engine or slow down whenever dolphins appear nearby.",
          "Keep the river free from plastic waste that can harm freshwater animals."
        ]
      },
      {
        type: "fulltext",
        title: "How to Get Here",
        text: "To reach this eco-tourism village, simply cross the river by ferry from Liang Ulu with your bicycle, motorbike, or car. Once you arrive, you will pass through the neat, clean 1990 planned village before heading to the riverbank to watch the dolphins."
      }
    ],
    quickInfo: {
      lokasi: "Mahakam River & its river branch, Sangkuliman Village",
      akses: "Liang Ulu ferry crossing to the village riverbank, or take a ces ketinting / long boat river tour",
      waktuTerbaik: "Morning (06:00–08:30 WITA) and late afternoon (16:30–18:00 WITA)",
      aktivitas: [
        "Watch dolphins from floating rafts and house porches",
        "Take photos of wildlife and river views",
        "Talk about eco-tourism with Pokdarwis BMT",
        "Stay overnight at a riverside local homestay"
      ]
    }
  },

  // 2. TARI JEPEN GUNUNG TALLO
  {
    slug: "tari-jepen",
    name: "Gunung Tallo Jepen Dance",
    category: "Culture & Tradition",
    tagline: "The Story of the Village Guardian Princess Between Two Lakes and Two Rivers",
    bestTime: "During guest welcomes, village art shows, and cultural festivals",
    cover: "/images/tari-jepen/cover.webp",
    coverPosition: "center 30%",
    coverZoom: 1,
    coverFit: "cover",
    summary: "A traditional dance by Sanggar Seni Saguntur BMT telling the legend of Putri Kuning, the guardian princess of the fishing village and Gunung Tallo.",
    blocks: [
      {
        type: "fulltext",
        title: "A Traditional Dance Full of Local Mystery",
        text: "The Gunung Tallo Jepen Dance tells the story of 'Putri Penjaga Kampong' (The Guardian Princess of the Village), sharing the legend of Gunung Tallo and Saguntur Lake. The dance shows the early days of a highland island covered in tall ancient trees, rocky white sand, and red soil, surrounded by the Mahakam River, its branch, Saguntur Lake, and Semayang Lake."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tari-jepen/1.webp"],
        title: "The Legend of Putri Kuning & Gunung Tallo",
        text: "According to local legend, the island was once uninhabited and watched over by a beautiful princess named Putri Kuning, who lived in a grand palace with her happy and prosperous people. When the area later became a fishing village where locals caught fish with wooden boats and traditional tools, Putri Kuning and her people moved to Gunung Tallo. From there, she continues to protect the lakes, rivers, and channels so the village stays safe and healthy.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tari-jepen/2.webp"],
        title: "Nature and Wildlife in Dance Movements",
        text: "The dance movements show Sangkuliman's rich nature: freshwater fish like snakehead, jelawat, patin, baung, and lais in the waters, as well as forest wildlife such as deer, wild boar, langurs, proboscis monkeys, hornbills, eagles, kingfishers, and owls.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "About Sanggar Seni Saguntur",
        text: "This Jepen dance is kept alive by Sanggar Seni Saguntur Bertata Menata Tertata with 7 talented dancers (2 men and 5 women). Team Advisors: Adhwa Aqila Sarwa and Amanah; Choreographer: Reka; Music Director: Eka Putra; and Studio Coordinator: Rojali Lie."
      }
    ],
    quickInfo: {
      lokasi: "Village Community Hall / Sanggar Saguntur Art Stage, Sangkuliman Village",
      akses: "By land via the Liang Ulu ferry crossing or by long boat",
      waktuTerbaik: "Late afternoon to evening during guest welcomes or village festivals",
      aktivitas: [
        "Watch the 'Putri Penjaga Kampong' Jepen Dance performance",
        "Learn about traditional gambus music and Jepen drums",
        "Meet and chat with the dancers of Sanggar Seni Saguntur"
      ]
    }
  },

  // 3. GUNUNG TALLO - PENJAGA KAMPONG
  {
    slug: "gunung-tallo",
    name: "Gunung Tallo (Village Guardian Hill)",
    category: "Nature & Conservation",
    tagline: "Three Hills Framed by Akar Jaraya Roots and Living History",
    bestTime: "Dry season and the start of the rising-water season",
    cover: "/images/gunung-tallo/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "An almost 2-hectare forest island with three natural mounds, a gate of woven Akar Jaraya roots, and rare forest trees that never flood.",
    blocks: [
      {
        type: "fulltext",
        title: "Three Mounds That Never Go Underwater",
        text: "Gunung Tallo means 'Three Hills'—named after three neatly shaped mounds of earth surrounded by tangled roots that grow into the ground like a natural gateway. Covering nearly two hectares on high solid ground, this island never floods even during the highest water season. The landowner, Mr. Ridwan, works closely with Pokdarwis BMT to protect the forest."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/gunung-tallo/1.webp"],
        title: "The Akar Jaraya Gate & Mystery Barkless Tree",
        text: "One of the botanical wonders at Gunung Tallo is a vine called 'Akar Jaraya'. It grows long and very strong around the tall mounds, forming a natural gate found only in this area. Local stories say that in the past, local fighters hid inside this root gate from enemies. There is also a mysterious barkless tree with very hard wood whose exact species is still unknown.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/gunung-tallo/2.webp"],
        title: "Home to Rare Forest Trees & Wildlife",
        text: "The forest of Gunung Tallo protects rare native trees such as belikara, banglon, bunghur, rengas, berunai, ketumbu, wild rose apple, kahoy, perupuk, and jalume. It is also home to langurs, monkeys, kingfishers, eagles, and many other forest birds.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Seasonal Worms & Protecting the Forest",
        text: "When the lake water starts to rise, rare earthworms emerge from the soil of these mounds. Local fishermen wait for these seasonal worms to use as bait for baung, snakehead (haruan), and patin fish. Locals believe trees on Gunung Tallo must never be cut down carelessly. Pokdarwis BMT and the Eco-Friendly Village Team actively watch over the area to prevent illegal logging or digging without permission."
      }
    ],
    quickInfo: {
      lokasi: "Gunung Tallo Forest Island, western side of Sangkuliman Village",
      akses: "By water using a ces ketinting or long boat",
      waktuTerbaik: "Dry season for walking on land, or early rising-water season",
      aktivitas: [
        "See the Akar Jaraya root gate and the mysterious barkless tree",
        "Learn about rare Kalimantan forest trees",
        "Join tree conservation talks with Pokdarwis BMT",
        "Spot eagles, kingfishers, and forest monkeys"
      ]
    }
  },

  // 4. TANJUNG RAPPEH
  {
    slug: "tanjung-rappeh",
    name: "Tanjung Rappeh",
    category: "Nature & Sunset Spot",
    tagline: "A Scenic Lake Cape with Stunning Golden Sunsets",
    bestTime: "High-water season and dry season around sunset",
    cover: "/images/tanjung-rappeh/cover.webp",
    coverPosition: "center 35%",
    coverZoom: 1,
    coverFit: "cover",
    summary: "A 400-meter cape stretching into the lake opposite Tanjung Palla—the best spot to watch the sunset over Semayang Lake.",
    blocks: [
      {
        type: "fulltext",
        title: "Golden Views Over Western Semayang Lake",
        text: "Tanjung Rappeh offers a peaceful natural view. This stretch of land reaches nearly 400 meters into the lake and is about 100 meters wide, directly facing Tanjung Palla. Surrounded by lake water, rivers, and channels, Tanjung Rappeh is a favorite spot for travelers and photographers to watch golden sunsets reflect across Semayang Lake."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-rappeh/1.webp"],
        title: "Two Different Views in Two Seasons",
        text: "Tanjung Rappeh looks completely different—yet equally beautiful—in each season. During the dry season, the land turns into a wide green grassy field that is great for camping. During the high-water season, the view becomes magical as strong trees stand tall right out of the lake water.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tanjung-rappeh/2.webp"],
        title: "Fun Boat Trips Across Semayang Lake",
        text: "Sailing across Semayang Lake to Tanjung Rappeh is a memorable trip. Together with local boat drivers and Pokdarwis BMT guides, visitors can enjoy the fresh lake breeze, wide open views, and warm hospitality from the fishing village community.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-rappeh/3.webp"],
        title: "Natural Shield Against Lake Waves",
        text: "Tanjung Rappeh stands on the front line against the waves of Semayang Lake. Over time, the waves shape a unique sandy shoreline along the cape's edge. Strong trees lined up along the bank act as a natural wall against erosion while creating a beautiful lakeside landscape.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Getting There & Documentation",
        text: "You can reach Tanjung Rappeh by sailing across the lake and river on a long boat or a traditional ces ketinting. Many of the photos showing the cape's beauty were taken by local village photographer Rojali Lie."
      }
    ],
    quickInfo: {
      lokasi: "Tanjung Rappeh, facing Semayang Lake, Sangkuliman Village",
      akses: "Ces ketinting or long boat from the village dock",
      waktuTerbaik: "17:00–18:30 WITA for sunset, or dry season for camping",
      aktivitas: [
        "Watch the sunset over western Semayang Lake",
        "Go camping on the green meadow during the dry season",
        "Photograph trees standing in water during high-water season",
        "Enjoy a lake boat ride on a ces ketinting"
      ]
    }
  },

  // 5. TANJUNG PALLA
  {
    slug: "tanjung-palla",
    name: "Tanjung Palla",
    category: "Nature & Farm Learning",
    tagline: "A Natural Wave Shield & Swimming Cattle Herding",
    bestTime: "High-water season and dry season",
    cover: "/images/tanjung-palla/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "A 2 km highland cape lined with strong water-resistant trees that block Semayang Lake weeds, and a unique spot to see local cattle herding.",
    blocks: [
      {
        type: "fulltext",
        title: "A Natural Wall Against Waves & Floating Weeds",
        text: "Tanjung Palla is a highland cape stretching nearly two kilometers into the lake and about 100 meters wide. Tall, strong water-resistant trees grow here, including rengas, berunai, perepat, halaban, perupuk, bungur, balikkara, ketumbu, bangkal, and maranga. These sturdy trees act as the first line of defense against Semayang Lake waves and floating water weeds (ambul) during floods."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-palla/1.webp"],
        title: "Learning About Local 'Sapi Kalang' Cattle Herding",
        text: "Besides being a shady spot to enjoy Semayang Lake sunsets, Tanjung Palla offers a unique look at local 'sapi kalang' cattle herding. Visitors can see how villagers raise hardy cows that adapt to flood seasons. The floating weeds caught on the cape provide plenty of natural grass for the cattle, saving farmers from having to travel far to Kedang Murung, Kota Bangun Seberang, or Sebelimbingan to cut grass.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tanjung-palla/2.webp"],
        title: "Community Tree-Planting Effort",
        text: "Because Tanjung Palla plays such an important role in blocking waves and erosion, Pokdarwis BMT runs ongoing tree-planting programs here. This local effort works hand in hand with the Sangkuliman Village Government, the Kutai Kartanegara Environment and Forestry Office (DLHK), and East Kalimantan Provincial DLHK.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Getting to Tanjung Palla",
        text: "You can reach Tanjung Palla by long boat or traditional ces ketinting during both the high-water season and the dry season."
      }
    ],
    quickInfo: {
      lokasi: "Tanjung Palla, across from Tanjung Rappeh, Sangkuliman Village",
      akses: "By water using a ces ketinting or long boat",
      waktuTerbaik: "Late afternoon to see cattle herding and sunset views",
      aktivitas: [
        "Learn how locals herd cattle during flood seasons",
        "Join water-resistant tree planting with Pokdarwis",
        "Relax under old trees and watch the sunset",
        "Enjoy a scenic lake and river boat ride"
      ]
    }
  },

  // 6. TANJUNG HALLAT / PULAU HALLAT
  {
    slug: "tanjung-hallat",
    name: "Tanjung Hallat (Hallat Island)",
    category: "Adventure & Fishermen Learning",
    tagline: "The Fishermen's Safe Shelter in the Middle of 13,000-Hectare Semayang Lake",
    bestTime: "High-water, medium-water, and dry seasons",
    cover: "/images/tanjung-hallat/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "The only island in the middle of 13,000-hectare Semayang Lake. A shelter for fishermen during storms, a hub to learn 5 traditional fishing tools, tree planting, and camping.",
    blocks: [
      {
        type: "fulltext",
        title: "The Only Island in the Middle of Semayang Lake",
        text: "Tanjung Hallat, also called Hallat Island, sits right in the middle of Semayang Lake, which covers about 13,000 hectares. During the high-water season, the lake looks endless like an open sea. During the long dry season, the lake dries up and leaves small streams for boats to pass through. Right in the middle of this huge expanse, Hallat Island stands tall with leafy trees as the only island and a true friend to local fishermen."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/tanjung-hallat/1.webp"],
        title: "A Safe Shelter from Storms and Big Waves",
        text: "Tanjung Hallat is vital for the safety of Semayang Lake fishermen. Fishermen face tough weather out on the open water—strong winds, big waves, hot sun, and heavy rain. When sudden storms hit and waves rock their boats, Hallat Island is the main shelter where fishermen dock and wait safely until the lake calms down.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "water-seasons",
        title: "Three Water Seasons of Semayang Lake",
        subtitle: "Pokdarwis BMT divides the natural water cycle of the lake into three main stages:"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/tanjung-hallat/2.webp"],
        title: "Dry-Season Green Meadow & Camping",
        text: "During the dry season, Tanjung Hallat turns into a wide green meadow with a mix of clay, mud, and sand. It is a favorite place for visitors to set up camping tents and hang hammocks under the shady trees, enjoying quiet nights and starry skies in the middle of the lake.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fishing-gears",
        title: "Traditional Fishing Tools of Sangkuliman Fishermen",
        subtitle: "With local guides from Pokdarwis BMT, visitors can learn about eco-friendly fishing methods passed down for generations:",
        gears: [
          {
            name: "Rawai Pakal",
            target: "Freshwater Shrimp",
            operation: "Set in the late afternoon and checked at night",
            tools: "Long fishing line, shrimp scoop, battery spotlight/lantern, small pieces of mature coconut as bait.",
            desc: "Fishermen follow the long line across the dark lake using a spotlight, staying calm and patient even when wind and waves pick up."
          },
          {
            name: "Reba",
            target: "Featherback (Belida), River Snapper, Lais, Tauman, & Baung Fish",
            operation: "Yearly seasonal harvest",
            tools: "Fence of wooden branches (±6×4 m) and a weighted harvest net.",
            desc: "Branches are planted closely underwater to make a natural fish shelter. At harvest time, a net surrounds the spot, branches are removed slowly, and fish are collected—sometimes up to one ton in a single harvest."
          },
          {
            name: "Tamba Udang",
            target: "Fresh River Shrimp",
            operation: "Set underwater with bamboo poles",
            tools: "Woven bamboo trap, tying line or small bamboo poles, mature coconut pieces as bait.",
            desc: "An eco-friendly woven bamboo trap used to catch medium and large river shrimp."
          },
          {
            name: "Melantung Rengge",
            target: "River Fish (Especially Yellow Patin)",
            operation: "Drifted in waters up to 6 meters deep",
            tools: "Net nearly 50 meters long with bamboo or recycled bottle floats.",
            desc: "A drifting net that moves gently with the lake current to catch prized fish such as yellow patin."
          },
          {
            name: "Mengumpan Udang",
            target: "Small Shrimp & Giant Freshwater Prawns",
            operation: "Scatter rice bait, then throw a cast net",
            tools: "1 cm mesh net (small shrimp), 2 cm mesh net (prawns), small bamboo marker, rice bait.",
            desc: "Each boat carries at least two cast nets. Fishermen scatter rice bait, place a bamboo marker, wait 5–10 minutes, and carefully cast the net."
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
        caption: "Photos of Tanjung Hallat's natural beauty, wooden island sign, camping tents, and tree planting with Pokdarwis BMT."
      },
      {
        type: "fulltext",
        title: "Conservation & Future of Eco-Tourism",
        text: "Today, Pokdarwis BMT actively manages Tanjung Hallat as a top eco-tourism destination. Because strong lake waves can knock down older trees, Pokdarwis and the Eco-Friendly Village Team regularly plant water-resistant saplings like berunai, balik kara, and bunghur with seedling support from the Kutai Kartanegara Environment Office. The goal is to share real fishermen's knowledge with visitors while supporting local families through fresh fish products."
      }
    ],
    quickInfo: {
      lokasi: "Island in the middle of Semayang Lake (13,000 Ha), Sangkuliman Village",
      akses: "By water via long boat or ces ketinting (high-water and dry season)",
      waktuTerbaik: "Dry season (fishing & camping) and high-water season (open lake views)",
      aktivitas: [
        "Learn 5 traditional fishing methods (Reba, Rawai Pakal, Tamba, Rengge, Cast Net)",
        "Camp on the wide green meadow and relax in a hammock under shady trees",
        "Join water-resistant tree planting with Pokdarwis BMT",
        "Taste fresh fish dishes made by Semayang Lake fishermen"
      ]
    }
  },

  // 7. LUAH PALLA
  {
    slug: "luah-palla",
    name: "Luah Palla",
    category: "River Cruise",
    tagline: "A Natural River Channel Connecting Lakes, Channels, and Capes",
    bestTime: "During high-water season and dry season",
    cover: "/images/luah-palla/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "An almost 3 km natural river channel with calm, clear water—the main shaded route for ferries and tour long boats.",
    blocks: [
      {
        type: "fulltext",
        title: "Sangkuliman's Natural Waterway",
        text: "Luah Palla in Sangkuliman Eco-Tourism Village is a natural river channel branching off the Mahakam River. Stretching nearly three kilometers, it connects directly to Semayang Lake, Saguntur Lake, Luah Kijang, Luah Ulaman, Luah Caki, Tanjung Rappeh, and Tanjung Palla. It reflects the close bond between Sangkuliman villagers and their waterways."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/luah-palla/1.webp"],
        title: "Calm, Clear Water Under Shady Trees",
        text: "With calm, clear water and tall green trees lining both banks, Luah Palla is a favorite waterway for fishing boats, crossing ferries, and tour long boats. It is the highlight route of Pokdarwis BMT's 'Cruise the Lakes, Rivers & Channels' tour, loved by both local and international visitors.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/luah-palla/2.webp"],
        title: "Community Teamwork Clearing Weeds & Keeping It Green",
        text: "During high-water season, clumps of floating water weeds (ambul) can sometimes block the channel. Villagers and Pokdarwis members work together to clear the path so boats can pass smoothly. Caring for Luah Palla supports green tourism, freshwater fishing, and small local businesses.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      }
    ],
    quickInfo: {
      lokasi: "Natural branch of the Mahakam River, Sangkuliman Village",
      akses: "Ces ketinting or long boat",
      waktuTerbaik: "Early morning when mist lifts off the water, or late afternoon before sunset",
      aktivitas: [
        "Take the 'Cruise the Lakes, Rivers & Channels' boat tour",
        "Enjoy the cool shade of trees lining the channel",
        "Photograph calm water reflections",
        "Learn about waterway care with Pokdarwis BMT"
      ]
    }
  },

  // 8. LUAH ULAMAN
  {
    slug: "luah-ulaman",
    name: "Luah Ulaman",
    category: "River Cruise & Nature",
    tagline: "A Fishermen's Favorite During Low Water & Swimming Cows",
    bestTime: "Low-water / dry season and high-water season",
    cover: "/images/luah-ulaman/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "A popular fishing spot when lake water recedes. See traditional 'Sangga' raft traps, forest monkeys, and the rare sight of cows swimming across the water.",
    blocks: [
      {
        type: "fulltext",
        title: "Where Lake Waters Meet",
        text: "Luah Ulaman is a special waterway in Sangkuliman Tourism Village. It is a favorite fishing spot when lake water drops during the dry season, as fish flow from Semayang Lake and Saguntur Lake into this channel. Located near Tanjung Rappeh and Tanjung Palla, it is part of a scenic boat loop around the island village."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/luah-ulaman/1.webp"],
        title: "Traditional 'Sangga' Traps & Swimming Cows",
        text: "While cruising Luah Ulaman, visitors can watch locals catch fish using a traditional floating-raft trap called 'Sangga'. You might also see a rare and fun sight: herds of cows swimming across the lake edge to look for fresh grass, while langurs and monkeys play in the trees along the banks.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Nature Learning & Scenic Views",
        text: "Beyond its peaceful water views, Luah Ulaman offers a great chance to learn about the life cycle of freshwater fish and how local villagers live in harmony with the Mahakam river environment."
      }
    ],
    quickInfo: {
      lokasi: "Luah Ulaman waterway, near Tanjung Rappeh & Tanjung Palla, Sangkuliman Village",
      akses: "By water using a long boat or ces ketinting",
      waktuTerbaik: "Dry season (when fish move through the channel) or early morning",
      aktivitas: [
        "Watch how traditional 'Sangga' raft traps work",
        "See the unique sight of cows swimming for grass",
        "Spot langurs and monkeys in the riverside trees",
        "Cruise around the island village by boat"
      ]
    }
  },

  // 9. LUAH KIJANG
  {
    slug: "luah-kijang",
    name: "Luah Kijang",
    category: "River Cruise",
    tagline: "A Quiet Forest Stream Lined with Traditional Reba Fish Traps",
    bestTime: "High-water season and dry season",
    cover: "/images/luah-kijang/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "A cool, peaceful forest stream cutting through thick greenery, lined with rows of traditional wooden Reba fish traps.",
    blocks: [
      {
        type: "fulltext",
        title: "A Cool Stream in the Heart of the Forest",
        text: "Luah Kijang is a small natural stream flowing through the lush forest of Sangkuliman. The waterway feels quiet, shady, and cool, far from city noise. Its name 'Luah Kijang' (Deer Channel) comes from local history, when many barking deer lived in this forest."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/luah-kijang/1.webp"],
        title: "Rows of Wooden Reba Fish Traps Along the Banks",
        text: "Along the banks of Luah Kijang, shady trees stand beside neat fences of wooden branches planted in the water—traditional fish traps called 'Reba'. Seeing these traps up close shows the living wisdom of local fishermen passed down over generations.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      }
    ],
    quickInfo: {
      lokasi: "Luah Kijang forest stream, Sangkuliman Village",
      akses: "Long boat or ces ketinting",
      waktuTerbaik: "Morning to midday when sunlight filters through the forest canopy",
      aktivitas: [
        "Take a quiet, shady forest stream boat ride",
        "See traditional Reba fish traps up close",
        "Photograph tropical forest river scenery",
        "Relax in peaceful nature away from noise"
      ]
    }
  },

  // 10. DANAU SAGUNTUR & LEGENDA CAKKI
  {
    slug: "danau-saguntur",
    name: "Saguntur Lake & The Legend of Cakki",
    category: "Lakes, Legends & Nature",
    tagline: "Protector of the Fishing Village, the 40-Meter Guardian Tree & Cakki's Legend",
    bestTime: "High-water season and dry season",
    cover: "/images/danau-saguntur/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "A wide lake linking 8 river channels and 5 villages. Home to a 40-meter guardian tree in the middle of the water, a natural wave shield, and the legend of Cakki.",
    blocks: [
      {
        type: "fulltext",
        title: "A Wide Lake That Protects the Fishing Village",
        text: "Saguntur Lake is a wide freshwater lake rich in local fish. Its western edge borders Gunung Tallo, while its eastern side meets Semayang Lake and connects straight to the Mahakam River. The lake links eight natural channels and serves as a water shortcut to Kota Bangun for residents of Melintang, Muara Enggelam, Semayang, Tubuhun, and Pela. Fishermen also keep floating fish cages here, safe from big waves and drifting weeds."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/danau-saguntur/1.webp"],
        title: "A Centuries-Old Tree & Natural Wave Breaker",
        text: "Right in the middle of Saguntur Lake stands a giant ancient 'guardian tree' nearly 40 meters tall, with a 4-meter trunk and a leafy canopy as wide as a football field. Together with small lake islands, these huge trees break big waves and stop floating weeds from 13,000-hectare Semayang Lake from hitting local houses along the Mahakam River.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "legend",
        title: "Local Legend: The Origin of Saguntur Lake & Cakki the Warrior",
        badge: "Folklore & Local Legend",
        text: "Long ago, this lake was believed to be the bathing place of beautiful princesses and their guards. When fishermen began setting traps in the lake, the princesses were disturbed. Magical crocodiles guarding the lake secretly opened the traps, leaving the fishermen empty-handed.\n\nOne midnight, a gifted young man named Cakki hid behind tall grass to watch what was happening. He saw a group of people carrying fish toward Gunung Tallo. Cakki blocked their path at the root gate of Gunung Tallo with a carved Dayak spear tipped with a glowing gem. Instantly, the group transformed into giant crocodiles!\n\nA fierce battle broke out amid flashes of light. With great skill, Cakki swung his traditional blade (mandau) and sliced off the male crocodile's tail. The crocodiles fled back into the lake with a booming roar like rolling thunder. The female crocodile chanted 'Geleger-Gelugur-Geligir' and they vanished. Cakki planted the severed tail in the middle of the lake, where it grew into the giant guardian tree standing today. Since then, Cakki named the lake 'Danau Saguntur'—after the thunderous sound (guntur)."
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/danau-saguntur/2.webp"],
        title: "Traditional Ironwood Boats",
        text: "Local traditional boats are handcrafted from strong timber such as ironwood (ulin), bengkitai, and amring. Each boat has a sturdy hull, a wooden deck for storing supplies, a crescent-shaped rudder, a nipah-palm roof, and traditional carvings at the front and back.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Tree Planting by Pokdarwis BMT & Eco-Friendly Village Team",
        text: "Knowing how important the lake is for Mahakam dolphin food and forest wildlife (langurs, monkeys, proboscis monkeys), Pokdarwis BMT and the Eco-Friendly Village Team work regularly with landowners to plant water-resistant trees on the small islands of Saguntur Lake."
      }
    ],
    quickInfo: {
      lokasi: "Saguntur Lake, linking the Mahakam River and Semayang Lake, Sangkuliman Village",
      akses: "By water via long boat or ces ketinting",
      waktuTerbaik: "High-water season (fairy-tale lake cruise) and dry season (traditional fishing)",
      aktivitas: [
        "See the 40-meter Guardian Tree in the middle of the lake",
        "Hear the Legend of Cakki told by local elders",
        "Visit sheltered floating fish farms",
        "Cruise the lake on a carved traditional ironwood boat"
      ]
    }
  },

  // 11. PEMUKIMAN TERPADU 1990
  {
    slug: "pemukiman-1990",
    name: "1990 Planned Settlement",
    category: "History & Village Life",
    tagline: "Neat Village Layout, Clean Water Independence Since 1988 & 220 Relocated Families",
    bestTime: "All year round (morning or late afternoon for a relaxing walk)",
    cover: "/images/pemukiman-1990/coverpemukiman.webp",
    coverPosition: "center 45%",
    coverZoom: 1,
    coverFit: "cover",
    summary: "The story of 220 families moving from Pela Village in 1986, opened on May 30, 1990 by Social Minister Prof. Haryati Soebadio, designed by student Haryono, and a clean-water pioneer since 1988.",
    blocks: [
      {
        type: "fulltext",
        title: "Moving to Flood-Free High Ground",
        text: "Before it was called Sangkuliman Village, this area began as a new home called Pela Baru Village for families moving from Pela Village. Planned by the government in 1986 and started in 1987, the program helped residents move to high ground because their old village often suffered from heavy floods. Led by the late Village Head M. Ainie, 220 families successfully settled here."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/pemukiman-1990/1.webp"],
        title: "Early Construction & Student Haryono's Neat Layout",
        text: "Building began in 1986 after land clearing, paused briefly, and continued in 1987 with an initial Rp 600,000 fund for the first 15 houses, followed by 45 more homes. What makes the village special is its layout, designed by Haryono, a university community-service student (KKN). Thanks to his plan, every house shares the same yard size and faces the road evenly, keeping the village remarkably neat and orderly.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/pemukiman-1990/2.webp"],
        title: "Official 1990 Opening & Becoming Sangkuliman in 2012",
        text: "After years of hard work, the planned village was officially opened on May 30, 1990 by Indonesian Social Minister Prof. Dr. Haryati Soebadio. Known for a time as 'Nusa Indah', it officially became Sangkuliman Village in 2012. To honor the village's roots, Kutai Kartanegara Regent Rita Widyasari named the village's streets and alleys 'Nusa Indah'.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/pemukiman-1990/3.webp"],
        title: "Clean Water Pioneer Since 1988",
        text: "A proud village milestone: in 1988, Sangkuliman was the only village in Kota Bangun District to run its own clean water system serving around 220 families. That spirit of self-reliance continues today with a new clean water facility supported by the East Kalimantan Provincial Government in 2024.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Stepping Forward as an Eco-Tourism Village in 2025",
        text: "Rich in history, culture, and folklore that earned it the nickname 'The Magical of Sangkuliman', the village officially stepped forward as Sangkuliman Eco-Tourism Village in 2025. Visitors can stroll along the paved ironwood bridge roads, admire wooden stilt houses with flower gardens, and enjoy warm, peaceful village life."
      }
    ],
    quickInfo: {
      lokasi: "Jalan Nusa Indah, Planned Settlement Area, Sangkuliman Village",
      akses: "Liang Ulu ferry crossing, followed by the paved ironwood bridge road (motorbike & car)",
      waktuTerbaik: "Morning (06:30–09:00 WITA) or late afternoon",
      aktivitas: [
        "Cycle or stroll along the neat 1990 village streets",
        "Admire uniform wooden stilt houses and flower yards",
        "See the historic village clean water facility",
        "Chat with friendly elders and local fishing families"
      ]
    }
  },

  // 12. BEKANTAN - KERAGAMAN HAYATI
  {
    slug: "bekantan",
    name: "Proboscis Monkey (Bekantan)",
    category: "Wildlife & Conservation",
    tagline: "Borneo's Rare Long-Nosed Monkey Near the Village Gate (RT 001)",
    bestTime: "Early morning and late afternoon",
    cover: "/images/bekantan/cover.webp",
    summary: "A troop of about 22 wild proboscis monkeys living in a 1 km forest strip near the RT 001 village gate—easy to spot right from the public road.",
    coverPosition: "center 25%",
    coverZoom: 1,
    coverFit: "cover",
    blocks: [
      {
        type: "fulltext",
        title: "A Wild Troop Living Right by the Village Edge",
        text: "Sangkuliman Eco-Tourism Village is a natural home for the protected Proboscis Monkey (Bekantan, Nasalis larvatus). Based on monitoring by Pokdarwis BMT and the Eco-Friendly Village Team, around 22 proboscis monkeys live and forage along a forest corridor about 1 kilometer long and 40 meters wide near the village gate (end of RT 001 road)."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/bekantan/cover.webp"],
        title: "Natural Forest Food",
        text: "The monkeys feed on native forest plants at the end of RT 001 road, including thorny wood fruit, parupuk trees with fruit locally called 'caping', and bangalon trees. Keeping these native food trees healthy is the key to helping the proboscis monkey troop thrive in Sangkuliman.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/bekantan/2.webp"],
        title: "Easy to Watch from the Public Village Road",
        text: "One of the best parts of wildlife watching in Sangkuliman is how easy it is. You do not need to trek deep into the jungle—just stand quietly by the public road with your camera or phone. Villagers heading to work in the morning often see the monkeys swinging in the treetops and pause to turn off their motorbikes and proudly snap photos.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "Hopes for Native Tree Planting Support",
        text: "Pokdarwis BMT and the Eco-Friendly Village Team regularly monitor the troop to keep their home undisturbed. The community hopes for native food-tree sapling support from local agencies to help protect this special island with '2 rivers, 2 lakes, and 2 rare animals'."
      }
    ],
    quickInfo: {
      lokasi: "Roadside forest corridor at RT 001, near Sangkuliman Village gate",
      akses: "Public village road (easy to reach by motorbike, bicycle, or on foot)",
      waktuTerbaik: "Morning (06:30–08:00 WITA) and late afternoon (16:00–17:30 WITA)",
      aktivitas: [
        "Watch wild proboscis monkeys from the public roadside",
        "Take photos of Borneo's famous long-nosed monkey",
        "Learn about the monkeys' natural food trees (caping, duri, bangalon)",
        "Support local wildlife protection efforts"
      ]
    }
  },

  // 13. SPORT TOURISM - SEPAK BOLA
  {
    slug: "sport-tourism",
    name: "Sport Tourism — Highland Football Field",
    category: "Sports & Activities",
    tagline: "Play Football on a Flood-Free Island Field & Enjoy Iwak Basumap",
    bestTime: "Late afternoon all year round",
    cover: "/images/sport-tourism/cover.webp",
    coverPosition: "center",
    coverZoom: 1,
    coverFit: "cover",
    summary: "A well-kept highland football field that never floods even during high water—already visited by more than 200 sports travelers.",
    blocks: [
      {
        type: "fulltext",
        title: "Play Football on an Island Between Rivers and Lakes",
        text: "One of Sangkuliman's fun attractions is sport tourism. Visitors come to play friendly football matches while enjoying peaceful village views, the neat 1990 village streets, and Sangkuliman's signature dish, 'Iwak Basumap'. Because the football field sits on high island ground, it never floods even during the highest water season."
      },
      {
        type: "split",
        imagePosition: "left",
        images: ["/images/sport-tourism/1.webp"],
        title: "Visited by More Than 200 Travelers",
        text: "The quality grass and smooth pitch always impress visiting teams. More than 200 visitors from outside the village have come here to play. Many are amazed that a village surrounded by rivers and lakes has such a great, flood-free football field.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "split",
        imagePosition: "right",
        images: ["/images/sport-tourism/1.webp"],
        title: "Visited by More Than 200 Travelers",
        text: "The quality grass and smooth pitch always impress visiting teams. More than 200 visitors from outside the village have come here to play. Many are amazed that a village surrounded by rivers and lakes has such a great, flood-free football field.",
        photoPosition: "center",
        photoZoom: 1,
        photoFit: "cover"
      },
      {
        type: "fulltext",
        title: "How to Reach the Village Football Field",
        text: "Visitors can reach the field by two routes: by water using a long boat or ces ketinting, or by crossing the Liang Ulu ferry and driving a motorbike or car along the paved ironwood bridge road."
      }
    ],
    quickInfo: {
      lokasi: "Highland Football Field, Sangkuliman Village",
      akses: "Liang Ulu ferry crossing then paved bridge road, or by long boat",
      waktuTerbaik: "15:30–18:00 WITA for a relaxed afternoon match",
      aktivitas: [
        "Play a friendly football match with local villagers",
        "Enjoy fresh highland air on an island village",
        "Eat delicious Iwak Basumap after the game",
        "Take a casual walk around the 1990 village"
      ]
    }
  }
];

// ==========================================
// 7. CULINARY & SOUVENIRS DATA
// ==========================================
export const culinaryData = {
  title: "Traditional Food & Souvenirs of Sangkuliman",
  subtitle: "Authentic fishing village flavors and local specialties at Kedai BMT.",
  iconic: {
    name: "Iwak Basumap",
    title: "Saguntur Lake Iwak Basumap",
    category: "Signature Dish",
    description: "Fresh lake fish (such as river snapper, jelawat, carp, or patin from Saguntur Lake) slowly steamed in a covered pot (basumap) with traditional local herbs and spices. Cooking without frying lets the rich, fragrant spices soak deep into the tender fish.",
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
      category: "Traditional Welcome Snack",
      description: "A traditional welcome snack made from sticky rice flour, coconut milk, and pandan leaves, giving it a soft, chewy texture with a small dimple in the center. Served with savory grated coconut and sweet palm sugar syrup.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kikicak.webp"
    },
    {
      name: "Kue Kalalapon",
      category: "Traditional Welcome Snack",
      description: "Bite-sized pandan-green sticky rice balls boiled until soft and rolled in steamed grated coconut. Inside each ball is sweet melted palm sugar that bursts in your mouth—traditionally served to welcome guests.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kalalapon.webp"
    }
  ],
  kueKering: [
    {
      name: "Kue Sampret Mak Jaleha",
      category: "Signature Cookies",
      description: "Traditional flower-shaped cookies baked from flour, butter, sugar, and coconut milk. They are light, crisp, and melt in your mouth with a rich sweet-and-savory flavor.",
      isGeneralDescription: true,
      photo: "/images/kuliner/sampret.webp"
    },
    {
      name: "Kue Baulu",
      category: "Traditional Cake",
      description: "Small golden sponge cakes made from whipped eggs, flour, and sugar baked in special molds. Slightly crisp on the outside and soft inside—perfect with hot tea or coffee.",
      isGeneralDescription: true,
      photo: "/images/kuliner/baulu.webp"
    },
    {
      name: "Kue Ruti Balok",
      category: "Traditional Cake",
      description: "Small rectangular block-shaped cakes made from flour, sugar, eggs, and margarine. Soft yet filling with a cozy sweet taste, great alongside warm coffee or tea.",
      isGeneralDescription: true,
      photo: "/images/kuliner/ruti-balok.webp"
    },
    {
      name: "Kacang Sembunyi",
      category: "Crunchy Snack",
      description: "A crunchy snack of whole peanuts wrapped inside thin pastry sheets and fried with a light caramel sugar glaze—sweet and crispy outside, nutty inside.",
      isGeneralDescription: true,
      photo: "/images/kuliner/kacang-sembunyi.webp"
    },
    {
      name: "Kue Cincin",
      category: "Traditional Cake",
      description: "Ring-shaped traditional treats made from rice flour, palm sugar, coconut milk, and a pinch of salt. Fried to a golden brown for a crisp outside, chewy center, and sweet caramel flavor.",
      isGeneralDescription: false,
      photo: "/images/kuliner/cincin.webp",
      gallery: ["/images/kuliner/cincin.webp", "/images/kuliner/cincin-2.webp"]
    },
    {
      name: "Fish Crackers (Haruan & Belida)",
      category: "Local Fishermen Product",
      description: "Homemade crackers made from fresh snakehead (haruan) and featherback (belida) fish caught in Saguntur Lake, mixed with garlic, white pepper, seasoning, and tapioca flour, then sliced thin and sun-dried. Super crispy and full of real fish flavor when fried.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kerupuk-ikan.webp",
      gallery: [
        "/images/kuliner/kerupuk-haruan.webp",
        "/images/kuliner/kerupuk-belida.webp",
        "/images/kuliner/umkm-kerupuk-kue.webp"
      ]
    }
  ],
  pendingItems: [
    {
      id: "buah-nyiur",
      name: "Buah Nyiur (Coconut & Coconut Jelly Drink)",
      category: "Village Harvest & Icon",
      description: "Coconuts (nyiur) have been an icon of Sangkuliman since 1987–1990, when every family planted 6 coconut trees. Mature coconut meat is used as fishing bait, while young coconuts are served fresh, made into chilled coconut jelly drinks, or used in traditional cakes for guests.",
      isGeneralDescription: false,
      photo: "/images/kuliner/buah-nyiur.webp",
      photos: ["/images/kuliner/buah-nyiur.webp", "/images/kuliner/buah-nyiur-2.webp"]
    },
    {
      id: "madu-kelulut",
      name: "Saguntur Kelulut Honey (Stingless Bee Honey)",
      category: "Natural Forest Harvest",
      description: "Pure natural honey made by stingless bees (kelulut / Trigona) raised in the clean green area around Saguntur Lake, available in 50 ml, 100 ml, 400 ml, and 1-liter bottles. It has a light texture, a refreshing sweet-and-tangy taste, and natural antioxidants.",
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
      category: "1990 Heritage Snack",
      description: "A heritage welcome snack from the 1990 village era made of sticky rice flour, coconut milk, melted palm sugar filling, and steamed grated coconut scented with pandan.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kalalapon.webp",
      photos: ["/images/kuliner/kalalapon.webp"]
    },
    {
      id: "kikicak-1990",
      name: "Kue Kikicak 1990",
      category: "1990 Heritage Snack",
      description: "A traditional welcome cake enjoyed since the 1990 settlement, made from pandan-scented sticky rice dough that stays soft and chewy even when cool, topped with grated coconut and palm sugar syrup.",
      isGeneralDescription: false,
      photo: "/images/kuliner/kikicak.webp",
      photos: ["/images/kuliner/kikicak.webp"]
    }
  ],
  drinks: [
    {
      name: "Kopi BMT (BMT Coffee)",
      category: "Signature Drinks",
      description: "Coffee and non-coffee drinks crafted at Kedai BMT, including classic black coffee, espresso, cappuccino, palm-sugar latte, caramel macchiato, and matcha. Served hot or iced for a relaxing break in the village.",
      isGeneralDescription: true,
      photo: "/images/kuliner/kopi-bmt.webp",
      gallery: ["/images/kuliner/kopi-bmt.webp", "/images/kuliner/kopi-bmt-menu.webp"]
    }
  ],
  souvenirs: [
    {
      name: "BMT T-Shirt (Baju BMT)",
      category: "Official Souvenir",
      description: "Official T-shirt featuring the Pokdarwis BMT Sangkuliman logo as a keepsake from your eco-tourism visit.",
      photo: "/images/kedai-bmt/baju-bmt.webp"
    },
    {
      name: "Sahung (Fisherman Hat)",
      category: "Traditional Craft",
      description: "Traditional woven sun hat worn by local fishermen for protection from the sun and rain.",
      photo: "/images/kedai-bmt/sahung.webp"
    },
    {
      name: "Traditional Fishing Tool Crafts",
      category: "Local Handicraft",
      description: "Miniatures and handmade crafts of eco-friendly fishing tools inspired by Mahakam fishermen.",
      photo: "/images/kedai-bmt/alat-nelayan.webp"
    }
  ],
  kedaiBmt: {
    name: "Kedai BMT",
    location: "At the edge of Sangkuliman Village",
    motto: "Your trip to Sangkuliman is not complete without stopping by Kedai BMT.",
    description: "Located at the edge of Sangkuliman Village, Kedai BMT is the main hub for homemade village snacks, Iwak Basumap meals, local souvenirs, and homestay information for visitors.",
    facilities: ["Homemade Snack Center", "Local Food & BMT Coffee", "Souvenir & Craft Shop", "Local Homestay Info Desk"]
  },
  homestayInfo: {
    title: "Stay at Local Homestays & Visit Kedai BMT",
    description: "Experience warm fishing-village hospitality at 13 local homestays (22 rooms ready for guests, with 2 toilets in every house). Staying overnight gives you a special chance to spot Mahakam dolphins right from the porch at sunrise or sunset.",
    note: "To check room availability, please ask Pokdarwis BMT directly on WhatsApp.",
    contactWaText: "Hello Sangkuliman Tourism Village, I would like to ask about available local homestays."
  }
};

// ==========================================
// 7B. OFFICIAL TRANSPORTATION DATA
// ==========================================
export const transportation = {
  title: "Getting to & Around Sangkuliman",
  subtitle: "Official guide to the Liang Ulu ferry crossing, wooden lake boats (gubang), and long boat tour packages.",
  cover: "/images/transportasi/cover.webp",
  notes: "Prices may change. Please confirm the latest rates via WhatsApp.",
  accessRoutes: [
    {
      id: "jalur-feri-darat",
      title: "Liang Ulu Ferry Crossing & Land Route",
      badge: "Motorbike & Car Access",
      description: "Visitors arrive at the Liang Ulu Village crossing and take a ferry to Sangkuliman Tourism Village, then ride along a smooth paved ironwood bridge road suitable for motorbikes, bicycles, and cars.",
      image: "/images/transportasi/feri-penyeberangan.webp",
      imageAlt: "Ferry boat crossing from Liang Ulu Village to Sangkuliman carrying local and visitor vehicles"
    },
    {
      id: "jalur-air",
      title: "Water Route (Long Boat & Wooden Boat / Gubang)",
      badge: "River & Lake Cruise",
      description: "Cruise along the Mahakam River, river channels, Semayang Lake, and Saguntur Lake using covered tour long boats or traditional wooden boats (gubang) owned by local fishermen.",
      image: "/images/transportasi/long-boat.webp",
      imageAlt: "Covered tour long boat cruising the Mahakam River and lakes in Sangkuliman Tourism Village"
    }
  ],
  ferry: {
    title: "Liang Ulu Crossing Ferry",
    route: "Liang Ulu Village – Sangkuliman Tourism Village (Round-Trip)",
    description: "Ferry crossing service for visitors bringing private vehicles from Liang Ulu Village to Sangkuliman Tourism Village.",
    images: [
      "/images/transportasi/feri-penyeberangan.webp",
      "/images/transportasi/kapal-feri.webp"
    ],
    tariffs: [
      {
        vehicle: "Car (4-Wheel Vehicle)",
        tripType: "Round-Trip",
        price: "Rp 60.000",
        unit: "per car"
      },
      {
        vehicle: "Motorbike (2-Wheel Vehicle)",
        tripType: "Round-Trip",
        price: "Rp 10.000",
        unit: "per motorbike"
      }
    ]
  },
  boats: {
    title: "Wooden Boat / Gubang for Lake Tours",
    subtitle: "Traditional 80 cm-wide local wooden boats taking visitors to scenic spots around the lakes.",
    width: "80 cm",
    tariffFromLiangUlu: "Rp 35.000 / person",
    tariffFromSangkuliman: "Rp 25.000 / person",
    images: [
      "/images/transportasi/perahu-gubang.webp",
      "/images/transportasi/perahu-wisata.webp"
    ],
    sizes: [
      {
        id: "gubang-6m",
        name: "6-Meter Wooden Boat / Gubang",
        length: "6 meters",
        width: "80 cm",
        capacity: "4 people",
        tariffLiangUlu: "Rp 35.000 per person",
        tariffSangkuliman: "Rp 25.000 per person",
        routeNote: "From Liang Ulu Village to the lake: Rp 35.000/person; from Sangkuliman Village to the lake: Rp 25.000/person."
      },
      {
        id: "gubang-7m",
        name: "7-Meter Wooden Boat / Gubang",
        length: "7 meters",
        width: "80 cm",
        capacity: "6 people",
        tariffLiangUlu: "Rp 35.000 per person",
        tariffSangkuliman: "Rp 25.000 per person",
        routeNote: "From Liang Ulu Village to the lake: Rp 35.000/person; from Sangkuliman Village to the lake: Rp 25.000/person."
      },
      {
        id: "gubang-8m",
        name: "8-Meter Wooden Boat / Gubang",
        length: "8 meters",
        width: "80 cm",
        capacity: "8 people",
        tariffLiangUlu: "Rp 35.000 per person",
        tariffSangkuliman: "Rp 25.000 per person",
        routeNote: "From Liang Ulu Village to the lake: Rp 35.000/person; from Sangkuliman Village to the lake: Rp 25.000/person."
      }
    ]
  },
  charterTrips: {
    title: "Lake & River Cruise Packages (Long Boat)",
    priceLabel: "Package rate (see infographic)",
    boatCapacities: ["Fits 16 people", "Fits 12 people"],
    capacityNote: "The official infographic lists two long boat sizes: 16-passenger and 12-passenger boats. Please confirm boat capacity and package details via WhatsApp.",
    infographicImage: "/images/transportasi/infografis-susur.webp",
    infographicAlt: "Official Lake and River Cruise Rates Infographic by Pokdarwis BMT Sangkuliman",
    images: [
      "/images/transportasi/long-boat.webp",
      "/images/transportasi/long-boat-penumpang.webp"
    ],
    routes: [
      { no: 1, from: "Kota Bangun Ulu Village", to: "Sangkuliman Village", route: "Kota Bangun Ulu Village – Sangkuliman Village", price: "Rp 700.000" },
      { no: 2, from: "Liang Ulu Village", to: "Sangkuliman Village", route: "Liang Ulu Village – Sangkuliman Village", price: "Rp 600.000" },
      { no: 3, from: "Sangkuliman Village", to: "Semayang Village", route: "Sangkuliman Village – Semayang Village", price: "Rp 1.200.000" },
      { no: 4, from: "Sangkuliman Village", to: "Melintang Village", route: "Sangkuliman Village – Melintang Village", price: "Rp 1.200.000" },
      { no: 5, from: "Sangkuliman Village", to: "Muara Enggelam Village", route: "Sangkuliman Village – Muara Enggelam Village", price: "Rp 1.900.000" },
      { no: 6, from: "Sangkuliman Village", to: "Muara Muntai Village", route: "Sangkuliman Village – Muara Muntai Village", price: "Rp 1.800.000" },
      { no: 7, from: "Sangkuliman Village", to: "Muara Wis", route: "Sangkuliman Village – Muara Wis", price: "Rp 1.500.000" },
      { no: 8, from: "Sangkuliman Village", to: "Jantur Village", route: "Sangkuliman Village – Jantur Village", price: "Rp 2.500.000" },
      { no: 9, from: "Sangkuliman Village", to: "Tanjung Isuy Village", route: "Sangkuliman Village – Tanjung Isuy Village", price: "Rp 3.000.000" }
    ]
  },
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
  tips: [
    {
      title: "Best Time to Visit",
      text: "The best times for lake and river tours are during the high-water season (when the lake stretches like an open sea) and the dry season (wide green meadows), especially in the morning (06:00–08:30 WITA) and late afternoon before sunset (16:30–18:00 WITA)."
    },
    {
      title: "Boat Noise Rules Near Mahakam Dolphins",
      text: "When passing areas where Mahakam dolphins appear, slow down or turn off the boat engine and do not shout. Loud engine noise can scare the dolphins and make them leave their feeding spots."
    }
  ]
};

// ==========================================
// 7C. OFFICIAL LOCAL HOMESTAYS DATA
// ==========================================
export const homestays = {
  summary: {
    title: "Local Village Homestays in Sangkuliman",
    description: "Our homestays are welcoming local family homes ready for guests. There are 13 homestays with 22 rooms in total, and every house has 2 toilets.",
    totalHomestays: 13,
    totalRooms: 22,
    toiletsPerHouse: 2,
    generalFacilities: [
      "Air conditioning (AC) or electric fan",
      "Mattress, pillows, and blankets",
      "2 toilets in every house",
      "Spacious living room / floor-mat sleeping area (pillows, mat, fan)",
      "Optional home-cooked meals and breakfast"
    ]
  },
  priceNote: "Prices may change. Please confirm the latest rates via WhatsApp.",
  pricing: [
    {
      id: "kamar",
      title: "Private Room per Night",
      price: "Rp 100.000 – Rp 200.000",
      unit: "per room / night",
      capacity: "One room for 2 guests or one family",
      facilities: "AC or fan, blanket, pillows, and mattress"
    },
    {
      id: "lesehan",
      title: "Living Room / Shared Floor Space",
      price: "Rp 50.000",
      unit: "per person / night",
      capacity: "Living room / floor-mat area outside bedrooms",
      facilities: "Pillows, sleeping mat (hambal), and fan"
    },
    {
      id: "makan-minum",
      title: "Meals & Drinks",
      price: "Rp 35.000",
      unit: "per person",
      capacity: "Local home-cooked meal & drink",
      facilities: "Fresh fishing-village home cooking"
    },
    {
      id: "sarapan",
      title: "Breakfast (Food & Drink)",
      price: "Rp 20.000",
      unit: "per person",
      capacity: "Morning breakfast set",
      facilities: "Breakfast meal and morning drink"
    }
  ],
  interiorPhotos: [
    {
      src: "/images/homestay/interior-ruang-tamu-1.webp",
      caption: "Cozy local living room ready to welcome guests"
    },
    {
      src: "/images/homestay/interior-ruang-tamu-2.webp",
      caption: "Main hallway and bedroom access inside a local homestay"
    },
    {
      src: "/images/homestay/interior-ruang-makan.webp",
      caption: "Family dining area inside a local homestay"
    },
    {
      src: "/images/homestay/interior-dapur-toilet.webp",
      caption: "Clean kitchen area and 2 toilets inside the homestay"
    }
  ],
  list: [
    {
      id: 1,
      slug: "homestay-buah-belimbing-tunjuk",
      name: "Homestay Buah Belimbing Tunjuk (BMT)",
      fruitName: "Bilimbi (Belimbing Tunjuk)",
      size: "5 x 12 m",
      width: 5,
      length: 12,
      floors: 2,
      floorsLabel: "Two Floors",
      rooms: 1,
      toilets: 2,
      photos: ["/images/homestay/belimbing-tunjuk-1.webp"],
      description: null
    },
    {
      id: 2,
      slug: "homestay-buah-cermai",
      name: "Homestay Buah Cermai",
      fruitName: "Malay Gooseberry (Cermai)",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/cermai-1.webp"],
      description: null
    },
    {
      id: 3,
      slug: "homestay-buah-mangga-golek",
      name: "Homestay Buah Mangga Golek",
      fruitName: "Golek Mango (Mangga Golek)",
      size: "6 x 16 m",
      width: 6,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/mangga-golek-1.webp"],
      description: null
    },
    {
      id: 4,
      slug: "homestay-buah-kelengkeng",
      name: "Homestay Buah Kelengkeng",
      fruitName: "Longan (Kelengkeng)",
      size: "8 x 16 m",
      width: 8,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/kelengkeng-1.webp"],
      description: null
    },
    {
      id: 5,
      slug: "homestay-buah-belimbing",
      name: "Homestay Buah Belimbing",
      fruitName: "Starfruit (Belimbing)",
      size: "10 x 12 m",
      width: 10,
      length: 12,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/belimbing-1.webp"],
      description: null
    },
    {
      id: 6,
      slug: "homestay-buah-langsat",
      name: "Homestay Buah Langsat",
      fruitName: "Langsat Fruit",
      size: "10 x 16 m",
      width: 10,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/langsat-1.webp"],
      description: null
    },
    {
      id: 7,
      slug: "homestay-buah-mangga",
      name: "Homestay Buah Mangga",
      fruitName: "Mango (Mangga)",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: [
        "/images/homestay/mangga-1.webp",
        "/images/homestay/mangga-2.webp"
      ],
      description: null
    },
    {
      id: 8,
      slug: "homestay-buah-kuini",
      name: "Homestay Buah Kuini",
      fruitName: "Kuini Mango",
      size: "8 x 20 m",
      width: 8,
      length: 20,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 1,
      toilets: 2,
      photos: [
        "/images/homestay/kuini-1.webp",
        "/images/homestay/kuini-2.webp"
      ],
      description: null
    },
    {
      id: 9,
      slug: "homestay-buah-kelapa",
      name: "Homestay Buah Kelapa",
      fruitName: "Coconut (Kelapa)",
      size: "7 x 20 m",
      width: 7,
      length: 20,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 1,
      toilets: 2,
      photos: ["/images/homestay/kelapa-1.webp"],
      description: null
    },
    {
      id: 10,
      slug: "homestay-buah-koyakan",
      name: "Homestay Buah Koyakan",
      fruitName: "Koyakan Fruit",
      size: "8 x 16 m",
      width: 8,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/koyakan-1.webp"],
      description: null
    },
    {
      id: 11,
      slug: "homestay-buah-rambutan",
      name: "Homestay Buah Rambutan",
      fruitName: "Rambutan",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: [
        "/images/homestay/rambutan-1.webp",
        "/images/homestay/rambutan-2.webp"
      ],
      description: null
    },
    {
      id: 12,
      slug: "homestay-buah-naga",
      name: "Homestay Buah Naga",
      fruitName: "Dragon Fruit (Buah Naga)",
      size: "7 x 16 m",
      width: 7,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 2,
      toilets: 2,
      photos: ["/images/homestay/naga-1.webp"],
      description: null
    },
    {
      id: 13,
      slug: "homestay-buah-sauwo",
      name: "Homestay Buah Sauwo",
      fruitName: "Sapodilla (Sauwo)",
      size: "8 x 16 m",
      width: 8,
      length: 16,
      floors: 1,
      floorsLabel: "One Floor",
      rooms: 1,
      toilets: 2,
      photos: ["/images/homestay/sauwo-1.webp"],
      description: null
    }
  ]
};

// ==========================================
// 8. LOCAL EXPERIENCES
// ==========================================
export const localExperiences = [
  {
    id: 1,
    title: "Spot Mahakam Dolphins in the Wild",
    category: "Rare Wildlife",
    slug: "pesut-mahakam",
    image: "/images/pesut-mahakam/cover.webp",
    description: "Watch rare freshwater dolphins surface and spray water right from the riverbank or a local porch.",
  },
  {
    id: 2,
    title: "Cruise the Lakes, Rivers & Channels by Long Boat",
    category: "Water Adventure",
    slug: "luah-palla",
    image: "/images/luah-palla/cover.webp",
    description: "Sail around the island village through calm, clear Luah Palla, Saguntur Lake, and Semayang Lake.",
  },
  {
    id: 3,
    title: "Learn Traditional Fishing Tools",
    category: "Local Wisdom",
    slug: "tanjung-hallat",
    image: "/images/tanjung-hallat/cover.webp",
    description: "Discover eco-friendly fishing methods: Rawai Pakal, Reba, Tamba Udang, Melantung Rengge, and cast nets.",
  },
  {
    id: 4,
    title: "Watch the Guardian Princess Jepen Dance",
    category: "Culture & Art",
    slug: "tari-jepen",
    image: "/images/tari-jepen/cover.webp",
    description: "Enjoy the story of Putri Kuning and Gunung Tallo accompanied by live gambus music from Sanggar Seni Saguntur.",
  },
  {
    id: 5,
    title: "Sunset Views at Tanjung Rappeh & Tanjung Palla",
    category: "Sunset Views",
    slug: "tanjung-rappeh",
    image: "/images/tanjung-rappeh/cover.webp",
    description: "Watch golden sunsets over western Semayang Lake and see unique local cattle herding.",
  },
  {
    id: 6,
    title: "Play Football & Taste Iwak Basumap",
    category: "Sports & Food",
    slug: "sport-tourism",
    image: "/images/sport-tourism/cover.webp",
    description: "Play on our flood-free highland football field visited by over 200 travelers, then enjoy steamed spiced lake fish.",
  },
];

// ==========================================
// 9. CENTRAL LINK HUB
// ==========================================
export const linkHubItems = [
  {
    id: "wa-info",
    title: "Ask & Plan Your Visit via WhatsApp",
    subtitle: "Ask directly about your trip, local homestays, boat rides, and village info with Pokdarwis BMT",
    icon: "MessageSquareText",
    badge: "Fast Reply",
    highlight: true,
    actionType: "inquiry",
    context: "Visit Plan to Sangkuliman Tourism Village",
    url: getWhatsAppUrl(),
  },
  {
    id: "gmaps-route",
    title: "Directions & Google Maps",
    subtitle: "Map pin for Sangkuliman Village, Kota Bangun District, Kutai Kartanegara",
    icon: "MapPin",
    badge: "Navigation",
    highlight: false,
    actionType: "link",
    url: siteConfig.location.mapsUrl,
  },
  {
    id: "instagram",
    title: "Official Instagram @pokdarwisbmt",
    subtitle: "Daily village nature photos, tree-planting updates, and Pokdarwis activities",
    icon: "Instagram",
    badge: "Photos & Stories",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.instagram,
  },
  {
    id: "tiktok",
    title: "Tourism Village TikTok",
    subtitle: "Short videos of Mahakam dolphins, proboscis monkeys, and lake scenery",
    icon: "Video",
    badge: "Short Videos",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.tiktok,
  },
  {
    id: "youtube",
    title: "Sangkuliman Village YouTube Channel",
    subtitle: "Short documentaries on nature, Saguntur Jepen Dance, and the 1990 village history",
    icon: "Youtube",
    badge: "Documentary",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.youtube,
  },
  {
    id: "facebook",
    title: "Tourism Village Facebook Page",
    subtitle: "Eco-community news and village tourism updates",
    icon: "Facebook",
    badge: "Community",
    highlight: false,
    actionType: "link",
    url: siteConfig.socials.facebook,
  },
  {
    id: "download-pdf",
    title: "Download E-Brochure & Travel Guide (PDF)",
    subtitle: "Quick guide to destinations, responsible tourism rules, and how to reach the village",
    icon: "FileDown",
    badge: "Pocket Guide",
    highlight: true,
    actionType: "download",
    url: "#unduh-brosur",
  },
];

// ==========================================
// 10. OFFICIAL VILLAGE PARTNERS
// ==========================================
export const partnersList = [
  { name: "Pokdarwis BMT", role: "Village Tourism Group", code: "POKDARWIS" },
  { name: "Eco-Friendly Village Team", role: "Nature Protection Team", code: "ECO-TEAM" },
  { name: "Sanggar Seni Saguntur", role: "Traditional Jepen Dance", code: "SANGGAR" },
  { name: "Sangkuliman Village Gov.", role: "Local Village Government", code: "PEMDES" },
  { name: "Kukar Environment Office", role: "Saplings & Conservation", code: "DLH KUKAR" },
  { name: "East Kalimantan DLHK", role: "Environmental Support", code: "DLHK KALTIM" },
  { name: "Kedai BMT Sangkuliman", role: "Food & Homestay Hub", code: "KEDAI BMT" },
];

// ==========================================
// 11. CHATBOT FAQ & KNOWLEDGE BASE
// ==========================================
export const chatbotKnowledge = [
  {
    keywords: ["pesut", "dolphin", "mammal", "wildlife", "see dolphin"],
    answer: "The Mahakam Dolphin (Pesut Mahakam) is a rare, protected freshwater dolphin often seen in the Mahakam River around Sangkuliman Village. You can spot them from the riverbank, floating rafts, or house porches in the morning, afternoon, or evening. Please do not chase them or make loud boat noise."
  },
  {
    keywords: ["bekantan", "monkey", "proboscis", "long nose", "rt 01"],
    answer: "A troop of about 22 wild Proboscis Monkeys (Bekantan) lives along a 1 km forest strip near the village gate (end of RT 001 road). You can watch them right from the public village road in the morning or late afternoon as they eat forest fruits."
  },
  {
    keywords: ["homestay", "stay", "room", "sleep", "toilet", "breakfast", "accommodation", "hotel"],
    answer: "We have 13 local family homestays with 22 rooms in total, and every house has 2 toilets. Official rates: (1) Room: Rp 100.000–Rp 200.000/night (fits 2 guests or a family, with AC/fan, mattress, pillows, blanket); (2) Living room floor space: Rp 50.000/person/night; (3) Meals & drinks: Rp 35.000/person; (4) Breakfast: Rp 20.000/person. Note: Prices may change. Please check availability with Pokdarwis BMT on WhatsApp."
  },
  {
    keywords: ["transport", "boat", "gubang", "ferry", "long boat", "ship", "cruise", "get there"],
    answer: "Official transport rates: (1) Liang Ulu – Sangkuliman Ferry (round-trip): Car Rp 60.000, Motorbike Rp 10.000; (2) Wooden boat/gubang lake tour (6m/4 people, 7m/6 people, 8m/8 people): Rp 35.000/person from Liang Ulu or Rp 25.000/person from Sangkuliman; (3) Long Boat Cruise Packages: Liang Ulu–Sangkuliman Rp 600.000, Kota Bangun Ulu–Sangkuliman Rp 700.000, Semayang/Melintang Rp 1.200.000, Muara Wis Rp 1.500.000, Muara Muntai Rp 1.800.000, Muara Enggelam Rp 1.900.000, Jantur Rp 2.500.000, Tanjung Isuy Rp 3.000.000. Prices may change; please confirm on WhatsApp."
  },
  {
    keywords: ["price", "cost", "rate", "fee", "how much", "pay"],
    answer: "Official Sangkuliman rates: Homestay room Rp 100.000–200.000/night, floor space Rp 50.000/person, meals Rp 35.000/person, breakfast Rp 20.000/person; Round-trip ferry Rp 60.000/car & Rp 10.000/motorbike; Lake wooden boat Rp 25.000/person (from Sangkuliman) or Rp 35.000/person (from Liang Ulu); Long Boat Cruise Packages Rp 600.000–Rp 3.000.000. Prices may change—please confirm via WhatsApp."
  },
  {
    keywords: ["location", "address", "where", "map", "route", "access", "directions"],
    answer: "Sangkuliman Tourism Village is in Kota Bangun District, Kutai Kartanegara Regency, East Kalimantan. You can get here by: (1) Water: long boat or wooden boat (gubang); or (2) Land & Ferry: take the Liang Ulu crossing ferry (motorbike Rp 10.000 round-trip, car Rp 60.000 round-trip) and continue along the paved village bridge road."
  },
  {
    keywords: ["time", "when", "season", "best", "visit", "dry", "high water"],
    answer: "The best times to visit Sangkuliman are during the high-water season (when the lake looks like an open sea with trees standing in water) and the dry season (when the lakebed becomes a wide green meadow great for camping and fishing tours)."
  },
  {
    keywords: ["history", "story", "pela", "nusa indah", "1990", "origin"],
    answer: "Sangkuliman began when 220 families moved from Pela Village to flood-free high ground starting in 1986. It was officially opened on May 30, 1990 by Social Minister Prof. Haryati Soebadio, with its neat street layout designed by university student Haryono. It officially became Sangkuliman Village in 2012 and has run its own clean water system since 1988."
  },
  {
    keywords: ["food", "eat", "culinary", "iwak basumap", "kikicak", "kalalapon", "cake", "honey", "coconut", "cracker", "snack"],
    answer: "Our signature dish is Saguntur Lake Iwak Basumap (steamed spiced freshwater fish). We also offer traditional welcome snacks (Kikicak & Kalalapon), local cookies & fish crackers (Sampret, Cincin, Baulu, Ruti Balok, Kacang Sembunyi, Haruan & Belida Fish Crackers), young coconut drinks, Saguntur Kelulut Honey, and BMT Coffee at Kedai BMT."
  },
  {
    keywords: ["kedai bmt", "shop", "coffee", "souvenir", "shirt", "sahung", "hat"],
    answer: "Kedai BMT sits at the edge of Sangkuliman Village. It sells homemade village snacks, BMT Coffee, BMT T-shirts, woven Sahung hats, miniature fishing tools, and serves as the local homestay info desk."
  },
  {
    keywords: ["cape", "tanjung", "hallat", "rappeh", "palla", "sunset", "camp"],
    answer: "Sangkuliman has 3 scenic capes: (1) Tanjung Rappeh: golden western sunsets and dry-season camping; (2) Tanjung Palla: tall wave-blocking trees and local cattle herding; (3) Tanjung Hallat (Hallat Island): the only island in 13,000-hectare Semayang Lake, a fishermen's shelter, traditional fishing hub, and camping spot."
  },
  {
    keywords: ["cakki", "legend", "saguntur", "myth", "princess"],
    answer: "According to local folklore, Saguntur Lake was once a bathing spot for princesses guarded by magical crocodiles. A young warrior named Cakki cut off a crocodile's tail and planted it in the lake, where it grew into today's 40-meter Guardian Tree. The booming thunder sound gave the lake its name, Danau Saguntur."
  }
];

export const getChatbotFallback = (query = "") => {
  return `Thank you for your question! For more details about "${query}", please message our Pokdarwis BMT team directly on WhatsApp at ${siteConfig.whatsappDisplay}.`;
};
