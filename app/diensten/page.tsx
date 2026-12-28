'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useCms } from '@/cms/CmsContext';
import { getLocalizedPath } from '@/i18n/routes';
import { PUBLIC_UI } from '@/i18n/dictionary';
import {
  PageHero,
  ServiceCard,
  CtaBand,
  ProcessSteps,
  FadeIn,
} from '@/components/SharedSections';

export default function DienstenOverviewPage() {
  const { pages, services, locale } = useCms();
  const ui = PUBLIC_UI[locale];
  const { hero, groups } = pages.servicesOverview;

  const publishedServices = [...services]
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div>
      <PageHero
        eyebrow={hero.eyebrow}
        titleLine1={hero.titleLine1}
        titleLine2={hero.titleLine2}
        subtitle={hero.subtitle}
        imageUrl={hero.image.url}
        imageAlt={hero.image.alt}
        primaryCta={{
          label: ui.nav.requestQuote,
          href: getLocalizedPath('requestQuote', locale),
        }}
        showPhoneCta
      />

      {groups.map((group, groupIndex) => {
        const groupServices = publishedServices.filter((s) => s.group === group.key);
        const bgClass = groupIndex % 2 === 0 ? 'bg-white' : 'bg-atlas-grey';
        const isCleaning = group.key === 'schoonmaak';
        const cleaningPageHref = getLocalizedPath('cleaning', locale);
        const cleaningQuoteHref = `${cleaningPageHref}#offerte-schoonmaak`;

        return (
          <section
            key={group.key}
            id={group.key}
            className={`${bgClass} py-16 md:py-24 border-b border-neutral-200/70 scroll-mt-24`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-atlas-orange mb-2">
                    {locale === 'en' ? 'SERVICE CATEGORY' : 'DIENSTEN CATEGORIE'} 0{groupIndex + 1}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-atlas-black tracking-tight">
                    {group.title}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-atlas-ink/85">
                    {group.description}
                  </p>
                </div>

                {isCleaning && (
                  <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
                    <Link
                      href={cleaningPageHref}
                      className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-atlas-black border border-neutral-300 font-bold text-sm px-5 py-3.5 rounded-full transition-colors whitespace-nowrap"
                    >
                      <span>
                        {locale === 'en'
                          ? 'View Cleaning page'
                          : 'Bekijk Schoonmaakpagina'}
                      </span>
                    </Link>
                    <Link
                      href={cleaningQuoteHref}
                      className="inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm px-6 py-3.5 rounded-full transition-colors shadow-sm whitespace-nowrap"
                    >
                      <span>
                        {locale === 'en'
                          ? 'Request a quote'
                          : 'Vraag een offerte aan'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
                    </Link>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {groupServices.map((service, idx) => (
                  <FadeIn key={service.id || service.slug} delay={idx * 0.06}>
                    <ServiceCard service={service} />
                  </FadeIn>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand />

      <ProcessSteps bgClass="bg-white" />
    </div>
  );
}
