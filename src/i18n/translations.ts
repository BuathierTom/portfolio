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
      intro: "I'm a computer science student at the Université du Littoral Côte d'Opale. I build complete web projects, from the interface to the API and the database.",
      projectsButton: "See my projects",
      portraitAlt: "Portrait of Tom Buathier",
    },
    about: {
      title: "About",
      lead: "I'm passionate about web development, and I build many personal projects alongside my studies and my work-study job.",
      facts: {
        now: {
          title: "Today",
          text: "Master's student in Free Software Engineering (I2L) and PHP Symfony developer on a work-study contract at Enetpartner.",
        },
        skills: {
          title: "My skills",
          text: "PHP and Symfony at work. TypeScript, React and Next.js on my personal projects.",
        },
        projects: {
          title: "What I like to build",
          text: "Fullstack web applications, APIs and more experimental ideas, out of curiosity for new technologies.",
        },
        goal: {
          title: "My goal",
          text: "To work as a fullstack web developer after my master's degree.",
        },
      },
    },
    journey: {
      missionsButton: "See my most important work",
      work: {
        title: "Work experience",
        enetpartner: {
          name: "Enetpartner",
          missions: {
            erp: {
              title: "Vscloud ERP development",
              text: "Maintenance, bug fixes and development of business features.",
            },
            ai: {
              title: "Artificial intelligence integration",
              text: "Creation of a context-aware conversational assistant.",
            },
            system: {
              title: "System administration",
              text: "Configuration, hardening and deployment of application instances.",
            },
            healthcare: {
              title: "Healthcare interoperability (ContactIDEL)",
              text: "Connection of ContactIDEL to the Service d'Accès aux Soins (French healthcare access service), secure authentication and traceability of exchanges.",
            },
            signature: {
              title: "Electronic signature",
              text: "Integration of a system to manage, sign and track contracts.",
            },
            websites: {
              title: "Redesign of the Enetpartner and Vscloud websites",
              text: "Development of modern, responsive interfaces for both showcase websites.",
            },
          },
          apprenticeship: {
            title: "PHP Symfony developer, work-study",
            date: "Sep 2024 - Present",
            text: "Maintenance and development of business features for the Vscloud ERP.\nCreation of a context-aware conversational assistant with Azure OpenAI.\nSecure connection of ContactIDEL to the French healthcare access service.",
            missionsTitle: "My work at Enetpartner",
          },
          internship: {
            title: "Third-year BUT internship",
            date: "Mar 2024 - Jun 2024",
            text: "Creation of a Symfony starter project with the features of Vslink, to speed up the launch of new projects.",
          },
        },
        log: {
          name: "Laboratory of Oceanology and Geosciences (LOG)",
          internship: {
            title: "Second-year BUT internship",
            date: "Apr 2023 - Jun 2023",
            text: "Setup of an ERDDAP server and introduction to NetCDF, a scientific file type.\nDevelopment of Python scripts converting Excel files to NetCDF, with a view to replacing a PostgreSQL database.",
          },
        },
      },
      education: {
        title: "Education",
        ulco: {
          name: "Université du Littoral Côte d'Opale",
          master: {
            title: "Master's degree in Computer Science",
            date: "Sep 2025 - Aug 2027",
            text: "Free Software Engineering (I2L), on a work-study contract at Enetpartner.",
          },
          licence: {
            title: "Bachelor's degree in Computer Science",
            date: "Sep 2024 - Aug 2025",
            text: "On a work-study contract at Enetpartner.",
          },
          but: {
            title: "BUT in Computer Science",
            date: "2021 - 2024",
            text: "Three-year university technology degree, with two internships at the LOG and Enetpartner.",
          },
        },
      },
    },
    projects: {
      title: "Projects",
      description: "My biggest projects from the past few years. The others are on my",
      shots: {
        xenaddonsSite: "Sign-in page of the XenAddons website",
        xenaddonsModrinth: "XenAddons features shown on Modrinth",
        hakurenComposition: "Team builder in Hakuren",
        hakurenPlayers: "Player list in Hakuren",
        portfolioHome: "Home page of the portfolio",
      },
      cards: {
        xenaddons: {
          title: "XenAddons",
          description:
            "Client-side Fabric mod that brings the must-have features of 1.8.9-era Hypixel SkyBlock mods back to recent Minecraft versions, backed by a dedicated website and API.",
          date: "Feb 2025 - Present",
          additionalInfo:
            "Personal project under active development, published on Modrinth with over 3,000 downloads.",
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
      closeDialog: "Close dialog",
    },
    contact: {
      title: "Contact me",
      nameLabel: "Name",
      namePlaceholder: "Full name",
      emailLabel: "Email",
      emailPlaceholder: "example@gmail.com",
      messageLabel: "Message",
      messagePlaceholder: "Hello Tom,",
      copyEmail: "Copy the email address",
      emailCopied: "Copied",
      emailCopyFailed: "Copy failed",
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
        devops: "DevOps, cloud and AI",
        tools: "Development tools",
      },
      items: {
        javascript: "JavaScript",
        typescript: "TypeScript",
        html: "HTML5",
        css: "CSS3",
        php: "PHP",
        java: "Java",
        kotlin: "Kotlin",
        python: "Python",
        react: "React",
        nextjs: "Next.js",
        vite: "Vite",
        sass: "Sass",
        bootstrap: "Bootstrap",
        tailwind: "Tailwind CSS",
        node: "Node.js",
        fastify: "Fastify",
        dotnet: ".NET Core",
        symfony: "Symfony",
        mongodb: "MongoDB",
        postgresql: "PostgreSQL",
        mysql: "MySQL",
        mariadb: "MariaDB",
        keycloak: "Keycloak",
        azureOpenai: "Azure OpenAI",
        kubernetes: "Kubernetes",
        docker: "Docker",
        azure: "Azure",
        vercel: "Vercel",
        debian: "Debian",
        apache: "Apache",
        nginx: "Nginx",
        swagger: "Swagger",
        insomnia: "Insomnia",
        vscode: "VS Code",
        github: "Github",
        githubActions: "Github Actions",
        gradle: "Gradle",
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
      intro: "Étudiant en informatique à l'Université du Littoral Côte d'Opale, je développe des projets web complets, de l'interface à l'API et à la base de données.",
      projectsButton: "Voir mes projets",
      portraitAlt: "Portrait de Tom Buathier",
    },
    about: {
      title: "À propos",
      lead: "Passionné par le développement web, je réalise de nombreux projets personnels en plus de mes cours et de mon alternance.",
      facts: {
        now: {
          title: "Aujourd'hui",
          text: "Étudiant en master Ingénierie du Logiciel Libre (I2L) et développeur PHP Symfony en alternance chez Enetpartner.",
        },
        skills: {
          title: "Mes compétences",
          text: "PHP et Symfony en entreprise. TypeScript, React et Next.js sur mes projets personnels.",
        },
        projects: {
          title: "Ce que j'aime créer",
          text: "Des applications web fullstack, des API et des idées plus expérimentales, par curiosité pour les nouvelles technologies.",
        },
        goal: {
          title: "Mon objectif",
          text: "Travailler comme développeur web fullstack après mon master.",
        },
      },
    },
    journey: {
      missionsButton: "Voir mes missions les plus importantes",
      work: {
        title: "Parcours professionnel",
        enetpartner: {
          name: "Enetpartner",
          missions: {
            erp: {
              title: "Développement de l'ERP Vscloud",
              text: "Maintenance, correction de bugs et développement de fonctionnalités métiers.",
            },
            ai: {
              title: "Intégration d'intelligence artificielle",
              text: "Création d'un assistant conversationnel contextualisé.",
            },
            system: {
              title: "Administration système",
              text: "Configuration, sécurisation et déploiement d'instances applicatives.",
            },
            healthcare: {
              title: "Interopérabilité médicale (ContactIDEL)",
              text: "Raccordement de ContactIDEL au Service d'Accès aux Soins, authentification sécurisée et traçabilité des échanges.",
            },
            signature: {
              title: "Signature électronique",
              text: "Intégration d'un système de gestion, de signature et de suivi des contrats.",
            },
            websites: {
              title: "Refonte des sites Enetpartner et Vscloud",
              text: "Développement d'interfaces modernes et responsives pour les deux sites vitrines.",
            },
          },
          apprenticeship: {
            title: "Développeur PHP Symfony en alternance",
            date: "Sept. 2024 - Maintenant",
            text: "Maintenance et développement de fonctionnalités métiers de l'ERP Vscloud.\nCréation d'un assistant conversationnel contextualisé avec Azure OpenAI.\nRaccordement sécurisé de ContactIDEL au Service d'Accès aux Soins.",
            missionsTitle: "Mes missions chez Enetpartner",
          },
          internship: {
            title: "Stage de 3e année de BUT",
            date: "Mars 2024 - Juin 2024",
            text: "Création d'une base de projet Symfony reprenant les fonctionnalités de Vslink, pour accélérer le démarrage des nouveaux projets.",
          },
        },
        log: {
          name: "Laboratoire d'Océanologie et de Géosciences (LOG)",
          internship: {
            title: "Stage de 2e année de BUT",
            date: "Avr. 2023 - Juin 2023",
            text: "Mise en place d'un serveur ERDDAP et prise en main de NetCDF, un type de fichier scientifique.\nDéveloppement de scripts Python pour convertir des fichiers Excel en NetCDF, en vue de remplacer une base PostgreSQL.",
          },
        },
      },
      education: {
        title: "Formation",
        ulco: {
          name: "Université du Littoral Côte d'Opale",
          master: {
            title: "Master Informatique",
            date: "Sept. 2025 - Août 2027",
            text: "Ingénierie du Logiciel Libre (I2L), en alternance chez Enetpartner.",
          },
          licence: {
            title: "Licence Informatique",
            date: "Sept. 2024 - Août 2025",
            text: "En alternance chez Enetpartner.",
          },
          but: {
            title: "BUT Informatique",
            date: "2021 - 2024",
            text: "Formation en trois ans, avec deux stages au LOG puis chez Enetpartner.",
          },
        },
      },
    },
    projects: {
      title: "Projets",
      description: "Mes réalisations les plus marquantes de ces dernières années. Les autres sont sur mon",
      shots: {
        xenaddonsSite: "Page de connexion du site XenAddons",
        xenaddonsModrinth: "Fonctionnalités de XenAddons présentées sur Modrinth",
        hakurenComposition: "Composition d'équipe dans Hakuren",
        hakurenPlayers: "Liste des joueurs dans Hakuren",
        portfolioHome: "Page d'accueil du portfolio",
      },
      cards: {
        xenaddons: {
          title: "XenAddons",
          description:
            "Mod Fabric côté client qui fait revenir sur les versions récentes de Minecraft les fonctionnalités incontournables des mods Hypixel SkyBlock de l'époque 1.8.9, accompagné d'un site web et d'une API dédiés.",
          date: "Fév. 2025 - Maintenant",
          additionalInfo:
            "Projet personnel en développement actif, publié sur Modrinth où il dépasse les 3 000 téléchargements.",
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
      closeDialog: "Fermer la fenêtre",
    },
    contact: {
      title: "Contactez-moi",
      nameLabel: "Nom",
      namePlaceholder: "Nom complet",
      emailLabel: "Email",
      emailPlaceholder: "exemple@gmail.com",
      messageLabel: "Message",
      messagePlaceholder: "Bonjour Tom,",
      copyEmail: "Copier l'adresse mail",
      emailCopied: "Copié",
      emailCopyFailed: "Copie impossible",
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
        devops: "DevOps, cloud et IA",
        tools: "Outils de développement",
      },
      items: {
        javascript: "JavaScript",
        typescript: "TypeScript",
        html: "HTML5",
        css: "CSS3",
        php: "PHP",
        java: "Java",
        kotlin: "Kotlin",
        python: "Python",
        react: "React",
        nextjs: "Next.js",
        vite: "Vite",
        sass: "Sass",
        bootstrap: "Bootstrap",
        tailwind: "Tailwind CSS",
        node: "Node.js",
        fastify: "Fastify",
        dotnet: ".NET Core",
        symfony: "Symfony",
        mongodb: "MongoDB",
        postgresql: "PostgreSQL",
        mysql: "MySQL",
        mariadb: "MariaDB",
        keycloak: "Keycloak",
        azureOpenai: "Azure OpenAI",
        kubernetes: "Kubernetes",
        docker: "Docker",
        azure: "Azure",
        vercel: "Vercel",
        debian: "Debian",
        apache: "Apache",
        nginx: "Nginx",
        swagger: "Swagger",
        insomnia: "Insomnia",
        vscode: "VS Code",
        github: "Github",
        githubActions: "Github Actions",
        gradle: "Gradle",
        notion: "Notion",
        figma: "Figma",
      },
    },
  },
} as const;

export default translations;
