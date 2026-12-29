export type ProjectShot = {
  src: string;
  altKey: string;
  width: number;
  height: number;
};

export type ProjectCard = {
  id: string;
  theme: "ochre" | "light" | "dark";
  titleKey: string;
  descriptionKey: string;
  dateKey: string;
  additionalInfoKey: string;
  detailsKeys: string[];
  stack: string[];
  logo: string;
  // The first shot sits in front on the card, the second one behind it.
  shots: ProjectShot[];
  modalShot: ProjectShot;
  link_site: string;
  link_github?: string;
  link_modrinth?: string;
};

const xenaddonsSite: ProjectShot = {
  src: "/img/projects/xenaddons-site.webp",
  altKey: "projects.shots.xenaddonsSite",
  width: 1500,
  height: 938,
};

const xenaddonsModrinth: ProjectShot = {
  src: "/img/projects/xenaddons-modrinth.webp",
  altKey: "projects.shots.xenaddonsModrinth",
  width: 1300,
  height: 1106,
};

const hakurenComposition: ProjectShot = {
  src: "/img/projects/hakuren-composition.webp",
  altKey: "projects.shots.hakurenComposition",
  width: 1500,
  height: 938,
};

const hakurenPlayers: ProjectShot = {
  src: "/img/projects/hakuren-players.webp",
  altKey: "projects.shots.hakurenPlayers",
  width: 1500,
  height: 938,
};

const portfolioHome: ProjectShot = {
  src: "/img/projects/portfolio-v1.webp",
  altKey: "projects.shots.portfolioHome",
  width: 1500,
  height: 938,
};

const projects: ProjectCard[] = [
  {
    id: "xenaddons",
    theme: "ochre",
    titleKey: "projects.cards.xenaddons.title",
    descriptionKey: "projects.cards.xenaddons.description",
    dateKey: "projects.cards.xenaddons.date",
    additionalInfoKey: "projects.cards.xenaddons.additionalInfo",
    detailsKeys: [
      "projects.cards.xenaddons.details.0",
      "projects.cards.xenaddons.details.1",
      "projects.cards.xenaddons.details.2",
      "projects.cards.xenaddons.details.3",
    ],
    stack: ["Java", "Kotlin", "Gradle"],
    logo: "/img/projects/xenaddons.webp",
    shots: [xenaddonsSite, xenaddonsModrinth],
    modalShot: xenaddonsModrinth,
    link_site: "https://addons.xenus.fr/",
    link_github: "https://github.com/BuathierTom/XenAddons",
    link_modrinth: "https://modrinth.com/mod/xenaddons",
  },
  {
    id: "hakuren",
    theme: "light",
    titleKey: "projects.cards.hakuren.title",
    descriptionKey: "projects.cards.hakuren.description",
    dateKey: "projects.cards.hakuren.date",
    additionalInfoKey: "projects.cards.hakuren.additionalInfo",
    detailsKeys: [
      "projects.cards.hakuren.details.0",
      "projects.cards.hakuren.details.1",
      "projects.cards.hakuren.details.2",
      "projects.cards.hakuren.details.3",
    ],
    stack: ["React", "TypeScript", "SCSS", "Fastify", "MySQL"],
    logo: "/img/projects/hakuren.webp",
    shots: [hakurenComposition, hakurenPlayers],
    modalShot: hakurenComposition,
    link_site: "https://hakuren.buathier-tom.fr/",
    link_github: "https://github.com/BuathierTom/Hakuren",
  },
  {
    id: "portfolio",
    theme: "dark",
    titleKey: "projects.cards.portfolio.title",
    descriptionKey: "projects.cards.portfolio.description",
    dateKey: "projects.cards.portfolio.date",
    additionalInfoKey: "projects.cards.portfolio.additionalInfo",
    detailsKeys: [
      "projects.cards.portfolio.details.0",
      "projects.cards.portfolio.details.1",
      "projects.cards.portfolio.details.2",
    ],
    stack: ["Next.js", "Sass", "TypeScript"],
    logo: "/img/projects/portoflio.webp",
    shots: [portfolioHome],
    modalShot: portfolioHome,
    link_site: "https://buathier-tom.fr/",
  },
];

export default projects;
