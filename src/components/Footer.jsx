import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, MapPin, Mail, Phone, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InstagramIcon, YoutubeIcon, FacebookIcon, TikTokIcon } from './Icons';
import InquiryFormModal from './InquiryFormModal';

export default function Footer() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const { isEn, data } = useLanguage();
  const { siteConfig, getWhatsAppUrl } = data;

  return (
    <footer className="bg-forest-950 text-stone-300 pt-16 pb-12 border-t border-forest-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-forest-900/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.logo}
                alt={isEn ? 'Official Logo of Pokdarwis Sangkuliman Tourism Village' : 'Logo Resmi Pokdarwis Desa Wisata Sangkuliman'}
                className="w-12 h-12 object-contain shrink-0"
              />
              <div>
                <span className="block font-serif text-xl font-bold tracking-wider text-white uppercase">
                  Sangkuliman
                </span>
                <span className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium">
                  {isEn ? 'Eco-Tourism Village • Kutai Kartanegara' : 'Desa Ekowisata • Kutai Kartanegara'}
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-sm font-light leading-relaxed">
              {isEn
                ? 'Sangkuliman Tourism Village is a highland island village between 2 rivers and 2 lakes, home to Mahakam dolphins and proboscis monkeys, a neat 1990 village, and living fishing traditions.'
                : 'Desa Wisata Sangkuliman merupakan pulau dataran tinggi diapit 2 sungai dan 2 danau dengan kekayaan satwa Pesut Mahakam dan Bekantan, pemukiman terpadu sejak 1990, serta kearifan tradisi nelayan yang asri.'}
            </p>

            {/* Hashtag Identitas Desa */}
            <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-semibold text-gold-300/90">
              {siteConfig.hashtags.map((tag, idx) => (
                <span key={idx} className="bg-forest-900/80 px-2.5 py-1 rounded-md border border-forest-800">
                  #{tag.replace(/[^A-Za-z0-9]/g, '')}
                </span>
              ))}
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center space-x-3 pt-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-gold-500 hover:text-forest-950 text-stone-300 flex items-center justify-center transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.tiktok}
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-gold-500 hover:text-forest-950 text-stone-300 flex items-center justify-center transition-all"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-gold-500 hover:text-forest-950 text-stone-300 flex items-center justify-center transition-all"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-gold-500 hover:text-forest-950 text-stone-300 flex items-center justify-center transition-all"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setInquiryOpen(true)}
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-emerald-600 hover:text-white text-stone-300 flex items-center justify-center transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-bold text-white tracking-wide">
              {isEn ? 'Main Navigation' : 'Navigasi Utama'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light text-stone-400">
              <li><a href="/#beranda" className="hover:text-gold-300 transition-colors">{isEn ? 'Home' : 'Beranda Utama'}</a></li>
              <li><a href="/#tentang" className="hover:text-gold-300 transition-colors">{isEn ? '1990 Village History' : 'Sejarah Pemukiman 1990'}</a></li>
              <li><a href="/#kategori" className="hover:text-gold-300 transition-colors">{isEn ? 'Destinations Directory' : 'Direktori Destinasi'}</a></li>
              <li><Link to="/homestay" className="hover:text-gold-300 transition-colors">{isEn ? 'Local Homestays (13 Houses)' : 'Homestay Warga (13 Rumah)'}</Link></li>
              <li><Link to="/transportasi" className="hover:text-gold-300 transition-colors">{isEn ? 'Transport & Boat Tours' : 'Transportasi & Paket Susur'}</Link></li>
              <li><Link to="/kuliner" className="hover:text-gold-300 transition-colors">{isEn ? 'Local Food & Kedai BMT' : 'Kuliner & Kedai BMT'}</Link></li>
              <li><a href="/#linkhub" className="hover:text-gold-300 transition-colors">{isEn ? 'Official Link Hub' : 'Pusat Link Hub Resmi'}</a></li>
            </ul>
          </div>

          {/* Contact & Location Col */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-base font-bold text-white tracking-wide">
              {isEn ? 'Management Office' : 'Sekretariat Pengelola'}
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm font-light text-stone-400">
              <p className="font-medium text-gold-300">
                {siteConfig.manager.pokdarwis}
              </p>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{siteConfig.location.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300 transition-colors"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{siteConfig.email}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 font-light">
          <p>
            {isEn
              ? `© ${new Date().getFullYear()} Sangkuliman Tourism Village. Managed by Pokdarwis BMT & Eco-Friendly Village Team.`
              : `© ${new Date().getFullYear()} Desa Wisata Sangkuliman. Dikelola oleh Pokdarwis BMT & Tim Desa Ramah Lingkungan.`}
          </p>
          <div className="flex items-center gap-1">
            <span>The Magical of Sangkuliman</span>
            <Heart className="w-3.5 h-3.5 text-emerald-500 fill-current inline ml-1" />
          </div>
        </div>

      </div>
      <InquiryFormModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        context={isEn ? 'Contact Pokdarwis BMT Team' : 'Kontak Pengelola Pokdarwis BMT'}
      />
    </footer>
  );
}
