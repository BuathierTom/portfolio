export type Mission = {
  key: string;
  stack: string[];
  links?: { href: string; label: string }[];
};

export type JourneyStep = {
  key: string;
  stack?: string[];
  missions?: Mission[];
  isCurrent?: boolean;
};

export type JourneyPlace = {
  key: string;
  link?: string;
  steps: JourneyStep[];
};

export type JourneyPath = {
  key: string;
  places: JourneyPlace[];
};

export const factKeys = [
  'about.facts.now',
  'about.facts.skills',
  'about.facts.projects',
  'about.facts.goal',
];

const enetpartnerMissions: Mission[] = [
  {
    key: 'journey.work.enetpartner.missions.erp',
    stack: ['PHP', 'Symfony', 'JavaScript', 'MariaDB'],
  },
  {
    key: 'journey.work.enetpartner.missions.ai',
    stack: ['Azure OpenAI', 'Symfony'],
  },
  {
    key: 'journey.work.enetpartner.missions.system',
    stack: ['OVH', 'Debian', 'Apache'],
  },
  {
    key: 'journey.work.enetpartner.missions.healthcare',
    stack: ['Symfony', 'Keycloak', 'OpenID Connect', 'FHIR', 'mTLS'],
  },
  {
    key: 'journey.work.enetpartner.missions.signature',
    stack: ['Symfony', 'API Oodrive', 'Swagger'],
  },
  {
    key: 'journey.work.enetpartner.missions.websites',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    links: [
      { href: 'https://enetpartner.fr', label: 'enetpartner.fr' },
      { href: 'https://vscloud.fr', label: 'vscloud.fr' },
    ],
  },
];

export const workPath: JourneyPath = {
  key: 'journey.work',
  places: [
    {
      key: 'journey.work.enetpartner',
      link: 'https://www.linkedin.com/company/71546714/',
      steps: [
        {
          key: 'journey.work.enetpartner.apprenticeship',
          stack: ['PHP', 'Symfony', 'JavaScript', 'React'],
          missions: enetpartnerMissions,
          isCurrent: true,
        },
        {
          key: 'journey.work.enetpartner.internship',
          stack: ['PHP', 'Symfony'],
        },
      ],
    },
    {
      key: 'journey.work.log',
      steps: [
        {
          key: 'journey.work.log.internship',
          stack: ['Python', 'NetCDF', 'ERDDAP'],
        },
      ],
    },
  ],
};

export const educationPath: JourneyPath = {
  key: 'journey.education',
  places: [
    {
      key: 'journey.education.ulco',
      link: 'https://www.linkedin.com/school/1201167/',
      steps: [
        { key: 'journey.education.ulco.master', isCurrent: true },
        { key: 'journey.education.ulco.licence' },
        { key: 'journey.education.ulco.but' },
      ],
    },
  ],
};
