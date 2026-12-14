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
  MapPin,
  User,
  Minus,
  Plus,
  Home,
  Ship,
  Car,
  Info,
  ChevronDown,
  Users
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  SERVICE_OPTIONS,
  RECOMMENDED_OPTION,
  OTHER_ROUTE_OPTION,
  SLEEP_OPTIONS,
  MEAL_OPTIONS,
  BOAT_TYPES,
  BOAT_DEPARTURE_OPTIONS,
  getServiceLabel,
  getSleepLabel,
  getMealLabel,
  getBoatTypeLabel,
  getRecommendedLabel,
  getOtherRouteLabel,
  getTodayLocalDateString,
  calculateNights,
  createInitialFormState,
  buildInquiryWhatsAppMessage,
  buildSkipWhatsAppMessage
} from '../utils/inquiryMessage';

const EXPANDABLE_PANEL_IDS = {
  Homestay: 'inquiry-panel-homestay',
  'Transportasi perahu': 'inquiry-panel-boat',
  'Penyeberangan feri dengan kendaraan': 'inquiry-panel-ferry',
};

function NumberStepper({
  id,
  label,
  helper = '',
  value,
  min = 0,
  max = 99,
  onChange,
  inputRef = null,
  hasError = false,
  isEn = false,
}) {
  const numericVal = Number(value) || 0;

  const handleDecrement = () => {
    const next = Math.max(min, numericVal - 1);
    onChange(next);
  };

  const handleIncrement = () => {
    const next = Math.min(max, numericVal + 1);
    onChange(next);
  };

  const handleInputChange = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      onChange(min);
      return;
    }
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      onChange(Math.max(min, Math.min(max, parsed)));
    }
  };

  return (
    <div
      className={`rounded-2xl bg-white border p-3 transition-colors min-w-0 ${
        hasError ? 'border-red-500 bg-red-50/30' : 'border-stone-200/90'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <label
          htmlFor={id}
          className="text-xs font-semibold text-forest-950 leading-tight"
        >
          {label}
        </label>
        {helper && (
          <span className="text-[11px] text-stone-500 leading-tight">
            {helper}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={numericVal <= min}
          aria-label={isEn ? `Decrease ${label}` : `Kurangi ${label}`}
          className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl border border-stone-300 bg-[#FBF9F5] hover:bg-forest-900 hover:text-white hover:border-forest-900 disabled:opacity-40 disabled:hover:bg-[#FBF9F5] disabled:hover:text-stone-500 disabled:hover:border-stone-300 text-forest-900 flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
        >
          <Minus className="w-4 h-4" />
        </button>

        <input
          ref={inputRef}
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={numericVal}
          onChange={handleInputChange}
          aria-invalid={hasError || undefined}
          className="w-full min-w-0 text-center font-semibold text-sm sm:text-base text-forest-950 bg-transparent border border-stone-200 focus:border-forest-800 rounded-xl h-10 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />

        <button
          type="button"
          onClick={handleIncrement}
          disabled={numericVal >= max}
          aria-label={isEn ? `Increase ${label}` : `Tambah ${label}`}
          className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl border border-stone-300 bg-[#FBF9F5] hover:bg-forest-900 hover:text-white hover:border-forest-900 disabled:opacity-40 text-forest-900 flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ExpandablePanel({ id, isExpanded, panelRef, children }) {
  return (
    <div
      id={id}
      ref={panelRef}
      aria-hidden={!isExpanded}
      inert={!isExpanded || undefined}
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
        isExpanded
          ? 'grid-rows-[1fr] opacity-100'
          : 'grid-rows-[0fr] opacity-0 pointer-events-none'
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="pt-3">{children}</div>
      </div>
    </div>
  );
}

function InquiryFormModalContent({ context, onClose }) {
  const { lang, isEn, data } = useLanguage();
  const { siteConfig, formatWaNumber, homestays, transportation } = data;

  const [form, setForm] = useState(() =>
    createInitialFormState(context, homestays.list)
  );
  const [editingTopic, setEditingTopic] = useState(false);
  const [errors, setErrors] = useState({
    name: '',
    departureDate: '',
    ferry: '',
  });

  const nameInputRef = useRef(null);
  const departureInputRef = useRef(null);
  const ferryCarsInputRef = useRef(null);
  const topicInputRef = useRef(null);

  const homestayPanelRef = useRef(null);
  const boatPanelRef = useRef(null);
  const ferryPanelRef = useRef(null);

  const todayStr = getTodayLocalDateString();
  const computedNights = calculateNights(form.arrivalDate, form.departureDate);

  const isHomestaySelected = form.selectedServices.includes('Homestay');
  const isBoatSelected = form.selectedServices.includes('Transportasi perahu');
  const isFerrySelected = form.selectedServices.includes(
    'Penyeberangan feri dengan kendaraan'
  );

  // Fokus otomatis ke field pertama (Nama) saat modal dibuka
  useEffect(() => {
    const timer = setTimeout(() => {
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  // Fokus ke input topik bila tombol Ubah diklik
  useEffect(() => {
    if (editingTopic && topicInputRef.current) {
      topicInputRef.current.focus();
    }
  }, [editingTopic]);

  // Tutup dengan Esc & kunci scroll body selama modal aktif
  useEffect(() => {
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
  }, [onClose]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const scrollPanelIntoView = (ref) => {
    setTimeout(() => {
      if (!ref?.current) return;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ref.current.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }, 120);
  };

  const handleArrivalChange = (val) => {
    setForm((prev) => {
      let nextDeparture = prev.departureDate;
      let nextHomestayNights = prev.homestayNights;

      if (val && nextDeparture && val > nextDeparture) {
        nextDeparture = '';
      } else if (val && nextDeparture) {
        const diff = calculateNights(val, nextDeparture);
        if (diff !== null && diff >= 1) {
          nextHomestayNights = diff;
        }
      }

      return {
        ...prev,
        arrivalDate: val,
        departureDate: nextDeparture,
        homestayNights: nextHomestayNights,
      };
    });
    if (errors.departureDate) {
      setErrors((prev) => ({ ...prev, departureDate: '' }));
    }
  };

  const handleDepartureChange = (val) => {
    setForm((prev) => {
      let nextHomestayNights = prev.homestayNights;
      if (prev.arrivalDate && val) {
        const diff = calculateNights(prev.arrivalDate, val);
        if (diff !== null && diff >= 1) {
          nextHomestayNights = diff;
        }
      }
      return {
        ...prev,
        departureDate: val,
        homestayNights: nextHomestayNights,
      };
    });
    if (errors.departureDate) {
      setErrors((prev) => ({ ...prev, departureDate: '' }));
    }
  };

  const handleToggleService = (service) => {
    const isCurrentlySelected = form.selectedServices.includes(service);
    const nextServices = isCurrentlySelected
      ? form.selectedServices.filter((s) => s !== service)
      : [...form.selectedServices, service];

    setForm((prev) => {
      const next = { ...prev, selectedServices: nextServices };
      if (!isCurrentlySelected && service === 'Homestay') {
        const diff = calculateNights(prev.arrivalDate, prev.departureDate);
        if (diff !== null && diff >= 1) {
          next.homestayNights = diff;
        }
      }
      return next;
    });

    if (isCurrentlySelected && service === 'Penyeberangan feri dengan kendaraan') {
      setErrors((prev) => ({ ...prev, ferry: '' }));
    }

    if (!isCurrentlySelected) {
      if (service === 'Homestay') scrollPanelIntoView(homestayPanelRef);
      if (service === 'Transportasi perahu') scrollPanelIntoView(boatPanelRef);
      if (service === 'Penyeberangan feri dengan kendaraan') {
        scrollPanelIntoView(ferryPanelRef);
      }
    }
  };

  const handleToggleHomestayPref = (nameOption) => {
    setForm((prev) => {
      if (nameOption === RECOMMENDED_OPTION) {
        return { ...prev, homestayPreferences: [RECOMMENDED_OPTION] };
      }
      const withoutRecommended = prev.homestayPreferences.filter(
        (item) => item !== RECOMMENDED_OPTION
      );
      const exists = withoutRecommended.includes(nameOption);
      const updated = exists
        ? withoutRecommended.filter((item) => item !== nameOption)
        : [...withoutRecommended, nameOption];

      return {
        ...prev,
        homestayPreferences:
          updated.length > 0 ? updated : [RECOMMENDED_OPTION],
      };
    });
  };

  const handleToggleHomestayMeal = (meal) => {
    setForm((prev) => {
      const exists = prev.homestayMeals.includes(meal);
      return {
        ...prev,
        homestayMeals: exists
          ? prev.homestayMeals.filter((m) => m !== meal)
          : [...prev.homestayMeals, meal],
      };
    });
  };

  const handleToggleBoatType = (boatType) => {
    setForm((prev) => {
      const exists = prev.boatTypes.includes(boatType);
      return {
        ...prev,
        boatTypes: exists
          ? prev.boatTypes.filter((t) => t !== boatType)
          : [...prev.boatTypes, boatType],
      };
    });
  };

  const handleToggleBoatSize = (sizeId) => {
    setForm((prev) => {
      if (sizeId === RECOMMENDED_OPTION) {
        return { ...prev, boatSizes: [RECOMMENDED_OPTION] };
      }
      const withoutRecommended = prev.boatSizes.filter(
        (item) => item !== RECOMMENDED_OPTION
      );
      const exists = withoutRecommended.includes(sizeId);
      const updated = exists
        ? withoutRecommended.filter((item) => item !== sizeId)
        : [...withoutRecommended, sizeId];

      return {
        ...prev,
        boatSizes: updated.length > 0 ? updated : [RECOMMENDED_OPTION],
      };
    });
  };

  const handleSendWhatsApp = () => {
    const nextErrors = { name: '', departureDate: '', ferry: '' };
    let firstInvalidRef = null;

    if (!form.name.trim()) {
      nextErrors.name = isEn
        ? 'Please enter your full name first.'
        : 'Mohon isi nama lengkap Anda terlebih dahulu.';
      firstInvalidRef = nameInputRef;
    }

    if (
      form.arrivalDate &&
      form.departureDate &&
      form.departureDate < form.arrivalDate
    ) {
      nextErrors.departureDate = isEn
        ? 'Departure date cannot be earlier than arrival date.'
        : 'Tanggal kepulangan tidak boleh sebelum tanggal kedatangan.';
      if (!firstInvalidRef) firstInvalidRef = departureInputRef;
    }

    if (
      isFerrySelected &&
      (Number(form.ferryCars) || 0) <= 0 &&
      (Number(form.ferryMotorbikes) || 0) <= 0
    ) {
      nextErrors.ferry = isEn
        ? 'Please choose at least 1 vehicle (car or motorbike) for the ferry crossing.'
        : 'Mohon tentukan minimal 1 kendaraan (mobil atau sepeda motor) untuk penyeberangan feri.';
      if (!firstInvalidRef) firstInvalidRef = ferryCarsInputRef;
    }

    setErrors(nextErrors);

    if (firstInvalidRef) {
      if (firstInvalidRef.current) {
        firstInvalidRef.current.focus();
        firstInvalidRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
      return;
    }

    const finalMessage = buildInquiryWhatsAppMessage(form, {
      now: new Date(),
      boatSizesData: transportation.boats.sizes,
      lang,
    });
    const waNumber = formatWaNumber(siteConfig.whatsapp);
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
      finalMessage
    )}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleSkipDirectChat = () => {
    const directMessage = buildSkipWhatsAppMessage(form.topic || context, lang);
    const waNumber = formatWaNumber(siteConfig.whatsapp);
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
      directMessage
    )}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const isPlaceholderWa =
    !siteConfig.whatsapp || siteConfig.whatsapp.includes('X');
  const isDevMode =
    typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV;

  const isGubangChecked = form.boatTypes.includes(BOAT_TYPES.GUBANG);
  const isCharterChecked = form.boatTypes.includes(BOAT_TYPES.CHARTER);

  const selectedBoatTariffText =
    form.boatDeparture === 'liang-ulu'
      ? isEn
        ? `Wooden boat rate from Liang Ulu Village to the lake: ${transportation.boats.tariffFromLiangUlu}`
        : `Tarif perahu/gubang dari Desa Liang Ulu ke objek wisata di danau: ${transportation.boats.tariffFromLiangUlu}`
      : isEn
      ? `Wooden boat rate from Sangkuliman Tourism Village to the lake: ${transportation.boats.tariffFromSangkuliman}`
      : `Tarif perahu/gubang dari Desa Wisata Sangkuliman ke danau: ${transportation.boats.tariffFromSangkuliman}`;

  const matchedCharterRoute = transportation.charterTrips.routes.find(
    (r) => r.route === form.charterRoute
  );

  const recommendedLabel = getRecommendedLabel(lang);
  const otherRouteLabel = getOtherRouteLabel(lang);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-5 bg-forest-950/75 backdrop-blur-md animate-fadeIn overflow-y-auto"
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
        <div className="bg-forest-950 text-white px-4 sm:px-7 py-4 sm:py-5 border-b border-forest-800 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-300 text-[10px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>Pokdarwis BMT Sangkuliman</span>
            </div>
            <h3
              id="inquiry-modal-title"
              className="font-serif text-lg sm:text-2xl font-bold text-white leading-snug"
            >
              {isEn ? 'Ask / Plan Your Visit' : 'Tanyakan / Rencanakan Kunjungan'}
            </h3>
            <p className="text-xs text-stone-300 font-light">
              {isEn
                ? 'Final confirmation is done directly with our village team on WhatsApp.'
                : 'Konfirmasi akhir dilakukan langsung oleh pengelola melalui WhatsApp.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close Inquiry Window' : 'Tutup Jendela Pertanyaan'}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Modal */}
        <div className="p-4 sm:p-7 overflow-y-auto overflow-x-hidden space-y-5 text-slate-800 flex-1">
          {isDevMode && isPlaceholderWa && (
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">
                  {isEn ? 'Dev Mode Info:' : 'Info Mode Development:'}
                </span>{' '}
                {isEn ? 'WhatsApp number in ' : 'Nomor WhatsApp di '}
                <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">
                  siteConfig.whatsapp
                </code>{' '}
                {isEn ? 'is not set to an active number yet.' : 'belum diisi dengan nomor aktif.'}
              </div>
            </div>
          )}

          {/* Kartu Topik Pertanyaan dengan tombol Ubah */}
          {(form.topic || editingTopic) && (
            <div className="px-4 py-2.5 rounded-2xl bg-forest-900/5 border border-forest-900/15">
              {editingTopic ? (
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-[11px] font-bold uppercase tracking-wider text-forest-900"
                  >
                    {isEn ? 'Edit Inquiry Topic' : 'Ubah Topik Pertanyaan'}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      ref={topicInputRef}
                      id="inquiry-topic"
                      type="text"
                      value={form.topic}
                      onChange={(e) => updateField('topic', e.target.value)}
                      placeholder={
                        isEn
                          ? 'Leave empty for a general question'
                          : 'Kosongkan bila pertanyaan umum'
                      }
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-xs sm:text-sm focus:outline-none"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          updateField('topic', '');
                          setEditingTopic(false);
                        }}
                        className="px-3 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:text-forest-950 bg-white border border-stone-300 cursor-pointer"
                      >
                        {isEn ? 'Clear' : 'Hapus'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingTopic(false)}
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 cursor-pointer"
                      >
                        {isEn ? 'Done' : 'Selesai'}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-forest-900 min-w-0">
                    <Compass className="w-4 h-4 text-gold-600 shrink-0" />
                    <span className="truncate">
                      {isEn ? 'Topic:' : 'Topik pertanyaan:'}{' '}
                      <strong className="font-semibold">{form.topic}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingTopic(true)}
                    className="text-[11px] font-semibold text-stone-500 hover:text-forest-900 underline shrink-0 cursor-pointer"
                  >
                    {isEn ? 'Edit' : 'Ubah'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 1. Nama Lengkap & Asal Kota */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label
                htmlFor="inquiry-name"
                className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5"
              >
                {isEn ? 'Full Name' : 'Nama Lengkap'} <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={nameInputRef}
                  id="inquiry-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => {
                    updateField('name', e.target.value);
                    if (errors.name && e.target.value.trim()) {
                      setErrors((prev) => ({ ...prev, name: '' }));
                    }
                  }}
                  placeholder={isEn ? 'Example: Sarah Johnson' : 'Contoh: Budi Santoso'}
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border text-sm focus:outline-none transition-colors ${
                    errors.name
                      ? 'border-red-500 focus:border-red-600 bg-red-50/40'
                      : 'border-stone-300 focus:border-forest-800'
                  }`}
                />
              </div>
              {errors.name && (
                <p
                  id="inquiry-name-error"
                  role="alert"
                  className="text-xs text-red-600 mt-1.5 font-medium"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="inquiry-origin"
                className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5"
              >
                {isEn ? 'City / Country' : 'Asal Kota / Daerah'}{' '}
                <span className="text-stone-400 font-normal lowercase">
                  ({isEn ? 'optional' : 'opsional'})
                </span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="inquiry-origin"
                  type="text"
                  value={form.origin}
                  onChange={(e) => updateField('origin', e.target.value)}
                  placeholder={
                    isEn ? 'Example: Jakarta / Singapore' : 'Contoh: Samarinda / Tenggarong'
                  }
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-sm focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* 2. Tujuan atau Minat Berkunjung */}
          <div>
            <label
              htmlFor="inquiry-purpose"
              className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5"
            >
              {isEn ? 'What would you like to see or do?' : 'Tujuan atau minat berkunjung'}{' '}
              <span className="text-stone-400 font-normal lowercase">
                ({isEn ? 'optional' : 'opsional'})
              </span>
            </label>
            <textarea
              id="inquiry-purpose"
              rows={3}
              value={form.purpose}
              onChange={(e) => updateField('purpose', e.target.value)}
              placeholder={
                isEn
                  ? 'Example: spot Mahakam dolphins, watch the sunset at Tanjung Rappeh, and try Iwak Basumap'
                  : 'Contoh: ingin melihat Pesut Mahakam, menikmati sunset di Tanjung Rappeh, dan mencicipi Iwak Basumap'
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-sm focus:outline-none resize-y leading-relaxed"
            />
          </div>

          {/* 3. Tanggal Kunjungan */}
          <div className="space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="min-w-0">
                <label
                  htmlFor="inquiry-arrival"
                  className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5"
                >
                  {isEn ? 'Arrival Date' : 'Tanggal kedatangan'}{' '}
                  <span className="text-stone-400 font-normal lowercase">
                    ({isEn ? 'optional' : 'opsional'})
                  </span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="inquiry-arrival"
                    type="date"
                    min={todayStr}
                    value={form.arrivalDate}
                    onChange={(e) => handleArrivalChange(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-sm text-forest-950 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="inquiry-departure"
                  className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5"
                >
                  {isEn ? 'Departure Date' : 'Tanggal kepulangan'}{' '}
                  <span className="text-stone-400 font-normal lowercase">
                    ({isEn ? 'optional' : 'opsional'})
                  </span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={departureInputRef}
                    id="inquiry-departure"
                    type="date"
                    min={form.arrivalDate || todayStr}
                    value={form.departureDate}
                    onChange={(e) => handleDepartureChange(e.target.value)}
                    aria-invalid={Boolean(errors.departureDate)}
                    aria-describedby={
                      errors.departureDate
                        ? 'inquiry-departure-error'
                        : undefined
                    }
                    className={`w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border text-sm text-forest-950 focus:outline-none transition-colors ${
                      errors.departureDate
                        ? 'border-red-500 focus:border-red-600 bg-red-50/40'
                        : 'border-stone-300 focus:border-forest-800'
                    }`}
                  />
                </div>
                {errors.departureDate && (
                  <p
                    id="inquiry-departure-error"
                    role="alert"
                    className="text-xs text-red-600 mt-1.5 font-medium"
                  >
                    {errors.departureDate}
                  </p>
                )}
              </div>
            </div>

            {computedNights !== null && computedNights >= 0 && (
              <p className="text-xs font-semibold text-forest-800 flex items-center gap-1.5 pl-0.5">
                <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                <span>
                  {computedNights > 0
                    ? isEn
                      ? `± ${computedNights} ${computedNights === 1 ? 'night' : 'nights'}`
                      : `± ${computedNights} malam`
                    : isEn
                    ? 'Day trip (returning the same day)'
                    : 'Kunjungan sehari (pulang di hari yang sama)'}
                </span>
              </p>
            )}
          </div>

          {/* 4. Jumlah Orang */}
          <fieldset className="space-y-2 border-0 p-0 m-0">
            <legend className="text-xs font-bold uppercase tracking-wider text-forest-950 flex items-center gap-1.5 mb-1.5">
              <Users className="w-3.5 h-3.5 text-gold-600" />
              <span>{isEn ? 'Number of Guests' : 'Jumlah Orang'}</span>
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NumberStepper
                id="inquiry-adults"
                label={isEn ? 'Adults' : 'Dewasa'}
                helper={isEn ? 'At least 1' : 'Minimal 1'}
                value={form.adults}
                min={1}
                max={99}
                isEn={isEn}
                onChange={(val) => updateField('adults', val)}
              />
              <NumberStepper
                id="inquiry-children"
                label={isEn ? 'Children' : 'Anak'}
                helper={isEn ? 'Optional' : 'Opsional'}
                value={form.childrenCount}
                min={0}
                max={99}
                isEn={isEn}
                onChange={(val) => updateField('childrenCount', val)}
              />
            </div>
          </fieldset>

          {/* 5. Kebutuhan Layanan */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-2">
              {isEn ? 'Services Needed' : 'Kebutuhan Layanan'}{' '}
              <span className="text-stone-400 font-normal lowercase">
                ({isEn ? 'optional' : 'opsional'})
              </span>
            </span>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={isEn ? 'Select needed services' : 'Pilihan kebutuhan layanan'}
            >
              {SERVICE_OPTIONS.map((service) => {
                const isSelected = form.selectedServices.includes(service);
                const controlsId = EXPANDABLE_PANEL_IDS[service];
                const isExpandable = Boolean(controlsId);

                return (
                  <button
                    key={service}
                    type="button"
                    aria-expanded={isExpandable ? isSelected : undefined}
                    aria-controls={isExpandable ? controlsId : undefined}
                    aria-pressed={!isExpandable ? isSelected : undefined}
                    onClick={() => handleToggleService(service)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-gold-500 text-forest-950 border-gold-500 font-semibold shadow-sm'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-gold-500 hover:bg-gold-50/40'
                    }`}
                  >
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-forest-950 shrink-0" />
                    )}
                    <span>{getServiceLabel(service, lang)}</span>
                    {isExpandable && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                          isSelected ? 'rotate-180 text-forest-950' : 'text-stone-400'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 3a. Expandable Panel: DETAIL MENGINAP (HOMESTAY) */}
            <ExpandablePanel
              id={EXPANDABLE_PANEL_IDS.Homestay}
              isExpanded={isHomestaySelected}
              panelRef={homestayPanelRef}
            >
              <fieldset className="rounded-2xl bg-[#F4EFE4]/85 border border-forest-900/15 p-4 sm:p-5 space-y-4">
                <legend className="px-2.5 py-1 rounded-full bg-forest-900 text-gold-300 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Homestay Details' : 'Detail Menginap'}</span>
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <NumberStepper
                    id="inquiry-homestay-nights"
                    label={isEn ? 'Nights' : 'Jumlah malam'}
                    helper={
                      computedNights !== null && computedNights > 0
                        ? isEn
                          ? 'Matches dates'
                          : 'Sesuai tanggal'
                        : isEn
                        ? 'Set manually'
                        : 'Isi manual'
                    }
                    value={form.homestayNights}
                    min={1}
                    max={60}
                    isEn={isEn}
                    onChange={(val) => updateField('homestayNights', val)}
                  />
                  <NumberStepper
                    id="inquiry-homestay-rooms"
                    label={isEn ? 'Rooms' : 'Jumlah kamar'}
                    helper={isEn ? 'At least 1' : 'Minimal 1'}
                    value={form.homestayRooms}
                    min={1}
                    max={homestays.summary.totalRooms}
                    isEn={isEn}
                    onChange={(val) => updateField('homestayRooms', val)}
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-forest-950">
                    {isEn ? 'Sleeping arrangement' : 'Pilihan tempat tidur'}
                  </span>
                  <div
                    className="flex flex-wrap gap-2"
                    role="radiogroup"
                    aria-label={isEn ? 'Sleeping arrangement' : 'Pilihan tempat tidur'}
                  >
                    {SLEEP_OPTIONS.map((option) => {
                      const active = form.homestaySleepType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => updateField('homestaySleepType', option)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            active
                              ? 'bg-forest-900 text-white border-forest-900 shadow-sm'
                              : 'bg-white text-stone-700 border-stone-300 hover:border-forest-700'
                          }`}
                        >
                          {active && (
                            <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          )}
                          <span>{getSleepLabel(option, lang)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-xs font-bold text-forest-950">
                      {isEn ? 'Preferred homestay' : 'Preferensi homestay'}{' '}
                      <span className="text-stone-500 font-normal">
                        {isEn
                          ? '(optional, you can choose more than one)'
                          : '(opsional, boleh pilih lebih dari satu)'}
                      </span>
                    </span>
                    <span className="text-[11px] text-stone-500">
                      {isEn
                        ? `${homestays.list.length} local homes available`
                        : `${homestays.list.length} rumah warga tersedia`}
                    </span>
                  </div>

                  <div
                    className="max-h-44 overflow-y-auto rounded-xl bg-white border border-stone-200 p-2.5 flex flex-wrap gap-2"
                    role="group"
                    aria-label={isEn ? 'Preferred homestay' : 'Preferensi homestay'}
                  >
                    <button
                      type="button"
                      aria-pressed={form.homestayPreferences.includes(
                        RECOMMENDED_OPTION
                      )}
                      onClick={() => handleToggleHomestayPref(RECOMMENDED_OPTION)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                        form.homestayPreferences.includes(RECOMMENDED_OPTION)
                          ? 'bg-forest-900 text-white border-forest-900'
                          : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-forest-700'
                      }`}
                    >
                      {form.homestayPreferences.includes(RECOMMENDED_OPTION) && (
                        <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      )}
                      <span>{recommendedLabel}</span>
                    </button>

                    {homestays.list.map((h) => {
                      const active = form.homestayPreferences.includes(h.name);
                      return (
                        <button
                          key={h.slug}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleToggleHomestayPref(h.name)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer text-left ${
                            active
                              ? 'bg-forest-900 text-white border-forest-900'
                              : 'bg-white text-stone-700 border-stone-300 hover:border-forest-700'
                          }`}
                        >
                          {active && (
                            <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          )}
                          <span>{h.name}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                              active
                                ? 'bg-white/15 text-gold-300'
                                : 'bg-stone-100 text-stone-500'
                            }`}
                          >
                            {isEn
                              ? h.rooms === 1
                                ? '1 room'
                                : `${h.rooms} rooms`
                              : `${h.rooms} kamar`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-forest-950">
                    {isEn ? 'Meals during your stay' : 'Makan selama menginap'}{' '}
                    <span className="text-stone-500 font-normal">
                      {isEn
                        ? '(optional, select any)'
                        : '(opsional, boleh pilih lebih dari satu)'}
                    </span>
                  </span>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label={isEn ? 'Homestay meal options' : 'Pilihan makan di homestay'}
                  >
                    {MEAL_OPTIONS.map((meal) => {
                      const active = form.homestayMeals.includes(meal);
                      return (
                        <button
                          key={meal}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleToggleHomestayMeal(meal)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            active
                              ? 'bg-forest-900 text-white border-forest-900'
                              : 'bg-white text-stone-700 border-stone-300 hover:border-forest-700'
                          }`}
                        >
                          {active && (
                            <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          )}
                          <span>{getMealLabel(meal, lang)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-homestay-note"
                    className="block text-xs font-bold text-forest-950 mb-1"
                  >
                    {isEn ? 'Special stay notes' : 'Catatan khusus menginap'}{' '}
                    <span className="text-stone-500 font-normal">
                      ({isEn ? 'optional' : 'opsional'})
                    </span>
                  </label>
                  <input
                    id="inquiry-homestay-note"
                    type="text"
                    value={form.homestayNote}
                    onChange={(e) => updateField('homestayNote', e.target.value)}
                    placeholder={
                      isEn
                        ? 'Example: traveling with young kids or elderly guests, need ground-floor room'
                        : 'Contoh: membawa anak kecil atau lansia, mohon kamar mudah diakses'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-xs sm:text-sm focus:outline-none"
                  />
                </div>

                <div className="rounded-xl bg-white/95 border border-stone-200/90 p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-forest-950">
                    <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                    <span>{isEn ? 'Homestay guide rates' : 'Tarif acuan homestay'}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-stone-600">
                    {homestays.pricing.map((rate) => (
                      <li
                        key={rate.id}
                        className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 py-0.5 border-b border-stone-100 last:border-b-0"
                      >
                        <span className="font-medium text-forest-950">
                          {rate.title}
                        </span>
                        <span className="text-stone-700">
                          <strong>{rate.price}</strong> ({rate.unit})
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-stone-500 italic pt-1">
                    {homestays.priceNote}
                  </p>
                </div>
              </fieldset>
            </ExpandablePanel>

            {/* 3b. Expandable Panel: DETAIL TRANSPORTASI PERAHU */}
            <ExpandablePanel
              id={EXPANDABLE_PANEL_IDS['Transportasi perahu']}
              isExpanded={isBoatSelected}
              panelRef={boatPanelRef}
            >
              <fieldset className="rounded-2xl bg-[#F4EFE4]/85 border border-forest-900/15 p-4 sm:p-5 space-y-4">
                <legend className="px-2.5 py-1 rounded-full bg-forest-900 text-gold-300 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Ship className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Boat Transport Details' : 'Detail Transportasi Perahu'}</span>
                </legend>

                <div className="space-y-2">
                  <span className="block text-xs font-bold text-forest-950">
                    {isEn ? 'Choose boat type' : 'Pilih jenis perahu'}{' '}
                    <span className="text-stone-500 font-normal">
                      {isEn
                        ? '(you can choose more than one)'
                        : '(boleh pilih lebih dari satu)'}
                    </span>
                  </span>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label={isEn ? 'Boat transport type' : 'Jenis transportasi perahu'}
                  >
                    {[BOAT_TYPES.GUBANG, BOAT_TYPES.CHARTER].map((type) => {
                      const active = form.boatTypes.includes(type);
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleToggleBoatType(type)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer text-left ${
                            active
                              ? 'bg-forest-900 text-white border-forest-900 shadow-sm'
                              : 'bg-white text-stone-700 border-stone-300 hover:border-forest-700'
                          }`}
                        >
                          {active && (
                            <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          )}
                          <span>{getBoatTypeLabel(type, lang)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sub-panel 1: Perahu/gubang ke danau */}
                {isGubangChecked && (
                  <div className="rounded-xl bg-white border border-stone-200 p-3.5 sm:p-4 space-y-3.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                      {getBoatTypeLabel(BOAT_TYPES.GUBANG, lang)}
                    </h4>

                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-forest-950">
                        {isEn ? 'Starting point' : 'Titik berangkat'}
                      </span>
                      <div
                        className="flex flex-wrap gap-2"
                        role="radiogroup"
                        aria-label={isEn ? 'Boat starting point' : 'Titik berangkat perahu atau gubang'}
                      >
                        {BOAT_DEPARTURE_OPTIONS.map((opt) => {
                          const active = form.boatDeparture === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => updateField('boatDeparture', opt.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                                active
                                  ? 'bg-forest-900 text-white border-forest-900'
                                  : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-forest-700'
                              }`}
                            >
                              {active && (
                                <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                              )}
                              <span>{isEn ? opt.labelEn : opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-forest-950">
                        {isEn ? 'Boat size' : 'Ukuran perahu'}{' '}
                        <span className="text-stone-500 font-normal">
                          {isEn
                            ? `(${transportation.boats.width} wide, select one or more)`
                            : `(lebar ${transportation.boats.width}, pilih satu atau lebih)`}
                        </span>
                      </span>
                      <div
                        className="flex flex-wrap gap-2"
                        role="group"
                        aria-label={isEn ? 'Boat size' : 'Ukuran perahu atau gubang'}
                      >
                        <button
                          type="button"
                          aria-pressed={form.boatSizes.includes(
                            RECOMMENDED_OPTION
                          )}
                          onClick={() =>
                            handleToggleBoatSize(RECOMMENDED_OPTION)
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            form.boatSizes.includes(RECOMMENDED_OPTION)
                              ? 'bg-forest-900 text-white border-forest-900'
                              : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-forest-700'
                          }`}
                        >
                          {form.boatSizes.includes(RECOMMENDED_OPTION) && (
                            <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          )}
                          <span>{recommendedLabel}</span>
                        </button>

                        {transportation.boats.sizes.map((boat) => {
                          const active = form.boatSizes.includes(boat.id);
                          return (
                            <button
                              key={boat.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => handleToggleBoatSize(boat.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                                active
                                  ? 'bg-forest-900 text-white border-forest-900'
                                  : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-forest-700'
                              }`}
                            >
                              {active && (
                                <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                              )}
                              <span>
                                {isEn
                                  ? `${boat.length} (fits ${boat.capacity})`
                                  : `${boat.length} (muatan ${boat.capacity})`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="max-w-xs">
                      <NumberStepper
                        id="inquiry-boat-count"
                        label={isEn ? 'Number of boats' : 'Jumlah perahu'}
                        helper={isEn ? 'Optional (0 = not sure yet)' : 'Opsional (0 = belum pasti)'}
                        value={form.boatCount}
                        min={0}
                        max={20}
                        isEn={isEn}
                        onChange={(val) => updateField('boatCount', val)}
                      />
                    </div>

                    <div className="text-xs text-stone-600 bg-[#FBF9F5] rounded-xl p-2.5 border border-stone-200/80 space-y-0.5">
                      <p className="font-medium text-forest-950">
                        {selectedBoatTariffText}
                      </p>
                      <p className="text-[11px] text-stone-500 italic">
                        {transportation.notes}
                      </p>
                    </div>
                  </div>
                )}

                {/* Sub-panel 2: Paket Susuri Danau dan Sungai */}
                {isCharterChecked && (
                  <div className="rounded-xl bg-white border border-stone-200 p-3.5 sm:p-4 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                      {getBoatTypeLabel(BOAT_TYPES.CHARTER, lang)}
                    </h4>

                    <div>
                      <label
                        htmlFor="inquiry-charter-route"
                        className="block text-xs font-semibold text-forest-950 mb-1.5"
                      >
                        {isEn ? 'Choose a route' : 'Pilih rute perjalanan'}
                      </label>
                      <select
                        id="inquiry-charter-route"
                        value={form.charterRoute}
                        onChange={(e) =>
                          updateField('charterRoute', e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF9F5] border border-stone-300 focus:border-forest-800 text-xs sm:text-sm text-forest-950 focus:outline-none"
                      >
                        <option value={OTHER_ROUTE_OPTION}>
                          {otherRouteLabel}
                        </option>
                        {transportation.charterTrips.routes.map((item) => (
                          <option key={item.no} value={item.route}>
                            {item.route} ({item.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="text-xs text-stone-600 bg-[#FBF9F5] rounded-xl p-2.5 border border-stone-200/80 space-y-0.5">
                      {matchedCharterRoute ? (
                        <p className="font-medium text-forest-950">
                          {matchedCharterRoute.route}:{' '}
                          <strong>{matchedCharterRoute.price}</strong> —{' '}
                          {isEn
                            ? 'Official package rate from the village team.'
                            : 'Tarif paket sesuai daftar pengelola.'}
                        </p>
                      ) : (
                        <p className="font-medium text-forest-950">
                          {isEn
                            ? 'Official package rates follow our price list (9 routes on the infographic).'
                            : 'Tarif paket sesuai daftar pengelola (tersedia 9 rute resmi pada infografis).'}
                        </p>
                      )}
                      <p className="text-[11px] text-stone-500 italic">
                        {transportation.notes}
                      </p>
                    </div>
                  </div>
                )}
              </fieldset>
            </ExpandablePanel>

            {/* 3c. Expandable Panel: DETAIL PENYEBERANGAN FERI LIANG ULU */}
            <ExpandablePanel
              id={EXPANDABLE_PANEL_IDS['Penyeberangan feri dengan kendaraan']}
              isExpanded={isFerrySelected}
              panelRef={ferryPanelRef}
            >
              <fieldset className="rounded-2xl bg-[#F4EFE4]/85 border border-forest-900/15 p-4 sm:p-5 space-y-4">
                <legend className="px-2.5 py-1 rounded-full bg-forest-900 text-gold-300 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5" />
                  <span>
                    {isEn ? 'Liang Ulu Ferry Crossing Details' : 'Detail Penyeberangan Feri Liang Ulu'}
                  </span>
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <NumberStepper
                    id="inquiry-ferry-cars"
                    label={isEn ? 'Cars' : 'Jumlah mobil'}
                    helper={isEn ? '4-wheel' : 'Roda empat'}
                    value={form.ferryCars}
                    min={0}
                    max={20}
                    isEn={isEn}
                    inputRef={ferryCarsInputRef}
                    hasError={Boolean(errors.ferry)}
                    onChange={(val) => {
                      updateField('ferryCars', val);
                      if (errors.ferry && (val > 0 || form.ferryMotorbikes > 0)) {
                        setErrors((prev) => ({ ...prev, ferry: '' }));
                      }
                    }}
                  />
                  <NumberStepper
                    id="inquiry-ferry-motorbikes"
                    label={isEn ? 'Motorbikes' : 'Jumlah sepeda motor'}
                    helper={isEn ? '2-wheel' : 'Roda dua'}
                    value={form.ferryMotorbikes}
                    min={0}
                    max={50}
                    isEn={isEn}
                    hasError={Boolean(errors.ferry)}
                    onChange={(val) => {
                      updateField('ferryMotorbikes', val);
                      if (errors.ferry && (val > 0 || form.ferryCars > 0)) {
                        setErrors((prev) => ({ ...prev, ferry: '' }));
                      }
                    }}
                  />
                </div>

                {errors.ferry && (
                  <p
                    id="inquiry-ferry-error"
                    role="alert"
                    className="text-xs text-red-600 font-medium"
                  >
                    {errors.ferry}
                  </p>
                )}

                <div className="rounded-xl bg-white/95 border border-stone-200/90 p-3 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-forest-950">
                    <Info className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                    <span>
                      {isEn
                        ? `Ferry guide rates (${transportation.ferry.route})`
                        : `Tarif acuan feri (${transportation.ferry.route})`}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-stone-600">
                    {transportation.ferry.tariffs.map((t, idx) => (
                      <li
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5"
                      >
                        <span>
                          {t.vehicle} ({t.tripType})
                        </span>
                        <strong className="text-forest-950">
                          {t.price} {t.unit}
                        </strong>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-stone-500 italic pt-0.5">
                    {transportation.notes}
                  </p>
                </div>
              </fieldset>
            </ExpandablePanel>
          </div>

          {/* 6. Pesan atau Pertanyaan Tambahan */}
          <div>
            <label
              htmlFor="inquiry-message"
              className="block text-xs font-bold uppercase tracking-wider text-forest-950 mb-1.5"
            >
              {isEn ? 'Additional Questions or Notes' : 'Pesan atau Pertanyaan Tambahan'}{' '}
              <span className="text-stone-400 font-normal lowercase">
                ({isEn ? 'optional' : 'opsional'})
              </span>
            </label>
            <textarea
              id="inquiry-message"
              rows={2}
              value={form.additionalMessage}
              onChange={(e) => updateField('additionalMessage', e.target.value)}
              placeholder={
                isEn
                  ? 'Write any special questions about routes, lake water level, homestays, or local food...'
                  : 'Tuliskan pertanyaan khusus mengenai rute, kondisi air danau, homestay, atau kuliner...'
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 focus:border-forest-800 text-sm focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Footer Tombol Aksi */}
        <div className="px-4 sm:px-7 py-4 bg-white border-t border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleSkipDirectChat}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-stone-600 hover:text-forest-950 hover:bg-stone-100 transition-colors order-2 sm:order-1 cursor-pointer"
          >
            <span>{isEn ? 'Skip & Chat Directly' : 'Lewati dan Chat Langsung'}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-forest-900 hover:bg-forest-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all order-1 sm:order-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{isEn ? 'Send via WhatsApp' : 'Kirim via WhatsApp'}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function InquiryFormModal({
  isOpen,
  onClose,
  context = '',
}) {
  const { lang } = useLanguage();
  if (!isOpen) return null;

  return (
    <InquiryFormModalContent
      key={`${lang}-${context || 'default'}`}
      context={context}
      onClose={onClose}
    />
  );
}
