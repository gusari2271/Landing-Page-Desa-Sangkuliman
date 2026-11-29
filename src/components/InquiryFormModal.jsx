import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  MessageCircle,
  Sparkles,
  Check,
  AlertCircle,
  ExternalLink,
  Compass,
  Calendar,
  Users,
  Moon,
  MapPin,
  User
} from 'lucide-react';
import { siteConfig, formatWaNumber } from '../data/villageData';

/**
 * PANDUAN UBAH ISI FORM PERTANYAAN WHATSAPP:
 * - Untuk menambah atau mengubah pilihan minat kunjungan, edit daftar `INTEREST_OPTIONS` di bawah.
 * - Untuk menambah atau mengubah pilihan kebutuhan layanan, edit daftar `SERVICE_OPTIONS` di bawah.
 */
const INTEREST_OPTIONS = [
  "Melihat Pesut Mahakam",
  "Susur Danau-Sungai-Luah",
  "Sunset dan Foto",
  "Budaya dan Tari Jepen",
  "Kuliner dan Oleh-oleh",
  "Menginap di Homestay",
  "Edukasi Nelayan",
  "Sepak Bola",
  "Lainnya"
];

const SERVICE_OPTIONS = [
  "Homestay",
  "Transportasi perahu",
  "Penyeberangan feri dengan kendaraan",
  "Makan dan minum",
  "Pemandu"
];

function getInitialInterests(context) {
  const lowerCtx = (context || "").toLowerCase();
  if (lowerCtx.includes("homestay")) return ["Menginap di Homestay"];
  if (lowerCtx.includes("pesut")) return ["Melihat Pesut Mahakam"];
  if (lowerCtx.includes("kuliner") || lowerCtx.includes("iwak")) return ["Kuliner dan Oleh-oleh"];
  return [];
}

function getInitialServices(context) {
  const lowerCtx = (context || "").toLowerCase();
  if (lowerCtx.includes("homestay")) return ["Homestay"];
  if (lowerCtx.includes("transportasi") || lowerCtx.includes("perahu") || lowerCtx.includes("feri")) {
    return ["Transportasi perahu"];
  }
  return [];
}

export default function InquiryFormModal({
  isOpen,
  onClose,
  context = "",
}) {
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [topicOverride, setTopicOverride] = useState(null);
  const [selectedInterests, setSelectedInterests] = useState(() => getInitialInterests(context));
  const [visitDate, setVisitDate] = useState("");
  const [adults, setAdults] = useState("");
  const [childrenCount, setChildrenCount] = useState("");
  const [nights, setNights] = useState("");
  const [selectedServices, setSelectedServices] = useState(() => getInitialServices(context));
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [nameError, setNameError] = useState(false);

  const nameInputRef = useRef(null);
  const topic = topicOverride !== null ? topicOverride : (context || "");
  const setTopic = (val) => setTopicOverride(val);

  // Fokus otomatis ke field pertama (Nama) saat modal terbuka
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        if (nameInputRef.current) {
          nameInputRef.current.focus();
        }
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Tutup dengan tombol Esc & kunci scroll body saat modal terbuka
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleChip = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  // Susun jumlah orang (dewasa & anak) bila diisi
  const buildPeopleSummary = () => {
    const parts = [];
    if (adults && String(adults).trim()) {
      parts.push(`${String(adults).trim()} dewasa`);
    }
    if (childrenCount && String(childrenCount).trim()) {
      parts.push(`${String(childrenCount).trim()} anak`);
    }
    return parts.join(", ");
  };

  // Handler 1: Kirim via WhatsApp (dengan validasi ringan nama wajib)
  const handleSendWhatsApp = () => {
    if (!name.trim()) {
      setNameError(true);
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
      return;
    }

    const lines = [
      "Halo Pokdarwis BMT, saya ingin bertanya tentang kunjungan ke Desa Wisata Sangkuliman."
    ];

    lines.push(`Nama: ${name.trim()}`);

    if (origin.trim()) {
      lines.push(`Asal: ${origin.trim()}`);
    }
    if (topic.trim()) {
      lines.push(`Topik/halaman: ${topic.trim()}`);
    }
    if (selectedInterests.length > 0) {
      lines.push(`Tujuan kunjungan: ${selectedInterests.join(", ")}`);
    }
    if (visitDate.trim()) {
      lines.push(`Perkiraan tanggal: ${visitDate.trim()}`);
    }

    const peopleStr = buildPeopleSummary();
    if (peopleStr) {
      lines.push(`Jumlah orang: ${peopleStr}`);
    }

    if (nights && String(nights).trim()) {
      lines.push(`Lama menginap: ${String(nights).trim()} malam`);
    }
    if (selectedServices.length > 0) {
      lines.push(`Kebutuhan: ${selectedServices.join(", ")}`);
    }
    if (additionalMessage.trim()) {
      lines.push(`Pesan: ${additionalMessage.trim()}`);
    }

    lines.push("Terima kasih.");

    const finalMessage = lines.join("\n");
    const waNumber = formatWaNumber(siteConfig.whatsapp);
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(finalMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  // Handler 2: Lewati dan Chat Langsung
  const handleSkipDirectChat = () => {
    const contextLabel = (topic || context || "kunjungan wisata").trim();
    const directMessage = `Halo, saya ingin mendapat informasi lebih lanjut tentang ${contextLabel} di Desa Wisata Sangkuliman.`;
    const waNumber = formatWaNumber(siteConfig.whatsapp);
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(directMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const isPlaceholderWa = !siteConfig.whatsapp || siteConfig.whatsapp.includes("X");
  const isDevMode = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-forest-950/75 backdrop-blur-md animate-fadeIn overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FBF9F5] rounded-3xl shadow-2xl border border-stone-200/90 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="bg-forest-950 text-white px-5 sm:px-7 py-5 border-b border-forest-800 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-300 text-[10px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              <span>Pokdarwis BMT Sangkuliman</span>
            </div>
            <h3 id="inquiry-modal-title" className="font-serif text-xl sm:text-2xl font-bold text-white">
              Tanyakan / Rencanakan Kunjungan
            </h3>
            <p className="text-xs text-stone-300 font-light">
              Konfirmasi akhir dilakukan langsung oleh pengelola melalui WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Jendela Pertanyaan"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Modal (Scrollable) */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-5 text-slate-800 flex-1">
          
          {/* Peringatan Development bila Nomor WA masih placeholder */}
          {isDevMode && isPlaceholderWa && (
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Info Mode Development:</span> Nomor WhatsApp di{' '}
                <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">siteConfig.whatsapp</code> masih berupa placeholder{' '}
                <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">62XXXXXXXXXXX</code>.
              </div>
            </div>
          )}

          {/* Konteks Halaman */}
          {topic && (
            <div className="px-4 py-2.5 rounded-2xl bg-forest-900/5 border border-forest-900/15 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-forest-900">
                <Compass className="w-4 h-4 text-gold-600 shrink-0" />
                <span>Topik pertanyaan: <strong className="font-semibold">{topic}</strong></span>
              </div>
              <button
                type="button"
                onClick={() => setTopic("")}
                className="text-[11px] text-stone-500 hover:text-forest-900 underline"
              >
                Ubah
              </button>
            </div>
          )}

          {/* Baris 1: Nama (Wajib) & Asal Kota/Daerah */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="inquiry-name" className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5">
                Nama Lengkap <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={nameInputRef}
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError && e.target.value.trim()) setNameError(false);
                  }}
                  placeholder="Contoh: Budi Santoso"
                  aria-required="true"
                  aria-invalid={nameError}
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border text-sm focus:outline-none transition-colors ${
                    nameError
                      ? 'border-red-500 focus:border-red-600 bg-red-50/40'
                      : 'border-stone-300 focus:border-forest-800'
                  }`}
                />
              </div>
              {nameError && (
                <p className="text-xs text-red-600 mt-1 font-medium">
                  Mohon isi nama Anda terlebih dahulu.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inquiry-origin" className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5">
                Asal Kota / Daerah <span className="text-stone-400 font-normal lowercase">(opsional)</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="inquiry-origin"
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="Contoh: Samarinda / Tenggarong"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-sm focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Baris 2: Tujuan / Minat Berkunjung (Chip Pilihan Ganda) */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-2">
              Tujuan / Minat Berkunjung <span className="text-stone-400 font-normal lowercase">(bisa pilih lebih dari satu)</span>
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Pilihan tujuan atau minat berkunjung">
              {INTEREST_OPTIONS.map((item) => {
                const isSelected = selectedInterests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleChip(item, selectedInterests, setSelectedInterests)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                      isSelected
                        ? 'bg-forest-900 text-white border-forest-900 shadow-sm'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-forest-700 hover:bg-forest-50/50'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />}
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Baris 3: Perkiraan Tanggal, Jumlah Orang, & Lama Menginap */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label htmlFor="inquiry-date" className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5">
                Perkiraan Tanggal
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="inquiry-date"
                  type="text"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  placeholder="Mis. Akhir pekan ini / 15 Agu"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-xs sm:text-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5">
                Jumlah Orang
              </span>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <Users className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="inquiry-adults"
                    type="number"
                    min="0"
                    aria-label="Jumlah orang dewasa"
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                    placeholder="Dewasa"
                    className="w-full pl-7 pr-2 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-xs sm:text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    id="inquiry-children"
                    type="number"
                    min="0"
                    aria-label="Jumlah anak-anak"
                    value={childrenCount}
                    onChange={(e) => setChildrenCount(e.target.value)}
                    placeholder="Anak"
                    className="w-full px-2.5 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-xs sm:text-sm focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-nights" className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5">
                Lama Menginap
              </label>
              <div className="relative">
                <Moon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="inquiry-nights"
                  type="number"
                  min="0"
                  value={nights}
                  onChange={(e) => setNights(e.target.value)}
                  placeholder="Jumlah malam (opsional)"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-xs sm:text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Baris 4: Kebutuhan Layanan (Chip Pilihan Ganda) */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-2">
              Kebutuhan Layanan <span className="text-stone-400 font-normal lowercase">(opsional)</span>
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Pilihan kebutuhan layanan">
              {SERVICE_OPTIONS.map((service) => {
                const isSelected = selectedServices.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleChip(service, selectedServices, setSelectedServices)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                      isSelected
                        ? 'bg-gold-500 text-forest-950 border-gold-500 font-semibold shadow-sm'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-gold-500 hover:bg-gold-50/40'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-forest-950 shrink-0" />}
                    <span>{service}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Baris 5: Pesan Tambahan */}
          <div>
            <label htmlFor="inquiry-message" className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5">
              Pesan atau Pertanyaan Tambahan <span className="text-stone-400 font-normal lowercase">(opsional)</span>
            </label>
            <textarea
              id="inquiry-message"
              rows={2}
              value={additionalMessage}
              onChange={(e) => setAdditionalMessage(e.target.value)}
              placeholder="Tuliskan pertanyaan khusus mengenai rute, kondisi air danau, homestay, atau kuliner..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-sm focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Footer Tombol Aksi */}
        <div className="px-5 sm:px-7 py-4 bg-white border-t border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={handleSkipDirectChat}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-stone-600 hover:text-forest-950 hover:bg-stone-100 transition-colors order-2 sm:order-1"
          >
            <span>Lewati dan Chat Langsung</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all order-1 sm:order-2"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Kirim via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
