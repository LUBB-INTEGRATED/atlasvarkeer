'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Check,
  CheckCircle2,
  AlertCircle,
  Upload,
  X,
  ArrowUpRight,
  ImageIcon,
} from 'lucide-react';
import { useCms } from '@/cms/CmsContext';
import { processImageFileToDataUrl } from '@/cms/localStore';
import { getLocalizedPath } from '@/i18n/routes';

interface UploadedPhoto {
  id: string;
  name: string;
  sizeBytes: number;
  type: string;
  dataUrl: string;
}

interface CleaningQuoteFormProps {
  selectedSlugs?: string[];
  onToggleService?: (slug: string) => void;
  onClearSelection?: () => void;
}

export function CleaningQuoteForm({
  selectedSlugs: controlledSlugs,
  onToggleService,
  onClearSelection,
}: CleaningQuoteFormProps) {
  const { services, submitPublicForm, locale } = useCms();
  const isEn = locale === 'en';

  const cleaningServices = [...services]
    .filter((s) => s.status === 'published' && s.group === 'schoonmaak')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const [bedrijfsnaam, setBedrijfsnaam] = useState('');
  const [naamContactpersoon, setNaamContactpersoon] = useState('');
  const [telefoonnummer, setTelefoonnummer] = useState('');
  const [emailadres, setEmailadres] = useState('');
  const [plaats, setPlaats] = useState('');
  const [internalSlugs, setInternalSlugs] = useState<string[]>([]);
  const selectedSlugs = controlledSlugs ?? internalSlugs;

  const [geschatteOppervlakte, setGeschatteOppervlakte] = useState('');
  const [gewensteFrequentie, setGewensteFrequentie] = useState(() =>
    isEn ? 'One-off cleaning' : 'Eenmalig'
  );
  const [gewensteStartdatum, setGewensteStartdatum] = useState('');
  const [toelichting, setToelichting] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const toggleService = (slug: string) => {
    if (onToggleService) {
      onToggleService(slug);
    } else {
      setInternalSlugs((prev) =>
        prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
      );
    }
    setErrors((prev) => {
      if (!prev.typeSchoonmaak) return prev;
      const copy = { ...prev };
      delete copy.typeSchoonmaak;
      return copy;
    });
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remainingSlots = Math.max(0, 5 - photos.length);
    const toProcess = files
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, remainingSlots);

    if (toProcess.length === 0) {
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setUploadingPhotos(true);
    try {
      const processed: UploadedPhoto[] = [];
      for (const file of toProcess) {
        const res = await processImageFileToDataUrl(file, true);
        processed.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          sizeBytes: res.sizeBytes,
          type: file.type || 'image/jpeg',
          dataUrl: res.dataUrl,
        });
      }
      setPhotos((prev) => [...prev, ...processed].slice(0, 5));
    } finally {
      setUploadingPhotos(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!bedrijfsnaam.trim()) {
      nextErrors.bedrijfsnaam = isEn
        ? 'Enter your company or organisation name.'
        : 'Vul uw bedrijfs- of organisatienaam in.';
    }
    if (!naamContactpersoon.trim()) {
      nextErrors.naamContactpersoon = isEn
        ? 'Enter the contact person name.'
        : 'Vul de naam van de contactpersoon in.';
    }
    if (!telefoonnummer.trim() || telefoonnummer.trim().length < 8) {
      nextErrors.telefoonnummer = isEn
        ? 'Enter a valid phone number.'
        : 'Vul een geldig telefoonnummer in.';
    }
    if (!emailadres.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailadres)) {
      nextErrors.emailadres = isEn
        ? 'Enter a valid email address.'
        : 'Vul een geldig e-mailadres in.';
    }
    if (!plaats.trim()) {
      nextErrors.plaats = isEn
        ? 'Enter the city or location.'
        : 'Vul de plaats in.';
    }
    if (selectedSlugs.length === 0) {
      nextErrors.typeSchoonmaak = isEn
        ? 'Select at least one cleaning service.'
        : 'Kies minimaal één type schoonmaak.';
    }
    if (!privacyAccepted) {
      nextErrors.privacyAccepted = isEn
        ? 'Please accept the privacy policy to submit your request.'
        : 'Ga akkoord met het privacybeleid om uw aanvraag te versturen.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      const selectedTitles = selectedSlugs.map((slug) => {
        const match = cleaningServices.find(
          (s) => s.slug === slug || s.slugEn === slug
        );
        return match?.title || slug;
      });

      const payload: Record<string, unknown> = {
        categorie: 'Schoonmaak',
        bedrijf: bedrijfsnaam.trim(),
        locatie: plaats.trim(),
        typeSchoonmaak: selectedTitles,
        gekozenDiensten: selectedSlugs,
        geschatteOppervlakte: geschatteOppervlakte.trim() || undefined,
        schoonmaakFrequentie: gewensteFrequentie,
        uitvoerdatum: gewensteStartdatum || undefined,
        toelichting: toelichting.trim() || undefined,
        ...(photos.length > 0
          ? {
              attachments: photos.map((p) => ({
                name: p.name,
                sizeBytes: p.sizeBytes,
                type: p.type,
                dataUrl: p.dataUrl,
              })),
            }
          : {}),
        privacyAccepted,
      };

      await submitPublicForm({
        type: 'quote',
        name: naamContactpersoon.trim(),
        email: emailadres.trim(),
        phone: telefoonnummer.trim(),
        payload,
      });

      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setBedrijfsnaam('');
    setNaamContactpersoon('');
    setTelefoonnummer('');
    setEmailadres('');
    setPlaats('');
    if (onClearSelection) {
      onClearSelection();
    } else {
      setInternalSlugs([]);
    }
    setGeschatteOppervlakte('');
    setGewensteFrequentie(isEn ? 'One-off cleaning' : 'Eenmalig');
    setGewensteStartdatum('');
    setToelichting('');
    setPhotos([]);
    setPrivacyAccepted(false);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    const selectedTitles = selectedSlugs.map(
      (slug) =>
        cleaningServices.find((s) => s.slug === slug || s.slugEn === slug)
          ?.title || slug
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white rounded-[24px] p-8 sm:p-12 border border-neutral-200 shadow-sm text-center space-y-5"
      >
        <div className="w-16 h-16 rounded-full bg-atlas-orange text-white flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-9 h-9" strokeWidth={2} />
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-atlas-black tracking-tight">
          {isEn
            ? 'Thank you for your cleaning request'
            : 'Bedankt voor uw schoonmaakaanvraag'}
        </h3>
        <p className="text-base text-atlas-ink/85 max-w-xl mx-auto leading-relaxed">
          {isEn
            ? 'We have received your details and cleaning requirements. We will contact you to discuss your location, wishes and schedule.'
            : 'Wij hebben uw gegevens en schoonmaakwensen ontvangen. Wij nemen contact met u op om uw locatie, wensen en planning te bespreken.'}
        </p>

        <div className="bg-atlas-grey rounded-2xl p-6 max-w-lg mx-auto text-left text-sm space-y-2 border border-neutral-200">
          <p className="font-bold text-atlas-black">
            {isEn ? 'Summary of your request:' : 'Samenvatting van uw aanvraag:'}
          </p>
          <p className="text-atlas-ink">
            <span className="text-neutral-500">
              {isEn ? 'Company name: ' : 'Bedrijfsnaam: '}
            </span>
            {bedrijfsnaam}
          </p>
          <p className="text-atlas-ink">
            <span className="text-neutral-500">
              {isEn ? 'Location: ' : 'Plaats: '}
            </span>
            {plaats}
          </p>
          <p className="text-atlas-ink">
            <span className="text-neutral-500">
              {isEn ? 'Type of cleaning: ' : 'Type schoonmaak: '}
            </span>
            {selectedTitles.join(', ')}
          </p>
          <p className="text-atlas-ink">
            <span className="text-neutral-500">
              {isEn ? 'Desired frequency: ' : 'Gewenste frequentie: '}
            </span>
            {gewensteFrequentie}
          </p>
          {geschatteOppervlakte && (
            <p className="text-atlas-ink">
              <span className="text-neutral-500">
                {isEn ? 'Estimated area (m²): ' : 'Geschatte oppervlakte (m²): '}
              </span>
              {geschatteOppervlakte}
            </p>
          )}
          {photos.length > 0 && (
            <p className="text-atlas-ink">
              <span className="text-neutral-500">
                {isEn ? 'Attached photos: ' : 'Toegevoegde foto’s: '}
              </span>
              {photos.length}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-2 bg-atlas-black hover:bg-neutral-800 text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
          >
            {isEn ? 'Submit another request' : 'Nieuwe aanvraag versturen'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-[24px] p-6 sm:p-10 border border-neutral-200 shadow-sm space-y-6"
    >
      {/* Row 1: Bedrijfsnaam / Naam contactpersoon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="cln-bedrijfsnaam"
            className="block text-sm font-bold text-atlas-black mb-1.5"
          >
            {isEn ? 'Company name' : 'Bedrijfsnaam'} *
          </label>
          <input
            id="cln-bedrijfsnaam"
            type="text"
            value={bedrijfsnaam}
            onChange={(e) => setBedrijfsnaam(e.target.value)}
            placeholder={
              isEn ? 'Company or organisation name' : 'Naam van uw bedrijf of organisatie'
            }
            className={`w-full rounded-xl border px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors ${
              errors.bedrijfsnaam ? 'border-red-500' : 'border-neutral-300'
            }`}
          />
          {errors.bedrijfsnaam && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.bedrijfsnaam}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cln-contactpersoon"
            className="block text-sm font-bold text-atlas-black mb-1.5"
          >
            {isEn ? 'Contact person' : 'Naam contactpersoon'} *
          </label>
          <input
            id="cln-contactpersoon"
            type="text"
            value={naamContactpersoon}
            onChange={(e) => setNaamContactpersoon(e.target.value)}
            placeholder={isEn ? 'Full name' : 'Voor- en achternaam'}
            className={`w-full rounded-xl border px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors ${
              errors.naamContactpersoon ? 'border-red-500' : 'border-neutral-300'
            }`}
          />
          {errors.naamContactpersoon && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.naamContactpersoon}</span>
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Telefoonnummer / E-mailadres */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="cln-telefoon"
            className="block text-sm font-bold text-atlas-black mb-1.5"
          >
            {isEn ? 'Phone number' : 'Telefoonnummer'} *
          </label>
          <input
            id="cln-telefoon"
            type="tel"
            value={telefoonnummer}
            onChange={(e) => setTelefoonnummer(e.target.value)}
            placeholder="+31 6 12345678"
            className={`w-full rounded-xl border px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors ${
              errors.telefoonnummer ? 'border-red-500' : 'border-neutral-300'
            }`}
          />
          {errors.telefoonnummer && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.telefoonnummer}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cln-email"
            className="block text-sm font-bold text-atlas-black mb-1.5"
          >
            {isEn ? 'Email address' : 'E-mailadres'} *
          </label>
          <input
            id="cln-email"
            type="email"
            value={emailadres}
            onChange={(e) => setEmailadres(e.target.value)}
            placeholder="naam@bedrijf.nl"
            className={`w-full rounded-xl border px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors ${
              errors.emailadres ? 'border-red-500' : 'border-neutral-300'
            }`}
          />
          {errors.emailadres && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.emailadres}</span>
            </p>
          )}
        </div>
      </div>

      {/* Row 3: Plaats */}
      <div>
        <label
          htmlFor="cln-plaats"
          className="block text-sm font-bold text-atlas-black mb-1.5"
        >
          {isEn ? 'City / Location' : 'Plaats'} *
        </label>
        <input
          id="cln-plaats"
          type="text"
          value={plaats}
          onChange={(e) => setPlaats(e.target.value)}
          placeholder={isEn ? 'e.g. Amsterdam, Utrecht, Rotterdam' : 'Bijv. Amsterdam, Utrecht, Rotterdam'}
          className={`w-full rounded-xl border px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors ${
            errors.plaats ? 'border-red-500' : 'border-neutral-300'
          }`}
        />
        {errors.plaats && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.plaats}</span>
          </p>
        )}
      </div>

      {/* Row 4: Type schoonmaak (7 interactive service buttons) */}
      <div>
        <span className="block text-sm font-bold text-atlas-black mb-2">
          {isEn ? 'Type of cleaning' : 'Type schoonmaak'} *
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {cleaningServices.map((srv) => {
            const checked = selectedSlugs.includes(srv.slug);
            return (
              <button
                key={srv.id || srv.slug}
                type="button"
                onClick={() => toggleService(srv.slug)}
                aria-pressed={checked}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm font-semibold transition-all duration-150 ${
                  checked
                    ? 'bg-atlas-orange-soft border-atlas-orange text-atlas-black shadow-xs'
                    : 'bg-white border-neutral-200 text-atlas-ink hover:border-atlas-orange/50 hover:bg-atlas-grey/50'
                }`}
              >
                <span className="leading-snug">{srv.title}</span>
                <span
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                    checked
                      ? 'bg-atlas-orange border-atlas-orange text-white'
                      : 'border-neutral-300 bg-white'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
        {errors.typeSchoonmaak && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.typeSchoonmaak}</span>
          </p>
        )}
      </div>

      {/* Row 5: Geschatte oppervlakte (m²) / Gewenste frequentie */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="cln-oppervlakte"
            className="block text-sm font-bold text-atlas-black mb-1.5"
          >
            {isEn ? 'Estimated area (m²)' : 'Geschatte oppervlakte (m²)'}
          </label>
          <input
            id="cln-oppervlakte"
            type="text"
            value={geschatteOppervlakte}
            onChange={(e) => setGeschatteOppervlakte(e.target.value)}
            placeholder={isEn ? 'e.g. 350 m² or 12 rooms' : 'Bijv. 350 m² of 12 ruimtes'}
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="cln-frequentie"
            className="block text-sm font-bold text-atlas-black mb-1.5"
          >
            {isEn ? 'Desired frequency' : 'Gewenste frequentie'}
          </label>
          <select
            id="cln-frequentie"
            value={gewensteFrequentie}
            onChange={(e) => setGewensteFrequentie(e.target.value)}
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors"
          >
            <option value={isEn ? 'One-off cleaning' : 'Eenmalig'}>
              {isEn ? 'One-off cleaning' : 'Eenmalig'}
            </option>
            <option value={isEn ? 'Daily' : 'Dagelijks'}>
              {isEn ? 'Daily' : 'Dagelijks'}
            </option>
            <option value={isEn ? 'Multiple times per week' : 'Meerdere keren per week'}>
              {isEn ? 'Multiple times per week' : 'Meerdere keren per week'}
            </option>
            <option value={isEn ? 'Weekly' : 'Wekelijks'}>
              {isEn ? 'Weekly' : 'Wekelijks'}
            </option>
            <option value={isEn ? 'Bi-weekly / Monthly' : 'Tweewekelijks / Maandelijks'}>
              {isEn ? 'Bi-weekly / Monthly' : 'Tweewekelijks / Maandelijks'}
            </option>
            <option value={isEn ? 'To be discussed' : 'In overleg'}>
              {isEn ? 'To be discussed' : 'In overleg'}
            </option>
          </select>
        </div>
      </div>

      {/* Row 6: Gewenste startdatum */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="cln-startdatum"
            className="block text-sm font-bold text-atlas-black mb-1.5"
          >
            {isEn ? 'Preferred start date' : 'Gewenste startdatum'}
          </label>
          <input
            id="cln-startdatum"
            type="date"
            value={gewensteStartdatum}
            onChange={(e) => setGewensteStartdatum(e.target.value)}
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors"
          />
        </div>
      </div>

      {/* Row 7: Toelichting */}
      <div>
        <label
          htmlFor="cln-toelichting"
          className="block text-sm font-bold text-atlas-black mb-1.5"
        >
          {isEn ? 'Additional notes' : 'Toelichting'}
        </label>
        <textarea
          id="cln-toelichting"
          rows={4}
          value={toelichting}
          onChange={(e) => setToelichting(e.target.value)}
          placeholder={
            isEn
              ? 'Tell us about your location, preferred times or specific cleaning requirements...'
              : 'Vertel ons iets over uw locatie, gewenste tijden of specifieke schoonmaakwensen...'
          }
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-atlas-black bg-white focus:outline-none focus:ring-2 focus:ring-atlas-orange/40 focus:border-atlas-orange transition-colors resize-y"
        />
      </div>

      {/* Row 8: Foto's toevoegen (optioneel) */}
      <div>
        <label className="block text-sm font-bold text-atlas-black mb-1.5">
          {isEn ? 'Add photos (optional)' : 'Foto’s toevoegen (optioneel)'}
        </label>
        <div className="rounded-xl border border-dashed border-neutral-300 hover:border-atlas-orange/60 bg-atlas-grey/50 p-4 transition-colors">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="hidden"
            id="cln-photos-input"
          />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-atlas-ink/80">
              <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-atlas-orange shrink-0">
                <ImageIcon className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <p className="font-semibold text-atlas-black">
                  {isEn
                    ? 'Upload photos of the location (max. 5 images)'
                    : 'Upload foto’s van de locatie (max. 5 afbeeldingen)'}
                </p>
                <p className="text-xs text-neutral-500">
                  {isEn
                    ? 'JPG, PNG or WebP — helps us prepare an accurate quote.'
                    : 'JPG, PNG of WebP — helpt ons bij het opstellen van een passende offerte.'}
                </p>
              </div>
            </div>

            <label
              htmlFor="cln-photos-input"
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                photos.length >= 5 || uploadingPhotos
                  ? 'bg-neutral-100 text-neutral-400 border-neutral-200 pointer-events-none'
                  : 'bg-white hover:bg-atlas-orange-soft text-atlas-black border-neutral-300 hover:border-atlas-orange'
              }`}
            >
              <Upload className="w-4 h-4 text-atlas-orange" strokeWidth={2} />
              <span>
                {uploadingPhotos
                  ? isEn
                    ? 'Processing...'
                    : 'Verwerken...'
                  : isEn
                  ? 'Choose photos'
                  : 'Foto’s kiezen'}
              </span>
            </label>
          </div>

          {photos.length > 0 && (
            <div className="mt-4 pt-4 border-t border-neutral-200 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="relative group rounded-xl overflow-hidden border border-neutral-200 bg-white aspect-[4/3]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.dataUrl}
                    alt={photo.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(photo.id)}
                    aria-label={isEn ? `Remove ${photo.name}` : `Verwijder ${photo.name}`}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-atlas-black/80 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={2.25} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Privacy Checkbox */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={privacyAccepted}
            onChange={(e) => setPrivacyAccepted(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-neutral-300 text-atlas-orange focus:ring-atlas-orange"
          />
          <span className="text-xs sm:text-sm text-atlas-ink/85 leading-relaxed">
            {isEn ? (
              <>
                I agree that Atlas Holland B.V. uses these details to process my
                cleaning quote request in accordance with the{' '}
                <Link
                  href={getLocalizedPath('privacy', locale)}
                  className="font-semibold text-atlas-orange underline"
                >
                  privacy policy
                </Link>
                .
              </>
            ) : (
              <>
                Ik ga ermee akkoord dat Atlas Holland B.V. mijn gegevens gebruikt om
                deze schoonmaakaanvraag te behandelen volgens het{' '}
                <Link
                  href={getLocalizedPath('privacy', locale)}
                  className="font-semibold text-atlas-orange underline"
                >
                  privacybeleid
                </Link>
                .
              </>
            )}
          </span>
        </label>
        {errors.privacyAccepted && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.privacyAccepted}</span>
          </p>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="group btn-atlas-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark disabled:opacity-60 text-white font-bold text-base px-8 py-4 rounded-full shadow-md"
        >
          <span>
            {submitting
              ? isEn
                ? 'Sending...'
                : 'Versturen...'
              : isEn
              ? 'Submit request'
              : 'Verstuur aanvraag'}
          </span>
          <ArrowUpRight
            className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.25}
          />
        </button>
      </div>
    </form>
  );
}
