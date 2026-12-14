export const locales = ["en", "pt", "es", "fr"] as const;
export type Locale = (typeof locales)[number];

// In texts, **word** is shown in bold (see components/ui/RichText.tsx)
export type Dictionary = {
  languageName: string;
  htmlLang: string;
  nav: { home: string; about: string; skills: string; projects: string; contact: string };
  header: {
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    language: string;
  };
  hero: {
    greeting: string;
    intro: string;
    location: string;
    available: string;
    scrollDown: string;
    photoAlt: string;
  };
  about: { title: string; text: string[]; contactMe: string; imageAlt: string };
  skills: { title: string; levelLabel: string };
  projects: {
    title: string;
    clickToSeeMore: string;
    showAll: string;
    showLess: string;
    filterLabel: string;
    filterAll: string;
    viewDetails: string;
    previousProject: string;
    nextProject: string;
    counter: string;
    technologies: string;
    repository: string;
    website: string;
    close: string;
    expand: string;
    previous: string;
    next: string;
    goToImage: string;
  };
  contact: {
    title: string;
    name: string;
    namePlaceholder: string;
    company: string;
    companyPlaceholder: string;
    email: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sent: string;
    required: string;
    invalidEmail: string;
    findMe: string;
    copy: string;
    copied: string;
    mailSubject: string;
  };
  footer: { codedBy: string };
  whatsapp: { label: string; tooltip: string; message: string };
};

const en: Dictionary = {
  languageName: "English",
  htmlLang: "en",
  nav: { home: "Home", about: "About", skills: "Skills", projects: "Projects", contact: "Contact" },
  header: {
    downloadCv: "Download CV",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle light/dark theme",
    language: "Language",
  },
  hero: {
    greeting: "Hi, I am",
    intro:
      "I'm a Fullstack developer with over 3 years of experience building enterprise web applications, REST APIs and system integrations with Angular, TypeScript, Node.js and NestJS. I focus on performance, quality and solutions that create real value for the business.",
    location: "Sorocaba, Brazil",
    available: "Open to new opportunities",
    scrollDown: "Scroll to the next section",
    photoAlt: "Illustration of Amanda Custodio",
  },
  about: {
    title: "About me",
    text: [
      "I'm a **Fullstack developer** working end-to-end, from Angular interfaces to REST APIs with Node.js and NestJS, and I enjoy taking part in **architecture decisions**.",
      "I'm driven by **curiosity** and I **love learning**: a new technology, a new language or even a whole new field. I also believe good **communication** makes all the difference in a team.",
    ],
    contactMe: "Contact Me",
    imageAlt: "Abstract illustration",
  },
  skills: { title: "My Skills", levelLabel: "Level {level} of 5" },
  projects: {
    title: "My Projects",
    clickToSeeMore: "Click a project to see the details",
    showAll: "View all projects ({count})",
    showLess: "View highlights",
    filterLabel: "Filter by technology",
    filterAll: "All",
    viewDetails: "View details",
    previousProject: "Previous project",
    nextProject: "Next project",
    counter: "Project {n} of {total}",
    technologies: "Technologies",
    repository: "Repository",
    website: "Website",
    close: "Close",
    expand: "View images in full screen",
    previous: "Previous image",
    next: "Next image",
    goToImage: "Go to image {n}",
  },
  contact: {
    title: "Contact Me",
    name: "Name",
    namePlaceholder: "Enter your name here...",
    company: "Company name",
    companyPlaceholder: "Enter your company name here...",
    email: "Email",
    emailPlaceholder: "Enter your email here...",
    message: "Message",
    messagePlaceholder: "Enter the message here...",
    send: "Send message",
    sent: "Your email app was opened with the message. Thank you!",
    required: "This field is required.",
    invalidEmail: "Enter a valid email.",
    findMe: "You may also find me on these platforms!",
    copy: "Copy",
    copied: "Copied!",
    mailSubject: "Contact from portfolio",
  },
  footer: { codedBy: "Coded by" },
  whatsapp: {
    label: "Chat on WhatsApp",
    tooltip: "Let's talk?",
    message: "Hi Amanda! I saw your portfolio and would like to talk.",
  },
};

const pt: Dictionary = {
  languageName: "Português",
  htmlLang: "pt-BR",
  nav: { home: "Início", about: "Sobre", skills: "Habilidades", projects: "Projetos", contact: "Contato" },
  header: {
    downloadCv: "Baixar CV",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    toggleTheme: "Alternar tema claro/escuro",
    language: "Idioma",
  },
  hero: {
    greeting: "Oi, eu sou a",
    intro:
      "Sou desenvolvedora Fullstack com mais de 3 anos de experiência criando aplicações web empresariais, APIs REST e integrações entre sistemas com Angular, TypeScript, Node.js e NestJS. Meu foco é performance, qualidade e soluções que geram valor real para o negócio.",
    location: "Sorocaba, Brasil",
    available: "Aberta a novas oportunidades",
    scrollDown: "Ir para a próxima seção",
    photoAlt: "Ilustração de Amanda Custodio",
  },
  about: {
    title: "Sobre mim",
    text: [
      "Sou **desenvolvedora Fullstack** e atuo de ponta a ponta, das interfaces em Angular às APIs REST com Node.js e NestJS, participando também das **decisões de arquitetura**.",
      "Sou movida por **curiosidade** e **amo aprender**: uma tecnologia nova, um idioma ou até uma área diferente. Também acredito que uma boa **comunicação** faz toda a diferença num time.",
    ],
    contactMe: "Fale comigo",
    imageAlt: "Ilustração abstrata",
  },
  skills: { title: "Habilidades", levelLabel: "Nível {level} de 5" },
  projects: {
    title: "Meus Projetos",
    clickToSeeMore: "Clique em um projeto para ver os detalhes",
    showAll: "Ver todos os projetos ({count})",
    showLess: "Ver em destaque",
    filterLabel: "Filtrar por tecnologia",
    filterAll: "Todos",
    viewDetails: "Ver detalhes",
    previousProject: "Projeto anterior",
    nextProject: "Próximo projeto",
    counter: "Projeto {n} de {total}",
    technologies: "Tecnologias",
    repository: "Repositório",
    website: "Site",
    close: "Fechar",
    expand: "Ver imagens em tela cheia",
    previous: "Imagem anterior",
    next: "Próxima imagem",
    goToImage: "Ir para a imagem {n}",
  },
  contact: {
    title: "Contato",
    name: "Nome",
    namePlaceholder: "Digite seu nome aqui...",
    company: "Nome da empresa",
    companyPlaceholder: "Digite o nome da sua empresa aqui...",
    email: "E-mail",
    emailPlaceholder: "Digite seu e-mail aqui...",
    message: "Mensagem",
    messagePlaceholder: "Digite a mensagem aqui...",
    send: "Enviar mensagem",
    sent: "Seu app de e-mail foi aberto com a mensagem. Obrigada!",
    required: "Este campo é obrigatório.",
    invalidEmail: "Digite um e-mail válido.",
    findMe: "Você também pode me encontrar nestas plataformas!",
    copy: "Copiar",
    copied: "Copiado!",
    mailSubject: "Contato pelo portfólio",
  },
  footer: { codedBy: "Desenvolvido por" },
  whatsapp: {
    label: "Conversar no WhatsApp",
    tooltip: "Vamos conversar?",
    message: "Olá, Amanda! Vi seu portfólio e gostaria de conversar.",
  },
};

const es: Dictionary = {
  languageName: "Español",
  htmlLang: "es",
  nav: { home: "Inicio", about: "Sobre mí", skills: "Habilidades", projects: "Proyectos", contact: "Contacto" },
  header: {
    downloadCv: "Descargar CV",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toggleTheme: "Cambiar tema claro/oscuro",
    language: "Idioma",
  },
  hero: {
    greeting: "Hola, soy",
    intro:
      "Soy desarrolladora Fullstack con más de 3 años de experiencia creando aplicaciones web empresariales, APIs REST e integraciones entre sistemas con Angular, TypeScript, Node.js y NestJS. Me enfoco en el rendimiento, la calidad y en soluciones que generan valor real para el negocio.",
    location: "Sorocaba, Brasil",
    available: "Abierta a nuevas oportunidades",
    scrollDown: "Ir a la siguiente sección",
    photoAlt: "Ilustración de Amanda Custodio",
  },
  about: {
    title: "Sobre mí",
    text: [
      "Soy **desarrolladora Fullstack** y trabajo de extremo a extremo, desde interfaces en Angular hasta APIs REST con Node.js y NestJS, participando también en las **decisiones de arquitectura**.",
      "Me mueve la **curiosidad** y **me encanta aprender**: una tecnología nueva, un idioma o incluso un área diferente. También creo que una buena **comunicación** marca toda la diferencia en un equipo.",
    ],
    contactMe: "Contáctame",
    imageAlt: "Ilustración abstracta",
  },
  skills: { title: "Habilidades", levelLabel: "Nivel {level} de 5" },
  projects: {
    title: "Mis Proyectos",
    clickToSeeMore: "Haz clic en un proyecto para ver los detalles",
    showAll: "Ver todos los proyectos ({count})",
    showLess: "Ver destacados",
    filterLabel: "Filtrar por tecnología",
    filterAll: "Todos",
    viewDetails: "Ver detalles",
    previousProject: "Proyecto anterior",
    nextProject: "Proyecto siguiente",
    counter: "Proyecto {n} de {total}",
    technologies: "Tecnologías",
    repository: "Repositorio",
    website: "Sitio web",
    close: "Cerrar",
    expand: "Ver imágenes en pantalla completa",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    goToImage: "Ir a la imagen {n}",
  },
  contact: {
    title: "Contáctame",
    name: "Nombre",
    namePlaceholder: "Escribe tu nombre aquí...",
    company: "Nombre de la empresa",
    companyPlaceholder: "Escribe el nombre de tu empresa aquí...",
    email: "Correo electrónico",
    emailPlaceholder: "Escribe tu correo aquí...",
    message: "Mensaje",
    messagePlaceholder: "Escribe el mensaje aquí...",
    send: "Enviar mensaje",
    sent: "Tu app de correo se abrió con el mensaje. ¡Gracias!",
    required: "Este campo es obligatorio.",
    invalidEmail: "Escribe un correo válido.",
    findMe: "¡También puedes encontrarme en estas plataformas!",
    copy: "Copiar",
    copied: "¡Copiado!",
    mailSubject: "Contacto desde el portafolio",
  },
  footer: { codedBy: "Desarrollado por" },
  whatsapp: {
    label: "Chatear por WhatsApp",
    tooltip: "¿Hablamos?",
    message: "¡Hola, Amanda! Vi tu portafolio y me gustaría conversar.",
  },
};

const fr: Dictionary = {
  languageName: "Français",
  htmlLang: "fr",
  nav: { home: "Accueil", about: "À propos", skills: "Compétences", projects: "Projets", contact: "Contact" },
  header: {
    downloadCv: "Télécharger CV",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toggleTheme: "Basculer le thème clair/sombre",
    language: "Langue",
  },
  hero: {
    greeting: "Salut, je suis",
    intro:
      "Je suis développeuse Fullstack avec plus de 3 ans d'expérience dans la création d'applications web d'entreprise, d'APIs REST et d'intégrations entre systèmes avec Angular, TypeScript, Node.js et NestJS. Je mise sur la performance, la qualité et des solutions qui créent une vraie valeur pour l'entreprise.",
    location: "Sorocaba, Brésil",
    available: "Ouverte à de nouvelles opportunités",
    scrollDown: "Aller à la section suivante",
    photoAlt: "Illustration d'Amanda Custodio",
  },
  about: {
    title: "À propos",
    text: [
      "Je suis **développeuse Fullstack** et j'interviens de bout en bout, des interfaces Angular aux APIs REST avec Node.js et NestJS, en participant aussi aux **décisions d'architecture**.",
      "Je suis guidée par la **curiosité** et j'**adore apprendre** : une nouvelle technologie, une langue ou même un tout autre domaine. Je crois aussi qu'une bonne **communication** fait toute la différence dans une équipe.",
    ],
    contactMe: "Me contacter",
    imageAlt: "Illustration abstraite",
  },
  skills: { title: "Compétences", levelLabel: "Niveau {level} sur 5" },
  projects: {
    title: "Mes Projets",
    clickToSeeMore: "Cliquez sur un projet pour voir les détails",
    showAll: "Voir tous les projets ({count})",
    showLess: "Voir les projets phares",
    filterLabel: "Filtrer par technologie",
    filterAll: "Tous",
    viewDetails: "Voir les détails",
    previousProject: "Projet précédent",
    nextProject: "Projet suivant",
    counter: "Projet {n} sur {total}",
    technologies: "Technologies",
    repository: "Dépôt",
    website: "Site web",
    close: "Fermer",
    expand: "Voir les images en plein écran",
    previous: "Image précédente",
    next: "Image suivante",
    goToImage: "Aller à l'image {n}",
  },
  contact: {
    title: "Contact",
    name: "Nom",
    namePlaceholder: "Saisissez votre nom ici...",
    company: "Nom de l'entreprise",
    companyPlaceholder: "Saisissez le nom de votre entreprise ici...",
    email: "E-mail",
    emailPlaceholder: "Saisissez votre e-mail ici...",
    message: "Message",
    messagePlaceholder: "Saisissez le message ici...",
    send: "Envoyer le message",
    sent: "Votre application e-mail a été ouverte avec le message. Merci !",
    required: "Ce champ est obligatoire.",
    invalidEmail: "Saisissez un e-mail valide.",
    findMe: "Vous pouvez aussi me trouver sur ces plateformes !",
    copy: "Copier",
    copied: "Copié !",
    mailSubject: "Contact depuis le portfolio",
  },
  footer: { codedBy: "Codé par" },
  whatsapp: {
    label: "Discuter sur WhatsApp",
    tooltip: "On discute ?",
    message: "Bonjour Amanda ! J'ai vu votre portfolio et j'aimerais échanger.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, pt, es, fr };

/** Replaces {key} in a text: format("Level {level}", { level: 3 }) */
export function format(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
