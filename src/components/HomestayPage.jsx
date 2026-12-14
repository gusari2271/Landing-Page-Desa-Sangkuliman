import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Home,
  BedDouble,
  Bath,
  Ruler,
  Search,
  Utensils,
  Coffee,
  Wind,
  Info,
  ArrowRight,
  Layers,
  Leaf,
  Ship
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';
import GalleryCarousel from './ContentBlocks/GalleryCarousel';

export default function HomestayPage({ onOpenSearch }) {
  const [roomFilter, setRoomFilter] = useState('all'); // 'all' | '1' | '2'
  const [searchQuery, setSearchQuery] = useState('');
  const { isEn, data } = useLanguage();
  const { homestays } = data;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredHomestays = useMemo(() => {
    return homestays.list.filter((item) => {
      const matchesRoom =
        roomFilter === 'all' || String(item.rooms) === roomFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.fruitName.toLowerCase().includes(q) ||
        item.size.toLowerCase().includes(q);
      return matchesRoom && matchesQuery;
    });
  }, [homestays.list, roomFilter, searchQuery]);

  const count1Room = useMemo(
    () => homestays.list.filter((h) => h.rooms === 1).length,
    [homestays.list]
  );
  const count2Rooms = useMemo(
    () => homestays.list.filter((h) => h.rooms === 2).length,
    [homestays.list]
  );

  const formatRooms = (n) => {
    if (!isEn) return `${n} Kamar`;
    return n === 1 ? '1 Room' : `${n} Rooms`;
  };

  const formatToilets = (n) => {
    if (!isEn) return `${n} Toilet`;
    return n === 1 ? '1 Toilet' : `${n} Toilets`;
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-slate-800 flex flex-col">
      <Navbar onOpenSearch={onOpenSearch} />

      {/* 1. Hero Homestay */}
      <header className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-forest-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="/images/homestay/cover.webp"
            alt={
              isEn
                ? 'Local family homestays in the planned village of Sangkuliman'
                : 'Suasana rumah homestay warga di Pemukiman Terpadu Desa Wisata Sangkuliman'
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
              <Home className="w-3.5 h-3.5" />
              <span>
                {isEn
                  ? '13 Local Homestays • 22 Rooms • Named After Local Fruits'
                  : '13 Homestay Warga • 22 Kamar • Identitas Nama Buah'}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {homestays.summary.title}
            </h1>
            <p className="text-stone-200 text-sm sm:text-base font-light leading-relaxed">
              {homestays.summary.description}
            </p>
          </div>

          {/* 3 Highlight Badges Statistik Homestay */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-xl mt-8">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold-300 block">
                {homestays.summary.totalHomestays}
              </span>
              <span className="text-xs text-stone-200">
                {isEn ? 'Local Homestays' : 'Homestay Warga'}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold-300 block">
                {homestays.summary.totalRooms}
              </span>
              <span className="text-xs text-stone-200">
                {isEn ? 'Rooms Ready' : 'Total Kamar Siap Pakai'}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold-300 block">
                {homestays.summary.toiletsPerHouse}
              </span>
              <span className="text-xs text-stone-200">
                {isEn ? 'Toilets per House' : 'Toilet di Setiap Rumah'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 sm:space-y-16">
        
        {/* 2. Kartu Ringkasan Tarif Resmi (4 Jenis Tarif) */}
        <section aria-labelledby="tarif-homestay-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                {isEn ? 'OFFICIAL RATES & FACILITIES' : 'TARIF & FASILITAS RESMI'}
              </span>
              <h2 id="tarif-homestay-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                {isEn ? 'Homestay Room & Meal Rates' : 'Rincian Tarif Menginap & Konsumsi Homestay'}
              </h2>
              <p className="text-sm text-stone-600">
                {isEn
                  ? 'Guests can choose a private bedroom or a shared living-room floor space, with optional home-cooked meals.'
                  : 'Pengunjung dapat memilih menginap di kamar maupun menggunakan area ruang tamu/lesehan beserta opsi hidangan warga.'}
              </p>
            </div>
            <p className="text-xs text-stone-500 italic flex items-center gap-1.5 shrink-0">
              <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
              <span>{homestays.priceNote}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {homestays.pricing.map((item, idx) => {
              const IconComponent =
                idx === 0 ? BedDouble : idx === 1 ? Wind : idx === 2 ? Utensils : Coffee;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 shadow-card border border-stone-200/80 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-forest-950">
                        {item.title}
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5">{item.capacity}</p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-stone-200/80">
                    <div>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-forest-900 block">
                        {item.price}
                      </span>
                      <span className="text-[11px] font-medium text-stone-500">
                        {item.unit}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 bg-cream-100/80 p-2.5 rounded-xl border border-stone-200/60">
                      <strong className="text-forest-950">
                        {isEn ? 'Includes:' : 'Fasilitas:'}
                      </strong>{' '}
                      {item.facilities}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Daftar 13 Homestay Warga dengan Filter Kamar & Pencarian Nama */}
        <section aria-labelledby="daftar-homestay-heading" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/10 text-forest-900 text-xs font-bold uppercase tracking-wider">
                <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                <span>{isEn ? 'Named After Local Fruits' : 'Identitas Khas Nama Buah'}</span>
              </div>
              <h2 id="daftar-homestay-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                {isEn ? 'Choose from 13 Local Family Homestays' : 'Pilih dari 13 Homestay Rumah Warga'}
              </h2>
              <p className="text-sm text-stone-600">
                {isEn
                  ? 'Every homestay in Sangkuliman is named after a local fruit and comes with 2 toilets inside the house. Compare house sizes and room counts below.'
                  : 'Setiap homestay di Desa Sangkuliman dinamai berdasarkan nama buah-buahan lokal dan memiliki 2 buah toilet di dalam rumah. Bandingkan ukuran rumah serta jumlah kamar di bawah ini.'}
              </p>
            </div>

            {/* Filter & Search Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Filter Jumlah Kamar */}
              <div
                className="inline-flex p-1 rounded-full bg-white border border-stone-200 shadow-2xs"
                role="group"
                aria-label={isEn ? 'Filter by number of rooms' : 'Filter jumlah kamar'}
              >
                <button
                  type="button"
                  onClick={() => setRoomFilter('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    roomFilter === 'all'
                      ? 'bg-forest-900 text-white shadow-sm'
                      : 'text-stone-600 hover:text-forest-950'
                  }`}
                >
                  {isEn ? `All (${homestays.list.length})` : `Semua (${homestays.list.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setRoomFilter('1')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    roomFilter === '1'
                      ? 'bg-forest-900 text-white shadow-sm'
                      : 'text-stone-600 hover:text-forest-950'
                  }`}
                >
                  {isEn ? `1 Room (${count1Room})` : `1 Kamar (${count1Room})`}
                </button>
                <button
                  type="button"
                  onClick={() => setRoomFilter('2')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    roomFilter === '2'
                      ? 'bg-forest-900 text-white shadow-sm'
                      : 'text-stone-600 hover:text-forest-950'
                  }`}
                >
                  {isEn ? `2 Rooms (${count2Rooms})` : `2 Kamar (${count2Rooms})`}
                </button>
              </div>

              {/* Search Input */}
              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search fruit or homestay name...' : 'Cari nama buah / homestay...'}
                  aria-label={isEn ? 'Search homestay name' : 'Cari nama homestay'}
                  className="w-full pl-9 pr-3.5 py-2 rounded-full bg-white border border-stone-300 focus:border-forest-800 text-xs sm:text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Grid 13 Kartu Homestay */}
          {filteredHomestays.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-stone-200 space-y-3">
              <p className="font-serif text-xl font-bold text-forest-950">
                {isEn ? 'No homestay found' : 'Homestay tidak ditemukan'}
              </p>
              <p className="text-sm text-stone-600">
                {isEn
                  ? `No homestay matches your filter or search "${searchQuery}".`
                  : `Tidak ada homestay yang cocok dengan filter atau kata kunci "${searchQuery}".`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRoomFilter('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-900 text-white text-xs font-semibold"
              >
                {isEn ? 'Show All 13 Homestays' : 'Tampilkan Semua 13 Homestay'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHomestays.map((item) => (
                <article
                  key={item.slug}
                  className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover border border-stone-200/80 transition-all duration-300 flex flex-col group"
                >
                  {/* Foto Homestay */}
                  <Link
                    to={`/homestay/${item.slug}`}
                    className="relative h-56 overflow-hidden block bg-forest-950"
                  >
                    <ImageWithFallback
                      src={item.photos && item.photos[0]}
                      alt={
                        isEn
                          ? `${item.name} in Sangkuliman Tourism Village`
                          : `Rumah ${item.name} di Desa Wisata Sangkuliman`
                      }
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20"></div>

                    {/* Badge Identitas Buah & Nomor */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-950/85 backdrop-blur-md text-gold-300 text-[11px] font-bold border border-white/15">
                        <Leaf className="w-3 h-3 text-emerald-400" />
                        <span>{item.fruitName}</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/90 text-forest-950 text-[11px] font-bold">
                        {formatRooms(item.rooms)}
                      </span>
                    </div>

                    {item.floors > 1 && (
                      <div className="absolute bottom-3 left-3.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold-500 text-forest-950 text-[10px] font-bold uppercase tracking-wider">
                          <Layers className="w-3 h-3" />
                          <span>{item.floorsLabel}</span>
                        </span>
                      </div>
                    )}
                  </Link>

                  {/* Detail Ringkas */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <Link to={`/homestay/${item.slug}`}>
                        <h3 className="font-serif text-xl font-bold text-forest-950 group-hover:text-forest-800 transition-colors">
                          {item.name}
                        </h3>
                      </Link>

                      {/* Spesifikasi Ukuran, Kamar, Toilet */}
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <div className="p-2.5 rounded-xl bg-[#FBF9F5] border border-stone-200/80 text-center">
                          <Ruler className="w-3.5 h-3.5 text-gold-600 mx-auto mb-1" />
                          <span className="block text-[10px] text-stone-500">
                            {isEn ? 'Size' : 'Ukuran'}
                          </span>
                          <strong className="text-xs font-bold text-forest-950">{item.size}</strong>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#FBF9F5] border border-stone-200/80 text-center">
                          <BedDouble className="w-3.5 h-3.5 text-gold-600 mx-auto mb-1" />
                          <span className="block text-[10px] text-stone-500">
                            {isEn ? 'Rooms' : 'Kamar'}
                          </span>
                          <strong className="text-xs font-bold text-forest-950">{formatRooms(item.rooms)}</strong>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#FBF9F5] border border-stone-200/80 text-center">
                          <Bath className="w-3.5 h-3.5 text-gold-600 mx-auto mb-1" />
                          <span className="block text-[10px] text-stone-500">
                            {isEn ? 'Toilets' : 'Toilet'}
                          </span>
                          <strong className="text-xs font-bold text-forest-950">{formatToilets(item.toilets)}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-stone-200/80 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-stone-500 block">
                          {isEn ? 'Room Rate' : 'Tarif Kamar'}
                        </span>
                        <span className="font-serif text-sm font-bold text-forest-900">
                          Rp 100.000 – 200.000
                        </span>
                      </div>

                      <Link
                        to={`/homestay/${item.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold transition-colors"
                      >
                        <span>{isEn ? 'View Details' : 'Lihat Detail'}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 4. Galeri Suasana Dalam Rumah & Fasilitas Umum Homestay */}
        <section aria-labelledby="interior-homestay-heading" className="space-y-4">
          <div className="max-w-2xl space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
              {isEn ? 'INSIDE LOCAL HOMES' : 'SUASANA DALAM RUMAH WARGA'}
            </span>
            <h2 id="interior-homestay-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              {isEn
                ? 'Living Rooms, Dining Areas & Home Facilities'
                : 'Gambaran Ruang Tamu, Ruang Makan, & Fasilitas Rumah'}
            </h2>
            <p className="text-sm text-stone-600">
              {isEn
                ? 'Photos of the living room, bedrooms, dining area, kitchen, and 2 toilets inside Sangkuliman family homestays.'
                : 'Dokumentasi suasana ruang tamu, akses kamar, ruang makan, serta area dapur dan 2 pintu toilet di rumah homestay warga Desa Sangkuliman.'}
            </p>
          </div>

          <GalleryCarousel
            images={homestays.interiorPhotos.map((p) => p.src)}
            title={isEn ? 'Local Homestay Interior Gallery' : 'Dokumentasi Interior Rumah Homestay Warga'}
            caption={
              isEn
                ? 'Living room / floor-mat area, dining room, kitchen, and 2 toilets inside local family homes.'
                : 'Suasana ruang tamu/lesehan, ruang makan, dapur, dan 2 pintu fasilitas toilet di rumah warga.'
            }
          />
        </section>

        {/* 5. CTA Informasi Lebih Lanjut */}
        <section className="rounded-3xl bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white p-7 sm:p-10 shadow-xl border border-forest-700/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-300 block">
              {isEn ? 'CHECK HOMESTAY AVAILABILITY' : 'TANYAKAN KETERSEDIAAN HOMESTAY'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              {isEn ? 'Plan Your Stay in the Fishing Village' : 'Rencanakan Menginap di Kampung Nelayan'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed">
              {isEn
                ? 'Ask about room availability at your preferred homestay, shared floor space for groups, or home-cooked meals and breakfast via WhatsApp with Pokdarwis BMT.'
                : 'Tanyakan ketersediaan kamar homestay pilihan Anda, kebutuhan ruang tamu/lesehan untuk rombongan, maupun paket makan malam dan sarapan pagi warga melalui WhatsApp Pokdarwis BMT.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <WhatsAppButton
              destinationName={
                isEn
                  ? 'Local Homestays at Sangkuliman Tourism Village'
                  : 'Homestay Rumah Warga Desa Wisata Sangkuliman'
              }
              label={isEn ? 'More Information' : 'Informasi Lebih Lanjut'}
              variant="gold"
            />
            <Link
              to="/transportasi"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 transition-colors"
            >
              <Ship className="w-4 h-4 text-gold-300" />
              <span>{isEn ? 'See Transport Info' : 'Lihat Info Transportasi'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
