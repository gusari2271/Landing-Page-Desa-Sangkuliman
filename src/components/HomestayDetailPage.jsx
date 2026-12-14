import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Home,
  BedDouble,
  Bath,
  Ruler,
  Layers,
  CheckCircle2,
  Info,
  Leaf,
  MapPin,
  ArrowRight,
  Clock
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import ImageWithFallback from './ContentBlocks/ImageWithFallback';
import SplitBlock from './ContentBlocks/SplitBlock';
import GalleryCarousel from './ContentBlocks/GalleryCarousel';

export default function HomestayDetailPage({ onOpenSearch }) {
  const { slug } = useParams();
  const { isEn, data } = useLanguage();
  const { homestays } = data;

  const homestay = homestays.list.find((h) => h.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const formatRooms = (n) => {
    if (!isEn) return `${n} Kamar`;
    return n === 1 ? '1 Room' : `${n} Rooms`;
  };

  const formatBedrooms = (n) => {
    if (!isEn) return `${n} kamar tidur`;
    return n === 1 ? '1 bedroom' : `${n} bedrooms`;
  };

  const formatToilets = (n) => {
    if (!isEn) return `${n} Toilet`;
    return n === 1 ? '1 Toilet' : `${n} Toilets`;
  };

  if (!homestay) {
    return (
      <div className="min-h-screen bg-[#FBF9F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center mb-4">
          <Home className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-forest-950 mb-2">
          {isEn ? 'Homestay Not Found' : 'Homestay Tidak Ditemukan'}
        </h1>
        <p className="text-stone-600 text-sm max-w-md mb-6">
          {isEn
            ? 'Sorry, the homestay page you are looking for is not available or the link has changed.'
            : 'Maaf, halaman homestay yang Anda tuju belum terdaftar atau tautan telah diperbarui.'}
        </p>
        <Link
          to="/homestay"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 text-white font-semibold text-sm hover:bg-forest-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEn ? 'Back to Homestay List' : 'Kembali ke Daftar Homestay'}</span>
        </Link>
      </div>
    );
  }

  // 3 Homestay lainnya untuk perbandingan
  const otherHomestays = homestays.list
    .filter((h) => h.slug !== homestay.slug)
    .slice(0, 3);

  const coverPhoto =
    homestay.photos && homestay.photos.length > 0 ? homestay.photos[0] : null;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-slate-800 flex flex-col">
      <Navbar onOpenSearch={onOpenSearch} />

      {/* Hero Detail Homestay (Template DestinationDetail) */}
      <header className="relative min-h-[58vh] lg:min-h-[64vh] flex items-end pt-28 pb-12 sm:pb-16 bg-forest-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={coverPhoto}
            alt={
              isEn
                ? `Front view of ${homestay.name} in Sangkuliman Tourism Village`
                : `Tampak depan ${homestay.name} di Desa Wisata Sangkuliman`
            }
            priority={true}
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/65 to-black/50"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-300">
            <Link to="/" className="hover:text-gold-300 transition-colors">
              {isEn ? 'Home' : 'Beranda'}
            </Link>
            <span>/</span>
            <Link to="/homestay" className="hover:text-gold-300 transition-colors">
              {isEn ? 'Local Homestays' : 'Homestay Warga'}
            </Link>
            <span>/</span>
            <span className="text-gold-300 font-semibold">{homestay.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/20 backdrop-blur-md border border-gold-400/30 text-gold-300 text-xs font-bold uppercase tracking-wider">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>{isEn ? `Fruit Name: ${homestay.fruitName}` : `Identitas: ${homestay.fruitName}`}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-stone-200 text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    {isEn ? 'Sangkuliman Planned Village' : 'Pemukiman Terpadu Desa Sangkuliman'}
                  </span>
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                {homestay.name}
              </h1>

              <p className="text-stone-200 text-sm sm:text-base font-light max-w-2xl leading-relaxed">
                {isEn ? (
                  <>
                    A welcoming local family home in Sangkuliman Tourism Village measuring{' '}
                    <strong className="text-white font-semibold">{homestay.size}</strong> (
                    {homestay.floorsLabel.toLowerCase()}) with{' '}
                    <strong className="text-white font-semibold">{formatBedrooms(homestay.rooms)}</strong>{' '}
                    and <strong className="text-white font-semibold">{homestay.toilets} toilets</strong>.
                  </>
                ) : (
                  <>
                    Rumah singgah warga di Desa Wisata Sangkuliman berukuran{' '}
                    <strong className="text-white font-semibold">{homestay.size}</strong> (
                    {homestay.floorsLabel.toLowerCase()}) dengan{' '}
                    <strong className="text-white font-semibold">{homestay.rooms} kamar tidur</strong>{' '}
                    dan <strong className="text-white font-semibold">{homestay.toilets} buah toilet</strong>.
                  </>
                )}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <WhatsAppButton
                destinationName={homestay.name}
                label={isEn ? 'Ask About This Homestay' : 'Tanyakan Homestay Ini'}
                sublabel={isEn ? 'Confirm via Pokdarwis BMT WhatsApp' : 'Konfirmasi via WhatsApp Pokdarwis BMT'}
                variant="gold"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 sm:space-y-16">
        
        {/* Bar Spesifikasi Utama Homestay */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl shadow-card border border-stone-200/80 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center shrink-0">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-stone-500 block">
                {isEn ? 'House Size' : 'Ukuran Rumah'}
              </span>
              <strong className="font-serif text-lg font-bold text-forest-950">
                {homestay.size}
              </strong>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl shadow-card border border-stone-200/80 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center shrink-0">
              <BedDouble className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-stone-500 block">
                {isEn ? 'Available Rooms' : 'Kamar Tersedia'}
              </span>
              <strong className="font-serif text-lg font-bold text-forest-950">
                {formatRooms(homestay.rooms)}
              </strong>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl shadow-card border border-stone-200/80 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-stone-500 block">
                {isEn ? 'Building' : 'Bangunan'}
              </span>
              <strong className="font-serif text-lg font-bold text-forest-950">
                {homestay.floorsLabel}
              </strong>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl shadow-card border border-stone-200/80 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center shrink-0">
              <Bath className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-stone-500 block">
                {isEn ? 'Bathrooms' : 'Fasilitas Sanitasi'}
              </span>
              <strong className="font-serif text-lg font-bold text-forest-950">
                {isEn ? formatToilets(homestay.toilets) : `${homestay.toilets} Buah Toilet`}
              </strong>
            </div>
          </div>
        </section>

        {/* Blok Foto & Deskripsi Homestay (Content Block Split) */}
        <SplitBlock
          imagePosition="left"
          images={homestay.photos}
          title={isEn ? `About ${homestay.name}` : `Profil ${homestay.name}`}
          text={
            homestay.description
              ? homestay.description
              : isEn
              ? `${homestay.name} is one of 13 welcoming local homes in Sangkuliman Tourism Village. The house is ${homestay.width} meters wide and ${homestay.length} meters long (${homestay.floorsLabel.toLowerCase()}), offering ${formatBedrooms(homestay.rooms)} for guests and ${homestay.toilets} toilets.`
              : `${homestay.name} merupakan salah satu dari 13 rumah warga di Desa Wisata Sangkuliman yang siap menjadi tempat singgah pengunjung. Rumah ini memiliki dimensi bangunan lebar ${homestay.width} meter dan panjang ${homestay.length} meter (${homestay.floorsLabel.toLowerCase()}), menyediakan ${homestay.rooms} kamar tidur tamu serta dilengkapi ${homestay.toilets} buah toilet.`
          }
          caption={
            isEn
              ? `Photo of ${homestay.name} in Sangkuliman Tourism Village.`
              : `Dokumentasi tampak rumah ${homestay.name} di Desa Wisata Sangkuliman.`
          }
        />

        {/* Placeholder Narasi Khusus Rumah bila description masih null */}
        {!homestay.description && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-dashed border-stone-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>{isEn ? 'More details coming soon' : 'Deskripsi segera hadir'}</span>
              </span>
              <p className="text-xs sm:text-sm text-stone-600 pt-1">
                {isEn
                  ? `A special story about the host family and unique atmosphere of ${homestay.name} will be added soon by the Pokdarwis BMT team.`
                  : `Cerita khusus mengenai tuan rumah dan suasana unik di ${homestay.name} akan segera dilengkapi oleh tim dokumentasi Pokdarwis BMT.`}
              </p>
            </div>
          </section>
        )}

        {/* Galeri Foto Tambahan bila homestay memiliki >1 foto */}
        {homestay.photos && homestay.photos.length > 1 && (
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-forest-950">
              {isEn ? `${homestay.name} Photo Gallery` : `Galeri Foto ${homestay.name}`}
            </h2>
            <GalleryCarousel
              images={homestay.photos}
              title={isEn ? `${homestay.name} Photos` : `Dokumentasi ${homestay.name}`}
              caption={
                isEn
                  ? `Views of ${homestay.name}.`
                  : `Sudut tampak bangunan ${homestay.name}.`
              }
            />
          </section>
        )}

        {/* Tarif Umum & Fasilitas Umum Homestay */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Kolom Tarif Resmi */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-stone-200/80 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                {isEn ? 'STAY & MEAL RATES' : 'TARIF MENGINAP & KONSUMSI'}
              </span>
              <h2 className="font-serif text-2xl font-bold text-forest-950">
                {isEn ? 'Official Local Homestay Rates' : 'Daftar Tarif Resmi Homestay Warga'}
              </h2>
            </div>

            <div className="divide-y divide-stone-200">
              {homestays.pricing.map((rate) => (
                <div key={rate.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-forest-950">{rate.title}</h3>
                    <p className="text-xs text-stone-500">{rate.capacity} • {rate.facilities}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="font-serif text-lg font-bold text-forest-900 block">
                      {rate.price}
                    </span>
                    <span className="text-[11px] text-stone-500">{rate.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-stone-500 italic flex items-center gap-1.5 pt-2 border-t border-stone-200/70">
              <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
              <span>{homestays.priceNote}</span>
            </p>
          </div>

          {/* Kolom Fasilitas Umum & CTA */}
          <div className="lg:col-span-5 bg-forest-950 text-white rounded-3xl p-6 sm:p-8 shadow-card border border-forest-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-300 block">
                {isEn ? 'HOME COMFORT STANDARDS' : 'STANDAR KENYAMANAN WARGA'}
              </span>
              <h2 className="font-serif text-2xl font-bold text-white">
                {isEn ? 'General Homestay Facilities' : 'Fasilitas Umum Homestay'}
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-stone-200">
                {homestays.summary.generalFacilities.map((fac, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-forest-800 space-y-3">
              <p className="text-xs text-stone-300 font-light">
                {isEn ? (
                  <>
                    Want to check room availability at <strong className="text-gold-300">{homestay.name}</strong>?
                  </>
                ) : (
                  <>
                    Ingin menanyakan ketersediaan kamar di <strong className="text-gold-300">{homestay.name}</strong>?
                  </>
                )}
              </p>
              <WhatsAppButton
                destinationName={homestay.name}
                label={isEn ? `Ask About ${homestay.name}` : `Tanyakan ${homestay.name}`}
                variant="gold"
                className="w-full"
              />
            </div>
          </div>
        </section>

        {/* Gambaran Interior Fasilitas Umum Rumah Warga */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
              {isEn ? 'INSIDE FACILITIES OVERVIEW' : 'GAMBARAN FASILITAS DALAM RUMAH'}
            </span>
            <h2 className="font-serif text-2xl font-bold text-forest-950">
              {isEn ? 'Inside Our Local Family Homestays' : 'Suasana Interior Rumah Homestay Warga'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              {isEn
                ? 'Sample photos of the living room / floor-mat space, dining area, kitchen, and 2 toilets inside local homestays in Sangkuliman.'
                : 'Contoh dokumentasi ruang tamu/lesehan, ruang makan, dapur, dan 2 fasilitas toilet pada rumah homestay warga Desa Wisata Sangkuliman.'}
            </p>
          </div>
          <GalleryCarousel
            images={homestays.interiorPhotos.map((p) => p.src)}
            title={isEn ? 'Sangkuliman Local Homestay Interiors' : 'Suasana Interior Homestay Warga Sangkuliman'}
            caption={
              isEn
                ? 'Photos of the living room, bedroom access, dining area, and 2 toilets inside local family homes.'
                : 'Dokumentasi fasilitas umum ruang tamu, akses kamar, ruang makan, dan 2 pintu toilet di rumah warga.'
            }
          />
        </section>

        {/* Homestay Lainnya */}
        <section aria-labelledby="homestay-lainnya-heading" className="space-y-6 pt-4 border-t border-stone-200">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                {isEn ? 'OTHER STAY OPTIONS' : 'PILIHAN RUMAH SINGGAH LAINNYA'}
              </span>
              <h2 id="homestay-lainnya-heading" className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                {isEn ? 'Other Homestays in Sangkuliman' : 'Homestay Lainnya di Desa Sangkuliman'}
              </h2>
            </div>
            <Link
              to="/homestay"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest-900 hover:text-gold-600 transition-colors"
            >
              <span>{isEn ? 'See All 13 Homestays' : 'Lihat Semua 13 Homestay'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherHomestays.map((other) => (
              <Link
                key={other.slug}
                to={`/homestay/${other.slug}`}
                className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover border border-stone-200/80 transition-all flex flex-col"
              >
                <div className="h-44 relative overflow-hidden bg-forest-950">
                  <ImageWithFallback
                    src={other.photos && other.photos[0]}
                    alt={other.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-forest-950/85 text-gold-300 text-[10px] font-bold">
                      {formatRooms(other.rooms)} • {other.size}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                      {other.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      {isEn
                        ? `Size ${other.size} • ${other.floorsLabel} • ${formatToilets(other.toilets)}`
                        : `Ukuran ${other.size} • ${other.floorsLabel} • ${other.toilets} Toilet`}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-900 group-hover:translate-x-1 transition-transform">
                    <span>{isEn ? 'View Details' : 'Lihat Detail'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold-600" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
