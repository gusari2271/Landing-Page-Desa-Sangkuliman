import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Waves, Utensils, BookOpen, Compass, ArrowRight, Home, Ship } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';

const iconMap = {
  Sparkles: Sparkles,
  Waves: Waves,
  Utensils: Utensils,
  BookOpen: BookOpen,
  Compass: Compass,
  Home: Home,
  Ship: Ship,
};

export default function PillCategories() {
  const { isEn, data } = useLanguage();
  const { discoverPills } = data;

  return (
    <section id="jelajah" className="py-14 sm:py-20 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7 space-y-2">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-gold-600 block">
              DISCOVER SANGKULIMAN
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest-950 leading-tight">
              {isEn ? (
                <>
                  Natural & Cultural Treasures of{' '}
                  <span className="italic font-light text-forest-800">Sangkuliman</span>
                </>
              ) : (
                <>
                  Kekayaan Pusaka{' '}
                  <span className="italic font-light text-forest-800">Desa Wisata Sangkuliman</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed">
              {isEn
                ? 'Discover the nature and local traditions of Kutai Kartanegara: the traditional Jepen dance, rare Mahakam dolphins and proboscis monkeys, delicious Iwak Basumap, 13 local homestays, and scenic lake boat rides.'
                : 'Temukan keajaiban alam dan kearifan masyarakat Kutai Kartanegara: tarian sakral penjaga kampung, satwa langka pesut & bekantan, gurihnya Iwak Basumap, hingga 13 homestay warga dan transportasi susur danau.'}
            </p>
            <a
              href="#kategori"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600 transition-colors group"
            >
              <span>{isEn ? 'See All Spots & Services' : 'Lihat Semua Pilihan Spot & Layanan'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Category Rounded Pill Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5 sm:gap-4">
          {discoverPills.map((pill) => {
            const IconComponent = iconMap[pill.icon] || Sparkles;
            const directRoutes = ['kuliner', 'homestay', 'transportasi'];
            const targetUrl = directRoutes.includes(pill.slug)
              ? `/${pill.slug}`
              : `/destinasi/${pill.slug}`;

            return (
              <Link
                key={pill.id}
                to={targetUrl}
                className="group relative h-56 sm:h-64 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer shadow-soft hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1.5"
              >
                <ImageWithFallback
                  src={pill.image}
                  alt={pill.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-900/45 to-transparent transition-opacity duration-300 group-hover:opacity-90"></div>

                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex flex-col justify-end text-white z-10">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-2 text-gold-300 group-hover:bg-gold-500 group-hover:text-forest-950 transition-colors">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-sm sm:text-base font-bold leading-snug group-hover:text-gold-200 transition-colors">
                    {pill.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-stone-300 font-light mt-0.5 line-clamp-2">
                    {pill.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
