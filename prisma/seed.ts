import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const contentEntries = [
  ["hero.available", "Disponível para trabalhar", "Available for work"],
  ["hero.title", "Desenho e construo", "I design and build"],
  ["hero.titleHighlight", "websites e ferramentas com IA", "websites and AI tools"],
  [
    "hero.description",
    "Estudo Engenharia Informática no IADE, em Lisboa, e trabalho na WWS, onde desenho interfaces em Figma e desenvolvo ferramentas com LLMs. Antes disso fiz websites com Next.js.",
    "I study Computer Engineering at IADE in Lisbon and work at WWS, where I design interfaces in Figma and build tools with LLMs. Before that I made websites with Next.js.",
  ],
  ["hero.cta", "Falar comigo", "Contact me"],
  ["hero.learnMore", "Saber mais", "More about me"],
  ["hero.yearsOfCode", "Anos a programar", "Years coding"],
  ["hero.projects", "Projetos", "Projects"],
  ["about.subtitle", "Um pouco sobre mim", "A bit about me"],
  ["about.title", "Sobre Mim", "About Me"],
  [
    "about.p1",
    "Estou no 3.º ano de Engenharia Informática no IADE - Creative University. A maior parte do que faço é para a web.",
    "I'm in my third year of Computer Engineering at IADE - Creative University. Most of what I build is for the web.",
  ],
  [
    "about.p2",
    "No frontend uso sobretudo Next.js. Também já fiz apps Android em Kotlin e tenho bases de backend e bases de dados. Faço design UI/UX e preocupo-me que as interfaces sejam fáceis de usar.",
    "On the frontend I mostly use Next.js. I've also made Android apps in Kotlin and know the basics of backends and databases. I do UI/UX design too, and I care about interfaces being easy to use.",
  ],
  [
    "about.p3",
    "Ultimamente passo a maior parte do tempo com IA: no trabalho com LLMs e em casa com o M.I.D.A.S., um assistente pessoal que estou a construir.",
    "Lately I spend most of my time on AI: LLMs at work, and at home M.I.D.A.S., a personal assistant I'm building.",
  ],
  ["about.yearsOfProgramming", "Anos a programar", "Years programming"],
  ["about.projectsDeveloped", "Projetos feitos", "Projects built"],
  ["about.location", "Localização", "Location"],
  ["about.languages", "Línguas", "Languages"],
  ["about.education", "Formação", "Education"],
  ["skills.subtitle", "Com o que trabalho", "What I work with"],
  ["skills.title", "Competências", "Skills"],
  ["skills.dailyTech", "O que uso no dia a dia", "What I use day to day"],
  ["experience.subtitle", "Onde trabalhei", "Where I've worked"],
  ["experience.title", "Experiência", "Experience"],
  ["experience.cvQuestion", "Queres a versão completa?", "Want the full version?"],
  ["experience.cvEn", "CV English", "CV English"],
  ["projects.subtitle", "O que construí", "What I've built"],
  ["projects.title", "Projetos", "Projects"],
  ["projects.academic", "Académico", "Academic"],
  ["projects.viewMore", "Há mais no meu GitHub.", "There's more on my GitHub."],
  ["projects.viewGithub", "Ver GitHub", "View GitHub"],
  ["education.subtitle", "Formação", "Background"],
  ["education.title", "Educação", "Education"],
  ["education.coursesTitle", "O que aprendi", "What I've learned"],
  ["contact.subtitle", "Vamos conversar", "Let's talk"],
  ["contact.title", "Contacto", "Contact"],
  ["contact.getInTouch", "Entra em contacto", "Get in touch"],
  [
    "contact.description",
    "Se estás a contratar ou tens um projeto em mente, manda-me uma mensagem aqui ou envia-me um email.",
    "If you're hiring or have a project in mind, send me a message here or email me directly.",
  ],
  ["contact.findMe", "Também estou em", "You can also find me on"],
  ["contact.email", "Email", "Email"],
  ["contact.phone", "Telefone", "Phone"],
  ["contact.website", "Website", "Website"],
  ["contact.location", "Localização", "Location"],
  ["contact.form.name", "Nome", "Name"],
  ["contact.form.email", "Email", "Email"],
  ["contact.form.company", "Empresa", "Company"],
  ["contact.form.optional", "opcional", "optional"],
  ["contact.form.message", "Mensagem", "Message"],
  ["contact.form.sending", "A enviar...", "Sending..."],
  ["contact.form.submit", "Enviar mensagem", "Send message"],
  ["contact.form.successTitle", "Mensagem enviada", "Message sent"],
  ["contact.form.successBody", "Obrigado pela mensagem. Respondo assim que puder.", "Thanks for the message. I'll get back to you as soon as I can."],
  ["contact.form.sendAnother", "Enviar outra mensagem", "Send another message"],
  ["footer.rights", "Todos os direitos reservados.", "All rights reserved."],
  ["footer.madeWith", "Feito com Next.js, Prisma e PostgreSQL", "Built with Next.js, Prisma and PostgreSQL"],
  ["sidebar.available", "Disponível", "Available"],
  ["nav.home", "Início", "Home"],
  ["nav.about", "Sobre", "About"],
  ["nav.skills", "Competências", "Skills"],
  ["nav.experience", "Experiência", "Experience"],
  ["nav.projects", "Projetos", "Projects"],
  ["nav.education", "Educação", "Education"],
  ["nav.contact", "Contacto", "Contact"],
] as const;

async function main() {
  await prisma.profile.upsert({
    where: { id: "main" },
    update: {
      name: "Jorge Ferreira",
      headlinePt: "Junior Developer",
      headlineEn: "Junior Developer",
      profileImagePath: "/Profile-Photo.png",
      cvFilePath: "/Jorge.Ferreira-CV.pdf",
      locationPt: "Lisboa, Portugal",
      locationEn: "Lisbon, Portugal",
      website: "https://www.jmdaf.dev",
      email: "jmferreira0307@gmail.com",
      phone: "+351 934 597 715",
      yearsOfProgramming: 2,
      projectsDeveloped: 5,
      englishLevel: "B2/C1",
    },
    create: {
      id: "main",
      name: "Jorge Ferreira",
      headlinePt: "Junior Developer",
      headlineEn: "Junior Developer",
      profileImagePath: "/Profile-Photo.png",
      cvFilePath: "/Jorge.Ferreira-CV.pdf",
      locationPt: "Lisboa, Portugal",
      locationEn: "Lisbon, Portugal",
      website: "https://www.jmdaf.dev",
      email: "jmferreira0307@gmail.com",
      phone: "+351 934 597 715",
      yearsOfProgramming: 2,
      projectsDeveloped: 5,
      englishLevel: "B2/C1",
    },
  });

  for (const [key, pt, en] of contentEntries) {
    await prisma.contentEntry.upsert({
      where: { key },
      update: { pt, en },
      create: { key, pt, en },
    });
  }

  const navigationItems = [
    { slug: "home", labelPt: "Início", labelEn: "Home", href: "#", sortOrder: 1 },
    { slug: "about", labelPt: "Sobre", labelEn: "About", href: "#sobre", sortOrder: 2 },
    { slug: "skills", labelPt: "Competências", labelEn: "Skills", href: "#competencias", sortOrder: 3 },
    { slug: "experience", labelPt: "Experiência", labelEn: "Experience", href: "#experiencia", sortOrder: 4 },
    { slug: "projects", labelPt: "Projetos", labelEn: "Projects", href: "#projetos", sortOrder: 5 },
    { slug: "education", labelPt: "Educação", labelEn: "Education", href: "#educacao", sortOrder: 6 },
    { slug: "contact", labelPt: "Contacto", labelEn: "Contact", href: "#contacto", sortOrder: 7 },
  ];

  for (const item of navigationItems) {
    await prisma.navigationItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }

  const socialLinks = [
    { platform: "github", label: "GitHub", href: "https://github.com/JMiguelF04", sortOrder: 1 },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/jorge-ferreira-b2a06930b", sortOrder: 2 },
    { platform: "email", label: "Email", href: "mailto:jmferreira0307@gmail.com", sortOrder: 3 },
  ];

  for (const link of socialLinks) {
    await prisma.socialLink.upsert({
      where: { platform: link.platform },
      update: link,
      create: link,
    });
  }

  const contactDetails = [
    { type: "email", valuePt: "jmferreira0307@gmail.com", valueEn: "jmferreira0307@gmail.com", href: "mailto:jmferreira0307@gmail.com", sortOrder: 1 },
    { type: "phone", valuePt: "+351 934 597 715", valueEn: "+351 934 597 715", href: "tel:+351934597715", sortOrder: 2 },
    { type: "website", valuePt: "www.jmdaf.dev", valueEn: "www.jmdaf.dev", href: "https://www.jmdaf.dev", sortOrder: 3 },
    { type: "location", valuePt: "Lisboa, Portugal", valueEn: "Lisbon, Portugal", href: null, sortOrder: 4 },
  ];

  for (const item of contactDetails) {
    await prisma.contactDetail.upsert({
      where: { type: item.type },
      update: item,
      create: item,
    });
  }

  const spokenLanguages = [
    { slug: "portuguese", namePt: "Português", nameEn: "Portuguese", levelPt: "Nativo", levelEn: "Native", sortOrder: 1 },
    { slug: "english", namePt: "Inglês", nameEn: "English", levelPt: "B2/C1", levelEn: "B2/C1", sortOrder: 2 },
  ];

  for (const item of spokenLanguages) {
    await prisma.spokenLanguage.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }

  const skillCategoryDefinitions = [
    {
      slug: "frontend",
      labelPt: "Frontend",
      labelEn: "Frontend",
      sortOrder: 1,
      skills: [
        { name: "Next.js", level: "Advanced", sortOrder: 1 },
        { name: "React", level: "Intermediate", sortOrder: 2 },
        { name: "TypeScript", level: "Intermediate", sortOrder: 3 },
        { name: "Tailwind CSS", level: "Intermediate", sortOrder: 4 },
      ],
    },
    {
      slug: "backend",
      labelPt: "Backend",
      labelEn: "Backend",
      sortOrder: 2,
      skills: [
        { name: "Java / Spring Boot", level: "Intermediate", sortOrder: 1 },
        { name: "APIs REST", level: "Intermediate", sortOrder: 2 },
        { name: "SQL", level: "Intermediate", sortOrder: 3 },
        { name: "Node.js", level: "Advanced", sortOrder: 4 },
        { name: "Git & GitHub", level: "Advanced", sortOrder: 5 },
      ],
    },
    {
      slug: "ai-ml",
      labelPt: "AI & Machine Learning",
      labelEn: "AI & Machine Learning",
      sortOrder: 3,
      skills: [
        { name: "AI Algorithms", level: "Intermediate", sortOrder: 1 },
        { name: "Python (AI/ML)", level: "Intermediate", sortOrder: 2 },
      ],
    },
    {
      slug: "mobile-design",
      labelPt: "Mobile & Design",
      labelEn: "Mobile & Design",
      sortOrder: 4,
      skills: [
        { name: "Android (Kotlin)", level: "Intermediate", sortOrder: 1 },
        { name: "Jetpack Compose", level: "Basic", sortOrder: 2 },
        { name: "UX/UI Design", level: "Advanced", sortOrder: 3 },
        { name: "Figma", level: "Advanced", sortOrder: 4 },
      ],
    },
  ];

  for (const category of skillCategoryDefinitions) {
    const savedCategory = await prisma.skillCategory.upsert({
      where: { slug: category.slug },
      update: {
        labelPt: category.labelPt,
        labelEn: category.labelEn,
        sortOrder: category.sortOrder,
      },
      create: {
        slug: category.slug,
        labelPt: category.labelPt,
        labelEn: category.labelEn,
        sortOrder: category.sortOrder,
      },
    });

    for (const skill of category.skills) {
      const skillId = `${category.slug}:${skill.name}`;
      await prisma.skill.upsert({
        where: { id: skillId },
        update: {
          skillCategoryId: savedCategory.id,
          name: skill.name,
          level: skill.level,
          sortOrder: skill.sortOrder,
        },
        create: {
          id: skillId,
          skillCategoryId: savedCategory.id,
          name: skill.name,
          level: skill.level,
          sortOrder: skill.sortOrder,
        },
      });
    }
  }

  const dailyTechnologies = [
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "Tailwind CSS",
    "Git",
    "Figma",
    "VS Code",
    "Vercel",
  ];

  for (const [index, name] of dailyTechnologies.entries()) {
    await prisma.dailyTechnology.upsert({
      where: { name },
      update: { sortOrder: index + 1 },
      create: { name, sortOrder: index + 1 },
    });
  }

  const experiences = [
    {
      slug: "gco-web-developer",
      rolePt: "Programador Web",
      roleEn: "Web Developer",
      company: "GCO - Ginásio Clube Odivelas",
      periodPt: "Jul 2025 - Nov 2025",
      periodEn: "Jul 2025 - Nov 2025",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "API Integration"],
      current: false,
      sortOrder: 1,
      bullets: [
        [
          "Fiz o website gcodivelas.pt em Next.js, em conjunto com outro developer.",
          "Built the gcodivelas.pt website in Next.js together with another developer.",
        ],
        [
          "Criei componentes frontend responsivos e reutilizáveis.",
          "Made responsive, reusable frontend components.",
        ],
        [
          "Construí páginas dinâmicas e usei SSR e SSG para as manter rápidas.",
          "Built dynamic pages and used SSR and SSG to keep them fast.",
        ],
        [
          "Tratei das rotas, da gestão de estado e das chamadas às APIs.",
          "Handled routing, state management and the API calls.",
        ],
        [
          "Ajudei a definir o design, a arquitetura e a estrutura do projeto.",
          "Helped decide the design, architecture and structure of the project.",
        ],
        [
          "Falei com o cliente para recolher requisitos, apresentei propostas e fui fazendo melhorias com base no feedback.",
          "Talked with the client to gather requirements, presented proposals and kept improving the site based on their feedback.",
        ],
      ],
    },
    {
      slug: "robert-mauser-intern",
      rolePt: "Estagiário",
      roleEn: "Intern",
      company: "Robert Mauser",
      periodPt: "Fev 2026 - Mar 2026",
      periodEn: "Feb 2026 - Mar 2026",
      technologies: ["Java", "Artificial Intelligence (AI)", "Machine Learning", "NLP"],
      current: false,
      sortOrder: 2,
      bullets: [
        [
          "Desenvolvi ferramentas de IA que automatizam funcionalidades importantes, com bibliotecas de modelos de linguagem.",
          "Built AI tools that automate key features, using language model libraries.",
        ],
        [
          "Aprendi bastante sobre machine learning e processamento de linguagem natural enquanto trabalhava nos projetos da equipa.",
          "Learned a lot about machine learning and NLP while working on the team's projects.",
        ],
      ],
    },
    {
      slug: "europalco-intern",
      rolePt: "Estagiário",
      roleEn: "Intern",
      company: "Europalco",
      periodPt: "Mar 2026 - Presente",
      periodEn: "Mar 2026 - Present",
      technologies: ["RFID", "Monday.com", "Artificial Intelligence (AI)", "Automation"],
      current: true,
      sortOrder: 3,
      bullets: [
        [
          "Trabalhei num projeto de RFID para melhorar a gestão de stock.",
          "Worked on an RFID project to improve how stock is managed.",
        ],
        [
          "Usei o Monday.com para organizar o projeto e manter a equipa a par de tudo.",
          "Used Monday.com to keep the project organized and everyone on the team up to date.",
        ],
        [
          "Usei IA para automatizar partes do desenvolvimento de websites, o que poupou tempo à equipa.",
          "Used AI to automate parts of our website development, which saved the team time.",
        ],
      ],
    },
    {
      slug: "wws-software-engineer",
      rolePt: "Software Engineer - UI/UX & Automações com IA",
      roleEn: "Software Engineer - UI/UX & AI Automations",
      company: "WWS data technologies",
      periodPt: "Ago 2026 - Presente",
      periodEn: "Aug 2026 - Present",
      technologies: ["Figma", "UI/UX Design", "LLMs", "AI Automation", "Oracle APEX"],
      current: true,
      sortOrder: 4,
      bullets: [
        [
          "Desenho interfaces em Figma e depois transformo esses designs em interfaces que funcionam.",
          "I design interfaces in Figma and then build them into working UIs.",
        ],
        [
          "Implemento algoritmos baseados em LLMs e vou aprendendo mais sobre a área pelo caminho.",
          "I implement LLM-based algorithms and keep learning more about the field as I go.",
        ],
        [
          "Antes disto trabalhei como Software Engineer com Oracle APEX (Ago 2026 - Set 2026).",
          "Before this I worked as a Software Engineer on Oracle APEX (Aug 2026 - Sep 2026).",
        ],
      ],
    },
  ];

  for (const item of experiences) {
    const savedExperience = await prisma.experience.upsert({
      where: { slug: item.slug },
      update: {
        rolePt: item.rolePt,
        roleEn: item.roleEn,
        company: item.company,
        periodPt: item.periodPt,
        periodEn: item.periodEn,
        technologies: item.technologies,
        current: item.current,
        sortOrder: item.sortOrder,
      },
      create: {
        slug: item.slug,
        rolePt: item.rolePt,
        roleEn: item.roleEn,
        company: item.company,
        periodPt: item.periodPt,
        periodEn: item.periodEn,
        technologies: item.technologies,
        current: item.current,
        sortOrder: item.sortOrder,
      },
    });

    for (const [index, bullet] of item.bullets.entries()) {
      const bulletId = `${item.slug}:bullet:${index + 1}`;
      await prisma.experienceBullet.upsert({
        where: { id: bulletId },
        update: {
          experienceId: savedExperience.id,
          textPt: bullet[0],
          textEn: bullet[1],
          sortOrder: index + 1,
        },
        create: {
          id: bulletId,
          experienceId: savedExperience.id,
          textPt: bullet[0],
          textEn: bullet[1],
          sortOrder: index + 1,
        },
      });
    }
  }

  const projects = [
    {
      slug: "gco",
      titlePt: "GCO - Ginásio Clube Odivelas",
      titleEn: "GCO - Ginásio Clube Odivelas",
      descriptionPt: "O website do Ginásio Clube Odivelas. Trabalhei para que fosse rápido e funcionasse bem no telemóvel.",
      descriptionEn: "The website for Ginásio Clube Odivelas. I worked on keeping it fast and making sure it works well on phones.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      github: null,
      demo: "https://gcodivelas.pt",
      academic: false,
      sortOrder: 1,
    },
    {
      slug: "portfolio",
      titlePt: "Portfólio pessoal",
      titleEn: "Personal Portfolio",
      descriptionPt: "Este site. Next.js e Tailwind CSS no frontend, com o conteúdo guardado em PostgreSQL através do Prisma.",
      descriptionEn: "This site. Next.js and Tailwind CSS on the front, with the content stored in PostgreSQL through Prisma.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
      github: "https://github.com/JMiguelF04/portfolio",
      demo: null,
      academic: false,
      sortOrder: 2,
    },
    {
      slug: "around-me",
      titlePt: "Around Me",
      titleEn: "Around Me",
      descriptionPt: "Uma app web para descobrir onde sair à noite. Tem um mapa interativo, check-ins, recomendações personalizadas e uma área para gerir os estabelecimentos.",
      descriptionEn: "A web app for finding places to go out at night. It has an interactive map, check-ins, personalized recommendations and an area for managing venues.",
      technologies: ["Next.js", "TypeScript", "SQL", "QGIS", "Figma"],
      github: "https://github.com/antmmatos/Around-Me",
      demo: null,
      academic: true,
      sortOrder: 3,
    },
    {
      slug: "glup",
      titlePt: "Glup - Registo de hidratação",
      titleEn: "Glup - Hydration tracker",
      descriptionPt: "Uma app Android para registar quanta água bebes por dia. Defines uma meta, vês o progresso em gráficos e ganhas recompensas diárias.",
      descriptionEn: "An Android app for tracking how much water you drink each day. You set a goal, see your progress in charts and earn daily rewards.",
      technologies: ["Kotlin", "Java", "Android Studio", "SQL", "REST API"],
      github: "https://github.com/JMiguelF04/ProjetoAPP_Grupo7_D02_Iade",
      demo: null,
      academic: true,
      sortOrder: 4,
    },
    {
      slug: "midas",
      titlePt: "M.I.D.A.S.",
      titleEn: "M.I.D.A.S.",
      descriptionPt: "O meu assistente de IA pessoal, que estou a construir para gerir boa parte da minha vida digital. Usa LLMs locais através do Ollama, corre agentes em segundo plano, consegue usar o computador e a web, e mostra as minhas métricas diárias num dashboard em tempo real.",
      descriptionEn: "My personal AI assistant, which I'm building to run a good part of my digital life. It uses local LLMs through Ollama, runs agents in the background, can use my computer and the web, and shows my daily stats on a live dashboard.",
      technologies: ["Next.js", "TypeScript", "Supabase", "Ollama", "LLMs", "Three.js"],
      github: null,
      demo: null,
      academic: false,
      sortOrder: 5,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  const educationEntries = [
    {
      slug: "iade-computer-engineering",
      degreePt: "Licenciatura em Engenharia Informática",
      degreeEn: "Bachelor's in Computer Engineering",
      institution: "IADE - Creative University",
      periodPt: "2023 - Presente",
      periodEn: "2023 - Present",
      descriptionPt: "Uma licenciatura em informática com muita prática em desenvolvimento de software.",
      descriptionEn: "A computer science degree with a lot of hands-on software development.",
      sortOrder: 1,
      highlights: [
        [
          "Desenvolvimento web com Next.js e TypeScript",
          "Web development with Next.js and TypeScript",
        ],
        [
          "Design UX/UI e construção de interfaces",
          "UX/UI design and building interfaces",
        ],
        [
          "Apps Android em Kotlin",
          "Android apps in Kotlin",
        ],
        [
          "Backend com Java e Spring Boot",
          "Backend with Java and Spring Boot",
        ],
        [
          "Programação em C e uma boa base de SQL",
          "C programming and a good base in SQL",
        ],
        [
          "Sistemas distribuídos e algoritmos de IA",
          "Distributed systems and AI algorithms",
        ],
      ],
    },
  ];

  for (const item of educationEntries) {
    const savedEntry = await prisma.educationEntry.upsert({
      where: { slug: item.slug },
      update: {
        degreePt: item.degreePt,
        degreeEn: item.degreeEn,
        institution: item.institution,
        periodPt: item.periodPt,
        periodEn: item.periodEn,
        descriptionPt: item.descriptionPt,
        descriptionEn: item.descriptionEn,
        sortOrder: item.sortOrder,
      },
      create: {
        slug: item.slug,
        degreePt: item.degreePt,
        degreeEn: item.degreeEn,
        institution: item.institution,
        periodPt: item.periodPt,
        periodEn: item.periodEn,
        descriptionPt: item.descriptionPt,
        descriptionEn: item.descriptionEn,
        sortOrder: item.sortOrder,
      },
    });

    for (const [index, highlight] of item.highlights.entries()) {
      const highlightId = `${item.slug}:highlight:${index + 1}`;
      await prisma.educationHighlight.upsert({
        where: { id: highlightId },
        update: {
          educationEntryId: savedEntry.id,
          textPt: highlight[0],
          textEn: highlight[1],
          sortOrder: index + 1,
        },
        create: {
          id: highlightId,
          educationEntryId: savedEntry.id,
          textPt: highlight[0],
          textEn: highlight[1],
          sortOrder: index + 1,
        },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
