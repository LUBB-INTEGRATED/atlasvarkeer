'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Check,
  ChevronDown,
} from 'lucide-react';
import { useCms, formatPhoneHref, formatMailHref } from '@/cms/CmsContext';
import { getLocalizedPath, localizeHref } from '@/i18n/routes';
import { AtlasPhoto } from '@/components/AtlasPhoto';
import { SwooshArcBackdrop, SwooshUnderline } from '@/components/AtlasLogo';
import {
  HeroReveal,
  Reveal,
  ParallaxFrame,
  ScrollDrift,
} from '@/components/MotionPrimitives';
import {
  KeyFiguresStrip,
  ServiceCard,
  ProjectCard,
  CtaBand,
  ProcessSteps,
  DynamicIcon,
  LogoMarquee,
  TestimonialSlider,
  FadeIn,
} from '@/components/SharedSections';

export default function HomePage() {
  const { pages, services, projects, settings, locale } = useCms();
  const home = pages.home;

  const publishedServices = [...services]
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const featuredServices = publishedServices.filter(
    (s) => s.featuredOnHome && s.group !== 'schoonmaak'
  );

  const cleaningServices = publishedServices.filter(
    (s) => s.group === 'schoonmaak'
  );
  const cleaningSection = home.cleaningSection;
  const heroCleaningCards = cleaningServices.slice(0, 3);
  const secondaryCleaningCards = cleaningServices.slice(3);

  const featuredProjects = [...projects]
    .filter((p) => p.status === 'published' && p.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, home.featuredProjectsSection.maxItems || 3);

  const visibleCertificates = home.qualitySection.certificates.filter((c) => c.visible);

  return (
    <div>
      {/* 1. HERO SECTION */}
      {home.hero.visible && (
        <section className="relative min-h-[84vh] flex items-center bg-atlas-black text-white overflow-hidden py-16 lg:py-24">
          <div className="absolute inset-0 z-0">
            <ParallaxFrame className="w-full h-full" intensity={26}>
              <AtlasPhoto
                src={home.hero.heroImage.url}
                alt={home.hero.heroImage.alt}
                priority
                className="w-full h-full"
                imgClassName="opacity-45 object-center"
              />
            </ParallaxFrame>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-atlas-black via-atlas-black/90 to-atlas-black/40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-atlas-grid-dark opacity-45 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 atlas-ambient-glow pointer-events-none"
            />
          </div>

          <SwooshArcBackdrop className="absolute -right-24 -bottom-24 w-[540px] h-[540px] opacity-35 z-0" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-6">
                <HeroReveal delay={0.04} y={14}>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="w-8 h-0.5 bg-atlas-orange rounded-full" />
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-atlas-orange">
                      {home.hero.eyebrow}
                    </p>
                  </div>
                </HeroReveal>

                <HeroReveal delay={0.12} y={24}>
                  <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.06] text-balance">
                    <span className="block text-white">{home.hero.titleLine1}</span>
                    <span className="inline-block text-atlas-orange mt-1">
                      {home.hero.titleLine2}
                      <SwooshUnderline delay={0.42} />
                    </span>
                  </h1>
                </HeroReveal>

                <HeroReveal delay={0.22} y={18}>
                  <p className="text-base sm:text-xl text-neutral-200 leading-relaxed max-w-2xl">
                    {home.hero.subtitle}
                  </p>
                </HeroReveal>

                <HeroReveal delay={0.3} y={18}>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      href={localizeHref(home.hero.primaryCtaHref, locale)}
                      className="group btn-atlas-sheen inline-flex items-center gap-2.5 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-base px-7 py-4 rounded-full shadow-lg whitespace-nowrap"
                    >
                      <span>{home.hero.primaryCtaLabel}</span>
                      <ArrowUpRight
                        className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2.25}
                      />
                    </Link>

                    <Link
                      href={localizeHref(home.hero.secondaryCtaHref, locale)}
                      className="inline-flex items-center gap-2 bg-white hover:bg-atlas-grey text-atlas-black border-2 border-white font-bold text-base px-7 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{home.hero.secondaryCtaLabel}</span>
                    </Link>
                  </div>
                </HeroReveal>

                {home.hero.trustBadges.length > 0 && (
                  <HeroReveal delay={0.4} y={14}>
                    <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {home.hero.trustBadges.map((badge, idx) => (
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

              <div className="hidden lg:block lg:col-span-4 relative">
                <HeroReveal delay={0.26} y={28}>
                  <ScrollDrift range={18}>
                    <div className="relative group">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-3 rounded-[26px] bg-gradient-to-tr from-atlas-orange/25 via-transparent to-white/10 blur-md opacity-70 pointer-events-none"
                      />
                      <div className="relative rounded-[20px] overflow-hidden border border-white/20 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.85)] aspect-[4/5]">
                        <AtlasPhoto
                          src={home.hero.sideCardImage.url}
                          alt={home.hero.sideCardImage.alt}
                          priority
                          className="w-full h-full"
                          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                          overlayGradient
                          badgeText={home.hero.sideCardBadge}
                        />
                      </div>
                    </div>
                  </ScrollDrift>
                </HeroReveal>
              </div>
            </div>
          </div>

          {/* Subtle scroll cue */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col items-center gap-1 absolute bottom-5 left-1/2 -translate-x-1/2 z-10 text-white/45 pointer-events-none"
          >
            <ChevronDown className="w-5 h-5 animate-scroll-cue" strokeWidth={1.75} />
          </div>
        </section>
      )}

      {/* 2. KEY FIGURES STRIP */}
      <KeyFiguresStrip />

      {/* 3. SERVICES GRID */}
      {home.servicesSection.visible && (
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                  {home.servicesSection.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-atlas-black tracking-tight leading-[1.12] text-balance">
                  <span className="block">{home.servicesSection.titleLine1}</span>
                  <span className="text-atlas-orange">
                    {home.servicesSection.titleLine2}
                  </span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-atlas-ink/85 leading-relaxed">
                  {home.servicesSection.subtitle}
                </p>
              </div>

              <Link
                href={getLocalizedPath('services', locale)}
                className="group inline-flex items-center gap-2 text-sm sm:text-base font-bold text-atlas-black hover:text-atlas-orange border-2 border-atlas-black hover:border-atlas-orange px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>{home.servicesSection.allServicesLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredServices.map((service, index) => (
                <FadeIn key={service.id || service.slug} delay={index * 0.06}>
                  <ServiceCard service={service} />
                </FadeIn>
              ))}
            </div>

            <Reveal delay={0.12} className="mt-12 text-center">
              <Link
                href={getLocalizedPath('services', locale)}
                className="group inline-flex items-center gap-2 text-base font-bold text-atlas-orange hover:text-atlas-orange-dark underline underline-offset-4"
              >
                <span>
                  {home.servicesSection.allServicesLabel} (
                  {locale === 'en'
                    ? `all ${publishedServices.length} specialisms`
                    : `alle ${publishedServices.length} specialismen`}
                  )
                </span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.25}
                />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* 3B. ATLAS HOLLAND CLEANING SHOWCASE */}
      {cleaningSection?.visible && cleaningServices.length > 0 && (
        <section
          id="cleaning"
          className="relative bg-atlas-grey py-16 md:py-24 border-t border-neutral-200/70 scroll-mt-24 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-atlas-grid-light opacity-55 pointer-events-none"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 md:mb-14">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                  {cleaningSection.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-atlas-black tracking-tight leading-[1.1] text-balance">
                  <span className="block">{cleaningSection.titleLine1}</span>
                  <span className="text-atlas-orange">{cleaningSection.titleLine2}</span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-atlas-ink/85 leading-relaxed max-w-2xl">
                  {cleaningSection.subtitle}
                </p>

                {cleaningSection.highlights && cleaningSection.highlights.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold text-atlas-black">
                    {cleaningSection.highlights.map((item, idx) => (
                      <React.Fragment key={`${item}-${idx}`}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-neutral-400">
                            ·
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2
                            className="w-4 h-4 text-atlas-orange shrink-0"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3">
                <Link
                  href={localizeHref(
                    cleaningSection.primaryCtaHref || '/schoonmaak#offerte-schoonmaak',
                    locale
                  )}
                  className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-md whitespace-nowrap"
                >
                  <span>{cleaningSection.primaryCtaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.25}
                  />
                </Link>
                <Link
                  href={localizeHref(
                    cleaningSection.secondaryCtaHref || '/schoonmaak',
                    locale
                  )}
                  className="group inline-flex items-center gap-2 bg-white hover:bg-atlas-black hover:text-white text-atlas-black border border-neutral-300 hover:border-atlas-black font-bold text-sm sm:text-base px-5 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>{cleaningSection.secondaryCtaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </Reveal>

            {/* Top Row: First 3 Cleaning Services */}
            {heroCleaningCards.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                {heroCleaningCards.map((service, idx) => {
                  const imgUrl = service.cardImage?.url || service.imageUrl;
                  const imgAlt = service.cardImage?.alt || service.imageAlt || service.title;
                  return (
                    <FadeIn key={service.id || service.slug} delay={idx * 0.07}>
                      <Link
                        href={getLocalizedPath('serviceDetail', locale, service.slug)}
                        className="group relative bg-white rounded-[18px] border border-neutral-200/90 hover:border-atlas-orange/50 overflow-hidden shadow-xs hover:shadow-[0_18px_38px_-14px_rgba(17,17,17,0.16)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-atlas-orange"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden relative">
                          <AtlasPhoto
                            src={imgUrl}
                            alt={imgAlt}
                            className="w-full h-full"
                            imgClassName="group-hover:scale-107 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 right-0 h-[3px] bg-atlas-orange scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                          />
                        </div>
                        <div className="p-6 flex flex-col flex-1 justify-between">
                          <div>
                            <h3 className="text-xl font-extrabold text-atlas-black group-hover:text-atlas-orange transition-colors duration-200 leading-snug">
                              {service.title}
                            </h3>
                            <p className="mt-2 text-sm text-atlas-ink/85 leading-relaxed line-clamp-3">
                              {service.oneLiner}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-neutral-100">
                            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-atlas-orange">
                              <span>
                                {locale === 'en' ? 'Learn more' : 'Meer informatie'}
                              </span>
                              <ArrowRight
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                                strokeWidth={2}
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </FadeIn>
                  );
                })}
              </div>
            )}

            {/* Bottom Row: 4 Complementary Cleaning Services */}
            {secondaryCleaningCards.length > 0 && (
              <div className="mt-6 lg:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {secondaryCleaningCards.map((service, idx) => {
                  const imgUrl = service.cardImage?.url || service.imageUrl;
                  const imgAlt = service.cardImage?.alt || service.imageAlt || service.title;
                  return (
                    <FadeIn key={service.id || service.slug} delay={idx * 0.07}>
                      <Link
                        href={getLocalizedPath('serviceDetail', locale, service.slug)}
                        className="group relative bg-white rounded-[18px] border border-neutral-200/85 hover:border-atlas-orange/45 overflow-hidden shadow-sm hover:shadow-[0_18px_38px_-14px_rgba(17,17,17,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-atlas-orange"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden relative">
                          <AtlasPhoto
                            src={imgUrl}
                            alt={imgAlt}
                            className="w-full h-full"
                            imgClassName="group-hover:scale-107 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 right-0 h-[3px] bg-atlas-orange scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                          />
                        </div>
                        <div className="p-5 flex flex-col flex-1 justify-between">
                          <div>
                            <h3 className="text-lg font-extrabold text-atlas-black group-hover:text-atlas-orange transition-colors duration-200 leading-snug">
                              {service.shortTitle || service.title}
                            </h3>
                            <p className="mt-2 text-xs sm:text-sm text-atlas-ink/80 leading-relaxed line-clamp-2">
                              {service.oneLiner}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-neutral-100">
                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-atlas-orange">
                              <span>
                                {locale === 'en' ? 'Learn more' : 'Meer informatie'}
                              </span>
                              <ArrowRight
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                                strokeWidth={2}
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </FadeIn>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. ORANGE CTA BAND */}
      {home.ctaBand.visible && <CtaBand />}

      {/* 5. PROCESS — 3 NUMBERED STEPS */}
      {home.processSection.visible && <ProcessSteps bgClass="bg-white" />}

      {/* 6. UITGELICHTE PROJECTEN (FEATURED PROJECTS) */}
      {home.featuredProjectsSection.visible && featuredProjects.length > 0 && (
        <section className="bg-atlas-grey py-16 md:py-24 border-t border-neutral-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                  {home.featuredProjectsSection.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-atlas-black tracking-tight leading-[1.12] text-balance">
                  <span>{home.featuredProjectsSection.titleLine1} </span>
                  <span className="text-atlas-orange">
                    {home.featuredProjectsSection.titleLine2}
                  </span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-atlas-ink/85 leading-relaxed">
                  {home.featuredProjectsSection.subtitle}
                </p>
              </div>

              <Link
                href={getLocalizedPath('projects', locale)}
                className="group inline-flex items-center gap-2 text-sm sm:text-base font-bold text-atlas-black hover:text-atlas-orange border-2 border-atlas-black hover:border-atlas-orange px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>{home.featuredProjectsSection.buttonLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, idx) => (
                <FadeIn key={project.id} delay={idx * 0.08}>
                  <ProjectCard project={project} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. VOOR WIE WERKEN WIJ? */}
      {home.audiencesSection.visible && (
        <section className="bg-white py-16 md:py-24 border-y border-neutral-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                {home.audiencesSection.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black tracking-tight">
                {home.audiencesSection.titleLine1}{' '}
                <span className="text-atlas-orange">
                  {home.audiencesSection.titleLine2}
                </span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {home.audiencesSection.items.map((item, idx) => (
                <FadeIn key={`${item.title}-${idx}`} delay={idx * 0.08}>
                  <div className="group bg-atlas-grey hover:bg-white rounded-[18px] p-7 border border-neutral-200/80 hover:border-atlas-orange/45 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-atlas-orange-soft group-hover:bg-atlas-orange text-atlas-orange group-hover:text-white flex items-center justify-center mb-5 transition-colors duration-300">
                        <DynamicIcon name={item.iconName} className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-extrabold text-atlas-black group-hover:text-atlas-orange transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-atlas-ink/85 leading-relaxed">
                        {item.benefit}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. WAAROM ATLAS? */}
      {home.whyAtlasSection.visible && (
        <section className="bg-atlas-black text-white py-16 md:py-24 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-atlas-grid-dark opacity-45 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 atlas-ambient-glow pointer-events-none"
          />
          <SwooshArcBackdrop className="absolute -left-32 -bottom-32 w-[480px] h-[480px] opacity-15" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <Reveal>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                    {home.whyAtlasSection.eyebrow}
                  </p>
                  <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-balance">
                    {home.whyAtlasSection.titleLine1}{' '}
                    <span className="text-atlas-orange">
                      {home.whyAtlasSection.titleLine2}
                    </span>
                  </h2>
                  <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                    {home.whyAtlasSection.subtitle}
                  </p>
                </Reveal>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {home.whyAtlasSection.usps.map((usp, idx) => (
                    <Reveal key={`${usp.title}-${idx}`} delay={0.06 + idx * 0.07}>
                      <div className="group bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-atlas-orange/60 rounded-[18px] p-6 transition-all duration-300 hover:-translate-y-1 h-full">
                        <div className="w-11 h-11 rounded-xl bg-atlas-orange/20 group-hover:bg-atlas-orange text-atlas-orange group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300">
                          <DynamicIcon name={usp.iconName} className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{usp.title}</h3>
                        <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                          {usp.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <Reveal delay={0.18} direction="left" className="w-full flex">
                  <div className="group w-full rounded-[20px] overflow-hidden border border-white/15 shadow-2xl min-h-[360px]">
                    <AtlasPhoto
                      src={home.whyAtlasSection.image.url}
                      alt={home.whyAtlasSection.image.alt}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      overlayGradient
                      badgeText={
                        locale === 'en'
                          ? 'Short lines · 24/7 Dispatch'
                          : 'Korte lijnen · 24/7 Planning'
                      }
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. KWALITEIT & CERTIFICERING */}
      {home.qualitySection.visible && visibleCertificates.length > 0 && (
        <section id="kwaliteit" className="bg-white py-16 md:py-24 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-3">
                {home.qualitySection.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-atlas-black tracking-tight leading-[1.12]">
                <span className="block">{home.qualitySection.titleLine1}</span>
                <span className="text-atlas-orange">
                  {home.qualitySection.titleLine2}
                </span>
              </h2>
              <p className="mt-5 text-lg sm:text-xl font-bold text-atlas-ink">
                {home.qualitySection.quote}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleCertificates.map((cert, idx) => (
                <FadeIn key={cert.id} delay={idx * 0.07}>
                  <div className="group bg-atlas-orange-soft/55 hover:bg-white rounded-[18px] p-7 border border-atlas-orange/20 hover:border-atlas-orange/60 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-atlas-orange text-white flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105">
                        <ShieldCheck className="w-6 h-6" strokeWidth={1.75} />
                      </div>
                      <p className="text-lg font-extrabold text-atlas-black">
                        {cert.code}
                      </p>
                      <p className="text-xs font-semibold text-atlas-orange mt-1">
                        {cert.title}
                      </p>
                      <p className="mt-3 text-sm text-atlas-ink/85 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. FULL-WIDTH PARALLAX PHOTO BAND */}
      {home.photoBand.visible && (
        <section className="relative h-[360px] sm:h-[460px] w-full overflow-hidden bg-atlas-black">
          <ParallaxFrame className="w-full h-full" intensity={44}>
            <AtlasPhoto
              src={home.photoBand.image.url}
              alt={home.photoBand.image.alt}
              className="w-full h-full"
            />
          </ParallaxFrame>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-atlas-black/85 via-atlas-black/35 to-transparent pointer-events-none"
          />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 w-full">
              <Reveal>
                <p className="text-xl sm:text-3xl font-extrabold text-white tracking-tight max-w-2xl text-balance">
                  {home.photoBand.overlayQuote}
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 11. OPDRACHTGEVERS & PARTNERS */}
      <LogoMarquee />

      {/* 12. TESTIMONIAL SLIDER */}
      <TestimonialSlider />

      {/* 13. WERKEN BIJ TEASER */}
      {home.recruitmentTeaser.visible && (
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <Reveal direction="right" className="lg:col-span-6">
                <div className="group rounded-[20px] overflow-hidden shadow-xl border border-neutral-200 aspect-[4/3]">
                  <AtlasPhoto
                    src={home.recruitmentTeaser.image.url}
                    alt={home.recruitmentTeaser.image.alt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    badgeText={
                      locale === 'en'
                        ? 'Free certified traffic controller training'
                        : 'Gratis opleiding tot verkeersregelaar'
                    }
                  />
                </div>
              </Reveal>

              <Reveal direction="left" delay={0.08} className="lg:col-span-6 space-y-6">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange">
                  {home.recruitmentTeaser.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-atlas-black tracking-tight leading-[1.12]">
                  <span className="block">{home.recruitmentTeaser.titleLine1}</span>
                  <span className="text-atlas-orange">
                    {home.recruitmentTeaser.titleLine2}
                  </span>
                </h2>
                <p className="text-base sm:text-lg text-atlas-ink/90 leading-relaxed">
                  {home.recruitmentTeaser.description}
                </p>

                <ul className="space-y-3 pt-1">
                  {home.recruitmentTeaser.highlights.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="flex items-start gap-3 text-sm sm:text-base font-medium text-atlas-black"
                    >
                      <span className="w-5 h-5 rounded-full bg-atlas-orange/15 text-atlas-orange flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3">
                  <Link
                    href={localizeHref(home.recruitmentTeaser.buttonHref, locale)}
                    className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-base px-7 py-4 rounded-full shadow-md"
                  >
                    <span>{home.recruitmentTeaser.buttonLabel}</span>
                    <ArrowUpRight
                      className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2.25}
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 14. CLOSING CONTACT BLOCK */}
      {home.closingContact.visible && (
        <section className="bg-atlas-grey py-16 md:py-24 border-t border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="bg-atlas-black text-white rounded-[24px] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-atlas-grid-dark opacity-40 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 atlas-ambient-glow pointer-events-none"
                />
                <SwooshArcBackdrop className="absolute -right-24 -bottom-24 w-[400px] h-[400px] opacity-25" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange">
                      {home.closingContact.eyebrow}
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                      {home.closingContact.title}
                    </h2>
                    <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                      {home.closingContact.subtitle}
                    </p>
                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href={localizeHref(home.closingContact.buttonHref, locale)}
                        className="group btn-atlas-sheen inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-base px-7 py-4 rounded-full shadow-lg"
                      >
                        <span>{home.closingContact.buttonLabel}</span>
                        <ArrowUpRight
                          className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={2.25}
                        />
                      </Link>
                      <Link
                        href={getLocalizedPath('contact', locale)}
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-base px-6 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <span>
                          {home.closingContact.secondaryButtonLabel ||
                            (locale === 'en' ? 'Direct contact' : 'Direct contact')}
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
                    {settings.phoneDisplay && (
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-atlas-orange text-white flex items-center justify-center shrink-0">
                          <Phone className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                            {locale === 'en'
                              ? '24/7 Phone & Emergency Line'
                              : '24/7 Telefoon & Spoedlijn'}
                          </p>
                          <a
                            href={formatPhoneHref(settings.phoneDisplay)}
                            className="text-lg font-extrabold text-white hover:text-atlas-orange transition-colors"
                          >
                            {settings.phoneDisplay}
                          </a>
                        </div>
                      </div>
                    )}

                    {settings.emailGeneral && (
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-atlas-orange/20 text-atlas-orange flex items-center justify-center shrink-0">
                          <Mail className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                            {locale === 'en'
                              ? 'E-mail dispatch & quotes'
                              : 'E-mail planning & offerte'}
                          </p>
                          <a
                            href={formatMailHref(settings.emailGeneral)}
                            className="text-base font-bold text-white hover:text-atlas-orange transition-colors break-all"
                          >
                            {settings.emailGeneral}
                          </a>
                        </div>
                      </div>
                    )}

                    {(settings.addressStreet || settings.addressPostalCity) && (
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-atlas-orange/20 text-atlas-orange flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                            {locale === 'en' ? 'Address' : 'Adresgegevens'}
                          </p>
                          <p className="text-sm font-medium text-neutral-200">
                            {[settings.addressStreet, settings.addressPostalCity]
                              .filter(Boolean)
                              .join(', ')}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
}
