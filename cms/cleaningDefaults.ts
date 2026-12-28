import {
  CmsServiceItem,
  HomeCleaningSectionContent,
  MediaAsset,
  ServiceGroupKey,
} from './types';

export interface CleaningWorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface CleaningPageBriefContent {
  eyebrow: string;
  title: string;
  intro: string;
  servicesSectionEyebrow: string;
  servicesSectionTitle: string;
  workflowEyebrow: string;
  workflowTitle: string;
  workflowSteps: CleaningWorkflowStep[];
  formEyebrow: string;
  formTitle: string;
  formIntro: string;
  closingTitle: string;
  closingText: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export const CLEANING_PAGE_CONTENT_NL: CleaningPageBriefContent = {
  eyebrow: 'ATLAS HOLLAND B.V. | SCHOONMAAK',
  title: 'Professionele schoonmaak voor bedrijven en organisaties',
  intro:
    'Atlas Holland verzorgt eenmalige en periodieke schoonmaak voor bedrijven en organisaties. Van kantoren en hotels tot scholen, appartementencomplexen en bouwlocaties: wij stemmen de werkzaamheden af op uw locatie, wensen en planning.',
  servicesSectionEyebrow: 'ONZE SCHOONMAAKDIENSTEN',
  servicesSectionTitle: 'Zeven schoonmaakdiensten op maat van uw locatie',
  workflowEyebrow: 'ZO WERKEN WIJ',
  workflowTitle: 'Heldere afspraken van aanvraag tot controle',
  workflowSteps: [
    {
      number: '01',
      title: 'Aanvraag',
      description: 'Vertel ons welke schoonmaak u nodig heeft.',
    },
    {
      number: '02',
      title: 'Inventarisatie',
      description:
        'We bespreken uw wensen en bekijken de locatie wanneer dat nodig is.',
    },
    {
      number: '03',
      title: 'Offerte',
      description:
        'U ontvangt een offerte met duidelijke afspraken over de werkzaamheden en planning.',
    },
    {
      number: '04',
      title: 'Uitvoering en controle',
      description:
        'We voeren de schoonmaak uit en controleren het resultaat volgens de gemaakte afspraken.',
    },
  ],
  formEyebrow: 'OFFERTE AANVRAGEN',
  formTitle: 'Vraag vrijblijvend een schoonmaakofferte aan',
  formIntro:
    'Vul uw gegevens en wensen in. Wij nemen contact met u op om uw locatie en planning door te nemen.',
  closingTitle: 'Op zoek naar een schoonmaakpartner?',
  closingText:
    'Vertel ons over uw locatie en schoonmaakwensen. Wij bespreken graag de mogelijkheden met u.',
  primaryCtaLabel: 'Vraag een offerte aan',
  secondaryCtaLabel: 'Neem contact op',
};

export const CLEANING_PAGE_CONTENT_EN: CleaningPageBriefContent = {
  eyebrow: 'ATLAS HOLLAND B.V. | CLEANING',
  title: 'Professional cleaning for businesses and organisations',
  intro:
    'Atlas Holland provides one-off and periodic cleaning for businesses and organisations. From offices and hotels to schools, apartment complexes and construction sites: we tailor the work to your location, wishes and schedule.',
  servicesSectionEyebrow: 'OUR CLEANING SERVICES',
  servicesSectionTitle: 'Seven cleaning services tailored to your location',
  workflowEyebrow: 'HOW WE WORK',
  workflowTitle: 'Clear agreements from request to inspection',
  workflowSteps: [
    {
      number: '01',
      title: 'Request',
      description: 'Tell us which cleaning service you need.',
    },
    {
      number: '02',
      title: 'Assessment',
      description:
        'We discuss your wishes and inspect the location when needed.',
    },
    {
      number: '03',
      title: 'Quote',
      description:
        'You receive a quote with clear agreements on the work and schedule.',
    },
    {
      number: '04',
      title: 'Execution and inspection',
      description:
        'We carry out the cleaning and check the result according to the agreed standards.',
    },
  ],
  formEyebrow: 'REQUEST A QUOTE',
  formTitle: 'Request a no-obligation cleaning quote',
  formIntro:
    'Share your details and cleaning requirements. We will get in touch to discuss your location and schedule.',
  closingTitle: 'Looking for a cleaning partner?',
  closingText:
    'Tell us about your location and cleaning needs. We are happy to discuss the possibilities with you.',
  primaryCtaLabel: 'Request a quote',
  secondaryCtaLabel: 'Contact us',
};

export const DEFAULT_CLEANING_GROUP_NL: {
  key: ServiceGroupKey;
  title: string;
  description: string;
} = {
  key: 'schoonmaak',
  title: 'Schoonmaak',
  description:
    'Eenmalige en periodieke schoonmaak voor kantoren, bouwlocaties, bouwketen, evenementen, hotels, scholen en appartementencomplexen (VvE).',
};

export const DEFAULT_CLEANING_GROUP_EN: {
  key: ServiceGroupKey;
  title: string;
  description: string;
} = {
  key: 'schoonmaak',
  title: 'Cleaning',
  description:
    'One-off and periodic cleaning for offices, construction sites, site cabins, events, hotels, schools and apartment complexes (VvE).',
};

export const DEFAULT_HOME_CLEANING_SECTION_NL: HomeCleaningSectionContent = {
  visible: true,
  eyebrow: 'ATLAS HOLLAND B.V. | SCHOONMAAK',
  titleLine1: 'Professionele schoonmaak',
  titleLine2: 'voor bedrijven en organisaties',
  subtitle:
    'Atlas Holland verzorgt eenmalige en periodieke schoonmaak voor bedrijven en organisaties. Van kantoren en hotels tot scholen, appartementencomplexen en bouwlocaties: wij stemmen de werkzaamheden af op uw locatie, wensen en planning.',
  highlights: [
    'Eenmalige en periodieke schoonmaak',
    'Afgestemd op uw locatie en planning',
    'Duidelijke afspraken en controle op resultaat',
  ],
  primaryCtaLabel: 'Vraag een offerte aan',
  primaryCtaHref: '/schoonmaak#offerte-schoonmaak',
  secondaryCtaLabel: 'Bekijk de schoonmaakpagina',
  secondaryCtaHref: '/schoonmaak',
};

export const DEFAULT_HOME_CLEANING_SECTION_EN: HomeCleaningSectionContent = {
  visible: true,
  eyebrow: 'ATLAS HOLLAND B.V. | CLEANING',
  titleLine1: 'Professional cleaning',
  titleLine2: 'for businesses and organisations',
  subtitle:
    'Atlas Holland provides one-off and periodic cleaning for businesses and organisations. From offices and hotels to schools, apartment complexes and construction sites: we tailor the work to your location, wishes and schedule.',
  highlights: [
    'One-off and periodic cleaning',
    'Tailored to your location and schedule',
    'Clear agreements and quality checks',
  ],
  primaryCtaLabel: 'Request a quote',
  primaryCtaHref: '/en/cleaning#offerte-schoonmaak',
  secondaryCtaLabel: 'Visit the cleaning page',
  secondaryCtaHref: '/en/cleaning',
};

export const DEFAULT_CLEANING_SERVICES_NL: CmsServiceItem[] = [
  {
    id: 'srv-12',
    slug: 'kantoorschoonmaak',
    slugEn: 'office-cleaning',
    group: 'schoonmaak',
    title: 'Kantoorschoonmaak',
    shortTitle: 'Kantoorschoonmaak',
    oneLiner:
      'Een schone en verzorgde werkplek voor uw medewerkers en bezoekers. Wij reinigen kantoren, vergaderruimtes, keukens en sanitaire ruimtes, op tijden die passen bij uw organisatie.',
    heroPromise:
      'Een schone en verzorgde werkplek voor uw medewerkers en bezoekers. Wij reinigen kantoren, vergaderruimtes, keukens en sanitaire ruimtes, op tijden die passen bij uw organisatie.',
    imageUrl: '/assets/images/cleaning_office_interior_1798447831732.jpg',
    imageAlt: 'Kantoorschoonmaak voor bedrijven en organisaties door Atlas Holland',
    cardImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Kantoorschoonmaak voor bedrijven en organisaties door Atlas Holland',
    },
    heroImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Kantoorschoonmaak voor bedrijven en organisaties door Atlas Holland',
    },
    whatWeDoParagraphs: [
      'Een schone en verzorgde werkplek draagt bij aan een prettige werkomgeving voor uw medewerkers en een verzorgde eerste indruk voor bezoekers.',
      'Wij reinigen kantoren, vergaderruimtes, keukens en sanitaire ruimtes — eenmalig of periodiek, en op tijden die passen bij uw organisatie.',
    ],
    whatWeDoBullets: [
      'Reiniging van kantoorruimtes en werkplekken',
      'Verzorging van vergaderruimtes en ontvangstruimtes',
      'Schoonmaak van keukens, pantry’s en sanitaire ruimtes',
      'Planning afgestemd op uw werktijden en organisatie',
    ],
    applications: [
      {
        title: 'Kantoren & werkplekken',
        description:
          'Periodieke of eenmalige schoonmaak van bureaus, vloeren en algemene kantoorruimtes.',
        iconName: 'Building',
      },
      {
        title: 'Vergaderruimtes & keukens',
        description:
          'Representatieve vergaderkamers, pantry’s en lunchruimtes klaar voor dagelijks gebruik.',
        iconName: 'Briefcase',
      },
      {
        title: 'Sanitaire ruimtes',
        description:
          'Grondige en hygiënische reiniging van toiletten en wasruimtes volgens afspraak.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie de schoonmaak afstemmen op onze kantoortijden?',
        answer:
          'Ja. Wij plannen de kantoorschoonmaak op momenten die passen bij uw organisatie, zodat uw medewerkers ongestoord kunnen werken.',
      },
      {
        question: 'Is zowel eenmalige als periodieke kantoorschoonmaak mogelijk?',
        answer:
          'Zeker. Wij verzorgen zowel eenmalige reinigingen als periodieke schoonmaak volgens een duidelijk afgesproken schema.',
      },
    ],
    relatedSlugs: [
      'bouw-en-opleveringsschoonmaak',
      'hotelschoonmaak',
      'trappenhuis-vve-schoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 12,
    seo: {
      title: 'Kantoorschoonmaak | Atlas Holland B.V.',
      description:
        'Professionele kantoorschoonmaak voor bedrijven en organisaties. Schoonmaak van kantoren, vergaderruimtes, keukens en sanitair op tijden die bij u passen.',
    },
  },
  {
    id: 'srv-13',
    slug: 'bouw-en-opleveringsschoonmaak',
    slugEn: 'construction-handover-cleaning',
    group: 'schoonmaak',
    title: 'Bouw- en opleveringsschoonmaak',
    shortTitle: 'Bouw- en opleveringsschoonmaak',
    oneLiner:
      'Grondige schoonmaak na nieuwbouw of verbouwing. Wij verwijderen bouwstof en vuil en maken de ruimtes schoon voor oplevering en gebruik.',
    heroPromise:
      'Grondige schoonmaak na nieuwbouw of verbouwing. Wij verwijderen bouwstof en vuil en maken de ruimtes schoon voor oplevering en gebruik.',
    imageUrl: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
    imageAlt: 'Bouw- en opleveringsschoonmaak na nieuwbouw of verbouwing',
    cardImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Bouw- en opleveringsschoonmaak na nieuwbouw of verbouwing',
    },
    heroImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Bouw- en opleveringsschoonmaak na nieuwbouw of verbouwing',
    },
    whatWeDoParagraphs: [
      'Na nieuwbouw of een verbouwing blijft er bouwstof en vuil achter in het pand. Atlas Holland verzorgt een grondige bouw- en opleveringsschoonmaak zodat ruimtes schoon zijn voor oplevering en gebruik.',
      'We stemmen de werkzaamheden en planning vooraf met u af, zodat alles aansluit op uw oplevermoment.',
    ],
    whatWeDoBullets: [
      'Verwijderen van bouwstof en bouwvuil',
      'Grondige reiniging na nieuwbouw of verbouwing',
      'Ruimtes schoon opleveren voor direct gebruik',
      'Uitvoering en controle volgens vooraf gemaakte afspraken',
    ],
    applications: [
      {
        title: 'Nieuwbouwprojecten',
        description:
          'Grondige opleveringsschoonmaak zodat ruimtes schoon kunnen worden overgedragen.',
        iconName: 'Building2',
      },
      {
        title: 'Verbouwing & renovatie',
        description:
          'Verwijderen van bouwstof en vuil na renovatie- of verbouwingswerkzaamheden.',
        iconName: 'HardHat',
      },
      {
        title: 'Bedrijfspanden & utiliteit',
        description:
          'Schoonmaken van bedrijfsruimtes, vloeren en sanitair vóór ingebruikname.',
        iconName: 'ClipboardCheck',
      },
    ],
    faqs: [
      {
        question: 'Wanneer kunnen jullie starten met de opleveringsschoonmaak?',
        answer:
          'Wij stemmen de startdatum en planning in overleg met u af op het moment dat de bouwwerkzaamheden zijn afgerond.',
      },
      {
        question: 'Kunnen jullie eerst de locatie bekijken voor een offerte?',
        answer:
          'Ja. Na uw aanvraag bespreken we uw wensen en bekijken we de locatie wanneer dat nodig is, waarna u een duidelijke offerte ontvangt.',
      },
    ],
    relatedSlugs: [
      'bouwketen-en-sanitair',
      'kantoorschoonmaak',
      'trappenhuis-vve-schoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 13,
    seo: {
      title: 'Bouw- en opleveringsschoonmaak | Atlas Holland B.V.',
      description:
        'Grondige bouw- en opleveringsschoonmaak na nieuwbouw of verbouwing. Wij verwijderen bouwstof en vuil en maken ruimtes schoon voor oplevering en gebruik.',
    },
  },
  {
    id: 'srv-14',
    slug: 'bouwketen-en-sanitair',
    slugEn: 'site-cabins-sanitary',
    group: 'schoonmaak',
    title: 'Bouwketen en sanitair',
    shortTitle: 'Bouwketen en sanitair',
    oneLiner:
      'Schoonmaak van bouwketen, tijdelijke kantoren, kantines en sanitaire voorzieningen. Eenmalig of periodiek, afgestemd op uw bouwproject.',
    heroPromise:
      'Schoonmaak van bouwketen, tijdelijke kantoren, kantines en sanitaire voorzieningen. Eenmalig of periodiek, afgestemd op uw bouwproject.',
    imageUrl: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
    imageAlt: 'Schoonmaak van bouwketen, tijdelijke kantoren en sanitair op bouwlocatie',
    cardImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Schoonmaak van bouwketen, tijdelijke kantoren en sanitair op bouwlocatie',
    },
    heroImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Schoonmaak van bouwketen, tijdelijke kantoren en sanitair op bouwlocatie',
    },
    whatWeDoParagraphs: [
      'Op een bouwlocatie worden bouwketen, tijdelijke kantoren, kantines en sanitaire voorzieningen intensief gebruikt. Atlas Holland houdt deze ruimtes schoon en verzorgd.',
      'De schoonmaak kan eenmalig of periodiek worden ingepland en wordt volledig afgestemd op het verloop van uw bouwproject.',
    ],
    whatWeDoBullets: [
      'Schoonmaak van bouwketen en tijdelijke kantoren',
      'Reiniging van kantines en schaftruimtes',
      'Hygiënische reiniging van sanitaire voorzieningen',
      'Eenmalig of periodiek afgestemd op uw bouwproject',
    ],
    applications: [
      {
        title: 'Bouwketen & schaftunits',
        description:
          'Verzorgde schaft- en pauzeruimtes voor iedereen op de bouwlocatie.',
        iconName: 'HardHat',
      },
      {
        title: 'Tijdelijke kantoren',
        description:
          'Schone uitvoerings- en vergaderunits voor overleg op de projectlocatie.',
        iconName: 'ClipboardCheck',
      },
      {
        title: 'Sanitaire voorzieningen',
        description:
          'Periodieke of eenmalige reiniging van toiletten en wasvoorzieningen.',
        iconName: 'Droplets',
      },
    ],
    faqs: [
      {
        question: 'Hoe vaak kunnen bouwketen en sanitair worden schoongemaakt?',
        answer:
          'Dat bepalen we samen op basis van de bezetting en duur van uw project — van eenmalige schoonmaak tot een vaste wekelijkse of meerdaagse frequentie.',
      },
    ],
    relatedSlugs: [
      'bouw-en-opleveringsschoonmaak',
      'kantoorschoonmaak',
      'evenementenschoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 14,
    seo: {
      title: 'Bouwketen en sanitair schoonmaak | Atlas Holland B.V.',
      description:
        'Schoonmaak van bouwketen, tijdelijke kantoren, kantines en sanitaire voorzieningen. Eenmalig of periodiek, afgestemd op uw bouwproject.',
    },
  },
  {
    id: 'srv-15',
    slug: 'evenementenschoonmaak',
    slugEn: 'event-cleaning',
    group: 'schoonmaak',
    title: 'Evenementenschoonmaak',
    shortTitle: 'Evenementenschoonmaak',
    oneLiner:
      'Schoonmaak vóór, tijdens en na evenementen. Wij verzorgen de reiniging van het terrein, de gebruikte ruimtes en sanitaire voorzieningen volgens de afgesproken planning.',
    heroPromise:
      'Schoonmaak vóór, tijdens en na evenementen. Wij verzorgen de reiniging van het terrein, de gebruikte ruimtes en sanitaire voorzieningen volgens de afgesproken planning.',
    imageUrl: '/assets/images/cleaning_event_site_1798447835289.jpg',
    imageAlt: 'Evenementenschoonmaak van terrein, ruimtes en sanitair',
    cardImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Evenementenschoonmaak van terrein, ruimtes en sanitair',
    },
    heroImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Evenementenschoonmaak van terrein, ruimtes en sanitair',
    },
    whatWeDoParagraphs: [
      'Atlas Holland verzorgt schoonmaak vóór, tijdens en na evenementen. Wij reinigen het terrein, de gebruikte ruimtes en de sanitaire voorzieningen volgens de vooraf afgesproken planning.',
      'Voorafgaand aan het evenement bespreken we uw locatie, tijdschema en gewenste werkzaamheden zodat alles helder is vastgelegd.',
    ],
    whatWeDoBullets: [
      'Schoonmaak vóór aanvang, tijdens en na afloop van het evenement',
      'Reiniging van het evenemententerrein',
      'Schoonmaak van gebruikte binnen- en buitenruimtes',
      'Verzorging van sanitaire voorzieningen volgens planning',
    ],
    applications: [
      {
        title: 'Terrein & buitenlocaties',
        description:
          'Reiniging van het terrein vóór, tijdens en na afloop van het evenement.',
        iconName: 'Music',
      },
      {
        title: 'Gebruikte ruimtes',
        description:
          'Schoonmaak van zalen, tenten, ontvangstruimtes en ondersteunende ruimtes.',
        iconName: 'Users',
      },
      {
        title: 'Sanitaire voorzieningen',
        description:
          'Verzorging en reiniging van toiletvoorzieningen gedurende het programma.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie zowel tijdens als na afloop van een evenement schoonmaken?',
        answer:
          'Ja. Wij verzorgen de schoonmaak vóór, tijdens en na evenementen volgens de planning die we vooraf met u afspreken.',
      },
    ],
    relatedSlugs: [
      'bouwketen-en-sanitair',
      'kantoorschoonmaak',
      'hotelschoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 15,
    seo: {
      title: 'Evenementenschoonmaak | Atlas Holland B.V.',
      description:
        'Schoonmaak vóór, tijdens en na evenementen. Reiniging van het terrein, de gebruikte ruimtes en sanitaire voorzieningen volgens de afgesproken planning.',
    },
  },
  {
    id: 'srv-16',
    slug: 'hotelschoonmaak',
    slugEn: 'hotel-cleaning',
    group: 'schoonmaak',
    title: 'Hotelschoonmaak',
    shortTitle: 'Hotelschoonmaak',
    oneLiner:
      'Schoonmaak van hotelkamers, badkamers en algemene ruimtes, zoals de receptie, gangen en liften. De werkzaamheden stemmen we af op de bezetting en de wensen van het hotel.',
    heroPromise:
      'Schoonmaak van hotelkamers, badkamers en algemene ruimtes, zoals de receptie, gangen en liften. De werkzaamheden stemmen we af op de bezetting en de wensen van het hotel.',
    imageUrl: '/assets/images/cleaning_hotel_lobby_1798484544724.jpg',
    imageAlt: 'Hotelschoonmaak van hotelkamers, badkamers, receptie, gangen en liften',
    cardImage: {
      url: '/assets/images/cleaning_hotel_lobby_1798484544724.jpg',
      alt: 'Hotelschoonmaak van hotelkamers, badkamers, receptie, gangen en liften',
    },
    heroImage: {
      url: '/assets/images/cleaning_hotel_lobby_1798484544724.jpg',
      alt: 'Hotelschoonmaak van hotelkamers, badkamers, receptie, gangen en liften',
    },
    whatWeDoParagraphs: [
      'Atlas Holland verzorgt de schoonmaak van hotelkamers, badkamers en algemene ruimtes, zoals de receptie, gangen en liften.',
      'We stemmen de werkzaamheden en tijden nauwkeurig af op de bezetting en de specifieke wensen van uw hotel.',
    ],
    whatWeDoBullets: [
      'Schoonmaak van hotelkamers en badkamers',
      'Reiniging van receptie, lobby en ontvangstruimtes',
      'Verzorging van gangen, liften en overige algemene ruimtes',
      'Planning afgestemd op bezetting en wensen van het hotel',
    ],
    applications: [
      {
        title: 'Hotelkamers & badkamers',
        description:
          'Grondige reiniging van kamers en badkamers volgens het afgesproken werkschema.',
        iconName: 'Sparkles',
      },
      {
        title: 'Receptie & algemene ruimtes',
        description:
          'Een verzorgde ontvangst in de lobby, receptie en gemeenschappelijke ruimtes.',
        iconName: 'Building2',
      },
      {
        title: 'Gangen & liften',
        description:
          'Periodieke schoonmaak van verkeersruimtes, gangen en liften afgestemd op de bezetting.',
        iconName: 'Layers',
      },
    ],
    faqs: [
      {
        question: 'Hoe stemmen jullie de schoonmaak af op de hotelbezetting?',
        answer:
          'We maken duidelijke afspraken over de planning en schalen de inzet in overleg af op de bezetting en de wensen van het hotel.',
      },
    ],
    relatedSlugs: [
      'kantoorschoonmaak',
      'trappenhuis-vve-schoonmaak',
      'schoolschoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 16,
    seo: {
      title: 'Hotelschoonmaak | Atlas Holland B.V.',
      description:
        'Schoonmaak van hotelkamers, badkamers en algemene ruimtes zoals de receptie, gangen en liften. Afgestemd op de bezetting en wensen van het hotel.',
    },
  },
  {
    id: 'srv-17',
    slug: 'schoolschoonmaak',
    slugEn: 'school-cleaning',
    group: 'schoonmaak',
    title: 'Schoolschoonmaak',
    shortTitle: 'Schoolschoonmaak',
    oneLiner:
      'Schoonmaak van klaslokalen, gangen, sanitaire ruimtes en personeelskamers. Wij plannen de werkzaamheden in overleg, passend bij de schooltijden en het gebruik van het gebouw.',
    heroPromise:
      'Schoonmaak van klaslokalen, gangen, sanitaire ruimtes en personeelskamers. Wij plannen de werkzaamheden in overleg, passend bij de schooltijden en het gebruik van het gebouw.',
    imageUrl: '/assets/images/cleaning_school_classroom_1798484546068.jpg',
    imageAlt: 'Schoolschoonmaak van klaslokalen, gangen, sanitaire ruimtes en personeelskamers',
    cardImage: {
      url: '/assets/images/cleaning_school_classroom_1798484546068.jpg',
      alt: 'Schoolschoonmaak van klaslokalen, gangen, sanitaire ruimtes en personeelskamers',
    },
    heroImage: {
      url: '/assets/images/cleaning_school_classroom_1798484546068.jpg',
      alt: 'Schoolschoonmaak van klaslokalen, gangen, sanitaire ruimtes en personeelskamers',
    },
    whatWeDoParagraphs: [
      'In een schoolgebouw is een schone en frisse omgeving belangrijk voor leerlingen en medewerkers. Atlas Holland verzorgt de schoonmaak van klaslokalen, gangen, sanitaire ruimtes en personeelskamers.',
      'Wij plannen de werkzaamheden altijd in overleg, passend bij de schooltijden en het dagelijkse gebruik van het gebouw.',
    ],
    whatWeDoBullets: [
      'Reiniging van klaslokalen en lesruimtes',
      'Schoonmaak van gangen, entrees en algemene ruimtes',
      'Hygiënische reiniging van sanitaire ruimtes en personeelskamers',
      'Planning in overleg, passend bij schooltijden en gebouwgebruik',
    ],
    applications: [
      {
        title: 'Klaslokalen',
        description:
          'Regelmatige schoonmaak van leslokalen, meubilair en vloeren buiten lesuren.',
        iconName: 'GraduationCap',
      },
      {
        title: 'Gangen & sanitair',
        description:
          'Grondige reiniging van intensief gebruikte gangen en sanitaire voorzieningen.',
        iconName: 'Droplets',
      },
      {
        title: 'Personeelskamers',
        description:
          'Schone docentenkamers, kantoren en vergaderruimtes voor het schoolteam.',
        iconName: 'Building',
      },
    ],
    faqs: [
      {
        question: 'Wanneer vindt de schoolschoonmaak plaats?',
        answer:
          'Wij plannen de werkzaamheden in overleg met de school, zodat deze goed aansluiten op de schooltijden en het gebruik van het gebouw.',
      },
    ],
    relatedSlugs: [
      'kantoorschoonmaak',
      'hotelschoonmaak',
      'trappenhuis-vve-schoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 17,
    seo: {
      title: 'Schoolschoonmaak | Atlas Holland B.V.',
      description:
        'Schoonmaak van klaslokalen, gangen, sanitaire ruimtes en personeelskamers. Gepland in overleg, passend bij schooltijden en het gebruik van het gebouw.',
    },
  },
  {
    id: 'srv-18',
    slug: 'trappenhuis-vve-schoonmaak',
    slugEn: 'stairwell-vve-cleaning',
    group: 'schoonmaak',
    title: 'Trappenhuis- en VvE-schoonmaak',
    shortTitle: 'Trappenhuis- en VvE-schoonmaak',
    oneLiner:
      'Schoonmaak van gemeenschappelijke ruimtes in appartementencomplexen, zoals entrees, trappenhuizen, liften en gangen. Op basis van een afgesproken schoonmaakschema.',
    heroPromise:
      'Schoonmaak van gemeenschappelijke ruimtes in appartementencomplexen, zoals entrees, trappenhuizen, liften en gangen. Op basis van een afgesproken schoonmaakschema.',
    imageUrl: '/assets/images/cleaning_stairwell_vve_1798484544998.jpg',
    imageAlt: 'Trappenhuis- en VvE-schoonmaak van gemeenschappelijke ruimtes in appartementencomplexen',
    cardImage: {
      url: '/assets/images/cleaning_stairwell_vve_1798484544998.jpg',
      alt: 'Trappenhuis- en VvE-schoonmaak van gemeenschappelijke ruimtes in appartementencomplexen',
    },
    heroImage: {
      url: '/assets/images/cleaning_stairwell_vve_1798484544998.jpg',
      alt: 'Trappenhuis- en VvE-schoonmaak van gemeenschappelijke ruimtes in appartementencomplexen',
    },
    whatWeDoParagraphs: [
      'Een verzorgde entree en schone gemeenschappelijke ruimtes zijn belangrijk voor bewoners en bezoekers van een appartementencomplex. Atlas Holland verzorgt trappenhuis- en VvE-schoonmaak voor gemeenschappelijke ruimtes.',
      'Wij reinigen entrees, trappenhuizen, liften en gangen op basis van een vooraf afgesproken schoonmaakschema. Schoonmaak binnen individuele woningen valt hier niet onder.',
    ],
    whatWeDoBullets: [
      'Schoonmaak van entrees en centrale hallen',
      'Reiniging van trappenhuizen en leuningen',
      'Verzorging van liften en gemeenschappelijke gangen',
      'Uitvoering volgens een vast, afgesproken schoonmaakschema',
    ],
    applications: [
      {
        title: 'Entrees & hallen',
        description:
          'Een schone en representatieve hoofdentree voor bewoners en bezoekers.',
        iconName: 'Building2',
      },
      {
        title: 'Trappenhuizen & gangen',
        description:
          'Periodieke reiniging van trappen, bordessen, leuningen en galerijen.',
        iconName: 'Layers',
      },
      {
        title: 'Liften & gemeenschappelijke ruimtes',
        description:
          'Verzorgde liftcabines, deuren en algemene verkeersruimtes volgens schema.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Welke ruimtes vallen onder VvE-schoonmaak?',
        answer:
          'VvE-schoonmaak betreft uitsluitend de gemeenschappelijke ruimtes van het appartementencomplex, zoals entrees, trappenhuizen, liften en gangen — niet binnen individuele woningen.',
      },
    ],
    relatedSlugs: [
      'kantoorschoonmaak',
      'bouw-en-opleveringsschoonmaak',
      'schoolschoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 18,
    seo: {
      title: 'Trappenhuis- en VvE-schoonmaak | Atlas Holland B.V.',
      description:
        'Schoonmaak van gemeenschappelijke ruimtes in appartementencomplexen, zoals entrees, trappenhuizen, liften en gangen, volgens een afgesproken schoonmaakschema.',
    },
  },
];

export const DEFAULT_CLEANING_SERVICES_EN: CmsServiceItem[] = [
  {
    id: 'srv-12',
    slug: 'office-cleaning',
    slugEn: 'office-cleaning',
    group: 'schoonmaak',
    title: 'Office cleaning',
    shortTitle: 'Office cleaning',
    oneLiner:
      'A clean and well-kept workplace for your employees and visitors. We clean offices, meeting rooms, kitchens and sanitary facilities at times that suit your organisation.',
    heroPromise:
      'A clean and well-kept workplace for your employees and visitors. We clean offices, meeting rooms, kitchens and sanitary facilities at times that suit your organisation.',
    imageUrl: '/assets/images/cleaning_office_interior_1798447831732.jpg',
    imageAlt: 'Professional office cleaning for businesses and organisations by Atlas Holland',
    cardImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Professional office cleaning for businesses and organisations by Atlas Holland',
    },
    heroImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Professional office cleaning for businesses and organisations by Atlas Holland',
    },
    whatWeDoParagraphs: [
      'A clean and well-kept workplace creates a pleasant working environment for your team and a welcoming first impression for visitors.',
      'We clean offices, meeting rooms, kitchens and sanitary facilities — one-off or periodically, scheduled at times that fit your organisation.',
    ],
    whatWeDoBullets: [
      'Cleaning of offices and workstations',
      'Care for meeting rooms and reception areas',
      'Cleaning of kitchens, pantries and sanitary facilities',
      'Scheduled at times that suit your organisation',
    ],
    applications: [
      {
        title: 'Offices & workstations',
        description:
          'Periodic or one-off cleaning of desks, floors and general office areas.',
        iconName: 'Building',
      },
      {
        title: 'Meeting rooms & kitchens',
        description:
          'Presentable meeting rooms, pantries and break areas ready for daily use.',
        iconName: 'Briefcase',
      },
      {
        title: 'Sanitary facilities',
        description:
          'Thorough and hygienic cleaning of restrooms and washrooms as agreed.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Can cleaning be scheduled around our office hours?',
        answer:
          'Yes. We schedule office cleaning at times that suit your organisation so your employees can work undisturbed.',
      },
      {
        question: 'Do you offer both one-off and periodic office cleaning?',
        answer:
          'Yes. We provide both one-off cleanings and periodic maintenance according to an agreed schedule.',
      },
    ],
    relatedSlugs: [
      'construction-handover-cleaning',
      'hotel-cleaning',
      'stairwell-vve-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 12,
    seo: {
      title: 'Office cleaning | Atlas Holland B.V.',
      description:
        'A clean and well-kept workplace for your employees and visitors. Cleaning of offices, meeting rooms, kitchens and sanitary facilities.',
    },
  },
  {
    id: 'srv-13',
    slug: 'construction-handover-cleaning',
    slugEn: 'construction-handover-cleaning',
    group: 'schoonmaak',
    title: 'Construction and handover cleaning',
    shortTitle: 'Construction & handover cleaning',
    oneLiner:
      'Thorough cleaning after new construction or renovation. We remove construction dust and dirt and make spaces clean for handover and use.',
    heroPromise:
      'Thorough cleaning after new construction or renovation. We remove construction dust and dirt and make spaces clean for handover and use.',
    imageUrl: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
    imageAlt: 'Construction and handover cleaning after new build or renovation',
    cardImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Construction and handover cleaning after new build or renovation',
    },
    heroImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Construction and handover cleaning after new build or renovation',
    },
    whatWeDoParagraphs: [
      'After new construction or a renovation, construction dust and debris remain throughout the property. Atlas Holland provides thorough construction and handover cleaning so spaces are clean for handover and use.',
      'We agree the scope of work and schedule with you in advance so everything lines up cleanly with your handover.',
    ],
    whatWeDoBullets: [
      'Removal of construction dust and site dirt',
      'Thorough cleaning after new build or renovation',
      'Spaces delivered clean for handover and use',
      'Execution and inspection according to agreed standards',
    ],
    applications: [
      {
        title: 'New construction projects',
        description:
          'Thorough handover cleaning so spaces can be handed over cleanly.',
        iconName: 'Building2',
      },
      {
        title: 'Renovation & refurbishment',
        description:
          'Removal of fine dust and debris following renovation or remodelling works.',
        iconName: 'HardHat',
      },
      {
        title: 'Commercial buildings',
        description:
          'Cleaning of business premises, floors and sanitary areas before occupancy.',
        iconName: 'ClipboardCheck',
      },
    ],
    faqs: [
      {
        question: 'When can you begin the handover cleaning?',
        answer:
          'We align the start date and schedule with you once construction or renovation work has been completed.',
      },
      {
        question: 'Can you inspect the location beforehand for a quote?',
        answer:
          'Yes. After your request, we discuss your wishes and visit the location when needed before providing a clear quote.',
      },
    ],
    relatedSlugs: [
      'site-cabins-sanitary',
      'office-cleaning',
      'stairwell-vve-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 13,
    seo: {
      title: 'Construction and handover cleaning | Atlas Holland B.V.',
      description:
        'Thorough cleaning after new construction or renovation. We remove construction dust and dirt and prepare spaces for handover and use.',
    },
  },
  {
    id: 'srv-14',
    slug: 'site-cabins-sanitary',
    slugEn: 'site-cabins-sanitary',
    group: 'schoonmaak',
    title: 'Site cabins and sanitary facilities',
    shortTitle: 'Site cabins & sanitary',
    oneLiner:
      'Cleaning of construction cabins, temporary offices, canteens and sanitary facilities. One-off or periodic, tailored to your construction project.',
    heroPromise:
      'Cleaning of construction cabins, temporary offices, canteens and sanitary facilities. One-off or periodic, tailored to your construction project.',
    imageUrl: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
    imageAlt: 'Cleaning of construction cabins, temporary site offices and sanitary facilities',
    cardImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Cleaning of construction cabins, temporary site offices and sanitary facilities',
    },
    heroImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Cleaning of construction cabins, temporary site offices and sanitary facilities',
    },
    whatWeDoParagraphs: [
      'On construction sites, cabins, temporary offices, canteens and sanitary units see heavy daily use. Atlas Holland keeps these facilities clean and well-maintained.',
      'Cleaning can be arranged as a one-off service or on a periodic schedule aligned with your construction project.',
    ],
    whatWeDoBullets: [
      'Cleaning of construction cabins and temporary site offices',
      'Maintenance of canteens and break rooms',
      'Hygienic cleaning of sanitary facilities',
      'One-off or periodic service aligned with your construction project',
    ],
    applications: [
      {
        title: 'Site cabins & break rooms',
        description:
          'Clean, well-kept break areas for everyone working on site.',
        iconName: 'HardHat',
      },
      {
        title: 'Temporary offices',
        description:
          'Tidy project offices and meeting cabins for site consultations.',
        iconName: 'ClipboardCheck',
      },
      {
        title: 'Sanitary units',
        description:
          'Periodic or one-off cleaning of toilets and washroom facilities.',
        iconName: 'Droplets',
      },
    ],
    faqs: [
      {
        question: 'How often can site cabins and sanitary units be cleaned?',
        answer:
          'We agree the frequency together based on site occupancy and project duration — from one-off cleaning to a fixed periodic schedule.',
      },
    ],
    relatedSlugs: [
      'construction-handover-cleaning',
      'office-cleaning',
      'event-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 14,
    seo: {
      title: 'Site cabins and sanitary cleaning | Atlas Holland B.V.',
      description:
        'Cleaning of construction cabins, temporary offices, canteens and sanitary facilities. One-off or periodic, aligned with your project.',
    },
  },
  {
    id: 'srv-15',
    slug: 'event-cleaning',
    slugEn: 'event-cleaning',
    group: 'schoonmaak',
    title: 'Event cleaning',
    shortTitle: 'Event cleaning',
    oneLiner:
      'Cleaning before, during and after events. We take care of cleaning the grounds, used spaces and sanitary facilities according to the agreed schedule.',
    heroPromise:
      'Cleaning before, during and after events. We take care of cleaning the grounds, used spaces and sanitary facilities according to the agreed schedule.',
    imageUrl: '/assets/images/cleaning_event_site_1798447835289.jpg',
    imageAlt: 'Event cleaning for event grounds, spaces and sanitary facilities',
    cardImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Event cleaning for event grounds, spaces and sanitary facilities',
    },
    heroImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Event cleaning for event grounds, spaces and sanitary facilities',
    },
    whatWeDoParagraphs: [
      'Atlas Holland provides cleaning before, during and after events. We handle cleaning of the grounds, used spaces and sanitary facilities according to the agreed schedule.',
      'Before your event, we review your venue, timetable and requirements so every task is clearly planned.',
    ],
    whatWeDoBullets: [
      'Cleaning before, during and after the event',
      'Cleaning of the event grounds',
      'Care for used indoor and outdoor spaces',
      'Cleaning of sanitary facilities according to schedule',
    ],
    applications: [
      {
        title: 'Event grounds',
        description:
          'Cleaning of outdoor grounds before, during and after the event.',
        iconName: 'Music',
      },
      {
        title: 'Used spaces',
        description:
          'Cleaning of halls, marquees, reception areas and support spaces.',
        iconName: 'Users',
      },
      {
        title: 'Sanitary facilities',
        description:
          'Maintenance and cleaning of toilet facilities throughout the schedule.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Can you clean both during and after our event?',
        answer:
          'Yes. We provide cleaning before, during and after events according to the schedule we agree with you in advance.',
      },
    ],
    relatedSlugs: [
      'site-cabins-sanitary',
      'office-cleaning',
      'hotel-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 15,
    seo: {
      title: 'Event cleaning | Atlas Holland B.V.',
      description:
        'Cleaning before, during and after events. Cleaning of grounds, used spaces and sanitary facilities according to the agreed schedule.',
    },
  },
  {
    id: 'srv-16',
    slug: 'hotel-cleaning',
    slugEn: 'hotel-cleaning',
    group: 'schoonmaak',
    title: 'Hotel cleaning',
    shortTitle: 'Hotel cleaning',
    oneLiner:
      'Cleaning of hotel rooms, bathrooms and common areas such as the reception, corridors and lifts. We align our work with occupancy and the hotel’s preferences.',
    heroPromise:
      'Cleaning of hotel rooms, bathrooms and common areas such as the reception, corridors and lifts. We align our work with occupancy and the hotel’s preferences.',
    imageUrl: '/assets/images/cleaning_hotel_lobby_1798484544724.jpg',
    imageAlt: 'Hotel cleaning of guest rooms, bathrooms, reception, corridors and lifts',
    cardImage: {
      url: '/assets/images/cleaning_hotel_lobby_1798484544724.jpg',
      alt: 'Hotel cleaning of guest rooms, bathrooms, reception, corridors and lifts',
    },
    heroImage: {
      url: '/assets/images/cleaning_hotel_lobby_1798484544724.jpg',
      alt: 'Hotel cleaning of guest rooms, bathrooms, reception, corridors and lifts',
    },
    whatWeDoParagraphs: [
      'Atlas Holland provides cleaning of hotel rooms, bathrooms and common areas such as the reception, corridors and lifts.',
      'We align all work and scheduling closely with occupancy levels and the specific preferences of your hotel.',
    ],
    whatWeDoBullets: [
      'Cleaning of hotel rooms and bathrooms',
      'Care for the reception, lobby and guest areas',
      'Cleaning of corridors, lifts and other common areas',
      'Aligned with occupancy and the hotel’s preferences',
    ],
    applications: [
      {
        title: 'Hotel rooms & bathrooms',
        description:
          'Thorough cleaning of rooms and bathrooms according to the agreed schedule.',
        iconName: 'Sparkles',
      },
      {
        title: 'Reception & common areas',
        description:
          'A well-kept welcome across the reception desk, lobby and shared spaces.',
        iconName: 'Building2',
      },
      {
        title: 'Corridors & lifts',
        description:
          'Periodic cleaning of walkways, hallways and lifts aligned with hotel occupancy.',
        iconName: 'Layers',
      },
    ],
    faqs: [
      {
        question: 'How do you align cleaning with hotel occupancy?',
        answer:
          'We make clear scheduling agreements and tailor our work in consultation with you to match your hotel’s occupancy and wishes.',
      },
    ],
    relatedSlugs: [
      'office-cleaning',
      'stairwell-vve-cleaning',
      'school-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 16,
    seo: {
      title: 'Hotel cleaning | Atlas Holland B.V.',
      description:
        'Cleaning of hotel rooms, bathrooms and common areas such as reception, corridors and lifts, aligned with occupancy and hotel preferences.',
    },
  },
  {
    id: 'srv-17',
    slug: 'school-cleaning',
    slugEn: 'school-cleaning',
    group: 'schoonmaak',
    title: 'School cleaning',
    shortTitle: 'School cleaning',
    oneLiner:
      'Cleaning of classrooms, corridors, sanitary facilities and staff rooms. We schedule the work in consultation with you, fitting around school hours and building use.',
    heroPromise:
      'Cleaning of classrooms, corridors, sanitary facilities and staff rooms. We schedule the work in consultation with you, fitting around school hours and building use.',
    imageUrl: '/assets/images/cleaning_school_classroom_1798484546068.jpg',
    imageAlt: 'School cleaning of classrooms, corridors, sanitary facilities and staff rooms',
    cardImage: {
      url: '/assets/images/cleaning_school_classroom_1798484546068.jpg',
      alt: 'School cleaning of classrooms, corridors, sanitary facilities and staff rooms',
    },
    heroImage: {
      url: '/assets/images/cleaning_school_classroom_1798484546068.jpg',
      alt: 'School cleaning of classrooms, corridors, sanitary facilities and staff rooms',
    },
    whatWeDoParagraphs: [
      'A clean, fresh environment is essential in any school building for students and staff alike. Atlas Holland provides cleaning of classrooms, corridors, sanitary facilities and staff rooms.',
      'We always schedule the work in consultation with you, fitting around school hours and daily building use.',
    ],
    whatWeDoBullets: [
      'Cleaning of classrooms and learning spaces',
      'Care for corridors, entrances and shared halls',
      'Hygienic cleaning of sanitary facilities and staff rooms',
      'Scheduled in consultation around school hours and building use',
    ],
    applications: [
      {
        title: 'Classrooms',
        description:
          'Regular cleaning of teaching spaces, desks and floors outside lesson hours.',
        iconName: 'GraduationCap',
      },
      {
        title: 'Corridors & sanitary areas',
        description:
          'Thorough cleaning of high-traffic corridors and sanitary facilities.',
        iconName: 'Droplets',
      },
      {
        title: 'Staff rooms',
        description:
          'Clean teacher lounges, offices and meeting rooms for the school team.',
        iconName: 'Building',
      },
    ],
    faqs: [
      {
        question: 'When does school cleaning take place?',
        answer:
          'We plan all cleaning tasks in consultation with the school so they fit smoothly around school hours and building usage.',
      },
    ],
    relatedSlugs: [
      'office-cleaning',
      'hotel-cleaning',
      'stairwell-vve-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 17,
    seo: {
      title: 'School cleaning | Atlas Holland B.V.',
      description:
        'Cleaning of classrooms, corridors, sanitary facilities and staff rooms, scheduled in consultation around school hours and building use.',
    },
  },
  {
    id: 'srv-18',
    slug: 'stairwell-vve-cleaning',
    slugEn: 'stairwell-vve-cleaning',
    group: 'schoonmaak',
    title: 'Stairwell and VvE cleaning',
    shortTitle: 'Stairwell & VvE cleaning',
    oneLiner:
      'Cleaning of common areas in apartment complexes, such as entrances, stairwells, lifts and corridors, based on an agreed cleaning schedule.',
    heroPromise:
      'Cleaning of common areas in apartment complexes, such as entrances, stairwells, lifts and corridors, based on an agreed cleaning schedule.',
    imageUrl: '/assets/images/cleaning_stairwell_vve_1798484544998.jpg',
    imageAlt: 'Stairwell and VvE cleaning of common areas in apartment complexes',
    cardImage: {
      url: '/assets/images/cleaning_stairwell_vve_1798484544998.jpg',
      alt: 'Stairwell and VvE cleaning of common areas in apartment complexes',
    },
    heroImage: {
      url: '/assets/images/cleaning_stairwell_vve_1798484544998.jpg',
      alt: 'Stairwell and VvE cleaning of common areas in apartment complexes',
    },
    whatWeDoParagraphs: [
      'A clean entrance and well-maintained common areas matter for every resident and visitor in an apartment complex. Atlas Holland provides stairwell and VvE cleaning for shared building spaces.',
      'We clean entrances, stairwells, lifts and corridors based on an agreed cleaning schedule. Cleaning inside individual apartments is not included.',
    ],
    whatWeDoBullets: [
      'Cleaning of entrances and main lobbies',
      'Care for stairwells and handrails',
      'Cleaning of lifts and shared corridors',
      'Carried out according to an agreed cleaning schedule',
    ],
    applications: [
      {
        title: 'Entrances & lobbies',
        description:
          'A clean and welcoming main entrance for residents and visitors.',
        iconName: 'Building2',
      },
      {
        title: 'Stairwells & corridors',
        description:
          'Periodic cleaning of stairs, landings, railings and hallways.',
        iconName: 'Layers',
      },
      {
        title: 'Lifts & shared areas',
        description:
          'Well-kept elevator cabins, doors and common circulation spaces on schedule.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Which areas are covered by VvE cleaning?',
        answer:
          'VvE cleaning covers the common areas of the apartment complex only — such as entrances, stairwells, lifts and corridors — and does not include cleaning inside individual residences.',
      },
    ],
    relatedSlugs: [
      'office-cleaning',
      'construction-handover-cleaning',
      'school-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 18,
    seo: {
      title: 'Stairwell and VvE cleaning | Atlas Holland B.V.',
      description:
        'Cleaning of common areas in apartment complexes, including entrances, stairwells, lifts and corridors, based on an agreed cleaning schedule.',
    },
  },
];

export const DEFAULT_CLEANING_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-cleaning-1',
    url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
    storagePath: 'assets/images/cleaning_office_interior_1798447831732.jpg',
    filename: 'cleaning_office_interior.jpg',
    alt: 'Kantoorschoonmaak door Atlas Holland',
    altEn: 'Office cleaning by Atlas Holland',
    mimeType: 'image/jpeg',
    sizeBytes: 795000,
    width: 1600,
    height: 900,
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    id: 'media-cleaning-2',
    url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
    storagePath: 'assets/images/cleaning_construction_handover_1798447831848.jpg',
    filename: 'cleaning_construction_handover.jpg',
    alt: 'Bouw- en opleveringsschoonmaak door Atlas Holland',
    altEn: 'Construction and handover cleaning by Atlas Holland',
    mimeType: 'image/jpeg',
    sizeBytes: 853000,
    width: 1600,
    height: 900,
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    id: 'media-cleaning-3',
    url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
    storagePath: 'assets/images/cleaning_site_cabin_1798447835676.jpg',
    filename: 'cleaning_site_cabin.jpg',
    alt: 'Schoonmaak van bouwketen en sanitair door Atlas Holland',
    altEn: 'Site cabins and sanitary facilities cleaning by Atlas Holland',
    mimeType: 'image/jpeg',
    sizeBytes: 759000,
    width: 1600,
    height: 900,
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    id: 'media-cleaning-4',
    url: '/assets/images/cleaning_event_site_1798447835289.jpg',
    storagePath: 'assets/images/cleaning_event_site_1798447835289.jpg',
    filename: 'cleaning_event_site.jpg',
    alt: 'Evenementenschoonmaak door Atlas Holland',
    altEn: 'Event cleaning by Atlas Holland',
    mimeType: 'image/jpeg',
    sizeBytes: 1120000,
    width: 1600,
    height: 900,
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    id: 'media-cleaning-5',
    url: '/assets/images/cleaning_hotel_lobby_1798484544724.jpg',
    storagePath: 'assets/images/cleaning_hotel_lobby_1798484544724.jpg',
    filename: 'cleaning_hotel_lobby.jpg',
    alt: 'Hotelschoonmaak door Atlas Holland',
    altEn: 'Hotel cleaning by Atlas Holland',
    mimeType: 'image/jpeg',
    sizeBytes: 818000,
    width: 1600,
    height: 900,
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    id: 'media-cleaning-6',
    url: '/assets/images/cleaning_school_classroom_1798484546068.jpg',
    storagePath: 'assets/images/cleaning_school_classroom_1798484546068.jpg',
    filename: 'cleaning_school_classroom.jpg',
    alt: 'Schoolschoonmaak door Atlas Holland',
    altEn: 'School cleaning by Atlas Holland',
    mimeType: 'image/jpeg',
    sizeBytes: 760000,
    width: 1600,
    height: 900,
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    id: 'media-cleaning-7',
    url: '/assets/images/cleaning_stairwell_vve_1798484544998.jpg',
    storagePath: 'assets/images/cleaning_stairwell_vve_1798484544998.jpg',
    filename: 'cleaning_stairwell_vve.jpg',
    alt: 'Trappenhuis- en VvE-schoonmaak door Atlas Holland',
    altEn: 'Stairwell and VvE cleaning by Atlas Holland',
    mimeType: 'image/jpeg',
    sizeBytes: 725000,
    width: 1600,
    height: 900,
    createdAt: '2026-12-28T00:00:00.000Z',
  },
];
