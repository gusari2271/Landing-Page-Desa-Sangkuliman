import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Coffee,
  ShoppingBag,
  Home,
  Sparkles,
  Clock,
  Info,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import WhatsAppButton from './WhatsAppButton';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';
import GalleryCarousel from './ContentBlocks/GalleryCarousel';
import Footer from './Footer';
import LanguageSwitcher from './LanguageSwitcher';

export default function CulinaryPage() {
  const { isEn, data } = useLanguage();
  const { culinaryData } = data;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-800 selection:bg-forest-900 selection:text-white flex flex-col">
      
      {/* 1. TOP NAV */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-semibold text-forest-900 hover:text-gold-600 transition-colors group text-sm shrink-0"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="hidden sm:inline">{isEn ? 'Back to Home' : 'Kembali ke Beranda'}</span>
          <span className="sm:hidden">{isEn ? 'Home' : 'Beranda'}</span>
        </Link>
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher variant="light" />
          <WhatsAppButton
            destinationName={isEn ? 'Local Food & Souvenirs' : 'Kuliner & Oleh-Oleh Khas'}
            variant="compact"
            label={isEn ? 'Ask About Food' : 'Tanya Kuliner'}
          />
        </div>
      </nav>

      {/* 2. HEADER HERO */}
      <header className="py-16 sm:py-24 bg-gradient-to-b from-forest-950 to-forest-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-gold-300 text-[10px] font-bold uppercase tracking-widest border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isEn ? 'LOCAL FOOD & HANDICRAFTS' : 'GASTRONOMI & KRIYA LOKAL'}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            {isEn ? (
              <>
                Local Food & Souvenirs <br />
                <span className="italic font-light text-gold-200">of Sangkuliman</span>
              </>
            ) : (
              <>
                Kuliner & Oleh-Oleh <br />
                <span className="italic font-light text-gold-200">Khas Sangkuliman</span>
              </>
            )}
          </h1>
          <p className="text-stone-300 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? 'Taste real fishing-village cooking, traditional cakes and snacks, fresh village coconuts, Saguntur stingless-bee honey, and BMT Coffee at Kedai BMT.'
              : 'Menikmati cita rasa otentik masakan kampung nelayan, kue basah dan kering tradisional, hasil bumi Buah Nyiur, Madu Lebah Kelulut Saguntur, hingga racikan Kopi BMT di ujung perkampungan.'}
          </p>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        
        {/* 3. IKON KULINER UTAMA: IWAK BASUMAP */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-card space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-md">
              <ImageWithFallback
                src={culinaryData.iconic.photo}
                alt={culinaryData.iconic.title}
                className="w-full h-72 sm:h-84 object-cover"
                containerClassName="w-full h-full"
                caption={
                  isEn
                    ? 'Iwak Basumap steamed fresh fish dish from Saguntur Lake'
                    : 'Iwak Basumap olahan ikan air tawar segar Danau Saguntur'
                }
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-gold-500 text-forest-950 text-[10px] font-bold uppercase tracking-wider">
                  {culinaryData.iconic.category}
                </span>
                {culinaryData.iconic.isGeneralDescription && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-300 text-[10px] font-semibold">
                    <Info className="w-3 h-3 text-stone-500" />
                    <span>{isEn ? 'General description' : 'Deskripsi umum'}</span>
                  </span>
                )}
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
                {culinaryData.iconic.title}
              </h2>
              <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed">
                {culinaryData.iconic.description}
              </p>
              <div className="pt-2">
                <WhatsAppButton
                  destinationName={
                    isEn
                      ? 'Saguntur Lake Iwak Basumap Dish'
                      : 'Kuliner Iwak Basumap Danau Saguntur'
                  }
                  label={isEn ? 'Ask About Iwak Basumap' : 'Tanyakan Informasi Iwak Basumap'}
                />
              </div>
            </div>

          </div>

          {culinaryData.iconic.gallery && culinaryData.iconic.gallery.length > 1 && (
            <div className="pt-4 border-t border-stone-200/80">
              <GalleryCarousel
                images={culinaryData.iconic.gallery}
                title={isEn ? 'Iwak Basumap Photo Gallery' : 'Dokumentasi Sajian Iwak Basumap'}
                caption={
                  isEn
                    ? 'Freshly steamed Iwak Basumap dishes made from Saguntur Lake fish caught by local fishermen.'
                    : 'Ragam sajian Iwak Basumap berbahan ikan segar tangkapan nelayan Danau Saguntur.'
                }
              />
            </div>
          )}
        </section>

        {/* 4. KUE BASAH TRADISIONAL */}
        <section className="space-y-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-600 block mb-1">
              {isEn ? 'WELCOME TREATS FOR GUESTS' : 'SAJIAN PEMBUKA TAMU'}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {isEn ? 'Traditional Soft Cakes' : 'Kue Basah Tradisional'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {culinaryData.kueBasah.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-stone-200 shadow-soft flex flex-col justify-between group hover:shadow-card-hover transition-all"
              >
                <div>
                  <div className="h-52 rounded-2xl overflow-hidden mb-4">
                    <ImageWithFallback
                      src={item.photo}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                      {item.category}
                    </span>
                    {item.isGeneralDescription && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-300 text-[10px] font-semibold">
                        <Info className="w-3 h-3 text-stone-500" />
                        <span>{isEn ? 'General description' : 'Deskripsi umum'}</span>
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif text-xl font-bold text-forest-950 mt-1 mb-2">
                    {item.name}
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. KUE KERING & OLEH-OLEH */}
        <section className="space-y-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-600 block mb-1">
              {isEn ? 'LOCAL VILLAGE SOUVENIRS' : 'OLEH-OLEH KHAS WARGA'}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {isEn ? 'Cookies, Snacks & Fish Crackers' : 'Kue Kering, Camilan, & Kerupuk Ikan'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {culinaryData.kueKering.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-5 border border-stone-200 shadow-soft flex flex-col justify-between group hover:shadow-card-hover transition-all"
              >
                <div>
                  <div className="h-44 rounded-2xl overflow-hidden mb-3.5">
                    <ImageWithFallback
                      src={item.photo}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                      {item.category}
                    </span>
                    {item.isGeneralDescription && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-300 text-[10px] font-semibold">
                        <Info className="w-2.5 h-2.5 text-stone-500" />
                        <span>{isEn ? 'General description' : 'Deskripsi umum'}</span>
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif text-lg font-bold text-forest-950 mt-0.5 mb-1.5">
                    {item.name}
                  </h4>
                  <p className="text-stone-600 text-xs font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. HASIL BUMI, MADU LEBAH KELULUT SAGUNTUR, & KUE WARISAN 1990 */}
        <section className="space-y-6">
          <div className="border-t border-stone-200 pt-10">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-600 block mb-1">
              {isEn ? 'VILLAGE & FOREST HARVEST' : 'HASIL BUMI & HUTAN DESA'}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {isEn
                ? 'Fresh Coconuts, Kelulut Honey & 1990 Heritage Snacks'
                : 'Buah Nyiur, Madu Kelulut Saguntur, & Warisan 1990'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 font-light mt-1">
              {isEn
                ? 'Natural village harvests and heritage treats from the 1990 Sangkuliman community.'
                : 'Kekayaan hasil alam dan kuliner tradisi pemukiman terpadu 1990 Desa Wisata Sangkuliman.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {culinaryData.pendingItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 border border-stone-200 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 rounded-2xl overflow-hidden mb-4">
                    <ImageWithFallback
                      src={item.photo || (item.photos && item.photos[0]) || ""}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] uppercase font-bold text-gold-600 tracking-wider">
                      {item.category}
                    </span>
                    {item.isGeneralDescription ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-300 text-[10px] font-semibold">
                        <Info className="w-3 h-3 text-stone-500" />
                        <span>{isEn ? 'General description' : 'Deskripsi umum'}</span>
                      </span>
                    ) : !item.description ? (
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-semibold">
                        <Clock className="w-3 h-3 text-amber-700" />
                        <span>{isEn ? 'Description coming soon' : 'Deskripsi segera hadir'}</span>
                      </div>
                    ) : null}
                  </div>
                  <h4 className="font-serif text-xl font-bold text-forest-950 mb-2">
                    {item.name}
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed">
                    {item.description || (isEn ? 'Description coming soon.' : 'Deskripsi segera hadir.')}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-stone-200/80 flex items-center justify-between">
                  <span className="text-[11px] text-stone-400 italic">
                    Pokdarwis BMT Sangkuliman
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. KEDAI BMT, MINUMAN (KOPI BMT), & SUVENIR */}
        <section className="bg-forest-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-4xl mx-auto space-y-8 relative z-10">
            
            <div className="text-center space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-400 block">
                {isEn ? 'FISHING VILLAGE HUB' : 'SENTRA KAMPUNG NELAYAN'}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold">
                {culinaryData.kedaiBmt.name}
              </h3>
              <p className="text-gold-200 text-sm font-serif italic">
                "{culinaryData.kedaiBmt.motto}"
              </p>
              <p className="text-stone-300 text-xs sm:text-sm font-light max-w-2xl mx-auto leading-relaxed">
                {culinaryData.kedaiBmt.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              
              {/* Minuman Khas (Kopi BMT) */}
              <div className="p-6 rounded-2xl bg-forest-900/80 border border-forest-800 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold">
                        {isEn ? 'Signature Drinks' : 'Minuman Khas'}
                      </h4>
                      <p className="text-xs text-stone-300 font-light">
                        {isEn ? 'Freshly made at Kedai BMT' : 'Sajian segar di Kedai BMT'}
                      </p>
                    </div>
                  </div>
                </div>
                {culinaryData.drinks.map((d, i) => (
                  <div key={i} className="pt-3 border-t border-forest-800 space-y-3">
                    {d.photo && (
                      <div className="h-44 rounded-xl overflow-hidden">
                        <ImageWithFallback
                          src={d.photo}
                          alt={d.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm text-gold-300">{d.name}</p>
                      {d.isGeneralDescription && (
                        <span className="px-2 py-0.5 rounded-full bg-white/10 text-stone-300 text-[10px]">
                          {isEn ? 'General description' : 'Deskripsi umum'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-300 font-light leading-relaxed">{d.description}</p>
                  </div>
                ))}
              </div>

              {/* Suvenir & Cendera Mata */}
              <div className="p-6 rounded-2xl bg-forest-900/80 border border-forest-800 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold">
                      {isEn ? 'Souvenirs & Crafts' : 'Suvenir & Kerajinan'}
                    </h4>
                    <p className="text-xs text-stone-300 font-light">
                      {isEn ? 'Made by Pokdarwis & Locals' : 'Karya Pokdarwis & Warga'}
                    </p>
                  </div>
                </div>
                <div className="space-y-3 pt-2 border-t border-forest-800">
                  {culinaryData.souvenirs.map((s, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs">
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-forest-700">
                        <ImageWithFallback
                          src={s.photo}
                          alt={s.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-semibold text-gold-300 block">{s.name}</span>
                        <span className="text-stone-300 font-light leading-relaxed">{s.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 8. HOMESTAY SECTION (TAUTAN KE /homestay + WHATSAPP CTA) */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-card">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-900 mx-auto flex items-center justify-center">
              <Home className="w-6 h-6" />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-600 block">
              {isEn ? 'LOCAL STAYS (13 HOMESTAYS • 22 ROOMS)' : 'AKOMODASI WARGA (13 HOMESTAY • 22 KAMAR)'}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {culinaryData.homestayInfo.title}
            </h3>
            <p className="text-stone-600 text-sm font-light leading-relaxed">
              {culinaryData.homestayInfo.description}
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/homestay"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold transition-all shadow-md"
              >
                <Home className="w-4 h-4 text-gold-300" />
                <span>{isEn ? 'See All 13 Local Homestays' : 'Lihat Daftar 13 Homestay Warga'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppButton
                destinationName={isEn ? 'Sangkuliman Local Homestays' : 'Homestay Warga Sangkuliman'}
                label={isEn ? 'Ask About Homestays on WhatsApp' : 'Tanyakan Homestay via WhatsApp'}
                variant="outline"
              />
            </div>
            <p className="text-[11px] text-stone-400 font-light">
              {isEn
                ? '* Managed directly with local families and Kedai BMT with no middlemen.'
                : '* Dikelola bersama warga dan Kedai BMT tanpa perantara.'}
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
