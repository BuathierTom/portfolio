import { FunctionComponent } from "react";
import {
  JavascriptOriginal,
  TypescriptOriginal,
  Html5Original,
  Css3Original,
  PhpOriginal,
  JavaOriginal,
  KotlinOriginal,
  PythonOriginal,
  ReactOriginal,
  NextjsOriginal,
  VitejsOriginal,
  SassOriginal,
  BootstrapOriginal,
  TailwindcssOriginal,
  NodejsOriginal,
  FastifyOriginal,
  DotnetcoreOriginal,
  MongodbOriginal,
  PostgresqlOriginal,
  MysqlOriginal,
  MariadbOriginal,
  SymfonyOriginal,
  KubernetesOriginal,
  DockerOriginal,
  DebianOriginal,
  ApacheOriginal,
  NginxOriginal,
  GithubOriginal,
  GithubactionsOriginal,
  GradleOriginal,
  VscodeOriginal,
  FigmaOriginal,
  AzureOriginal,
  VercelOriginal,
  NotionOriginal,
  InsomniaOriginal,
  SwaggerOriginal,
} from "devicons-react";

const KeyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="8" cy="16" r="4.5" />
    <path d="M11.2 12.8L20 4M16 8l3 3M13 11l2 2" />
  </svg>
);

export type SkillItem = {
  labelKey: string;
  Icon: FunctionComponent;
};

export type SkillCategory = {
  key: string;
  items: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    key: "skills.categories.languages",
    items: [
      { labelKey: "skills.items.html", Icon: Html5Original },
      { labelKey: "skills.items.css", Icon: Css3Original },
      { labelKey: "skills.items.javascript", Icon: JavascriptOriginal },
      { labelKey: "skills.items.typescript", Icon: TypescriptOriginal },
      { labelKey: "skills.items.php", Icon: PhpOriginal },
      { labelKey: "skills.items.java", Icon: JavaOriginal },
      { labelKey: "skills.items.kotlin", Icon: KotlinOriginal },
      { labelKey: "skills.items.python", Icon: PythonOriginal },
    ],
  },
  {
    key: "skills.categories.backend",
    items: [
      { labelKey: "skills.items.symfony", Icon: SymfonyOriginal },
      { labelKey: "skills.items.node", Icon: NodejsOriginal },
      { labelKey: "skills.items.fastify", Icon: FastifyOriginal },
      { labelKey: "skills.items.dotnet", Icon: DotnetcoreOriginal },
      { labelKey: "skills.items.postgresql", Icon: PostgresqlOriginal },
      { labelKey: "skills.items.mysql", Icon: MysqlOriginal },
      { labelKey: "skills.items.mariadb", Icon: MariadbOriginal },
      { labelKey: "skills.items.mongodb", Icon: MongodbOriginal },
      { labelKey: "skills.items.keycloak", Icon: KeyIcon },
    ],
  },
  {
    key: "skills.categories.frontend",
    items: [
      { labelKey: "skills.items.react", Icon: ReactOriginal },
      { labelKey: "skills.items.nextjs", Icon: NextjsOriginal },
      { labelKey: "skills.items.vite", Icon: VitejsOriginal },
      { labelKey: "skills.items.sass", Icon: SassOriginal },
      { labelKey: "skills.items.bootstrap", Icon: BootstrapOriginal },
      { labelKey: "skills.items.tailwind", Icon: TailwindcssOriginal },
    ],
  },
  {
    key: "skills.categories.devops",
    items: [
      { labelKey: "skills.items.kubernetes", Icon: KubernetesOriginal },
      { labelKey: "skills.items.docker", Icon: DockerOriginal },
      { labelKey: "skills.items.azure", Icon: AzureOriginal },
      { labelKey: "skills.items.azureOpenai", Icon: AzureOriginal },
      { labelKey: "skills.items.vercel", Icon: VercelOriginal },
      { labelKey: "skills.items.debian", Icon: DebianOriginal },
      { labelKey: "skills.items.apache", Icon: ApacheOriginal },
      { labelKey: "skills.items.nginx", Icon: NginxOriginal },
    ],
  },
  {
    key: "skills.categories.tools",
    items: [
      { labelKey: "skills.items.vscode", Icon: VscodeOriginal },
      { labelKey: "skills.items.github", Icon: GithubOriginal },
      { labelKey: "skills.items.githubActions", Icon: GithubactionsOriginal },
      { labelKey: "skills.items.gradle", Icon: GradleOriginal },
      { labelKey: "skills.items.swagger", Icon: SwaggerOriginal },
      { labelKey: "skills.items.insomnia", Icon: InsomniaOriginal },
      { labelKey: "skills.items.notion", Icon: NotionOriginal },
      { labelKey: "skills.items.figma", Icon: FigmaOriginal },
    ],
  },
];
