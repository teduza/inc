export type Language = 'en' | 'ru';
export type PageKey = 'home' | 'divisions' | 'founder' | 'contact';

export const CORPORATE_RECORD = {
  corpNo: '895417',
  effectiveDate: '11/26/2026',
  email: 'info@sarkisian-inc.us',
  sosUrl:
    'https://sos.iowa.gov/search/business/summary.aspx?q=aiL78IkjWAncQ9of8ygdn8hb5g2xQmeTsg2HqXsZ22bnduBAJiG_f6Kx0D84EGMhtWV6fjYS6vPq45r2y6BadcByqX0S2_bjvk3ZEyRm72LhHFpaDVJ12iQI2LrDof9sQGuhYWz0_e86vR6IJozbz5KEsI07NxfW6Dh0T8vj-kUKr2GOhdoHWCl_bDG8yMkhmU3xxe2_toDMTslSEvGcwE-VLqowM-fqWLpZK5C8WWqBBPzavselZk7NuGjfZfALPzwn_N0YFw14f2JEiXqHFP9gRSYdsatY9p8OdF2L5-I6zxceqs4zUAdXZzBFyZkpU95CgOqDDN8JO0DoS9vIWF4TO57DyyuPmPvVZIvqKbZQT1mR9En6K5siVp_NxapsgrSJHMYlPzf_mru3FyqGyA2',
  linkedinUrl: 'https://www.linkedin.com/company/sarkisian-inc/',
  instagramUrl: 'https://www.instagram.com/sarkisian_inc/',
} as const;

export const FOUNDER_IDENTITY = {
  birthDateIso: '2008-05-14',
  entityHome: 'https://aleksandrsarkisian.space/',
  linkedin: 'https://www.linkedin.com/in/aleksandr-sarkisian/',
  wikidata: 'https://www.wikidata.org/wiki/Q141447666',
  orcid: 'https://orcid.org/0009-0007-6747-2634',
  kgEn: 'https://www.google.com/search?kgmid=/g/11zyrqjbq9&hl=en',
  kgRu: 'https://www.google.com/search?kgmid=/g/11zyrqjbq9&hl=ru',
} as const;

export interface TranslationContent {
  nav: {
    brand: string;
    home: string;
    divisions: string;
    founder: string;
    contact: string;
    switchLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  edges: {
    left: string;
    right: string;
  };
  home: {
    brandHero: string;
    headlineLine1: string;
    headlineLine2: string;
    subline1: string;
    subline2: string;
    ctaLabel: string;
    overviewKicker: string;
    overviewTitle: string;
    overviewBody: string;
    corpFilingMeta: string;
    registryLink: string;
    divisionsKicker: string;
    divisions: Array<{
      roman: string;
      name: string;
      summary: string;
    }>;
    divisionsLink: string;
    founderKicker: string;
    founderName: string;
    founderRole: string;
    founderQuote: string;
    founderLink: string;
  };
  divisions: {
    kicker: string;
    title: string;
    intro: string;
    items: Array<{
      roman: string;
      name: string;
      status: 'ACTIVE' | 'STEALTH';
      statusLabel: string;
      tagline: string;
      description: string;
    }>;
  };
  founder: {
    kicker: string;
    name: string;
    role: string;
    jurisdiction: string;
    birthDateLabel: string;
    birthDateValue: string;
    lead: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: Array<{
      roman: string;
      title: string;
      text: string;
    }>;
    profilesLabel: string;
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    emailLabel: string;
    jurisdictionLabel: string;
    jurisdictionValue: string;
    corpNoLabel: string;
    corpNoValue: string;
    effectiveDateLabel: string;
    effectiveDateValue: string;
    registryLink: string;
    channelsLabel: string;
    note: string;
  };
  footer: {
    jurisdiction: string;
    corpNo: string;
    copyright: string;
  };
  media: {
    logoSrc: string;
    logoAlt: string;
    founderPhotoSrc: string;
    founderPhotoAlt: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      brand: 'SARKISIAN INC.',
      home: 'Overview',
      divisions: 'Divisions',
      founder: 'Founder',
      contact: 'Contact',
      switchLabel: 'RU',
      menuOpen: 'Menu',
      menuClose: 'Close',
    },
    edges: {
      left: 'Iowa, USA · Est. 2026',
      right: 'Sarkisian Inc.',
    },
    home: {
      brandHero: 'SARKISIAN INC.',
      headlineLine1: 'Sovereign engineering.',
      headlineLine2: 'Enduring property.',
      subline1: 'Applied research,',
      subline2: 'intellectual custody.',
      ctaLabel: 'Explore Divisions',
      overviewKicker: 'Holding Corporation',
      overviewTitle: 'Built for permanence in the United States.',
      overviewBody:
        'SARKISIAN INC. is an independent American innovation, applied software engineering, and intellectual property holding corporation incorporated in the State of Iowa. Free from external syndicate pressure, the enterprise builds technical systems, protects patents, and incubates enduring ventures.',
      corpFilingMeta: 'Iowa Corp No. 895417 · Effective 11/26/2026',
      registryLink: 'Iowa Secretary of State',
      divisionsKicker: 'Operating Structure',
      divisions: [
        {
          roman: 'I.',
          name: 'Sarkisian Labs',
          summary: 'Autonomous software systems, edge tools, and applied engineering.',
        },
        {
          roman: 'II.',
          name: 'Sarkisian IP',
          summary: 'Origination, USPTO prosecution, and international patent custody.',
        },
        {
          roman: 'III.',
          name: 'Strategic Ventures',
          summary: 'Patient incubation of proprietary digital and cultural initiatives.',
        },
      ],
      divisionsLink: 'View all divisions',
      founderKicker: 'Founder & President',
      founderName: 'Aleksandr Sarkisian',
      founderRole: 'Founder, President & Director · SARKISIAN INC.',
      founderQuote:
        '“Enduring technology requires patient ownership—where engineering discipline and intellectual property remain undivided across decades.”',
      founderLink: 'Leadership profile',
    },
    divisions: {
      kicker: 'Operating Structure',
      title: 'Three Independent Divisions',
      intro:
        'SARKISIAN INC. separates experimental engineering, intellectual property title, and long-horizon venture incubation into three distinct operating units.',
      items: [
        {
          roman: 'Division I',
          name: 'Sarkisian Labs',
          status: 'ACTIVE',
          statusLabel: 'ACTIVE',
          tagline: 'Autonomous software systems, edge tools, and experimental engineering.',
          description:
            'The applied research and software engineering workshop of the corporation. Sarkisian Labs builds resilient computational tools, local-first software architectures, and technical infrastructure engineered for longevity.',
        },
        {
          roman: 'Division II',
          name: 'Sarkisian IP',
          status: 'ACTIVE',
          statusLabel: 'ACTIVE',
          tagline: 'Origination, filing, and international stewardship of technical patents and trademarks.',
          description:
            'Governs statutory protection and legal custody of intangible corporate assets—utility patents, design patents, trademarks, and structured bilateral licensing frameworks.',
        },
        {
          roman: 'Division III',
          name: 'Strategic Ventures',
          status: 'STEALTH',
          statusLabel: 'STEALTH',
          tagline: 'Long-horizon incubation of proprietary digital and cultural initiatives.',
          description:
            'Operates quietly as an internal foundry for standalone brands and specialized initiatives financed exclusively from corporate reserves until ready for public release.',
        },
      ],
    },
    founder: {
      kicker: 'Leadership',
      name: 'Aleksandr Sarkisian',
      role: 'Founder, President & Director',
      jurisdiction: 'State of Iowa · United States',
      birthDateLabel: 'Born',
      birthDateValue: 'May 14, 2008',
      lead: 'Leading SARKISIAN INC. with unified founder-director stewardship across engineering, intellectual property, and long-horizon capital.',
      paragraphs: [
        'SARKISIAN INC. was established in 2026 as an independent American holding corporation designed around a simple premise: transformative engineering should never be rushed by short-term market cycles.',
        'Under the direction of Aleksandr Sarkisian, the corporation unites hands-on software architecture with disciplined patent and trademark custody—ensuring every invention compounds into durable institutional equity.',
      ],
      principlesTitle: 'Operating Principles',
      principles: [
        {
          roman: 'I.',
          title: 'Independence',
          text: 'Self-directed strategy free from external dilution or short-term syndicate mandates.',
        },
        {
          roman: 'II.',
          title: 'Custody',
          text: 'Every system, codebase, and registered mark is held for multi-decade durability.',
        },
        {
          roman: 'III.',
          title: 'Craft',
          text: 'Uncompromising precision across software engineering, product design, and execution.',
        },
      ],
      profilesLabel: 'Official Profiles & Registry',
    },
    contact: {
      kicker: 'Correspondence',
      title: 'Executive Desk',
      intro: 'Direct electronic correspondence for SARKISIAN INC.',
      emailLabel: 'Electronic Mail',
      jurisdictionLabel: 'Jurisdiction',
      jurisdictionValue: 'State of Iowa, United States of America',
      corpNoLabel: 'Corporate Number',
      corpNoValue: 'Corp No. 895417',
      effectiveDateLabel: 'Effective Date',
      effectiveDateValue: 'November 26, 2026 (11/26/2026)',
      registryLink: 'Verify at Iowa Secretary of State',
      channelsLabel: 'Official Channels',
      note: 'All inquiries regarding partnerships, intellectual property licensing, or press are reviewed directly by the Executive Desk.',
    },
    footer: {
      jurisdiction: 'Iowa, USA',
      corpNo: 'Corp No. 895417',
      copyright: '© 2026 SARKISIAN INC.',
    },
    media: {
      logoSrc: '/sarkisian-inc-logo.png',
      logoAlt: 'Sarkisian Inc. Official Corporate Emblem and Logo',
      founderPhotoSrc: '/aleksandr-sarkisian.png',
      founderPhotoAlt: 'Aleksandr Sarkisian — Founder and President of Sarkisian Inc.',
    },
  },
  ru: {
    nav: {
      brand: 'SARKISIAN INC.',
      home: 'Обзор',
      divisions: 'Подразделения',
      founder: 'Основатель',
      contact: 'Контакты',
      switchLabel: 'EN',
      menuOpen: 'Меню',
      menuClose: 'Закрыть',
    },
    edges: {
      left: 'Айова, США · Осн. 2026',
      right: 'Sarkisian Inc.',
    },
    home: {
      brandHero: 'SARKISIAN INC.',
      headlineLine1: 'Независимая инженерия.',
      headlineLine2: 'Долгосрочные активы.',
      subline1: 'Прикладные исследования,',
      subline2: 'интеллектуальная собственность.',
      ctaLabel: 'Подразделения',
      overviewKicker: 'Холдинговая корпорация',
      overviewTitle: 'Создана для устойчивости в США.',
      overviewBody:
        'SARKISIAN INC. — независимая американская корпорация в области прикладной инженерии, разработки программного обеспечения и управления интеллектуальной собственностью, учреждённая в штате Айова. Свободная от давления внешних синдикатов, компания создаёт технологические системы, защищает патенты и развивает собственные проекты.',
      corpFilingMeta: 'Iowa Corp No. 895417 · В силе с 11/26/2026',
      registryLink: 'Реестр штата Айова (SOS)',
      divisionsKicker: 'Структура',
      divisions: [
        {
          roman: 'I.',
          name: 'Sarkisian Labs',
          summary: 'Автономные программные системы, edge-инструменты и прикладная инженерия.',
        },
        {
          roman: 'II.',
          name: 'Sarkisian IP',
          summary: 'Создание, регистрация в USPTO и международная защита патентов.',
        },
        {
          roman: 'III.',
          name: 'Strategic Ventures',
          summary: 'Долгосрочная инкубация собственных цифровых и культурных инициатив.',
        },
      ],
      divisionsLink: 'Все подразделения',
      founderKicker: 'Основатель и президент',
      founderName: 'Саркисян Александр Давидович',
      founderRole: 'Основатель, президент и директор · SARKISIAN INC.',
      founderQuote:
        '«Настоящие технологии требуют долгосрочного владения — когда инженерная дисциплина и интеллектуальная собственность неделимы на горизонте десятилетий.»',
      founderLink: 'Об основателе',
    },
    divisions: {
      kicker: 'Структура',
      title: 'Три независимых подразделения',
      intro:
        'SARKISIAN INC. разделяет прикладные разработки, юридическое владение правами и инкубацию новых проектов между тремя самостоятельными направлениями.',
      items: [
        {
          roman: 'Подразделение I',
          name: 'Sarkisian Labs',
          status: 'ACTIVE',
          statusLabel: 'ACTIVE',
          tagline: 'Автономные программные системы, edge-инструменты и экспериментальная инженерия.',
          description:
            'Центральная инженерная и исследовательская лаборатория корпорации. Проектирует надёжные вычислительные инструменты и программные архитектуры с расчётом на автономность и долговечность.',
        },
        {
          roman: 'Подразделение II',
          name: 'Sarkisian IP',
          status: 'ACTIVE',
          statusLabel: 'ACTIVE',
          tagline: 'Создание, регистрация и международная защита технических патентов и товарных знаков.',
          description:
            'Обеспечивает правовую защиту и учёт нематериальных активов корпорации: патентов на изобретения и промышленные образцы, товарных знаков и лицензионных соглашений.',
        },
        {
          roman: 'Подразделение III',
          name: 'Strategic Ventures',
          status: 'STEALTH',
          statusLabel: 'STEALTH',
          tagline: 'Долгосрочная инкубация проприетарных цифровых и культурных инициатив.',
          description:
            'Функционирует в закрытом режиме как внутренняя студия по созданию самостоятельных брендов и проектов за счёт собственных резервов корпорации до момента их публичного запуска.',
        },
      ],
    },
    founder: {
      kicker: 'Руководство',
      name: 'Саркисян Александр Давидович',
      role: 'Основатель, президент и директор',
      jurisdiction: 'Штат Айова · США',
      birthDateLabel: 'Дата рождения',
      birthDateValue: '14 мая 2008 г.',
      lead: 'Единое руководство корпорацией SARKISIAN INC. на стыке прикладной инженерии, интеллектуальной собственности и стратегических инициатив.',
      paragraphs: [
        'Корпорация SARKISIAN INC. была основана в 2026 году как независимый американский холдинг с простой идеей: фундаментальная инженерия не должна подстраиваться под краткосрочную рыночную конъюнктуру.',
        'Под руководством Саркисяна Александра Давидовича компания объединяет разработку программных систем со строгой защитой патентов и товарных знаков, превращая каждую разработку в устойчивый долгосрочный капитал.',
      ],
      principlesTitle: 'Принципы работы',
      principles: [
        {
          roman: 'I.',
          title: 'Независимость',
          text: 'Самостоятельная стратегия без давления внешних синдикатов и краткосрочных рамок.',
        },
        {
          roman: 'II.',
          title: 'Владение',
          text: 'Каждая система, кодовая база и товарный знак удерживаются на горизонте десятилетий.',
        },
        {
          roman: 'III.',
          title: 'Точность',
          text: 'Безупречное качество исполнения в инженерии, дизайне продуктов и деталях.',
        },
      ],
      profilesLabel: 'Официальные профили и реестры',
    },
    contact: {
      kicker: 'Корреспонденция',
      title: 'Контакты',
      intro: 'Прямая электронная связь с корпорацией SARKISIAN INC.',
      emailLabel: 'Электронная почта',
      jurisdictionLabel: 'Юрисдикция',
      jurisdictionValue: 'Штат Айова, Соединённые Штаты Америки',
      corpNoLabel: 'Регистрационный номер',
      corpNoValue: 'Corp No. 895417',
      effectiveDateLabel: 'Дата вступления в силу',
      effectiveDateValue: '26 ноября 2026 г. (11/26/2026)',
      registryLink: 'Проверить в реестре Iowa Secretary of State',
      channelsLabel: 'Официальные каналы',
      note: 'Все запросы по вопросам партнёрства, лицензирования интеллектуальной собственности и прессы рассматриваются Офисом президента.',
    },
    footer: {
      jurisdiction: 'Айова, США',
      corpNo: 'Corp No. 895417',
      copyright: '© 2026 SARKISIAN INC.',
    },
    media: {
      logoSrc: '/ru/sarkisian-inc-logo.png',
      logoAlt: 'Официальный логотип и эмблема корпорации Sarkisian Inc.',
      founderPhotoSrc: '/ru/sarkisian-aleksandr-davidovich.png',
      founderPhotoAlt: 'Саркисян Александр Давидович — основатель и президент Sarkisian Inc.',
    },
  },
};
