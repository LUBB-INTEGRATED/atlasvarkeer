'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
} from 'lucide-react';
import { useCms, formatPhoneHref, formatMailHref } from '@/cms/CmsContext';
import {
  CLEANING_PAGE_CONTENT_NL,
  CLEANING_PAGE_CONTENT_EN,
} from '@/cms/cleaningDefaults';
import { getLocalizedPath } from '@/i18n/routes';
import { AtlasPhoto } from '@/components/AtlasPhoto';
import { SwooshUnderline } from '@/components/AtlasLogo';
import {
  HeroReveal,
  Reveal,
  AccentDrawLine,
} from '@/components/MotionPrimitives';
import { FadeIn } from '@/components/SharedSections';
import { CleaningQuoteForm } from '@/components/CleaningQuoteForm';

function CleaningPageInner() {
  const { services, settings, locale } = useCms();
  const isEn = locale === 'en';
  const copy = isEn ? CLEANING_PAGE_CONTENT_EN : CLEANING_PAGE_CONTENT_NL;

  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('dienst') || searchParams.get('service') || '';

  const cleaningServices = [...services]
    .filter((s) => s.status === 'published' && s.group === 'schoonmaak')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const matchedParamSlug = serviceParam
    ? cleaningServices.find(
        (s) => s.slug === serviceParam || s.slugEn === serviceParam
      )?.slug || ''
    : '';

  const [manualSlugs, setManualSlugs] = useState<string[] | null>(null);
  const selectedSlugs =
    manualSlugs !== null
      ? manualSlugs
      : matchedParamSlug
      ? [matchedParamSlug]
      : [];

  const handleToggleService = (slug: string) => {
    setManualSlugs((prev) => {
      const base =
        prev !== null ? prev : matchedParamSlug ? [matchedParamSlug] : [];
      return base.includes(slug)
        ? base.filter((item) => item !== slug)
        : [...base, slug];
    });
  };

  const handleClearSelection = () => {
    setManualSlugs([]);
  };

  const handleSelectAndScrollToForm = (slug?: string) => {
    if (slug) {
      setManualSlugs((prev) => {
        const base =
          prev !== null ? prev : matchedParamSlug ? [matchedParamSlug] : [];
        return base.includes(slug) ? base : [slug, ...base];
      });
    }
    const formEl = document.getElementById('offerte-schoonmaak');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const heroServicePhoto =
    cleaningServices[0]?.cardImage?.url ||
    '/assets/images/cleaning_office_interior_1798447831732.jpg';

  return (
    <div className="bg-white">
      {/* 1. LIGHT EDITORIAL HERO */}
      <section className="relative bg-white overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-neutral-200/80">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-atlas-grid-light opacity-50 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <HeroReveal delay={0.04} y={12}>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-8 h-0.5 bg-atlas-orange rounded-full"
                  />
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-atlas-orange">
                    {copy.eyebrow}
                  </p>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.12} y={20}>
                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-atlas-black tracking-tight leading-[1.08] text-balance">
                  {copy.title}
                </h1>
                <div className="max-w-[220px] mt-1">
                  <SwooshUnderline delay={0.35} />
                </div>
              </HeroReveal>

              <HeroReveal delay={0.2} y={16}>
                <p className="text-base sm:text-lg text-atlas-ink/90 leading-relaxed max-w-2xl">
                  {copy.intro}
                </p>
              </HeroReveal>

              <HeroReveal delay={0.28} y={16}>
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => handleSelectAndScrollToForm()}
                    className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-md whitespace-nowrap"
                  >
                    <span>{copy.primaryCtaLabel}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2.25}
                    />
                  </button>

                  <Link
                    href={getLocalizedPath('contact', locale)}
                    className="inline-flex items-center gap-2 bg-white hover:bg-atlas-black hover:text-white text-atlas-black border-2 border-atlas-black font-bold text-sm sm:text-base px-6 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <span>{copy.secondaryCtaLabel}</span>
                  </Link>
                </div>
              </HeroReveal>
            </div>

            <div className="lg:col-span-5">
              <HeroReveal delay={0.22} y={24}>
                <div className="rounded-[24px] overflow-hidden border border-neutral-200 shadow-lg bg-atlas-grey aspect-[4/3]">
                  <AtlasPhoto
                    src={heroServicePhoto}
                    alt={copy.title}
                    priority
                    className="w-full h-full"
                  />
                </div>
              </HeroReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 7 CLEANING SERVICES */}
      <section className="bg-atlas-grey py-16 md:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12 md:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
              {copy.servicesSectionEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black tracking-tight text-balance">
              {copy.servicesSectionTitle}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {cleaningServices.map((service, index) => {
              const imgUrl = service.cardImage?.url || service.imageUrl;
              const imgAlt = service.cardImage?.alt || service.imageAlt || service.title;
              const num = String(index + 1).padStart(2, '0');

              return (
                <FadeIn
                  key={service.id || service.slug}
                  delay={index * 0.05}
                  className={
                    cleaningServices.length === 7 && index === 6
                      ? 'md:col-span-2 lg:col-span-1'
                      : ''
                  }
                >
                  <article className="group bg-white rounded-[20px] border border-neutral-200/90 hover:border-atlas-orange/50 overflow-hidden shadow-xs hover:shadow-[0_18px_40px_-16px_rgba(17,17,17,0.14)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                    <Link
                      href={getLocalizedPath('serviceDetail', locale, service.slug)}
                      className="block aspect-[16/10] w-full overflow-hidden relative"
                    >
                      <AtlasPhoto
                        src={imgUrl}
                        alt={imgAlt}
                        className="w-full h-full"
                        imgClassName="group-hover:scale-106 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-atlas-orange scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                      />
                    </Link>

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <p className="text-xs font-bold text-atlas-orange tabular-nums mb-1.5">
                          {num}
                        </p>
                        <Link
                          href={getLocalizedPath('serviceDetail', locale, service.slug)}
                        >
                          <h3 className="text-xl font-extrabold text-atlas-black group-hover:text-atlas-orange transition-colors leading-snug">
                            {service.title}
                          </h3>
                        </Link>
                        <p className="mt-2.5 text-sm text-atlas-ink/85 leading-relaxed">
                          {service.oneLiner}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => handleSelectAndScrollToForm(service.slug)}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-atlas-orange hover:text-atlas-orange-dark transition-colors"
                        >
                          <span>{copy.primaryCtaLabel}</span>
                          <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
                        </button>

                        <Link
                          href={getLocalizedPath('serviceDetail', locale, service.slug)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-atlas-black transition-colors"
                        >
                          <span>{isEn ? 'Details' : 'Meer info'}</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ZO WERKEN WIJ (EXACT 4 CLEANING STEPS) */}
      <section className="bg-white py-16 md:py-24 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12 md:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
              {copy.workflowEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black tracking-tight text-balance">
              {copy.workflowTitle}
            </h2>
          </Reveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-[2px] bg-neutral-200/80 z-0"
            >
              <AccentDrawLine
                delay={0.2}
                className="w-full h-full bg-gradient-to-r from-atlas-orange via-atlas-orange/70 to-atlas-orange/30"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {copy.workflowSteps.map((step, index) => (
                <FadeIn key={step.number} delay={index * 0.08}>
                  <div className="group bg-atlas-grey hover:bg-white rounded-[20px] p-7 h-full border border-neutral-200/80 hover:border-atlas-orange/45 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-atlas-orange-soft group-hover:bg-atlas-orange text-atlas-orange group-hover:text-white text-xl font-black tabular-nums transition-colors duration-300">
                          {step.number}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                          {isEn ? `Step ${index + 1}` : `Stap ${index + 1}`}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-atlas-black group-hover:text-atlas-orange transition-colors">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-atlas-ink/85 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEDICATED CLEANING QUOTE FORM */}
      <section
        id="offerte-schoonmaak"
        className="bg-atlas-grey py-16 md:py-24 scroll-mt-24 border-b border-neutral-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-4 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                  {copy.formEyebrow}
                </p>
                <h2 className="text-3xl font-extrabold text-atlas-black tracking-tight text-balance">
                  {copy.formTitle}
                </h2>
                <p className="mt-3 text-base text-atlas-ink/85 leading-relaxed">
                  {copy.formIntro}
                </p>
              </div>

              {(settings.phoneDisplay || settings.emailGeneral) && (
                <div className="bg-white rounded-[20px] p-6 border border-neutral-200 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-atlas-orange">
                    {isEn ? 'Direct contact' : 'Direct contact'}
                  </p>
                  {settings.phoneDisplay && (
                    <a
                      href={formatPhoneHref(settings.phoneDisplay)}
                      className="flex items-center gap-3 text-sm font-bold text-atlas-black hover:text-atlas-orange transition-colors"
                    >
                      <span className="w-9 h-9 rounded-xl bg-atlas-orange-soft text-atlas-orange flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" strokeWidth={2} />
                      </span>
                      <span>{settings.phoneDisplay}</span>
                    </a>
                  )}
                  {settings.emailGeneral && (
                    <a
                      href={formatMailHref(settings.emailGeneral)}
                      className="flex items-center gap-3 text-sm font-semibold text-atlas-ink hover:text-atlas-orange transition-colors break-all"
                    >
                      <span className="w-9 h-9 rounded-xl bg-atlas-orange-soft text-atlas-orange flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" strokeWidth={2} />
                      </span>
                      <span>{settings.emailGeneral}</span>
                    </a>
                  )}
                </div>
              )}
            </Reveal>

            <div className="lg:col-span-8">
              <CleaningQuoteForm
                selectedSlugs={selectedSlugs}
                onToggleService={handleToggleService}
                onClearSelection={handleClearSelection}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. AFSLUITING & KNOPPEN */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-atlas-grey rounded-[24px] p-8 sm:p-12 border border-neutral-200 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl space-y-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-atlas-black tracking-tight text-balance">
                  {copy.closingTitle}
                </h2>
                <p className="text-base text-atlas-ink/85 leading-relaxed">
                  {copy.closingText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSelectAndScrollToForm()}
                  className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-md whitespace-nowrap"
                >
                  <span>{copy.primaryCtaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.25}
                  />
                </button>
                <Link
                  href={getLocalizedPath('contact', locale)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-atlas-black hover:text-white text-atlas-black border-2 border-atlas-black font-bold text-sm sm:text-base px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>{copy.secondaryCtaLabel}</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default function CleaningPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-white flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-atlas-orange border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <CleaningPageInner />
    </Suspense>
  );
}
