import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';

export default function SearchModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();
  const { isEn, data } = useLanguage();
  const { destinations, culinaryData, homestays, transportation } = data;

  if (!isOpen) return null;

  const categoryFilters = [
    { id: 'all', label: isEn ? 'All' : 'Semua' },
    { id: 'Destinasi Wisata', label: isEn ? 'Destinations' : 'Destinasi' },
    { id: 'Homestay', label: isEn ? 'Homestays' : 'Homestay' },
    { id: 'Transportasi', label: isEn ? 'Transport' : 'Transportasi' },
    { id: 'Kuliner', label: isEn ? 'Local Food' : 'Kuliner' },
  ];

  // Indeks pencarian gabungan dari destinasi, homestay, transportasi, dan kuliner
  const searchableDestinations = destinations.map((d) => ({
    title: d.name,
    category: d.category,
    description: d.summary || d.tagline,
    image: d.cover,
    link: `/destinasi/${d.slug}`,
    type: isEn ? 'Destination' : 'Destinasi Wisata',
    filterGroup: 'Destinasi Wisata',
  }));

  const searchableHomestays = homestays.list.map((h) => ({
    title: h.name,
    category: isEn
      ? `${h.rooms === 1 ? '1 Room' : `${h.rooms} Rooms`} • Size ${h.size}`
      : `${h.rooms} Kamar • Ukuran ${h.size}`,
    description: isEn
      ? `Local family homestay (${h.floorsLabel}, ${h.rooms === 1 ? '1 room' : `${h.rooms} rooms`}, ${h.toilets} toilets).`
      : `Homestay rumah warga (${h.floorsLabel}, ${h.rooms} kamar, ${h.toilets} toilet).`,
    image: h.photos && h.photos[0],
    link: `/homestay/${h.slug}`,
    type: 'Homestay',
    filterGroup: 'Homestay',
  }));

  const searchableTransport = [
    {
      title: transportation.ferry.title,
      category: isEn
        ? 'Liang Ulu – Sangkuliman Crossing'
        : 'Penyeberangan Liang Ulu – Sangkuliman',
      description: isEn
        ? 'Vehicle ferry crossing for motorbikes (Rp 10.000 round-trip) and cars (Rp 60.000 round-trip).'
        : 'Kapal feri penyeberangan kendaraan roda dua (Rp 10.000 PP) dan roda empat (Rp 60.000 PP).',
      image: '/images/transportasi/feri-penyeberangan.webp',
      link: '/transportasi',
      type: isEn ? 'Transport' : 'Transportasi',
      filterGroup: 'Transportasi',
    },
    {
      title: transportation.boats.title,
      category: isEn ? 'Wooden Boat / Gubang (6m, 7m, 8m)' : 'Perahu / Gubang (6m, 7m, 8m)',
      description: isEn
        ? '80 cm wide wooden boats for lake tours from Liang Ulu or Sangkuliman Village.'
        : 'Perahu/gubang lebar 80 cm untuk susur danau dari Liang Ulu atau Desa Sangkuliman.',
      image: '/images/transportasi/perahu-gubang.webp',
      link: '/transportasi',
      type: isEn ? 'Transport' : 'Transportasi',
      filterGroup: 'Transportasi',
    },
    {
      title: transportation.charterTrips.title,
      category: isEn ? 'Long Boat — 9 Village Routes' : 'Long Boat 9 Rute Antardesa',
      description: isEn
        ? 'Long boat lake and river tour packages with the official rate infographic.'
        : 'Paket perjalanan long boat susur danau dan sungai lengkap dengan infografis resmi.',
      image: '/images/transportasi/long-boat.webp',
      link: '/transportasi',
      type: isEn ? 'Transport' : 'Transportasi',
      filterGroup: 'Transportasi',
    },
  ];

  const searchableCulinary = [
    {
      title: culinaryData.iconic.name,
      category: culinaryData.iconic.category,
      description: culinaryData.iconic.description,
      image: culinaryData.iconic.photo,
      link: '/kuliner',
      type: isEn ? 'Signature Dish' : 'Kuliner Khas',
      filterGroup: 'Kuliner',
    },
    ...culinaryData.kueBasah.map((k) => ({
      title: k.name,
      category: k.category,
      description: k.description,
      image: k.photo,
      link: '/kuliner',
      type: isEn ? 'Soft Cake' : 'Kue Basah',
      filterGroup: 'Kuliner',
    })),
    ...culinaryData.kueKering.map((k) => ({
      title: k.name,
      category: k.category,
      description: k.description,
      image: k.photo,
      link: '/kuliner',
      type: isEn ? 'Cookies & Snacks' : 'Kue Kering',
      filterGroup: 'Kuliner',
    })),
    ...culinaryData.pendingItems.map((p) => ({
      title: p.name,
      category: p.category,
      description: p.description,
      image: p.photo,
      link: '/kuliner',
      type: isEn ? 'Local Harvest' : 'Hasil Bumi & Olahan',
      filterGroup: 'Kuliner',
    })),
  ];

  const allSearchable = [
    ...searchableDestinations,
    ...searchableHomestays,
    ...searchableTransport,
    ...searchableCulinary,
  ];

  const filtered = allSearchable.filter((item) => {
    const matchesGroup =
      activeCategory === 'all' || item.filterGroup === activeCategory;
    if (!matchesGroup) return false;
    if (searchQuery.trim() === '') return true;
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      (item.description && item.description.toLowerCase().includes(q)) ||
      (item.category && item.category.toLowerCase().includes(q)) ||
      (item.type && item.type.toLowerCase().includes(q))
    );
  });

  const displayedItems =
    searchQuery.trim() === '' && activeCategory === 'all'
      ? filtered.slice(0, 8)
      : filtered;

  const handleSelectItem = (item) => {
    navigate(item.link);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[82vh]">
        
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 space-y-3">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-stone-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search Mahakam Dolphin, Homestays, Ferry, Boats, Iwak Basumap...'
                  : 'Cari Pesut, Homestay Buah, Feri Liang Ulu, Perahu, Iwak Basumap...'
              }
              className="flex-1 text-sm sm:text-base bg-transparent border-0 focus:outline-none text-forest-950 placeholder:text-stone-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 rounded-full text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-full bg-cream-100 hover:bg-stone-200 text-xs font-semibold text-stone-600"
            >
              {isEn ? 'Close' : 'Tutup'}
            </button>
          </div>

          {/* Filter Kategori Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pt-1">
            {categoryFilters.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-forest-900 text-white'
                    : 'bg-cream-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
            {searchQuery || activeCategory !== 'all'
              ? isEn
                ? `Search Results (${filtered.length})`
                : `Hasil Pencarian (${filtered.length})`
              : isEn
              ? 'Featured Destinations, Homestays, Transport & Local Food'
              : 'Pilihan Destinasi, Homestay, Transportasi & Kuliner'}
          </span>

          {displayedItems.length === 0 ? (
            <div className="py-12 text-center text-stone-500">
              <p className="text-sm">
                {isEn
                  ? `No results found for "${searchQuery}"`
                  : `Tidak ditemukan hasil untuk "${searchQuery}"`}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {isEn
                  ? 'Try keywords like "dolphin", "homestay", "ferry", "boat", "honey", or "iwak".'
                  : 'Coba kata kunci seperti "pesut", "homestay", "feri", "perahu", "madu", atau "iwak".'}
              </p>
            </div>
          ) : (
            displayedItems.map((item, index) => (
              <div
                key={index}
                onClick={() => handleSelectItem(item)}
                className="p-3 sm:p-4 rounded-2xl bg-cream-100 hover:bg-forest-900 hover:text-white transition-all duration-200 cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white text-forest-900 group-hover:bg-gold-500 group-hover:text-forest-950">
                        {item.type}
                      </span>
                      {item.category && (
                        <span className="text-xs text-stone-500 group-hover:text-stone-300">
                          {item.category}
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif text-sm sm:text-base font-bold text-forest-950 group-hover:text-white mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                </div>

                <div className="text-right shrink-0 ml-3 flex items-center text-xs text-forest-900 group-hover:text-gold-300 gap-1">
                  <span>{isEn ? 'View' : 'Lihat'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
