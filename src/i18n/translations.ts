const translations = {
  en: {
    language: {
      current: "English",
      switch: "FR",
      toggleLabel: "Switch language to French",
    },
    nav: {
      label: "Main navigation",
      menu: "Menu",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      contactMe: "Contact me",
    },
    home: {
      role: "Fullstack web developer",
      intro: "I'm a computer science student at the University of Calais. I build complete web projects, from the interface to the API and the database.",
      projectsButton: "See my projects",
      portraitAlt: "Portrait of Tom Buathier",
    },
    about: {
      title: "About",
      lead: "I'm passionate about web development, and I've built many personal projects outside of my coursework, alongside my academic projects.",
      studies: "I'm a computer science student at the University of Calais, about to start my master's degree in Free Software Engineering (I2L). After that, my goal is to work as a fullstack web developer.",
      approach: "My projects range from fullstack web applications and API development to more experimental ideas. They reflect my technical skills and my curiosity for new technologies.",
    },
    projects: {
      title: "Projects",
      description: "My biggest projects from the past few years. The others are on my",
      shots: {
        xenaddonsSite: "Sign-in page of the XenAddons website",
        xenaddonsModrinth: "XenAddons features shown on Modrinth",
        hakurenComposition: "Team builder in Hakuren",
        hakurenPlayers: "Player list in Hakuren",
        portfolioHome: "Home page of the first version of the portfolio",
      },
      cards: {
        xenaddons: {
          title: "XenAddons",
          description:
            "Client-side Fabric mod that brings the must-have features of 1.8.9-era Hypixel SkyBlock mods back to recent Minecraft versions, backed by a dedicated website and API.",
          date: "Feb 2025 - Present",
          additionalInfo:
            "Personal project under active development, published on Modrinth with over 2,800 downloads.",
          details: [
            {
              title: "Multi-version",
              text: "The same code covers Minecraft 1.21.11 to 26.3, with Stonecutter and Gradle.",
            },
            {
              title: "Nearly 50 features",
              text: "Dungeons, slayers, fishing and everyday tools: boss alerts, invincibility timers, warp shortcuts and more.",
            },
            {
              title: "A website for players",
              text: "They edit their custom name and cosmetics there, then see them in game.",
            },
            {
              title: "Prices in game",
              text: "An API fetches Auction House prices and shows them in item tooltips.",
            },
          ],
        },
        portfolio: {
          title: "Portfolio",
          description:
            "Portfolio built with Next.js. An online resume highlighting my skills, achievements and career path.",
          date: "Nov 2023 - Jan 2024",
          additionalInfo:
            "Personal visual identity centred on readability and accessibility, hosted and optimised on Vercel.",
          details: [
            {
              title: "Next.js App Router",
              text: "Fast, SEO-friendly pages.",
            },
            {
              title: "Modular sections",
              text: "About, skills, projects and contact are built from reusable components.",
            },
            {
              title: "Responsive and animated",
              text: "The layout adapts to every screen, with motion effects.",
            },
          ],
        },
        hakuren: {
          title: "Hakuren",
          description:
            "Web app for Inazuma Eleven: Victory Road combining a character encyclopedia, collection tracking and custom team building.",
          date: "Nov 2026",
          additionalInfo:
            "Full-stack personal project dedicated to Inazuma Eleven: Victory Road, with a catalogue of characters, passives and team crests imported into the database.",
          details: [
            {
              title: "Discord sign-in",
              text: "The account is created on first login and keeps the player's teams and current draft.",
            },
            {
              title: "Technique previews",
              text: "Players can check each character's moves before building their team.",
            },
            {
              title: "Installable app",
              text: "It opens like a native application, on mobile and desktop.",
            },
            {
              title: "TypeScript monorepo",
              text: "A React frontend, a Fastify API and a MySQL database, migrated automatically on every deployment.",
            },
          ],
        },
      },
    },
    cards: {
      details: "Details",
      techStack: "Tech stack",
      highlights: "Project highlights",
      viewLive: "View live site",
      viewSource: "View source",
      viewModrinth: "View on Modrinth",
      links: "Links",
      newTab: "(new tab)",
      closeDialog: "Close project details dialog",
    },
    contact: {
      title: "Contact me",
      nameLabel: "Name",
      namePlaceholder: "Full name",
      emailLabel: "Email",
      emailPlaceholder: "example@gmail.com",
      messageLabel: "Message",
      messagePlaceholder: "Hello Tom,",
      submit: "Send",
      submitting: "Sending…",
      success: "Message sent successfully",
      error: "Your message could not be sent. Check your email address and try again.",
    },
    footer: {
      backToTop: "Back to top",
    },
    skills: {
      title: "Skills",
      categories: {
        languages: "Core languages",
        frontend: "Front-end frameworks",
        backend: "Back-end and databases",
        devops: "DevOps and versioning",
        tools: "Productivity tools",
      },
      items: {
        javascript: "JavaScript",
        typescript: "TypeScript",
        html: "HTML5",
        css: "CSS3",
        php: "PHP",
        java: "Java",
        react: "React",
        nextjs: "Next.js",
        vite: "Vite",
        sass: "Sass",
        bootstrap: "Bootstrap",
        tailwind: "Tailwind CSS",
        node: "Node.js",
        dotnet: ".NET Core",
        symfony: "Symfony",
        mongodb: "MongoDB",
        postgresql: "PostgreSQL",
        kubernetes: "Kubernetes",
        docker: "Docker",
        azure: "Azure",
        vercel: "Vercel",
        swagger: "Swagger",
        insomnia: "Insomnia",
        vscode: "VS Code",
        github: "GitHub",
        notion: "Notion",
        figma: "Figma",
      },
    },
  },
  fr: {
    language: {
      current: "Français",
      switch: "EN",
      toggleLabel: "Passer le site en anglais",
    },
    nav: {
      label: "Navigation principale",
      menu: "Menu",
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
      contactMe: "Me contacter",
    },
    home: {
      role: "Développeur web fullstack",
      intro: "Étudiant en informatique à l'Université de Calais, je développe des projets web complets, de l'interface à l'API et à la base de données.",
      projectsButton: "Voir mes projets",
      portraitAlt: "Portrait de Tom Buathier",
    },
    about: {
      title: "À propos",
      lead: "Passionné par le développement web, je réalise de nombreux projets personnels en dehors de mes cours, en plus de mes projets universitaires.",
      studies: "Je suis étudiant en informatique à l'Université de Calais et je m'apprête à commencer mon master en Ingénierie du Logiciel Libre (I2L). Ensuite, mon objectif est de travailler en tant que développeur web fullstack.",
      approach: "Mes projets vont de l'application web fullstack et du développement d'API à des idées plus expérimentales. Ils reflètent mes compétences techniques et ma curiosité pour les nouvelles technologies.",
    },
    projects: {
      title: "Projets",
      description: "Mes réalisations les plus marquantes de ces dernières années. Les autres sont sur mon",
      shots: {
        xenaddonsSite: "Page de connexion du site XenAddons",
        xenaddonsModrinth: "Fonctionnalités de XenAddons présentées sur Modrinth",
        hakurenComposition: "Composition d'équipe dans Hakuren",
        hakurenPlayers: "Liste des joueurs dans Hakuren",
        portfolioHome: "Page d'accueil de la première version du portfolio",
      },
      cards: {
        xenaddons: {
          title: "XenAddons",
          description:
            "Mod Fabric côté client qui fait revenir sur les versions récentes de Minecraft les fonctionnalités incontournables des mods Hypixel SkyBlock de l'époque 1.8.9, accompagné d'un site web et d'une API dédiés.",
          date: "Fév. 2025 - Maintenant",
          additionalInfo:
            "Projet personnel en développement actif, publié sur Modrinth où il dépasse les 2 800 téléchargements.",
          details: [
            {
              title: "Multi-versions",
              text: "Le même code couvre Minecraft 1.21.11 à 26.3, avec Stonecutter et Gradle.",
            },
            {
              title: "Près de 50 fonctionnalités",
              text: "Donjons, slayers, pêche et quotidien : alertes de boss, timers d'invincibilité, raccourcis de warp…",
            },
            {
              title: "Un site pour les joueurs",
              text: "Ils y modifient leur nom personnalisé et leurs cosmétiques, affichés ensuite en jeu.",
            },
            {
              title: "Les prix en jeu",
              text: "Une API récupère les prix de l'Auction House et les affiche dans les infobulles des objets.",
            },
          ],
        },
        portfolio: {
          title: "Portfolio",
          description:
            "Portfolio développé avec Next.js. Un CV en ligne qui met en avant mes compétences, réalisations et mon parcours.",
          date: "Nov. 2023 - Jan. 2024",
          additionalInfo:
            "Identité visuelle personnelle axée sur la lisibilité et l’accessibilité, hébergée et optimisée sur Vercel.",
          details: [
            {
              title: "App Router de Next.js",
              text: "Des pages performantes et optimisées pour le SEO.",
            },
            {
              title: "Sections modulaires",
              text: "À propos, compétences, projets et contact reposent sur des composants réutilisables.",
            },
            {
              title: "Responsive et animé",
              text: "La mise en page s'adapte à chaque écran, avec des effets de mouvement.",
            },
          ],
        },
        hakuren: {
          title: "Hakuren",
          description:
            "Web app pour Inazuma Eleven: Victory Road qui réunit une encyclopédie des personnages, le suivi de sa collection et la création d'équipes personnalisées.",
          date: "Nov. 2026",
          additionalInfo:
            "Projet personnel fullstack dédié à Inazuma Eleven: Victory Road, avec un catalogue de personnages, de passifs et d'écussons d'équipes importé en base.",
          details: [
            {
              title: "Connexion avec Discord",
              text: "Le compte est créé à la première connexion et garde les équipes et le brouillon en cours.",
            },
            {
              title: "Aperçu des techniques",
              text: "Les coups de chaque personnage se consultent avant de composer son équipe.",
            },
            {
              title: "Application installable",
              text: "Elle s'ouvre comme une application native, sur mobile comme sur ordinateur.",
            },
            {
              title: "Monorepo TypeScript",
              text: "Un front React, une API Fastify et une base MySQL, migrée automatiquement à chaque déploiement.",
            },
          ],
        },
      },
    },
    cards: {
      details: "Détails",
      techStack: "Stack technique",
      highlights: "Points clés du projet",
      viewLive: "Voir le site",
      viewSource: "Voir le code",
      viewModrinth: "Voir sur Modrinth",
      links: "Liens",
      newTab: "(nouvel onglet)",
      closeDialog: "Fermer la fenêtre des détails du projet",
    },
    contact: {
      title: "Contactez-moi",
      nameLabel: "Nom",
      namePlaceholder: "Nom complet",
      emailLabel: "Email",
      emailPlaceholder: "exemple@gmail.com",
      messageLabel: "Message",
      messagePlaceholder: "Bonjour Tom,",
      submit: "Envoyer",
      submitting: "Envoi en cours…",
      success: "Message envoyé avec succès",
      error: "Votre message n'a pas pu être envoyé. Vérifiez votre adresse email et réessayez.",
    },
    footer: {
      backToTop: "Retour en haut",
    },
    skills: {
      title: "Compétences",
      categories: {
        languages: "Langages principaux",
        frontend: "Frameworks front-end",
        backend: "Back-end et bases de données",
        devops: "DevOps et versioning",
        tools: "Outils de productivité",
      },
      items: {
        javascript: "JavaScript",
        typescript: "TypeScript",
        html: "HTML5",
        css: "CSS3",
        php: "PHP",
        java: "Java",
        react: "React",
        nextjs: "Next.js",
        vite: "Vite",
        sass: "Sass",
        bootstrap: "Bootstrap",
        tailwind: "Tailwind CSS",
        node: "Node.js",
        dotnet: ".NET Core",
        symfony: "Symfony",
        mongodb: "MongoDB",
        postgresql: "PostgreSQL",
        kubernetes: "Kubernetes",
        docker: "Docker",
        azure: "Azure",
        vercel: "Vercel",
        swagger: "Swagger",
        insomnia: "Insomnia",
        vscode: "VS Code",
        github: "GitHub",
        notion: "Notion",
        figma: "Figma",
      },
    },
  },
} as const;

export default translations;
