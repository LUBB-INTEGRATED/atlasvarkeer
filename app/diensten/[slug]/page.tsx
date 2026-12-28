'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { Check, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { useCms } from '@/cms/CmsContext';
import {
  CLEANING_PAGE_CONTENT_NL,
  CLEANING_PAGE_CONTENT_EN,
} from '@/cms/cleaningDefaults';
import { getLocalizedPath } from '@/i18n/routes';
import { PUBLIC_UI } from '@/i18n/dictionary';
import { AtlasPhoto } from '@/components/AtlasPhoto';
import { SwooshUnderline } from '@/components/AtlasLogo';
import {
  HeroReveal,
  Reveal,
  AccentDrawLine,
} from '@/components/MotionPrimitives';
import {
  PageHero,
  CtaBand,
  ProcessSteps,
  FaqAccordion,
  ServiceCard,
  DynamicIcon,
  FadeIn,
} from '@/components/SharedSections';

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { services, adminUser, locale } = useCms();
  const ui = PUBLIC_UI[locale];
  const isEn = locale === 'en';

  const service = services.find(
    (s) =>
      (s.slug === slug || s.slugEn === slug) &&
      (s.status === 'published' || Boolean(adminUser))
  );

  if (!service) {
    return (
      <div className="min-h-[60vh] bg-atlas-grey flex items-center justify-center px-4 py-20">
        <div className="bg-white rounded-[24px] p-8 sm:p-12 border border-neutral-200 max-w-lg text-center space-y-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange">
            {isEn ? 'SERVICE NOT FOUND' : 'DIENST NIET GEVONDEN'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-atlas-black">
            {isEn
              ? 'This service does not exist or is not published'
              : 'Deze dienst bestaat niet of is niet gepubliceerd'}
          </h1>
          <p className="text-sm sm:text-base text-atlas-ink/80">
            {isEn
              ? 'View our complete overview of services.'
              : 'Bekijk ons volledige overzicht van diensten.'}
          </p>
          <div className="pt-2">
            <Link
              href={getLocalizedPath('services', locale)}
              className="inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{ui.services.backToServices}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isCleaning = service.group === 'schoonmaak';
  const cleaningCopy = isEn ? CLEANING_PAGE_CONTENT_EN : CLEANING_PAGE_CONTENT_NL;

  const relatedServices = service.relatedSlugs
    .map((relSlug) =>
      services.find(
        (s) =>
          (s.slug === relSlug || s.slugEn === relSlug) &&
          s.status === 'published' &&
          (!isCleaning || s.group === 'schoonmaak')
      )
    )
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const heroImgUrl = service.heroImage?.url || service.cardImage?.url || service.imageUrl;
  const heroImgAlt = service.heroImage?.alt || service.cardImage?.alt || service.imageAlt || service.title;
  const quoteHref = isCleaning
    ? isEn
      ? `/en/cleaning?service=${service.slug}#offerte-schoonmaak`
      : `/schoonmaak?dienst=${service.slug}#offerte-schoonmaak`
    : isEn
    ? `/en/request-quote?service=${service.slug}`
    : `/offerte-aanvragen?dienst=${service.slug}`;

  return (
    <div>
      {service.status === 'draft' && (
        <div className="bg-atlas-orange text-white px-4 py-2.5 text-center text-xs sm:text-sm font-bold">
          {isEn
            ? 'Preview (Draft service — visible to administrators only)'
            : 'Voorvertoning (Conceptdienst — alleen zichtbaar voor beheerders)'}
        </div>
      )}

      {isCleaning ? (
        /* LIGHT CLEANING DETAIL HERO (no traffic copy, no unconfirmed claims) */
        <section className="relative bg-white overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20 border-b border-neutral-200/80">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-atlas-grid-light opacity-50 pointer-events-none"
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="mb-6">
              <Link
                href={getLocalizedPath('cleaning', locale)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-neutral-500 hover:text-atlas-orange transition-colors"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} />
                <span>
                  {isEn ? 'Back to Cleaning overview' : 'Terug naar Schoonmaak'}
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <HeroReveal delay={0.04} y={12}>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-7 h-0.5 bg-atlas-orange rounded-full"
                    />
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-atlas-orange">
                      {cleaningCopy.eyebrow}
                    </p>
                  </div>
                </HeroReveal>

                <HeroReveal delay={0.12} y={20}>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-atlas-black tracking-tight leading-[1.1] text-balance">
                    {service.title}
                  </h1>
                  <div className="max-w-[180px] mt-1">
                    <SwooshUnderline delay={0.3} />
                  </div>
                </HeroReveal>

                <HeroReveal delay={0.2} y={14}>
                  <p className="text-base sm:text-lg text-atlas-ink/90 leading-relaxed max-w-2xl">
                    {service.heroPromise}
                  </p>
                </HeroReveal>

                <HeroReveal delay={0.28} y={14}>
                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <Link
                      href={quoteHref}
                      className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-md whitespace-nowrap"
                    >
                      <span>{cleaningCopy.primaryCtaLabel}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2.25}
                      />
                    </Link>
                    <Link
                      href={getLocalizedPath('contact', locale)}
                      className="inline-flex items-center gap-2 bg-white hover:bg-atlas-black hover:text-white text-atlas-black border-2 border-atlas-black font-bold text-sm sm:text-base px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap"
                    >
                      <span>{cleaningCopy.secondaryCtaLabel}</span>
                    </Link>
                  </div>
                </HeroReveal>
              </div>

              <div className="lg:col-span-5">
                <HeroReveal delay={0.22} y={20}>
                  <div className="rounded-[22px] overflow-hidden border border-neutral-200 shadow-lg bg-atlas-grey aspect-[16/10]">
                    <AtlasPhoto
                      src={heroImgUrl}
                      alt={heroImgAlt}
                      priority
                      className="w-full h-full"
                    />
                  </div>
                </HeroReveal>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <PageHero
          eyebrow={isEn ? 'OUR SERVICES' : 'ONZE DIENSTEN'}
          titleLine1={service.title}
          subtitle={service.heroPromise}
          imageUrl={heroImgUrl}
          imageAlt={heroImgAlt}
          primaryCta={{
            label: ui.nav.requestQuote,
            href: quoteHref,
          }}
          showPhoneCta
        />
      )}

      {/* WAT WIJ DOEN */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange">
                {ui.services.whatWeDo}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black tracking-tight text-balance">
                {isCleaning
                  ? service.title
                  : (
                    <>
                      Specialist in{' '}
                      <span className="text-atlas-orange">
                        {service.title.toLowerCase()}
                      </span>
                    </>
                  )}
              </h2>
              {service.whatWeDoParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base sm:text-lg text-atlas-ink/90 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4">
                <Link
                  href={quoteHref}
                  className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-sm"
                >
                  <span>
                    {isCleaning
                      ? cleaningCopy.primaryCtaLabel
                      : isEn
                      ? `Request ${service.title.toLowerCase()} now`
                      : `Direct ${service.title.toLowerCase()} aanvragen`}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="lg:col-span-5 bg-atlas-grey rounded-[20px] p-7 sm:p-9 border border-neutral-200"
            >
              <h3 className="text-lg font-extrabold text-atlas-black mb-5">
                {isCleaning
                  ? isEn
                    ? 'What we take care of'
                    : 'Wat wij voor u verzorgen'
                  : isEn
                  ? 'Your guarantees with Atlas Holland'
                  : 'Uw zekerheden bij Atlas Holland'}
              </h3>
              <ul className="space-y-4">
                {service.whatWeDoBullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-atlas-orange text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="text-sm sm:text-base text-atlas-ink font-medium leading-snug">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TOEPASSINGEN */}
      {service.applications.length > 0 && (
        <section className="bg-atlas-grey py-16 md:py-24 border-y border-neutral-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-2">
                {isEn ? 'APPLICATIONS' : 'TOEPASSINGEN'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black tracking-tight">
                {isEn ? (
                  <>
                    Common <span className="text-atlas-orange">applications</span>
                  </>
                ) : (
                  <>
                    Veelvoorkomende{' '}
                    <span className="text-atlas-orange">toepassingen</span>
                  </>
                )}
              </h2>
            </Reveal>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                service.applications.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              } gap-6`}
            >
              {service.applications.map((app, index) => (
                <FadeIn key={`${app.title}-${index}`} delay={index * 0.08}>
                  <div className="bg-white rounded-[18px] p-7 border border-neutral-200/80 shadow-sm h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-atlas-orange-soft text-atlas-orange flex items-center justify-center mb-5">
                        <DynamicIcon name={app.iconName} className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-extrabold text-atlas-black">
                        {app.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-atlas-ink/85 leading-relaxed">
                        {app.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ZO WERKEN WIJ: Cleaning-specific 4-step workflow OR traffic ProcessSteps */}
      {isCleaning ? (
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl mb-12 md:mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                {cleaningCopy.workflowEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black tracking-tight text-balance">
                {cleaningCopy.workflowTitle}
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
                {cleaningCopy.workflowSteps.map((step, index) => (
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
      ) : (
        <ProcessSteps bgClass="bg-white" />
      )}

      {/* CTA BLOCK: Clean light Closing CTA for Cleaning vs Orange CtaBand for Traffic */}
      {isCleaning ? (
        <section className="bg-atlas-grey py-14 md:py-16 border-y border-neutral-200/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="bg-white rounded-[24px] p-8 sm:p-10 border border-neutral-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
                <div className="max-w-xl space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-atlas-black tracking-tight text-balance">
                    {cleaningCopy.closingTitle}
                  </h2>
                  <p className="text-base text-atlas-ink/85 leading-relaxed">
                    {cleaningCopy.closingText}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href={quoteHref}
                    className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-md whitespace-nowrap"
                  >
                    <span>{cleaningCopy.primaryCtaLabel}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2.25}
                    />
                  </Link>
                  <Link
                    href={getLocalizedPath('contact', locale)}
                    className="inline-flex items-center gap-2 bg-white hover:bg-atlas-black hover:text-white text-atlas-black border-2 border-atlas-black font-bold text-sm sm:text-base px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap"
                  >
                    <span>{cleaningCopy.secondaryCtaLabel}</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ) : (
        <CtaBand
          headline={
            isEn
              ? `Need ${service.title.toLowerCase()} for your project?`
              : `${service.title} nodig voor uw project?`
          }
          buttonLabel={ui.nav.requestQuote}
          buttonHref={quoteHref}
        />
      )}

      {/* FAQ ACCORDION */}
      {service.faqs.length > 0 && (
        <section className="bg-atlas-grey py-16 md:py-24 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FaqAccordion
              eyebrow={isEn ? 'FREQUENTLY ASKED QUESTIONS' : 'VEELGESTELDE VRAGEN'}
              title={
                isEn
                  ? `Questions about ${service.title.toLowerCase()}`
                  : `Vragen over ${service.title.toLowerCase()}`
              }
              faqs={service.faqs}
            />
          </div>
        </section>
      )}

      {/* ANDERE DIENSTEN */}
      {relatedServices.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-2">
                  {isCleaning
                    ? isEn
                      ? 'MORE CLEANING SERVICES'
                      : 'MEER SCHOONMAAKDIENSTEN'
                    : isEn
                    ? 'RELATED EXPERTISE'
                    : 'GERELATEERDE EXPERTISE'}
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black">
                  {isCleaning ? (
                    isEn ? (
                      <>
                        Other <span className="text-atlas-orange">cleaning services</span>
                      </>
                    ) : (
                      <>
                        Andere <span className="text-atlas-orange">schoonmaakdiensten</span>
                      </>
                    )
                  ) : isEn ? (
                    <>
                      Other <span className="text-atlas-orange">services</span>
                    </>
                  ) : (
                    <>
                      Andere <span className="text-atlas-orange">diensten</span>
                    </>
                  )}
                </h2>
              </div>
              <Link
                href={
                  isCleaning
                    ? getLocalizedPath('cleaning', locale)
                    : getLocalizedPath('services', locale)
                }
                className="inline-flex items-center gap-1.5 text-sm font-bold text-atlas-orange hover:text-atlas-orange-dark"
              >
                <span>
                  {isCleaning
                    ? isEn
                      ? 'All cleaning services'
                      : 'Alle schoonmaakdiensten'
                    : ui.services.allServices}
                </span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedServices.map((relService) => (
                <ServiceCard key={relService.id || relService.slug} service={relService} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
