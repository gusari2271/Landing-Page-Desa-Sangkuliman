import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import InquiryFormModal from './InquiryFormModal';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ onOpenSearch }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { isEn, data } = useLanguage();
  const { siteConfig } = data;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: isEn ? 'Home' : 'Beranda', href: isHomePage ? '#beranda' : '/' },
    { name: isEn ? 'About & History' : 'Tentang & Sejarah', href: isHomePage ? '#tentang' : '/#tentang' },
    { name: isEn ? 'Destinations' : 'Pilihan Spot', href: isHomePage ? '#kategori' : '/#kategori' },
    { name: isEn ? 'Homestays' : 'Homestay', isRoute: true, href: '/homestay' },
    // { name: isEn ? 'Transport' : 'Transportasi', isRoute: true, href: '/transportasi' },
    { name: isEn ? 'Local Food' : 'Kuliner', isRoute: true, href: '/kuliner' },
    { name: 'Link Hub', href: isHomePage ? '#linkhub' : '/#linkhub' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200/60 py-3.5'
            : 'bg-gradient-to-b from-black/60 via-black/25 to-transparent text-white py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <img
              src={siteConfig.logo}
              alt={isEn ? 'Official Logo of Pokdarwis Sangkuliman Tourism Village' : 'Logo Resmi Pokdarwis Desa Wisata Sangkuliman'}
              className="w-11 h-11 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0"
            />
            <div>
              <span
                className={`block font-serif text-lg sm:text-xl font-bold tracking-wider uppercase transition-colors ${
                  isScrolled ? 'text-forest-950' : 'text-white'
                }`}
              >
                Sangkuliman
              </span>
              <span
                className={`block text-[10px] tracking-[0.2em] uppercase font-medium ${
                  isScrolled ? 'text-stone-500' : 'text-stone-200'
                }`}
              >
                {isEn ? 'Eco-Tourism Village • Kukar' : 'Desa Ekowisata • Kukar'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActiveRoute = link.isRoute && location.pathname.startsWith(link.href);
              if (link.isRoute) {
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`text-sm font-medium tracking-wide whitespace-nowrap transition-all relative py-1 hover:text-gold-500 ${
                      isActiveRoute
                        ? isScrolled
                          ? 'text-forest-900 font-bold underline underline-offset-8 decoration-gold-500 decoration-2'
                          : 'text-gold-300 font-bold underline underline-offset-8 decoration-gold-400 decoration-2'
                        : isScrolled
                        ? 'text-stone-700 hover:text-forest-900'
                        : 'text-stone-100 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              }
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide whitespace-nowrap transition-all relative py-1 hover:text-gold-500 ${
                    isScrolled ? 'text-stone-700 hover:text-forest-900' : 'text-stone-100 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons, Language Switcher & WhatsApp Inquiry Button */}
          <div className="hidden md:flex items-center space-x-2.5">
            <LanguageSwitcher variant={isScrolled ? 'light' : 'dark'} />

            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label={isEn ? 'Search Destinations' : 'Pencarian Destinasi'}
                className={`p-2.5 rounded-full transition-colors ${
                  isScrolled
                    ? 'text-stone-600 hover:bg-stone-100 hover:text-forest-900'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            {/* CTA Button: Informasi Lebih Lanjut -> Opens InquiryFormModal */}
            <button
              type="button"
              onClick={() => setInquiryOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap bg-forest-900 text-white hover:bg-forest-800 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 border border-forest-700/50 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>{isEn ? 'More Info' : 'Informasi Lebih Lanjut'}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <div className="md:hidden">
              <LanguageSwitcher variant={isScrolled ? 'light' : 'dark'} />
            </div>
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label={isEn ? 'Search Destinations' : 'Cari Destinasi'}
                className={`p-2 rounded-full ${
                  isScrolled ? 'text-stone-700' : 'text-white'
                }`}
              >
                <Search className="w-5 h-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={isEn ? 'Navigation Menu' : 'Menu Navigasi'}
              className={`p-2 rounded-full ${
                isScrolled ? 'text-stone-900 bg-stone-100' : 'text-white bg-white/15'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-between bg-forest-950 text-stone-100 p-6 animate-fadeIn">
          <div>
            <div className="flex items-center justify-between border-b border-forest-800 pb-5">
              <div className="flex items-center gap-3">
                <img
                  src={siteConfig.logo}
                  alt={isEn ? 'Official Logo of Pokdarwis Sangkuliman Tourism Village' : 'Logo Resmi Pokdarwis Desa Wisata Sangkuliman'}
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">{siteConfig.name}</h3>
                  <p className="text-xs text-stone-400">The Magical of Sangkuliman</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full bg-forest-900 text-stone-300 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col space-y-3">
              {navLinks.map((link) => {
                if (link.isRoute) {
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-lg font-serif tracking-wide py-2 text-stone-200 hover:text-gold-400 border-b border-forest-900/60"
                    >
                      {link.name}
                    </Link>
                  );
                }
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-serif tracking-wide py-2 text-stone-200 hover:text-gold-400 border-b border-forest-900/60"
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 pt-6 border-t border-forest-800">
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs text-stone-400 font-medium">
                {isEn ? 'Language' : 'Bahasa'}
              </span>
              <LanguageSwitcher variant="dark" />
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setInquiryOpen(true);
              }}
              className="w-full py-3.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold text-center flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-800" />
              <span>{isEn ? 'More Info via WhatsApp' : 'Informasi Lebih Lanjut via WhatsApp'}</span>
            </button>
          </div>
        </div>
      )}

      <InquiryFormModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        context={isEn ? 'Visit to Sangkuliman Tourism Village' : 'Kunjungan ke Desa Wisata Sangkuliman'}
      />
    </>
  );
}
