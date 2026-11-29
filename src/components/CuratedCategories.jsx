import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Compass,
  Sparkles,
  Waves,
  Trees,
  BookOpen,
  Clock,
  Home,
  Ship,
  BedDouble,
  Ruler,
  Bath,
  ArrowRight,
  Info,
  Leaf
} from 'lucide-react';
import { destinations, homestays, transportation } from '../data/villageData';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';

const filterTabs = [
  { id: 'all', name: 'Semua Destinasi', icon: Sparkles },
  { id: 'satwa', name: 'Satwa Langka', icon: Trees },
  { id: 'spot-alam', name: 'Spot Alam & Sunset', icon: Waves },
  { id: 'nelayan', name: 'Edukasi Nelayan', icon: Compass },
  { id: 'susur-sungai', name: 'Susur Sungai & Luah', icon: Waves },
  { id: 'budaya-sejarah', name: 'Budaya & Sejarah', icon: BookOpen },
  { id: 'homestay', name: 'Homestay', icon: Home },
  { id: 'transportasi', name: 'Transportasi', icon: Ship },
];

export default function CuratedCategories() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredDestinations = destinations.filter((dest) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'satwa') {
      return dest.category.toLowerCase().includes('satwa');
    }
    if (activeTab === 'spot-alam') {
      return (
        dest.category.toLowerCase().includes('spot alam') ||
        dest.category.toLowerCase().includes('sunset') ||
        dest.category.toLowerCase().includes('danau')
      );
    }
    if (activeTab === 'nelayan') {
      return dest.category.toLowerCase().includes('nelayan') || dest.slug === 'tanjung-hallat';
    }
    if (activeTab === 'susur-sungai') {
      return dest.category.toLowerCase().includes('susur sungai') || dest.slug.startsWith('luah');
    }
    if (activeTab === 'budaya-sejarah') {
      return dest.category.toLowerCase().includes('budaya') || dest.category.toLowerCase().includes('sejarah');
    }
    return false;
  });

  // 3 Homestay pratinjau untuk Beranda
  const previewHomestays = homestays.list.slice(0, 3);

  return (
    <section id="kategori" className="py-16 sm:py-24 bg-white relative space-y-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-gold-600 block mb-2">
              DIREKTORI RESMI DESA
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950">
              Pilihan Destinasi <span className="italic font-light text-forest-800">& Layanan Desa</span>
            </h2>
            <p className="text-stone-600 text-sm sm:text-base font-light mt-2 max-w-2xl leading-relaxed">
              Dari keajaiban lumba-lumba air tawar Pesut Mahakam, keheningan 4 luah alami, pesona matahari terbenam Danau Semayang, hingga 13 homestay warga dan transportasi perahu.
            </p>
          </div>

          <Link
            to="/kuliner"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-gold-600 transition-colors shrink-0 group self-start md:self-end"
          >
            <span>Jelajahi Kuliner Khas</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Filter Pills with Horizontal Scroll on Mobile */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 hide-scrollbar">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'bg-forest-900 text-white shadow-md'
                    : 'bg-cream-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-gold-400' : 'text-stone-500'}`} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab View 1: Homestay Filter Active */}
        {activeTab === 'homestay' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {homestays.list.slice(0, 6).map((item) => (
                <Link
                  key={item.slug}
                  to={`/homestay/${item.slug}`}
                  className="group bg-cream-100 rounded-3xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-card-hover transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5"
                >
                  <div>
                    <div className="relative h-56 w-full overflow-hidden">
                      <ImageWithFallback
                        src={item.photos && item.photos[0]}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-forest-900/85 backdrop-blur-md text-gold-300 text-[11px] font-semibold">
                          Homestay Warga
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white/90 text-forest-950 text-[11px] font-bold">
                          {item.rooms} Kamar
                        </span>
                      </div>
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="font-serif text-xl font-bold text-forest-950 group-hover:text-forest-700">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600">
                        Ukuran rumah {item.size} ({item.floorsLabel.toLowerCase()}) • {item.rooms} Kamar • {item.toilets} Toilet
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-stone-200/60">
                    <span className="text-xs font-semibold text-forest-900">
                      Kamar: Rp 100.000 – Rp 200.000/malam
                    </span>
                    <div className="w-9 h-9 rounded-full bg-white group-hover:bg-forest-900 group-hover:text-white text-forest-900 border border-stone-300 flex items-center justify-center transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <p className="text-xs text-stone-500 italic flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-gold-600" />
                <span>{homestays.priceNote}</span>
              </p>
              <Link
                to="/homestay"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs sm:text-sm font-semibold transition-all shadow-md"
              >
                <span>Lihat Semua 13 Homestay Warga</span>
                <ArrowRight className="w-4 h-4 text-gold-300" />
              </Link>
            </div>
          </div>
        )}

        {/* Tab View 2: Transportasi Filter Active */}
        {activeTab === 'transportasi' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <Link
                to="/transportasi"
                className="group bg-cream-100 rounded-3xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-card-hover transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback
                      src="/images/transportasi/feri-penyeberangan.webp"
                      alt="Kapal Feri Penyeberangan Liang Ulu"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-forest-900/85 text-gold-300 text-[11px] font-semibold">
                        Penyeberangan Kendaraan
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-serif text-xl font-bold text-forest-950">
                      Kapal Feri Penyeberangan Liang Ulu
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600">
                      Penyeberangan pulang-pergi (PP) dari Desa Liang Ulu ke Desa Wisata Sangkuliman: Roda dua Rp 10.000/motor, Roda empat Rp 60.000/mobil.
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-stone-200/60">
                  <span className="text-xs font-semibold text-forest-900">Lihat Detail Transportasi</span>
                  <ArrowUpRight className="w-4 h-4 text-forest-900" />
                </div>
              </Link>

              <Link
                to="/transportasi"
                className="group bg-cream-100 rounded-3xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-card-hover transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback
                      src="/images/transportasi/perahu-gubang.webp"
                      alt="Perahu Gubang Susur Danau"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-forest-900/85 text-gold-300 text-[11px] font-semibold">
                        3 Ukuran (6m, 7m, 8m)
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-serif text-xl font-bold text-forest-950">
                      Perahu / Gubang Susur Danau
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600">
                      Lebar 80 cm (muatan 4, 6, atau 8 orang). Dari Liang Ulu ke danau Rp 35.000/orang; dari Sangkuliman ke danau Rp 25.000/orang.
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-stone-200/60">
                  <span className="text-xs font-semibold text-forest-900">Lihat Detail Perahu</span>
                  <ArrowUpRight className="w-4 h-4 text-forest-900" />
                </div>
              </Link>

              <Link
                to="/transportasi"
                className="group bg-cream-100 rounded-3xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-card-hover transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback
                      src="/images/transportasi/long-boat.webp"
                      alt="Paket Susuri Danau dan Sungai Long Boat"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-forest-900/85 text-gold-300 text-[11px] font-semibold">
                        9 Rute Perjalanan
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-serif text-xl font-bold text-forest-950">
                      Paket Susuri Danau dan Sungai
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600">
                      Perjalanan long boat (muatan 12 / 16 orang) ke 9 rute tujuan mulai dari Rp 600.000 hingga Rp 3.000.000 beserta infografis resmi.
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-stone-200/60">
                  <span className="text-xs font-semibold text-forest-900">Lihat Tabel & Infografis</span>
                  <ArrowUpRight className="w-4 h-4 text-forest-900" />
                </div>
              </Link>
            </div>
            <p className="text-xs text-stone-500 italic flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-gold-600" />
              <span>{transportation.notes}</span>
            </p>
          </div>
        )}

        {/* Tab View 3: Destination Cards Grid (Link to /destinasi/:slug) - NO PRICES */}
        {activeTab !== 'homestay' && activeTab !== 'transportasi' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredDestinations.map((item) => (
              <Link
                key={item.slug}
                to={`/destinasi/${item.slug}`}
                className="group bg-cream-100 rounded-3xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-card-hover transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <div className="relative h-60 w-full overflow-hidden">
                    <ImageWithFallback
                      src={item.cover}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      containerClassName="w-full h-full"
                      objectPosition={item.coverPosition}
                      scale={item.coverZoom}
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 rounded-full bg-forest-900/85 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-forest-950 group-hover:text-forest-700 transition-colors leading-snug">
                      {item.name}
                    </h3>
                    
                    <p className="text-stone-600 text-xs sm:text-sm font-light mt-2 line-clamp-2 leading-relaxed">
                      {item.summary || item.tagline}
                    </p>

                    {item.bestTime && (
                      <div className="flex items-center gap-1.5 text-[11px] text-stone-500 font-light mt-3">
                        <Clock className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                        <span className="truncate">{item.bestTime}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Card Action Bar (Without Price) */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-stone-200/60">
                  <span className="text-xs font-semibold text-forest-900 group-hover:text-gold-600 transition-colors">
                    Lihat Detail Destinasi
                  </span>
                  
                  <div className="w-10 h-10 rounded-full bg-white group-hover:bg-forest-900 group-hover:text-white text-forest-900 border border-stone-300 group-hover:border-forest-900 flex items-center justify-center transition-all duration-300 shadow-sm">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Seksi Pratinjau 3 Homestay & Kartu Transportasi di Beranda */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-stone-200/80 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-gold-600 block">
              AKOMODASI & AKSES PERJALANAN
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-forest-950">
              Menginap di Homestay Warga{' '}
              <span className="italic font-light text-forest-800">& Transportasi Desa</span>
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {homestays.summary.description} Kamar Rp 100.000–Rp 200.000/malam, lesehan Rp 50.000/orang.
            </p>
          </div>

          <Link
            to="/homestay"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs sm:text-sm font-semibold transition-all shadow-md self-start md:self-auto shrink-0"
          >
            <Home className="w-4 h-4 text-gold-300" />
            <span>Lihat Semua Homestay ({homestays.summary.totalHomestays})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Pratinjau 3 Homestay */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewHomestays.map((item) => (
            <Link
              key={item.slug}
              to={`/homestay/${item.slug}`}
              className="group bg-[#FBF9F5] rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-52 relative overflow-hidden bg-forest-950">
                  <ImageWithFallback
                    src={item.photos && item.photos[0]}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-950/85 text-gold-300 text-[10px] font-bold">
                      <Leaf className="w-3 h-3 text-emerald-400" />
                      <span>{item.fruitName}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/95 text-forest-950 text-[10px] font-bold">
                      {item.rooms} Kamar
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <h4 className="font-serif text-lg font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                    {item.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600">
                    <span className="inline-flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-gold-600" />
                      {item.size}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="w-3.5 h-3.5 text-gold-600" />
                      {item.rooms} Kamar
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-gold-600" />
                      {item.toilets} Toilet
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs">
                <span className="font-semibold text-forest-900">Lihat Detail Homestay</span>
                <ArrowRight className="w-4 h-4 text-gold-600 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Kartu Kecil Transportasi Menuju Halaman /transportasi */}
        <div className="rounded-3xl bg-forest-950 text-white p-6 sm:p-8 shadow-lg border border-forest-800 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3 h-40 sm:h-44 rounded-2xl overflow-hidden border border-forest-800">
            <ImageWithFallback
              src="/images/transportasi/cover.webp"
              alt="Transportasi Perahu dan Feri Desa Wisata Sangkuliman"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-gold-300 text-[11px] font-bold uppercase tracking-wider">
              <Ship className="w-3.5 h-3.5" />
              <span>Panduan Transportasi Resmi</span>
            </div>
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Transportasi Feri Liang Ulu, Perahu/Gubang, & Paket Susur Danau
            </h4>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Lihat rincian tarif kapal feri penyeberangan kendaraan (roda 2 Rp 10.000 PP, roda 4 Rp 60.000 PP), perahu/gubang susur danau (Rp 25.000–Rp 35.000/orang), serta 9 rute paket long boat.
            </p>
            <p className="text-[11px] text-stone-400 italic pt-1">
              * {transportation.notes}
            </p>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <Link
              to="/transportasi"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold text-xs sm:text-sm transition-all shadow-md w-full sm:w-auto"
            >
              <span>Buka Halaman Transportasi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
