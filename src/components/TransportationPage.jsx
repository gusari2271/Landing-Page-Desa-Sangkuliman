import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Ship,
  Car,
  Bike,
  Users,
  Ruler,
  Info,
  Maximize2,
  X,
  Clock,
  ShieldCheck,
  Navigation,
  Sparkles,
  Home,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';
import GalleryCarousel from './ContentBlocks/GalleryCarousel';

export default function TransportationPage({ onOpenSearch }) {
  const [infographicLightbox, setInfographicLightbox] = useState(false);
  const { isEn, data } = useLanguage();
  const { transportation } = data;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Tutup lightbox infografis dengan Esc
  useEffect(() => {
    if (!infographicLightbox) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setInfographicLightbox(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [infographicLightbox]);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-slate-800 flex flex-col">
      <Navbar onOpenSearch={onOpenSearch} />

      {/* 1. Hero Kecil Transportasi */}
      <header className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-forest-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={transportation.cover}
            alt={
              isEn
                ? 'Traditional wooden boats lined up along the lake edge in Sangkuliman Tourism Village'
                : 'Deretan perahu tradisional warga di tepian danau Desa Wisata Sangkuliman'
            }
            priority={true}
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/80 to-black/60"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-gold-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'Back to Home' : 'Kembali ke Beranda'}</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold-300 text-xs font-bold uppercase tracking-widest">
              <Ship className="w-3.5 h-3.5" />
              <span>{isEn ? 'Official Access & Travel Rates' : 'Akses Resmi & Tarif Perjalanan'}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {transportation.title}
            </h1>
            <p className="text-stone-200 text-sm sm:text-base font-light leading-relaxed">
              {transportation.subtitle}
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 sm:space-y-20">
        
        {/* 2. Penjelasan Dua Jalur Akses ke Desa */}
        <section aria-labelledby="akses-heading" className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
              {isEn ? 'HOW TO GET HERE' : 'PANDUAN RUTE MENUJU DESA'}
            </span>
            <h2 id="akses-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {isEn
                ? 'Two Ways to Reach Sangkuliman Tourism Village'
                : 'Dua Jalur Akses Menuju Desa Wisata Sangkuliman'}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              {isEn
                ? 'Sangkuliman is a highland island village that you can reach either by crossing the ferry from Liang Ulu Village or by traveling along the river and lakes by boat.'
                : 'Desa Sangkuliman merupakan pulau dataran tinggi yang dapat diakses melalui jalur penyeberangan kapal feri dari Desa Liang Ulu maupun jalur transportasi air menyusuri sungai dan danau.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {transportation.accessRoutes.map((route) => (
              <div
                key={route.id}
                className="bg-white rounded-3xl overflow-hidden shadow-card border border-stone-200/80 flex flex-col"
              >
                <div className="h-56 sm:h-64 relative overflow-hidden">
                  <ImageWithFallback
                    src={route.image}
                    alt={route.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-forest-950/85 backdrop-blur-md text-gold-300 text-[11px] font-bold uppercase tracking-wider border border-white/15">
                      {route.badge}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-forest-950">
                      {route.title}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {route.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Kartu Kapal Feri Penyeberangan Liang Ulu */}
        <section aria-labelledby="feri-heading" className="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-stone-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-900 text-xs font-bold uppercase tracking-wider">
                <Navigation className="w-3.5 h-3.5 text-gold-600" />
                <span>{isEn ? 'Vehicle Crossing' : 'Penyeberangan Kendaraan'}</span>
              </div>

              <div className="space-y-1.5">
                <h2 id="feri-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                  {transportation.ferry.title}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-forest-800">
                  {isEn ? 'Route: ' : 'Rute: '}
                  {transportation.ferry.route}
                </p>
                <p className="text-sm text-stone-600 leading-relaxed pt-1">
                  {transportation.ferry.description}
                </p>
              </div>

              {/* Kartu Tarif Roda 4 & Roda 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {transportation.ferry.tariffs.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#FBF9F5] border border-stone-200/90 flex flex-col justify-between space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-forest-900 text-gold-300 flex items-center justify-center shrink-0">
                        {idx === 0 ? <Car className="w-5 h-5" /> : <Bike className="w-5 h-5" />}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-forest-950">{item.vehicle}</h3>
                        <span className="text-xs text-stone-500">{item.tripType}</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-stone-200/70 flex items-baseline justify-between">
                      <span className="font-serif text-2xl font-bold text-forest-900">{item.price}</span>
                      <span className="text-xs font-medium text-stone-500">{item.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-stone-500 italic flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                <span>{transportation.notes}</span>
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="col-span-2 h-52 sm:h-60 rounded-2xl overflow-hidden border border-stone-200">
                <ImageWithFallback
                  src="/images/transportasi/feri-penyeberangan.webp"
                  alt={
                    isEn
                      ? 'Ferry crossing from Liang Ulu Village to Sangkuliman Tourism Village'
                      : 'Penyeberangan kapal feri dari Desa Liang Ulu ke Desa Wisata Sangkuliman'
                  }
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-2 h-40 rounded-2xl overflow-hidden border border-stone-200">
                <ImageWithFallback
                  src="/images/transportasi/kapal-feri.webp"
                  alt={
                    isEn
                      ? 'Wooden crossing ferry docked at the riverbank of Sangkuliman Village'
                      : 'Kapal feri kayu penyeberangan bersandar di tepian Desa Sangkuliman'
                  }
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Kartu & Tabel Perahu / Gubang Susur Danau (3 Ukuran) */}
        <section aria-labelledby="gubang-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                {isEn ? 'LAKE WOODEN BOATS / GUBANG' : 'PERAHU / GUBANG SUSUR DANAU'}
              </span>
              <h2 id="gubang-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                {transportation.boats.title}
              </h2>
              <p className="text-sm text-stone-600">
                {transportation.boats.subtitle}
              </p>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-forest-900 text-white text-xs space-y-0.5 shrink-0">
              <span className="text-gold-300 font-bold block uppercase tracking-wider">
                {isEn ? 'Standard Boat Width: 80 cm' : 'Lebar Perahu Seragam: 80 cm'}
              </span>
              <span className="text-stone-200 block">
                {isEn
                  ? 'Available in 3 lengths & passenger capacities'
                  : 'Tersedia 3 pilihan panjang & kapasitas muatan'}
              </span>
            </div>
          </div>

          {/* 3 Kartu Ukuran Perahu/Gubang */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transportation.boats.sizes.map((boat, index) => (
              <div
                key={boat.id}
                className="bg-white rounded-3xl p-6 shadow-card border border-stone-200/80 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-forest-50 text-forest-900 border border-forest-200 text-xs font-bold">
                      {isEn ? `Size #${index + 1}` : `Ukuran #${index + 1}`}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600">
                      <Ruler className="w-3.5 h-3.5 text-gold-600" />
                      {boat.length} × {boat.width}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-bold text-forest-950">
                      {boat.name}
                    </h3>
                    <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gold-500/15 text-forest-950 text-xs font-bold">
                      <Users className="w-4 h-4 text-gold-600" />
                      <span>
                        {isEn ? `Capacity: ${boat.capacity}` : `Kapasitas Muatan: ${boat.capacity}`}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200/80 space-y-3">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-stone-600">
                      {isEn ? 'From Liang Ulu to the Lake:' : 'Dari Desa Liang Ulu ke Danau:'}
                    </span>
                    <strong className="font-serif text-base font-bold text-forest-950">{boat.tariffLiangUlu}</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-stone-600">
                      {isEn ? 'From Sangkuliman to the Lake:' : 'Dari Desa Sangkuliman ke Danau:'}
                    </span>
                    <strong className="font-serif text-base font-bold text-emerald-800">{boat.tariffSangkuliman}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-stone-500 italic flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
            <span>{transportation.notes}</span>
          </p>
        </section>

        {/* 5. Tabel Paket "Susuri Danau dan Sungai" & Infografis Asli */}
        <section aria-labelledby="paket-susur-heading" className="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-stone-200/80 space-y-8">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/15 text-forest-950 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>{isEn ? 'Inter-Village Long Boat Trips' : 'Perjalanan Long Boat Antardesa'}</span>
            </div>
            <h2 id="paket-susur-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {transportation.charterTrips.title}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              {transportation.charterTrips.capacityNote}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Tabel 9 Rute Paket Susur */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {transportation.charterTrips.boatCapacities.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-forest-900 text-gold-300 text-xs font-semibold"
                  >
                    <Ship className="w-3.5 h-3.5" />
                    <span>{isEn ? `Long Boat: ${cap}` : `Kapal Long Boat: ${cap}`}</span>
                  </span>
                ))}
              </div>

              <div className="overflow-x-auto rounded-2xl border border-stone-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-forest-950 text-white">
                      <th className="py-3.5 px-4 font-semibold w-12">No</th>
                      <th className="py-3.5 px-4 font-semibold">
                        {isEn ? 'Route' : 'Rute Perjalanan'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-right">
                        {transportation.charterTrips.priceLabel}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    {transportation.charterTrips.routes.map((item) => (
                      <tr key={item.no} className="hover:bg-cream-100/70 transition-colors">
                        <td className="py-3 px-4 text-stone-500 font-medium">{item.no}</td>
                        <td className="py-3 px-4 font-medium text-forest-950">{item.route}</td>
                        <td className="py-3 px-4 text-right font-serif font-bold text-base text-forest-900 whitespace-nowrap">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-stone-500 italic flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                <span>{transportation.notes}</span>
              </p>
            </div>

            {/* Infografis Asli (Klik untuk Lightbox) */}
            <div className="lg:col-span-5 space-y-3">
              <div
                onClick={() => setInfographicLightbox(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setInfographicLightbox(true);
                }}
                aria-label={
                  isEn
                    ? 'Zoom in on official Lake & River Cruise Rates infographic'
                    : 'Perbesar infografis resmi Tarif Susuri Danau dan Sungai'
                }
                className="relative rounded-2xl overflow-hidden border-2 border-stone-200 hover:border-gold-500 shadow-md group cursor-pointer bg-forest-950"
              >
                <ImageWithFallback
                  src={transportation.charterTrips.infographicImage}
                  alt={transportation.charterTrips.infographicAlt}
                  className="w-full h-auto object-contain max-h-[520px] mx-auto"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-end justify-end p-3">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest-950/90 text-gold-300 text-xs font-semibold shadow-lg border border-white/15">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Click to Zoom Infographic' : 'Klik untuk Perbesar Infografis'}</span>
                  </span>
                </div>
              </div>
              <p className="text-xs text-stone-500 text-center">
                {isEn
                  ? 'Official infographic by Pokdarwis BMT (@pokdarwisbmt). Click the image to view full size.'
                  : 'Infografis asli Pokdarwis BMT (@pokdarwisbmt). Klik gambar untuk melihat ukuran penuh.'}
              </p>
            </div>
          </div>
        </section>

        {/* 6. Galeri Carousel Aktivitas Perahu & Transportasi */}
        <section aria-labelledby="galeri-transportasi-heading" className="space-y-4">
          <div className="max-w-2xl space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
              {isEn ? 'FIELD PHOTOS' : 'DOKUMENTASI LAPANGAN'}
            </span>
            <h2 id="galeri-transportasi-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {isEn
                ? 'Wooden Boats, Long Boats & Ferry Gallery'
                : 'Galeri Perahu, Long Boat, & Penyeberangan Feri'}
            </h2>
          </div>
          <GalleryCarousel
            images={transportation.gallery}
            title={
              isEn
                ? 'Water Transport & Ferry Photos in Sangkuliman'
                : 'Dokumentasi Transportasi Air & Feri Desa Wisata Sangkuliman'
            }
            caption={
              isEn
                ? 'Local wooden boats along the lake, tour long boats, and the Liang Ulu crossing ferry.'
                : 'Aktivitas perahu/gubang di tepian danau, kapal long boat wisata, dan kapal feri penyeberangan Liang Ulu.'
            }
          />
        </section>

        {/* 7. Kartu Tips Perjalanan (Berdasarkan Data Resmi) */}
        <section aria-labelledby="tips-transportasi-heading" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {transportation.tips.map((tip, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-3xl bg-forest-950 text-white border border-forest-800 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 text-gold-300 flex items-center justify-center shrink-0">
                  {idx === 0 ? <Clock className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-gold-200">
                  {tip.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed">
                {tip.text}
              </p>
            </div>
          ))}
        </section>

        {/* 8. CTA Informasi Lebih Lanjut & Tautan ke Homestay */}
        <section className="rounded-3xl bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white p-7 sm:p-10 shadow-xl border border-forest-700/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-300 block">
              {isEn ? 'PLAN YOUR TRIP' : 'RENCANAKAN PERJALANAN ANDA'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              {isEn ? 'Ask About Routes & Boat Availability' : 'Tanyakan Rute & Ketersediaan Perahu'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed">
              {isEn
                ? 'Contact Pokdarwis BMT to confirm the latest rates, Liang Ulu ferry times, and wooden boat or long boat availability.'
                : 'Hubungi pengurus Pokdarwis BMT untuk konfirmasi tarif terbaru, jadwal kapal feri Liang Ulu, maupun kesiapan perahu/gubang dan long boat.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <WhatsAppButton
              destinationName={
                isEn
                  ? 'Transport & Lake Tours at Sangkuliman Tourism Village'
                  : 'Transportasi & Susur Danau Desa Wisata Sangkuliman'
              }
              label={isEn ? 'More Information' : 'Informasi Lebih Lanjut'}
              variant="gold"
            />
            <Link
              to="/homestay"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 transition-colors"
            >
              <Home className="w-4 h-4 text-gold-300" />
              <span>{isEn ? 'See 13 Local Homestays' : 'Lihat 13 Homestay Warga'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Lightbox Modal untuk Infografis Asli */}
      {infographicLightbox &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setInfographicLightbox(false)}
          >
            <button
              type="button"
              onClick={() => setInfographicLightbox(false)}
              aria-label={isEn ? 'Close Infographic' : 'Tutup Infografis'}
              className="fixed top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={transportation.charterTrips.infographicImage}
              alt={transportation.charterTrips.infographicAlt}
              className="max-w-full max-h-[92vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body
        )}

      <Footer />
    </div>
  );
}
