'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { HomePageContent, CmsServiceItem } from '@/cms/types';
import { Locale, getLocalizedPath, localizeHref } from '@/i18n/routes';
import { AtlasPhoto } from '@/components/AtlasPhoto';
import { SwooshArcBackdrop, SwooshUnderline } from '@/components/AtlasLogo';
import { HeroReveal, ParallaxFrame } from '@/components/MotionPrimitives';

type ActiveDivision = 'traffic' | 'cleaning';

interface HomeDualHeroProps {
  hero: HomePageContent['hero'];
  cleaningServices: CmsServiceItem[];
  locale: Locale;
}

export function HomeDualHero({
  hero,
  cleaningServices,
  locale,
}: HomeDualHeroProps) {
  const isEn = locale === 'en';
  const [activeDivision, setActiveDivision] = useState<ActiveDivision>('traffic');

  const trafficBackdropUrl =
    hero.heroImage?.url ||
    '/assets/images/atlas_hero_verkeersregelaars_1794215800416.jpg';
  const trafficCardUrl =
    hero.sideCardImage?.url ||
    '/assets/images/atlas_bouwportier_evenementen_1794215805236.jpg';

  const cleaningCardUrl =
    cleaningServices[0]?.cardImage?.url ||
    '/assets/images/cleaning_office_interior_1798447831732.jpg';
  const cleaningBackdropUrl =
    cleaningServices[0]?.heroImage?.url || cleaningCardUrl;

  const divisions = [
    {
      key: 'traffic' as const,
      index: '01',
      title: isEn ? 'Traffic & Infra' : 'Verkeer & Infra',
      description: isEn
        ? 'Traffic controllers, traffic plans and on-site support.'
        : 'Verkeersregelaars, verkeersplannen en ondersteuning op locatie.',
      ctaLabel: isEn ? 'View traffic services' : 'Bekijk verkeersdiensten',
      href: getLocalizedPath('services', locale),
      imageUrl: trafficCardUrl,
      imageAlt:
        hero.sideCardImage?.alt ||
        (isEn
          ? 'Atlas Holland traffic controller on site'
          : 'Atlas Holland verkeersregelaar op locatie'),
    },
    {
      key: 'cleaning' as const,
      index: '02',
      title: isEn ? 'Cleaning' : 'Schoonmaak',
      description: isEn
        ? 'For offices, hotels, schools, construction sites and apartment complexes.'
        : 'Voor kantoren, hotels, scholen, bouwlocaties en appartementencomplexen.',
      ctaLabel: isEn ? 'View cleaning services' : 'Bekijk schoonmaakdiensten',
      href: getLocalizedPath('cleaning', locale),
      imageUrl: cleaningCardUrl,
      imageAlt:
        cleaningServices[0]?.cardImage?.alt ||
        (isEn
          ? 'Professional commercial cleaning by Atlas Holland'
          : 'Professionele schoonmaak door Atlas Holland'),
    },
  ];

  return (
    <section className="relative min-h-[84vh] flex items-center bg-atlas-black text-white overflow-hidden py-14 sm:py-16 lg:py-20">
      {/* Crossfading Full-Bleed Atmospheric Backdrop */}
      <div className="absolute inset-0 z-0">
        <ParallaxFrame className="w-full h-full" intensity={24}>
          <div
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              activeDivision === 'traffic' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <AtlasPhoto
              src={trafficBackdropUrl}
              alt={hero.heroImage.alt}
              priority
              className="w-full h-full"
              imgClassName="opacity-40 object-center"
            />
          </div>
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              activeDivision === 'cleaning' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <AtlasPhoto
              src={cleaningBackdropUrl}
              alt=""
              className="w-full h-full"
              imgClassName="opacity-35 object-center"
            />
          </div>
        </ParallaxFrame>

        {/* Measured Contrast Scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-atlas-black via-atlas-black/92 to-atlas-black/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-atlas-black/80 via-transparent to-atlas-black/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-atlas-grid-dark opacity-40 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 atlas-ambient-glow pointer-events-none"
        />
      </div>

      <SwooshArcBackdrop className="absolute -right-24 -bottom-24 w-[520px] h-[520px] opacity-30 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Commanding Editorial Hero Copy & Primary Conversion */}
          <div className="lg:col-span-7 space-y-6">
            <HeroReveal delay={0.04} y={14}>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-8 h-0.5 bg-atlas-orange rounded-full shrink-0"
                />
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-atlas-orange">
                  {hero.eyebrow}
                </p>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.12} y={24}>
              <h1 className="text-4xl sm:text-5xl xl:text-[62px] font-extrabold tracking-tight leading-[1.06] text-balance">
                <span className="block text-white">{hero.titleLine1}</span>
                <span className="inline-block text-atlas-orange mt-1">
                  {hero.titleLine2}
                  <SwooshUnderline delay={0.42} />
                </span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.22} y={18}>
              <p className="text-base sm:text-lg xl:text-xl text-neutral-200 leading-relaxed max-w-2xl">
                {hero.subtitle}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.3} y={18}>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={localizeHref(hero.primaryCtaHref, locale)}
                  className="group btn-atlas-sheen inline-flex items-center gap-2.5 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-lg whitespace-nowrap shrink-0"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowUpRight
                    className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.25}
                  />
                </Link>

                <Link
                  href={localizeHref(hero.secondaryCtaHref, locale)}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white text-white hover:text-atlas-black border border-white/25 hover:border-white font-bold text-sm sm:text-base px-7 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 backdrop-blur-xs"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                </Link>
              </div>
            </HeroReveal>

            {hero.trustBadges.length > 0 && (
              <HeroReveal delay={0.4} y={14}>
                <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3">
                  {hero.trustBadges.map((badge, idx) => (
                    <div
                      key={`${badge}-${idx}`}
                      className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-atlas-orange shrink-0"
                        strokeWidth={2}
                      />
                      <span>{badge}</span>
                    </div>
                  ))}
                </div>
              </HeroReveal>
            )}
          </div>

          {/* RIGHT: Architectural Dual-Division Showcase Stage */}
          <div className="lg:col-span-5">
            <HeroReveal delay={0.24} y={24}>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-neutral-400 px-1">
                  <span>
                    {isEn ? 'Our two service divisions' : 'Onze twee vakgebieden'}
                  </span>
                  <span className="tabular-nums text-neutral-500">01 / 02</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  {divisions.map((div) => {
                    const isHighlighted = activeDivision === div.key;
                    return (
                      <Link
                        key={div.key}
                        href={div.href}
                        onMouseEnter={() => setActiveDivision(div.key)}
                        onFocus={() => setActiveDivision(div.key)}
                        className={`group relative block rounded-[20px] overflow-hidden border transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atlas-orange ${
                          isHighlighted
                            ? 'border-atlas-orange/80 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.85)]'
                            : 'border-white/15 hover:border-atlas-orange/70 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.75)]'
                        }`}
                      >
                        <div className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/9] w-full overflow-hidden bg-neutral-900">
                          <AtlasPhoto
                            src={div.imageUrl}
                            alt={div.imageAlt}
                            priority
                            className="w-full h-full"
                            imgClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />

                          {/* Measured bottom-up gradient scrim for guaranteed 4.5:1+ legibility */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/48 to-black/15"
                          />

                          {/* Subtle top editorial index — unboxed typography */}
                          <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
                            <span className="text-xs font-bold tracking-[0.14em] uppercase text-white/80 tabular-nums">
                              {div.index}
                            </span>
                            <span className="w-8 h-8 rounded-full bg-black/45 backdrop-blur-xs border border-white/15 flex items-center justify-center text-white transition-all duration-200 group-hover:bg-atlas-orange group-hover:border-atlas-orange">
                              <ArrowUpRight
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                strokeWidth={2.25}
                              />
                            </span>
                          </div>

                          {/* Bottom division headline, concrete copy & direct CTA affordance */}
                          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-5 lg:p-6">
                            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight group-hover:text-atlas-orange transition-colors duration-200">
                              {div.title}
                            </h2>
                            <p className="mt-1.5 text-xs sm:text-sm text-neutral-200 leading-snug line-clamp-2 max-w-md">
                              {div.description}
                            </p>
                            <div className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-atlas-orange">
                              <span>{div.ctaLabel}</span>
                              <ArrowRight
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                                strokeWidth={2.25}
                              />
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <div
        aria-hidden="true"
        className="hidden lg:flex flex-col items-center gap-1 absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-white/40 pointer-events-none"
      >
        <ChevronDown className="w-5 h-5 animate-scroll-cue" strokeWidth={1.75} />
      </div>
    </section>
  );
}
