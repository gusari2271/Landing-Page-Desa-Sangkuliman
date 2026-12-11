import React from 'react';
import { Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';
import WhatsAppButton from './WhatsAppButton';

export default function CtaBanner() {
  const { isEn } = useLanguage();

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Sunset Background at Tanjung Rappeh with moody overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/images/tanjung-rappeh/cover.webp"
          alt={isEn ? 'Sunset at Tanjung Rappeh in Sangkuliman Tourism Village' : 'Sunset di Tanjung Rappeh Desa Wisata Sangkuliman'}
          className="w-full h-full object-cover object-center filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/80 to-black/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Title & Action */}
          <div className="lg:col-span-8 text-white space-y-4">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-gold-300 block">
              {isEn ? 'PLAN YOUR VISIT' : 'RENCANAKAN KUNJUNGAN ANDA'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              {isEn ? (
                <>
                  Visit the Natural Beauty of <br className="hidden sm:block" />
                  <span className="italic font-light text-gold-200">Sangkuliman Tourism Village</span>
                </>
              ) : (
                <>
                  Kunjungi Pusaka Alam <br className="hidden sm:block" />
                  <span className="italic font-light text-gold-200">Desa Wisata Sangkuliman</span>
                </>
              )}
            </h2>
            <p className="text-stone-200 text-sm sm:text-base font-light max-w-xl leading-relaxed">
              {isEn
                ? 'Cruise the calm Mahakam River, spot wild Mahakam dolphins, and enjoy the warm welcome of a peaceful fishing village.'
                : 'Jelajahi perairan tenang Sungai Mahakam, saksikan semburan Pesut Mahakam, dan nikmati keramahan kampung nelayan yang asri dan bersahaja.'}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                destinationName={
                  isEn
                    ? 'Visit Plan to Sangkuliman Tourism Village'
                    : 'Rencana Kunjungan ke Desa Wisata Sangkuliman'
                }
                label={isEn ? 'More Information' : 'Informasi Lebih Lanjut'}
                variant="gold"
              />

              <a
                href="#linkhub"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-medium text-sm sm:text-base border border-white/30 transition-all duration-300"
              >
                <Compass className="w-4 h-4 text-gold-400" />
                <span>{isEn ? 'Official Link Hub' : 'Pusat Link Terpadu'}</span>
              </a>
            </div>
          </div>

          {/* Right Script Quote */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 text-left lg:text-right max-w-sm">
              <p className="font-script text-3xl sm:text-4xl text-gold-300 font-bold leading-snug">
                {isEn
                  ? '"Peaceful nature, warm local welcome."'
                  : '"Tenangnya alam, hangatnya sambutan warga."'}
              </p>
              <p className="text-xs text-stone-300 font-light mt-2 tracking-wide uppercase">
                {isEn ? '— Spirit of Sangkuliman Village' : '— Kearifan Desa Sangkuliman'}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
