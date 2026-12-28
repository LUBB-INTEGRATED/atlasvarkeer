import {
  CmsServiceItem,
  HomeCleaningSectionContent,
  MediaAsset,
  ServiceGroupKey,
} from './types';

export const DEFAULT_CLEANING_GROUP_NL: {
  key: ServiceGroupKey;
  title: string;
  description: string;
} = {
  key: 'schoonmaak',
  title: 'Atlas Holland Cleaning',
  description:
    'Professionele bouw-, bedrijfs-, glas-, gevel-, zonnepanelen- en evenementenschoonmaak voor aannemers, organisaties en projectlocaties door heel Nederland.',
};

export const DEFAULT_CLEANING_GROUP_EN: {
  key: ServiceGroupKey;
  title: string;
  description: string;
} = {
  key: 'schoonmaak',
  title: 'Atlas Holland Cleaning',
  description:
    'Professional construction, office, window, facade, solar panel and event site cleaning for contractors, businesses and project sites across the Netherlands.',
};

export const DEFAULT_HOME_CLEANING_SECTION_NL: HomeCleaningSectionContent = {
  visible: true,
  eyebrow: 'ATLAS HOLLAND CLEANING',
  titleLine1: 'Schoon, representatief en',
  titleLine2: 'opleverklaar op elke locatie.',
  subtitle:
    'Naast verkeersmanagement verzorgt Atlas Holland Cleaning de complete schoonmaak van bouwprojecten, kantoren, glas en gevels, zonnepanelen, bouwketen en evenemententerreinen. Eén aanspreekpunt, VCA-gecertificeerde teams en landelijke inzet.',
  highlights: [
    'VCA-gecertificeerde vakmensen',
    'Eenmalig of periodiek onderhoud',
    'Direct combineerbaar met bouw- en eventlogistiek',
  ],
  primaryCtaLabel: 'Schoonmaakofferte aanvragen',
  primaryCtaHref: '/offerte-aanvragen?categorie=schoonmaak',
  secondaryCtaLabel: 'Alle 6 schoonmaakdiensten',
  secondaryCtaHref: '/diensten#schoonmaak',
};

export const DEFAULT_HOME_CLEANING_SECTION_EN: HomeCleaningSectionContent = {
  visible: true,
  eyebrow: 'ATLAS HOLLAND CLEANING',
  titleLine1: 'Spotless, presentable and',
  titleLine2: 'handover-ready on every site.',
  subtitle:
    'Alongside traffic management, Atlas Holland Cleaning delivers complete commercial and site cleaning: construction handovers, offices, windows & facades, solar panels, site welfare cabins and event venues. One partner, VCA-certified crews and nationwide coverage.',
  highlights: [
    'VCA-certified cleaning specialists',
    'One-off or scheduled maintenance',
    'Seamlessly combined with site & event operations',
  ],
  primaryCtaLabel: 'Request a cleaning quote',
  primaryCtaHref: '/en/request-quote?category=cleaning',
  secondaryCtaLabel: 'All 6 cleaning services',
  secondaryCtaHref: '/en/services#schoonmaak',
};

export const DEFAULT_CLEANING_SERVICES_NL: CmsServiceItem[] = [
  {
    id: 'srv-12',
    slug: 'bouw-opleverschoonmaak',
    slugEn: 'construction-handover-cleaning',
    group: 'schoonmaak',
    title: 'Bouw- & opleverschoonmaak',
    shortTitle: 'Bouw- & opleverschoonmaak',
    oneLiner:
      'Stofvrij, streeploos en direct opleverklaar na nieuwbouw, renovatie of utiliteitsprojecten.',
    heroPromise:
      'Een vlekkeloze oplevering voor opdrachtgevers en hoofdaannemers: wij verwijderen bouwvuil, cementsluier, kitresten en fijnstof tot in elk detail.',
    imageUrl: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
    imageAlt:
      'Atlas Holland Cleaning specialist maakt nieuw opgeleverde bouwruimte stofvrij en opleverklaar',
    cardImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Atlas Holland Cleaning specialist maakt nieuw opgeleverde bouwruimte stofvrij en opleverklaar',
    },
    heroImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Atlas Holland Cleaning specialist maakt nieuw opgeleverde bouwruimte stofvrij en opleverklaar',
    },
    whatWeDoParagraphs: [
      'Een strakke oplevering vormt het visitekaartje van uw bouwproject. Atlas Holland Cleaning ondersteunt aannemers, projectontwikkelaars en woningcorporaties met zowel tussentijdse bouwschoonmaak als de volledige eindschoonmaak vóór sleuteloverdracht.',
      'Onze VCA-gecertificeerde teams werken volgens een gestructureerde opleverchecklist met professionele HEPA-bouwstofzuigers, schrobzuigmachines en materiaalveilige reinigingsmiddelen. Zo worden vloeren, kozijnen, glaswerk, sanitair en technische ruimtes zonder schade schoon opgeleverd.',
    ],
    whatWeDoBullets: [
      'Verwijderen van fijnstof, cementsluier, verf- en stickerresten zonder krassen',
      'Volledige reiniging van vloeren, kozijnen, beglazing, keukens en sanitair',
      'VCA-gecertificeerde medewerkers gewend aan strakke bouwplanningen',
      'Snel opschaalbaar bij strakke opleverdeadlines in heel Nederland',
    ],
    applications: [
      {
        title: 'Nieuwbouw & woningbouw',
        description:
          'Woningen, appartementencomplexen en algemene ruimtes direct instapklaar voor bewoners.',
        iconName: 'Building2',
      },
      {
        title: 'Utiliteitsbouw & retail',
        description:
          'Kantoorpanden, scholen, zorginstellingen en winkelruimtes streeploos klaar voor inrichting.',
        iconName: 'HardHat',
      },
      {
        title: 'Renovatie & transformatie',
        description:
          'Gefaseerde schoonmaak per bouwdeel zodat deelopleveringen zonder vertraging doorgaan.',
        iconName: 'ClipboardCheck',
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie op korte termijn opschalen vóór een opleverdatum?',
        answer:
          'Ja. Wij weten dat bouwplanningen kunnen schuiven. Onze planning kan snel extra VCA-gecertificeerde schoonmaakspecialisten inzetten om uw opleverdeadline te halen.',
      },
      {
        question: 'Verwijderen jullie ook cementsluier en beschermfolie van ramen en vloeren?',
        answer:
          'Zeker. Wij verwijderen veilig beschermfolies, lijm- en kitresten en cementsluier met gespecialiseerde, materiaalveilige middelen en apparatuur.',
      },
    ],
    relatedSlugs: [
      'bouwkeet-schoonmaak',
      'glasbewassing-gevelreiniging',
      'kantoorschoonmaak-interieur',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 12,
    seo: {
      title: 'Bouw- & Opleverschoonmaak | Atlas Holland Cleaning',
      description:
        'Professionele bouw- en opleverschoonmaak door VCA-gecertificeerde teams. Stofvrij en opleverklaar voor nieuwbouw, renovatie en utiliteitsbouw.',
    },
  },
  {
    id: 'srv-13',
    slug: 'kantoorschoonmaak-interieur',
    slugEn: 'office-interior-cleaning',
    group: 'schoonmaak',
    title: 'Kantoorschoonmaak & interieuronderhoud',
    shortTitle: 'Kantoorschoonmaak & interieur',
    oneLiner:
      'Representatieve werkplekken, sanitair en ontvangstruimtes met vaste schoonmaakteams en duidelijke werkprogramma’s.',
    heroPromise:
      'Een schone, frisse werkomgeving verhoogt werkplezier en maakt direct een verzorgde indruk op klanten en relaties.',
    imageUrl: '/assets/images/cleaning_office_interior_1798447831732.jpg',
    imageAlt:
      'Professionele kantoorschoonmaak en interieuronderhoud in modern bedrijfspand door Atlas Holland Cleaning',
    cardImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Professionele kantoorschoonmaak en interieuronderhoud in modern bedrijfspand door Atlas Holland Cleaning',
    },
    heroImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Professionele kantoorschoonmaak en interieuronderhoud in modern bedrijfspand door Atlas Holland Cleaning',
    },
    whatWeDoParagraphs: [
      'Atlas Holland Cleaning verzorgt periodiek en eenmalig interieuronderhoud voor kantoorpanden, bedrijfsverzamelgebouwen, showrooms en logistieke locaties. Wij stemmen frequentie en werktijden volledig af op uw bedrijfsvoering — vroeg in de ochtend, overdag of buiten kantoortijden.',
      'U werkt met vaste, herkenbare medewerkers en één direct aanspreekpunt. Met heldere logboeken, periodieke kwaliteitsrondes en milieubewuste reinigingsmiddelen garanderen wij een constant hoog hygiëneniveau.',
    ],
    whatWeDoBullets: [
      'Dagelijks of wekelijks onderhoud van werkplekken, vergaderruimtes, pantry’s en sanitair',
      'Vaste gezichten op uw locatie en korte lijnen met uw objectleider',
      'Flexibele inzet buiten kantooruren zodat uw team ongestoord kan werken',
      'Periodiek vloeronderhoud, dieptereiniging en sanitaire supplies op aanvraag',
    ],
    applications: [
      {
        title: 'Kantoren & hoofdkantoren',
        description:
          'Bureaus, vergaderzalen, entrees en sanitair continu verzorgd volgens vast werkprogramma.',
        iconName: 'Building',
      },
      {
        title: 'Bedrijfshallen & logistiek',
        description:
          'Kantines, kleedruimtes, chauffeursbalies en kantoorvleugels grondig en hygiënisch schoon.',
        iconName: 'Briefcase',
      },
      {
        title: 'Showrooms & praktijkruimtes',
        description:
          'Representatieve uitstraling met oog voor glaswanden, vloeren en bezoekersruimtes.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie buiten onze openingstijden schoonmaken?',
        answer:
          'Ja. Wij plannen onze teams in op de momenten die voor uw organisatie het beste passen — vroeg in de ochtend, in de avond of in het weekend.',
      },
      {
        question: 'Krijgen wij een vast schoonmaakteam op locatie?',
        answer:
          'Absoluut. Wij werken zoveel mogelijk met vaste medewerkers en een vaste contactpersoon die uw pand en wensen door en door kennen.',
      },
    ],
    relatedSlugs: [
      'glasbewassing-gevelreiniging',
      'bouw-opleverschoonmaak',
      'zonnepanelen-reiniging',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 13,
    seo: {
      title: 'Kantoorschoonmaak & Interieuronderhoud | Atlas Holland Cleaning',
      description:
        'Betrouwbare kantoorschoonmaak en periodiek interieuronderhoud met vaste teams, heldere kwaliteitsafspraken en flexibele werktijden.',
    },
  },
  {
    id: 'srv-14',
    slug: 'glasbewassing-gevelreiniging',
    slugEn: 'window-facade-cleaning',
    group: 'schoonmaak',
    title: 'Glasbewassing & gevelreiniging',
    shortTitle: 'Glasbewassing & gevelreiniging',
    oneLiner:
      'Streeploze telewash-glasbewassing en veilige gevelreiniging voor kantoren, bedrijfspanden en hoogbouw.',
    heroPromise:
      'Heldere ramen en een verzorgde gevel zijn het eerste wat bezoekers zien. Wij reinigen veilig en streeploos op elke hoogte.',
    imageUrl: '/assets/images/cleaning_window_facade_1798447832257.jpg',
    imageAlt:
      'Specialist van Atlas Holland Cleaning wast glazen gevel van bedrijfspand met osmose telewash systeem',
    cardImage: {
      url: '/assets/images/cleaning_window_facade_1798447832257.jpg',
      alt: 'Specialist van Atlas Holland Cleaning wast glazen gevel van bedrijfspand met osmose telewash systeem',
    },
    heroImage: {
      url: '/assets/images/cleaning_window_facade_1798447832257.jpg',
      alt: 'Specialist van Atlas Holland Cleaning wast glazen gevel van bedrijfspand met osmose telewash systeem',
    },
    whatWeDoParagraphs: [
      'Weersinvloeden, verkeersaanslag en groene alg tasten niet alleen de uitstraling van uw pand aan, maar ook de levensduur van kozijnen en gevelbeplating. Atlas Holland Cleaning verzorgt periodieke en eenmalige glasbewassing en gevelreiniging door heel Nederland.',
      'Met gedemineraliseerd osmosewater (telewash), traditionele bewassing en gecertificeerde hoogwerkerinzet reinigen wij zowel glaswerk, kozijnen als damwand- en gevelpanelen zonder strepen of schadelijke chemie. Waar nodig combineren wij dit direct met eigen verkeersafzettingen voor veilig werken langs de openbare weg.',
    ],
    whatWeDoBullets: [
      'Streeploze glasbewassing met puur osmosewater tot grote hoogtes',
      'Reiniging van kozijnen, gevelbeplating, reclameborden en boeidelen',
      'Veilige inzet met VCA-gecertificeerde hoogwerker- en telescoopspecialisten',
      'Direct te combineren met eigen verkeersafzettingen langs drukke straten',
    ],
    applications: [
      {
        title: 'Kantoor- & glaspanden',
        description:
          'Periodieke bewassing van binnen- en buitenglas inclusief kozijnwerk en entreepartijen.',
        iconName: 'Building2',
      },
      {
        title: 'Bedrijfshallen & gevelbeplating',
        description:
          'Verwijderen van atmosferische vervuiling en groene aanslag op sandwichpanelen en aluminium gevels.',
        iconName: 'Droplets',
      },
      {
        title: 'Binnenstedelijke locaties',
        description:
          'Veilige uitvoering met hoogwerker én afzetting voor voetgangers en verkeer via één partij.',
        iconName: 'ShieldCheck',
      },
    ],
    faqs: [
      {
        question: 'Waarom gebruikt Atlas Holland Cleaning osmosewater (telewash)?',
        answer:
          'Gedemineraliseerd osmosewater bevat geen kalk of mineralen. Hierdoor droogt het glas volledig streeploos op, hecht nieuw vuil minder snel en zijn er geen chemische schoonmaakmiddelen nodig.',
      },
      {
        question: 'Kunnen jullie ook verkeersmaatregelen regelen als een hoogwerker op de rijbaan staat?',
        answer:
          'Ja, dat is precies de kracht van Atlas Holland. Wij verzorgen indien nodig direct de afzetting en verkeersbegeleiding vanuit onze eigen verkeersdivisie.',
      },
    ],
    relatedSlugs: [
      'zonnepanelen-reiniging',
      'kantoorschoonmaak-interieur',
      'bouw-opleverschoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 14,
    seo: {
      title: 'Glasbewassing & Gevelreiniging | Atlas Holland Cleaning',
      description:
        'Professionele glasbewassing met osmose telewash en veilige gevelreiniging voor bedrijfspanden, kantoren en nieuwbouwprojecten.',
    },
  },
  {
    id: 'srv-15',
    slug: 'zonnepanelen-reiniging',
    slugEn: 'solar-panel-cleaning',
    group: 'schoonmaak',
    title: 'Zonnepanelen reiniging',
    shortTitle: 'Zonnepanelen reiniging',
    oneLiner:
      'Veilige, krasvrije reiniging met puur osmosewater voor maximaal energierendement op bedrijfsdaken.',
    heroPromise:
      'Vogelpoep, fijnstof en mos verlagen het rendement van uw PV-installatie. Wij reinigen veilig en krasvrij voor optimale opbrengst.',
    imageUrl: '/assets/images/cleaning_solar_panels_1798447834100.jpg',
    imageAlt:
      'Specialist van Atlas Holland Cleaning reinigt commerciële zonnepanelen op een bedrijfsdak met zachte osmoseborstel',
    cardImage: {
      url: '/assets/images/cleaning_solar_panels_1798447834100.jpg',
      alt: 'Specialist van Atlas Holland Cleaning reinigt commerciële zonnepanelen op een bedrijfsdak met zachte osmoseborstel',
    },
    heroImage: {
      url: '/assets/images/cleaning_solar_panels_1798447834100.jpg',
      alt: 'Specialist van Atlas Holland Cleaning reinigt commerciële zonnepanelen op een bedrijfsdak met zachte osmoseborstel',
    },
    whatWeDoParagraphs: [
      'Op platte en licht hellende bedrijfsdaken spoelt regenwater hardnekkig vuil zoals vogeluitwerpselen, stuifmeel, roet en algen langs de randen niet weg. Dit kan het rendement van zonnepanelen aanzienlijk drukken en op termijn hotspots veroorzaken.',
      'Atlas Holland Cleaning reinigt commerciële zonnepanelen met 100% kalkvrij osmosewater en speciaal ontwikkelde zachte borstels — volledig zonder schurende middelen of hoge druk. Zo behoudt de anti-reflectiecoating zijn fabrieksgarantie en presteert uw dakinstallatie weer maximaal.',
    ],
    whatWeDoBullets: [
      '100% krasvrije reiniging met gedemineraliseerd osmosewater zonder chemie',
      'Behoud van fabrieksgarantie en bescherming van de anti-reflectiecoating',
      'Veilig werken op hoogte met valbeveiliging en VCA-gecertificeerde teams',
      'Geschikt voor grote bedrijfsdaken, distributiecentra, agrarische loodsen en VvE’s',
    ],
    applications: [
      {
        title: 'Bedrijfspanden & distributiecentra',
        description:
          'Efficiënte periodieke reiniging van honderden tot duizenden panelen op platte bedrijfsdaken.',
        iconName: 'Sun',
      },
      {
        title: 'Agrarische & industriële daken',
        description:
          'Verwijderen van hardnekkige stof-, ammoniak- en algafzetting voor structureel hoger rendement.',
        iconName: 'Zap',
      },
      {
        title: 'Onderhoudscontracten',
        description:
          'Jaarlijkse of halfjaarlijkse voorjaarsreiniging gepland vóór de piekmaanden in zonopbrengst.',
        iconName: 'CalendarCheck',
      },
    ],
    faqs: [
      {
        question: 'Hoe vaak moeten commerciële zonnepanelen gereinigd worden?',
        answer:
          'Voor bedrijfsdaken met een lage hellingshoek adviseren wij doorgaans één keer per jaar reinigen, bij voorkeur in het voorjaar. Bij locaties nabij snelwegen, industrie of agrarische gebieden kan tweemaal per jaar lonen.',
      },
      {
        question: 'Is reinigen met osmosewater veilig voor de coating en bekabeling?',
        answer:
          'Ja. Wij gebruiken nooit hogedrukreinigers of agressieve zeep, maar uitsluitend lage druk met zacht borstelwerk en puur osmosewater conform de richtlijnen van paneelfabrikanten.',
      },
    ],
    relatedSlugs: [
      'glasbewassing-gevelreiniging',
      'kantoorschoonmaak-interieur',
      'bouw-opleverschoonmaak',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 15,
    seo: {
      title: 'Zonnepanelen Reiniging voor Bedrijven | Atlas Holland Cleaning',
      description:
        'Professionele en krasvrije zonnepanelen reiniging met puur osmosewater voor bedrijfsdaken en PV-installaties. Verhoog uw energierendement veilig.',
    },
  },
  {
    id: 'srv-16',
    slug: 'evenementen-terreinschoonmaak',
    slugEn: 'event-site-cleanup',
    group: 'schoonmaak',
    title: 'Evenementen- & terreinschoonmaak',
    shortTitle: 'Evenementenschoonmaak',
    oneLiner:
      'Snelle, georganiseerde schoonmaak vóór, tijdens en direct na festivals, concerten en publieksevenementen.',
    heroPromise:
      'Van een representatief festivalterrein tijdens bezoekerspieken tot een bezemschoon parkeer- en evenemententerrein na afloop.',
    imageUrl: '/assets/images/cleaning_event_site_1798447835289.jpg',
    imageAlt:
      'Atlas Holland Cleaning team maakt festival- en evenemententerrein schoon en bezemschoon na afloop',
    cardImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Atlas Holland Cleaning team maakt festival- en evenemententerrein schoon en bezemschoon na afloop',
    },
    heroImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Atlas Holland Cleaning team maakt festival- en evenemententerrein schoon en bezemschoon na afloop',
    },
    whatWeDoParagraphs: [
      'Een schoon evenemententerrein draagt direct bij aan de bezoekersbeleving én aan het naleven van gemeentelijke vergunningseisen. Atlas Holland Cleaning levert daadkrachtige schoonmaakploegen voor festivals, sportevenementen, beurzen, concerten en bedrijfsfeesten.',
      'Wij zorgen tijdens het evenement voor zichtbare reiniging van publiekszones, backstage-ruimtes en looproutes, en draaien direct na sluitingstijd een gecoördineerde eindschoonmaak zodat terrein en omliggende straten op tijd bezemschoon worden opgeleverd. Extra sterk: direct te bundelen met onze evenementen-verkeersregelaars en parkeerbegeleiding.',
    ],
    whatWeDoBullets: [
      'Inzet vóór, tijdens (live-cleaning) en direct na afloop van uw evenement',
      'Zwerfafvalverwijdering, afvalscheiding en reinigen van backstage & VIP-zones',
      'Nacht- en weekendploegen voor strakke gemeentelijke oplevertijden',
      'Naadloos te combineren met Atlas Holland evenementen-verkeersmanagement',
    ],
    applications: [
      {
        title: 'Festivals & openluchtconcerten',
        description:
          'Prikploegen, afvalstations en nachtelijke eindschoonmaak voor grote bezoekersaantallen.',
        iconName: 'Music',
      },
      {
        title: 'Sport- & stadsevenementen',
        description:
          'Start-finishzones, publiekspleinen en aanlooproutes snel weer schoon voor de omgeving.',
        iconName: 'Trophy',
      },
      {
        title: 'Beurzen & bedrijfsfestivals',
        description:
          'Verzorgde beursvloeren, ontvangstruimtes en nette afbouw zonder zorgen voor uw organisatie.',
        iconName: 'Users',
      },
    ],
    faqs: [
      {
        question: 'Kunnen wij verkeersregelaars én terreinschoonmaak via één offerte regelen?',
        answer:
          'Ja! U kunt beide diensten direct samen selecteren in ons offerteformulier. Eén projectcoördinator stemt planning, briefings en oplevering voor uw hele terrein af.',
      },
      {
        question: 'Werken jullie ook ’s nachts direct na sluiting van een festival?',
        answer:
          'Zeker. Onze ploegen starten direct zodra het publiek vertrekt zodat terreinen, parkeerplaatsen en toegangswegen vóór de gemeentelijke deadline weer schoon zijn.',
      },
    ],
    relatedSlugs: ['evenementen', 'parkeerbegeleiding', 'bouwkeet-schoonmaak'],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 16,
    seo: {
      title: 'Evenementen- & Terreinschoonmaak | Atlas Holland Cleaning',
      description:
        'Professionele schoonmaak vóór, tijdens en na festivals, sportevenementen en beurzen. Direct combineerbaar met verkeersregelaars en parkeerbegeleiding.',
    },
  },
  {
    id: 'srv-17',
    slug: 'bouwkeet-schoonmaak',
    slugEn: 'site-cabin-cleaning',
    group: 'schoonmaak',
    title: 'Bouwkeet- & schaftkeetschoonmaak',
    shortTitle: 'Bouwkeet- & schaftkeetschoonmaak',
    oneLiner:
      'Hygiënische en frisse bouwketen, schaftunits, directieketen en bouwplaats-sanitair voor een gezonde werkplek.',
    heroPromise:
      'Een schone bouwkeet en fris sanitair zijn essentieel voor het werkplezier en de arbo-hygiëne van elk bouwteam.',
    imageUrl: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
    imageAlt:
      'Atlas Holland Cleaning medewerker reinigt moderne bouwkeet en schaftunit grondig en hygiënisch',
    cardImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Atlas Holland Cleaning medewerker reinigt moderne bouwkeet en schaftunit grondig en hygiënisch',
    },
    heroImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Atlas Holland Cleaning medewerker reinigt moderne bouwkeet en schaftunit grondig en hygiënisch',
    },
    whatWeDoParagraphs: [
      'Op een drukke bouw- of infralocatie lopen dagelijks tientallen vakmensen met werkschoenen in en uit. Zonder structurele reiniging raken schaftketen, vergaderunits en toiletwagens snel vervuild. Atlas Holland Cleaning houdt uw volledige bouwplaatsvoorzieningen hygiënisch en representatief.',
      'Onze VCA-gecertificeerde schoonmakers zijn vertrouwd met bouwplaatsregels en werken snel, grondig en veilig tussen de schafttijden door. Ideaal voor langlopende infra- en bouwprojecten, en direct te combineren met onze bouwportiers en verkeersregelaars.',
    ],
    whatWeDoBullets: [
      'Periodieke reiniging (1× tot 5× per week) van schaftketen, directieketen en kleedunits',
      'Grondige desinfectie van sanitairunits, toiletten, wasbakken en keukenblokken',
      'VCA-gecertificeerde medewerkers die bekend zijn met bouwplaatsveiligheid',
      'Aanvullen van toiletpapier, handzeep en papierhanddoeken op verzoek mogelijk',
    ],
    applications: [
      {
        title: 'Bouw- & infraprojecten',
        description:
          'Wekelijkse of meermalige keetschoonmaak voor hoofdaannemers en civiele projectteams.',
        iconName: 'HardHat',
      },
      {
        title: 'Directie- & vergaderketen',
        description:
          'Representatieve ruimtes voor bouwvergaderingen met opdrachtgevers en gemeenten.',
        iconName: 'ClipboardCheck',
      },
      {
        title: 'Sanitair- & schaftunits',
        description:
          'Hygiënische toiletten, douches en schafttafels volgens geldende arbo-normen.',
        iconName: 'ShieldCheck',
      },
    ],
    faqs: [
      {
        question: 'Hoe vaak wordt een bouwkeet gemiddeld schoongemaakt?',
        answer:
          'Afhankelijk van de bezetting op de bouwplaats reinigen wij meestal 2 tot 3 keer per week, of dagelijks bij grotere projecten met intensief sanitairgebruik.',
      },
      {
        question: 'Hebben jullie schoonmakers een VCA-certificaat voor toegang tot de bouwplaats?',
        answer:
          'Ja. Onze medewerkers beschikken over VCA en de juiste PBM’s zodat zij veilig en conform bouwplaatsvoorschriften kunnen werken.',
      },
    ],
    relatedSlugs: [
      'bouw-opleverschoonmaak',
      'bouwportier',
      'projectcoordinatie',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 17,
    seo: {
      title: 'Bouwkeet- & Schaftkeetschoonmaak | Atlas Holland Cleaning',
      description:
        'Professionele schoonmaak van bouwketen, schaftunits, directieketen en bouwplaats-sanitair door VCA-gecertificeerde teams in heel Nederland.',
    },
  },
];

export const DEFAULT_CLEANING_SERVICES_EN: CmsServiceItem[] = [
  {
    id: 'srv-12',
    slug: 'construction-handover-cleaning',
    slugEn: 'construction-handover-cleaning',
    group: 'schoonmaak',
    title: 'Construction & Handover Cleaning',
    shortTitle: 'Construction & handover',
    oneLiner:
      'Dust-free, streak-free and handover-ready cleaning after new-build, renovation or commercial construction projects.',
    heroPromise:
      'A spotless final handover for clients and main contractors: we remove fine dust, cement haze, adhesives and site residue down to every detail.',
    imageUrl: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
    imageAlt:
      'Atlas Holland Cleaning specialist preparing a newly built commercial space for handover',
    cardImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Atlas Holland Cleaning specialist preparing a newly built commercial space for handover',
    },
    heroImage: {
      url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
      alt: 'Atlas Holland Cleaning specialist preparing a newly built commercial space for handover',
    },
    whatWeDoParagraphs: [
      'A crisp handover is the signature of every successful construction project. Atlas Holland Cleaning supports contractors, property developers and housing associations with both interim site cleaning and full final handover cleaning before key delivery.',
      'Our VCA-certified crews follow a structured handover checklist using industrial HEPA extraction, scrubber-dryers and material-safe detergents. Floors, frames, glazing, sanitary rooms and utility areas are delivered spotless without surface damage.',
    ],
    whatWeDoBullets: [
      'Scratch-free removal of fine dust, cement haze, paint specks and protective films',
      'Full detailing of floors, window frames, glazing, kitchens and sanitary facilities',
      'VCA-certified specialists experienced with tight construction schedules',
      'Rapidly scalable nationwide to meet strict handover deadlines',
    ],
    applications: [
      {
        title: 'New-build & residential projects',
        description:
          'Homes, apartment blocks and common areas delivered move-in ready for residents.',
        iconName: 'Building2',
      },
      {
        title: 'Commercial & retail fit-outs',
        description:
          'Offices, schools, healthcare buildings and retail units spotless and ready for furnishing.',
        iconName: 'HardHat',
      },
      {
        title: 'Renovation & phased delivery',
        description:
          'Phased cleaning per zone so partial handovers proceed right on schedule.',
        iconName: 'ClipboardCheck',
      },
    ],
    faqs: [
      {
        question: 'Can you scale up on short notice before a handover date?',
        answer:
          'Yes. We understand construction schedules shift. Our dispatch team can rapidly deploy additional VCA-certified cleaning specialists to protect your handover deadline.',
      },
      {
        question: 'Do you remove cement haze and protective foil from glass and floors?',
        answer:
          'Absolutely. We safely remove protective films, sealant residue and cement haze using specialist surface-safe products and equipment.',
      },
    ],
    relatedSlugs: [
      'site-cabin-cleaning',
      'window-facade-cleaning',
      'office-interior-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 12,
    seo: {
      title: 'Construction & Handover Cleaning | Atlas Holland Cleaning',
      description:
        'Professional construction and handover cleaning by VCA-certified crews. Dust-free and inspection-ready for new-build, renovation and commercial sites.',
    },
  },
  {
    id: 'srv-13',
    slug: 'office-interior-cleaning',
    slugEn: 'office-interior-cleaning',
    group: 'schoonmaak',
    title: 'Office & Commercial Interior Cleaning',
    shortTitle: 'Office & interior cleaning',
    oneLiner:
      'Presentable workspaces, sanitary areas and reception zones maintained by dedicated crews and clear schedules.',
    heroPromise:
      'A fresh, hygienic workplace boosts team wellbeing and leaves an immediate professional impression on clients and visitors.',
    imageUrl: '/assets/images/cleaning_office_interior_1798447831732.jpg',
    imageAlt:
      'Professional office and commercial interior cleaning by Atlas Holland Cleaning',
    cardImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Professional office and commercial interior cleaning by Atlas Holland Cleaning',
    },
    heroImage: {
      url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
      alt: 'Professional office and commercial interior cleaning by Atlas Holland Cleaning',
    },
    whatWeDoParagraphs: [
      'Atlas Holland Cleaning delivers scheduled and one-off interior cleaning for corporate offices, multi-tenant business centres, showrooms and logistics hubs. Frequency and shift windows are tailored around your business — early morning, daytime or after hours.',
      'You work with familiar, vetted cleaning staff and a single dedicated contact. Through structured checklists, periodic quality audits and eco-conscious cleaning agents, we maintain consistently high hygiene standards.',
    ],
    whatWeDoBullets: [
      'Daily or weekly care for desks, meeting rooms, pantries, lobbies and restrooms',
      'Dedicated on-site staff and direct communication with your account supervisor',
      'Flexible after-hours or early-morning scheduling with zero workflow disruption',
      'Periodic floor care, deep cleaning and washroom consumables available on request',
    ],
    applications: [
      {
        title: 'Offices & headquarters',
        description:
          'Workstations, boardrooms, receptions and sanitary facilities kept consistently immaculate.',
        iconName: 'Building',
      },
      {
        title: 'Warehouses & logistics offices',
        description:
          'Canteens, locker rooms, driver desks and office wings cleaned thoroughly and hygienically.',
        iconName: 'Briefcase',
      },
      {
        title: 'Showrooms & client spaces',
        description:
          'Polished floors, glass partitions and customer lounges ready to welcome visitors.',
        iconName: 'Sparkles',
      },
    ],
    faqs: [
      {
        question: 'Can cleaning take place outside our regular office hours?',
        answer:
          'Yes. We schedule crews at whatever hours suit your operation best — early mornings, evenings or weekends.',
      },
      {
        question: 'Will we have a fixed cleaning team on site?',
        answer:
          'Yes. We assign familiar staff and a dedicated supervisor who know your building, security procedures and preferences inside out.',
      },
    ],
    relatedSlugs: [
      'window-facade-cleaning',
      'construction-handover-cleaning',
      'solar-panel-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 13,
    seo: {
      title: 'Office & Commercial Interior Cleaning | Atlas Holland Cleaning',
      description:
        'Reliable office cleaning and scheduled commercial interior maintenance with dedicated crews, clear SLAs and flexible shifts.',
    },
  },
  {
    id: 'srv-14',
    slug: 'window-facade-cleaning',
    slugEn: 'window-facade-cleaning',
    group: 'schoonmaak',
    title: 'Window Washing & Facade Cleaning',
    shortTitle: 'Windows & facades',
    oneLiner:
      'Streak-free pure-water telewash window cleaning and safe facade washing for offices, business parks and multi-storey buildings.',
    heroPromise:
      'Crystal-clear glass and clean cladding define your building’s first impression. We clean safely and streak-free at every height.',
    imageUrl: '/assets/images/cleaning_window_facade_1798447832257.jpg',
    imageAlt:
      'Atlas Holland Cleaning specialist washing a commercial glass facade with pure-water telewash equipment',
    cardImage: {
      url: '/assets/images/cleaning_window_facade_1798447832257.jpg',
      alt: 'Atlas Holland Cleaning specialist washing a commercial glass facade with pure-water telewash equipment',
    },
    heroImage: {
      url: '/assets/images/cleaning_window_facade_1798447832257.jpg',
      alt: 'Atlas Holland Cleaning specialist washing a commercial glass facade with pure-water telewash equipment',
    },
    whatWeDoParagraphs: [
      'Weathering, traffic soot and algae buildup dull your building’s exterior and accelerate wear on frames and cladding. Atlas Holland Cleaning provides scheduled and one-off window washing and facade cleaning nationwide.',
      'Using demineralised pure-water telewash poles, traditional squeegee detailing and certified aerial platforms, we clean glazing, frames, fascia panels and commercial cladding without streaks or harsh chemicals. When street-side access is required, we can directly deploy our own traffic closures for safe work zones.',
    ],
    whatWeDoBullets: [
      'Streak-free pure-water osmosis window washing reaching upper storeys safely',
      'Cleaning of frames, composite cladding, signage and architectural fascia',
      'VCA-certified specialists trained in aerial work platforms and telewash systems',
      'Directly combinable with our own street closures along busy urban roads',
    ],
    applications: [
      {
        title: 'Office & glass buildings',
        description:
          'Scheduled interior and exterior glass washing including frames and entrance canopies.',
        iconName: 'Building2',
      },
      {
        title: 'Industrial halls & cladding',
        description:
          'Removal of atmospheric grime and green algae from sandwich panels and aluminium facades.',
        iconName: 'Droplets',
      },
      {
        title: 'City-centre properties',
        description:
          'Safe MEWP operation paired with pedestrian and road safety measures from a single partner.',
        iconName: 'ShieldCheck',
      },
    ],
    faqs: [
      {
        question: 'Why do you use pure osmosis water (telewash)?',
        answer:
          'Demineralised water contains zero lime or minerals, so glass dries completely streak-free, stays cleaner longer and requires no chemical detergents.',
      },
      {
        question: 'Can you also arrange traffic control if a lift must be placed on a public road?',
        answer:
          'Yes — that is a core advantage of Atlas Holland. We can coordinate safe closures and certified traffic controllers directly through our own traffic division.',
      },
    ],
    relatedSlugs: [
      'solar-panel-cleaning',
      'office-interior-cleaning',
      'construction-handover-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 14,
    seo: {
      title: 'Window Washing & Facade Cleaning | Atlas Holland Cleaning',
      description:
        'Commercial pure-water telewash window cleaning and safe facade washing for offices, business parks and new developments across the Netherlands.',
    },
  },
  {
    id: 'srv-15',
    slug: 'solar-panel-cleaning',
    slugEn: 'solar-panel-cleaning',
    group: 'schoonmaak',
    title: 'Solar Panel Cleaning',
    shortTitle: 'Solar panel cleaning',
    oneLiner:
      'Safe, scratch-free cleaning with pure osmosis water to restore peak energy yield on commercial solar roofs.',
    heroPromise:
      'Bird droppings, fine dust and moss reduce PV output. We clean safely and gently so your commercial solar array performs at peak efficiency.',
    imageUrl: '/assets/images/cleaning_solar_panels_1798447834100.jpg',
    imageAlt:
      'Atlas Holland Cleaning specialist cleaning commercial rooftop solar panels with soft pure-water brushes',
    cardImage: {
      url: '/assets/images/cleaning_solar_panels_1798447834100.jpg',
      alt: 'Atlas Holland Cleaning specialist cleaning commercial rooftop solar panels with soft pure-water brushes',
    },
    heroImage: {
      url: '/assets/images/cleaning_solar_panels_1798447834100.jpg',
      alt: 'Atlas Holland Cleaning specialist cleaning commercial rooftop solar panels with soft pure-water brushes',
    },
    whatWeDoParagraphs: [
      'On flat and low-tilt commercial rooftops, rain does not wash away stubborn bird droppings, pollen, soot or edge algae. Over time this reduces solar yield and can cause long-term hotspots across your PV installation.',
      'Atlas Holland Cleaning washes commercial solar arrays with 100% mineral-free osmosis water and soft, non-abrasive solar brushes — never high-pressure jets or harsh chemicals. Your manufacturer warranty and anti-reflective glass coating remain fully protected.',
    ],
    whatWeDoBullets: [
      '100% scratch-free cleaning with demineralised osmosis water and zero chemicals',
      'Preserves manufacturer warranties and delicate anti-reflective coatings',
      'Safe working at height with fall protection and VCA-certified rooftop teams',
      'Ideal for commercial rooftops, warehouses, logistics centres and agricultural halls',
    ],
    applications: [
      {
        title: 'Warehouses & business parks',
        description:
          'Efficient scheduled cleaning of hundreds to thousands of panels on commercial roofs.',
        iconName: 'Sun',
      },
      {
        title: 'Industrial & agricultural roofs',
        description:
          'Targeted removal of stubborn dust, emissions and algae to recover lost kWh output.',
        iconName: 'Zap',
      },
      {
        title: 'Annual maintenance plans',
        description:
          'Spring cleaning scheduled right ahead of peak solar generation months.',
        iconName: 'CalendarCheck',
      },
    ],
    faqs: [
      {
        question: 'How often should commercial rooftop solar panels be cleaned?',
        answer:
          'For low-angle commercial arrays we recommend cleaning once per year, ideally in spring. Sites near motorways, industry or farms often benefit from twice-yearly maintenance.',
      },
      {
        question: 'Is osmosis cleaning safe for panel coatings and wiring?',
        answer:
          'Yes. We never use high-pressure washers or corrosive detergents — only low-pressure pure osmosis water and specialist soft brushes aligned with manufacturer guidelines.',
      },
    ],
    relatedSlugs: [
      'window-facade-cleaning',
      'office-interior-cleaning',
      'construction-handover-cleaning',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 15,
    seo: {
      title: 'Commercial Solar Panel Cleaning | Atlas Holland Cleaning',
      description:
        'Safe, scratch-free commercial solar panel cleaning with pure osmosis water to protect warranties and maximise rooftop PV yield.',
    },
  },
  {
    id: 'srv-16',
    slug: 'event-site-cleanup',
    slugEn: 'event-site-cleanup',
    group: 'schoonmaak',
    title: 'Event & Festival Site Cleanup',
    shortTitle: 'Event site cleanup',
    oneLiner:
      'Fast, well-coordinated cleaning before, during and immediately after festivals, concerts and public events.',
    heroPromise:
      'From spotless visitor zones during peak crowds to broom-clean venues, car parks and surrounding streets after closing time.',
    imageUrl: '/assets/images/cleaning_event_site_1798447835289.jpg',
    imageAlt:
      'Atlas Holland Cleaning crew restoring a festival and event venue to spotless condition after the event',
    cardImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Atlas Holland Cleaning crew restoring a festival and event venue to spotless condition after the event',
    },
    heroImage: {
      url: '/assets/images/cleaning_event_site_1798447835289.jpg',
      alt: 'Atlas Holland Cleaning crew restoring a festival and event venue to spotless condition after the event',
    },
    whatWeDoParagraphs: [
      'A clean event venue elevates visitor satisfaction and ensures full compliance with municipal permit conditions. Atlas Holland Cleaning supplies disciplined cleaning crews for festivals, sporting events, trade fairs, concerts and corporate gatherings.',
      'We handle live cleaning of public zones, backstage facilities and pedestrian routes during the event, followed by rapid overnight or post-event sweeps so the venue and surrounding streets are handed back on time. Even better: combine directly with our event traffic controllers and parking management.',
    ],
    whatWeDoBullets: [
      'Pre-event prep, live crowd-hours maintenance and rapid post-event site clearance',
      'Litter sweeps, waste sorting and cleaning of VIP, backstage and crew zones',
      'Night and weekend shifts geared toward tight municipal handover deadlines',
      'Seamlessly integrated with Atlas Holland event traffic & parking operations',
    ],
    applications: [
      {
        title: 'Festivals & outdoor concerts',
        description:
          'Litter teams, waste hub support and overnight post-show clearance for large crowds.',
        iconName: 'Music',
      },
      {
        title: 'Sports & city events',
        description:
          'Start/finish corridors, squares and access routes restored rapidly for local residents.',
        iconName: 'Trophy',
      },
      {
        title: 'Trade shows & corporate events',
        description:
          'Spotless exhibition halls, hospitality lounges and tidy load-out support.',
        iconName: 'Users',
      },
    ],
    faqs: [
      {
        question: 'Can we book event traffic controllers and site cleanup in one quote?',
        answer:
          'Yes! Select both services together in our quote form. One coordinator aligns crew scheduling, site briefings and venue handover end-to-end.',
      },
      {
        question: 'Do your crews work overnight right after a festival ends?',
        answer:
          'Absolutely. Our cleanup teams deploy as soon as gates close so grounds, car parks and approach roads meet municipal deadlines.',
      },
    ],
    relatedSlugs: ['event-traffic-management', 'parking-management', 'site-cabin-cleaning'],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 16,
    seo: {
      title: 'Event & Festival Site Cleanup | Atlas Holland Cleaning',
      description:
        'Professional cleaning before, during and after festivals, concerts and corporate events. Directly combinable with event traffic and parking management.',
    },
  },
  {
    id: 'srv-17',
    slug: 'site-cabin-cleaning',
    slugEn: 'site-cabin-cleaning',
    group: 'schoonmaak',
    title: 'Construction Cabin & Site Welfare Cleaning',
    shortTitle: 'Site cabin cleaning',
    oneLiner:
      'Hygienic, fresh construction cabins, canteens, site offices and welfare sanitary units for a healthy job site.',
    heroPromise:
      'Clean site cabins and hygienic sanitary units keep your construction crew healthy, comfortable and compliant with workplace standards.',
    imageUrl: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
    imageAlt:
      'Atlas Holland Cleaning specialist cleaning a modern construction site welfare cabin and office unit',
    cardImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Atlas Holland Cleaning specialist cleaning a modern construction site welfare cabin and office unit',
    },
    heroImage: {
      url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
      alt: 'Atlas Holland Cleaning specialist cleaning a modern construction site welfare cabin and office unit',
    },
    whatWeDoParagraphs: [
      'On active infrastructure and construction sites, dozens of workers track mud and dust through canteens and site offices every day. Without scheduled maintenance, welfare cabins and toilet blocks deteriorate quickly. Atlas Holland Cleaning keeps your entire site compound hygienic and presentable.',
      'Our VCA-certified cleaning specialists are familiar with construction site safety rules and work efficiently around break schedules. Ideal for multi-week or multi-month projects, and easy to combine with our site access controllers and traffic management teams.',
    ],
    whatWeDoBullets: [
      'Scheduled cleaning (1× to 5× per week) of canteens, site offices and changing cabins',
      'Thorough sanitising of washrooms, toilets, sinks and kitchenette areas',
      'VCA-certified crews equipped with PPE and experienced on active construction sites',
      'Optional restocking of toilet paper, hand soap and paper towels',
    ],
    applications: [
      {
        title: 'Civil & construction compounds',
        description:
          'Reliable multi-day cabin cleaning for main contractors and infrastructure teams.',
        iconName: 'HardHat',
      },
      {
        title: 'Site management offices',
        description:
          'Presentable meeting cabins ready for client inspections and municipal briefings.',
        iconName: 'ClipboardCheck',
      },
      {
        title: 'Sanitary & welfare units',
        description:
          'Hygienic toilets, showers and break rooms maintained to workplace health standards.',
        iconName: 'ShieldCheck',
      },
    ],
    faqs: [
      {
        question: 'How often are construction site cabins typically cleaned?',
        answer:
          'Depending on crew size, we typically clean 2 to 3 times per week, or daily on larger projects with high sanitary usage.',
      },
      {
        question: 'Are your cleaners VCA-certified for active construction sites?',
        answer:
          'Yes. Our personnel hold VCA certification and wear full PPE so they can work safely and compliantly on every construction compound.',
      },
    ],
    relatedSlugs: [
      'construction-handover-cleaning',
      'site-access-control',
      'project-coordination',
    ],
    featuredOnHome: false,
    status: 'published',
    statusEn: 'published',
    displayOrder: 17,
    seo: {
      title: 'Construction Cabin & Site Welfare Cleaning | Atlas Holland Cleaning',
      description:
        'Scheduled cleaning of construction cabins, canteens, site offices and welfare sanitary units by VCA-certified crews across the Netherlands.',
    },
  },
];

export const DEFAULT_CLEANING_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-clean-1',
    url: '/assets/images/cleaning_construction_handover_1798447831848.jpg',
    storagePath: 'seed/cleaning_construction_handover.jpg',
    filename: 'cleaning_construction_handover.jpg',
    alt: 'Bouw- en opleverschoonmaak door Atlas Holland Cleaning',
    altEn: 'Construction and handover cleaning by Atlas Holland Cleaning',
    mimeType: 'image/jpeg',
    sizeBytes: 853000,
    width: 1408,
    height: 768,
    createdAt: '2026-12-28T08:50:00Z',
  },
  {
    id: 'media-clean-2',
    url: '/assets/images/cleaning_office_interior_1798447831732.jpg',
    storagePath: 'seed/cleaning_office_interior.jpg',
    filename: 'cleaning_office_interior.jpg',
    alt: 'Kantoorschoonmaak en interieuronderhoud door Atlas Holland Cleaning',
    altEn: 'Office and commercial interior cleaning by Atlas Holland Cleaning',
    mimeType: 'image/jpeg',
    sizeBytes: 795000,
    width: 1408,
    height: 768,
    createdAt: '2026-12-28T08:50:01Z',
  },
  {
    id: 'media-clean-3',
    url: '/assets/images/cleaning_window_facade_1798447832257.jpg',
    storagePath: 'seed/cleaning_window_facade.jpg',
    filename: 'cleaning_window_facade.jpg',
    alt: 'Glasbewassing en gevelreiniging met osmose telewash door Atlas Holland Cleaning',
    altEn: 'Window washing and facade cleaning with pure-water telewash by Atlas Holland Cleaning',
    mimeType: 'image/jpeg',
    sizeBytes: 903000,
    width: 1408,
    height: 768,
    createdAt: '2026-12-28T08:50:02Z',
  },
  {
    id: 'media-clean-4',
    url: '/assets/images/cleaning_solar_panels_1798447834100.jpg',
    storagePath: 'seed/cleaning_solar_panels.jpg',
    filename: 'cleaning_solar_panels.jpg',
    alt: 'Zonnepanelen reiniging op bedrijfsdak door Atlas Holland Cleaning',
    altEn: 'Commercial rooftop solar panel cleaning by Atlas Holland Cleaning',
    mimeType: 'image/jpeg',
    sizeBytes: 875000,
    width: 1408,
    height: 768,
    createdAt: '2026-12-28T08:50:03Z',
  },
  {
    id: 'media-clean-5',
    url: '/assets/images/cleaning_event_site_1798447835289.jpg',
    storagePath: 'seed/cleaning_event_site.jpg',
    filename: 'cleaning_event_site.jpg',
    alt: 'Evenementen- en terreinschoonmaak door Atlas Holland Cleaning',
    altEn: 'Event and festival site cleanup by Atlas Holland Cleaning',
    mimeType: 'image/jpeg',
    sizeBytes: 1126000,
    width: 1408,
    height: 768,
    createdAt: '2026-12-28T08:50:04Z',
  },
  {
    id: 'media-clean-6',
    url: '/assets/images/cleaning_site_cabin_1798447835676.jpg',
    storagePath: 'seed/cleaning_site_cabin.jpg',
    filename: 'cleaning_site_cabin.jpg',
    alt: 'Bouwkeet- en schaftkeetschoonmaak door Atlas Holland Cleaning',
    altEn: 'Construction cabin and site welfare cleaning by Atlas Holland Cleaning',
    mimeType: 'image/jpeg',
    sizeBytes: 759000,
    width: 1408,
    height: 768,
    createdAt: '2026-12-28T08:50:05Z',
  },
];
