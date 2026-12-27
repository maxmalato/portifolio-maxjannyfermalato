import resumeFile from "../assets/documents/curriculo-max-malato-pt-br.pdf";

export const pt = {
  nav: {
    openMenu: "Abrir menu de navegação",
    home: "Voltar ao início",
    sideMenu: "Menu lateral",
    items: {
      about: "Sobre mim",
      skills: "Habilidades",
      projects: "Projetos",
      contact: "Contato",
    },
    language: {
      label: "EN",
      href: "/en/",
      hrefLang: "en",
      ariaLabel: "Read this portfolio in English",
    },
  },
  theme: {
    toLight: "Ativar tema claro",
    toDark: "Ativar tema escuro",
  },
  header: {
    photoAlt: "Foto de Maxjannyfer Malato",
    greeting: "Olá! 👋 me chamo",
    role: "Desenvolvedor Full Stack",
  },
  links: {
    sectionLabel: "Currículo e redes sociais",
    resume: "Currículo",
    resumeFile,
  },
  about: {
    title: "Sobre mim",
    paragraphs: [
      "Olá, sou o Max, Desenvolvedor Full Stack com foco em .NET e React.",
      "Atuo no time de desenvolvimento da minha empresa atual, onde construo e mantenho APIs RESTful com C#, .NET, Entity Framework Core e SQL Server, aplicando princípios de Domain-Driven Design (DDD), além de interfaces dinâmicas e tipadas com React e TypeScript.",
      "Cheguei ao desenvolvimento depois de mais de 8 anos em Suporte e Análise de TI. Essa base me deu visão sistêmica do negócio, facilidade para diagnosticar problemas em produção e proximidade com quem usa o sistema no dia a dia — algo que levo para cada solução que construo.",
      "Também atuei como desenvolvedor frontend voluntário na Pipoca Ágil, na squad Popcorners, construindo a plataforma da ONG GABRIEL — uma iniciativa de prevenção ao suicídio que conecta pacientes e psicólogos — com Next.js, TailwindCSS e Prisma, sob Scrum e com code review no GitHub.",
      "Minha abordagem é marcada pela atenção aos detalhes, pelo trabalho em equipe e pela vontade constante de aprender. Fora do código, sou baixista e gosto de passar o tempo com minha família assistindo a um bom filme.",
    ],
  },
  hardSkills: {
    title: "Hard Skills",
    subtitle: "Habilidades tecnológicas",
  },
  softSkills: {
    title: "Soft Skills",
    subtitle: "Habilidades pessoais",
    items: [
      "Organização",
      "Atenção a detalhes",
      "Trabalho colaborativo",
      "Resolução de problemas",
      "Capacidade analítica",
      "Comunicação com clientes",
      "Agilidade",
      "Empatia",
    ],
  },
  projects: {
    title: "Meus projetos",
    imageAlt: (title) => `Tela do projeto ${title}`,
    demoLabel: (title) => `Acessar o projeto ${title}`,
    codeLabel: (title) => `Ver o código de ${title} no GitHub`,
    descriptions: {
      duoRicoPro: "Novo aplicativo de finanças pessoais para controle de gastos.",
      screenSound: "Gestão de catálogos musicais, avaliação de artistas e classificação de gêneros.",
      dgt: "Central de ferramenta para geração e consulta de dados.",
      ongGabriel: "Plataforma de atendimento psicológico para pacientes (Em desenvolvimento).",
      duoRico: "Aplicativo de finanças pessoais para controle de gastos.",
      assinaturaDigital: "Crie uma assinatura digital para o seu e-mail.",
      monti: "Uma loja virtual simples, mas com grandes recursos.",
      gallery: "Buscar imagens e salvar fotos favoritas de forma prática e personalizada.",
      atmos: "Pesquise sobre sua cidade para saber como está o seu clima em tempo real.",
    },
  },
  contact: {
    cta: "Fale comigo",
    title: "Contato",
    // O texto termina com o link do LinkedIn (linkedinLabel) e um ponto final.
    intro: "Tem uma vaga ou um projeto em mente? Envie uma mensagem por aqui ou fale comigo pelo",
    linkedinLabel: "LinkedIn",
    fields: {
      name: "Nome",
      email: "E-mail",
      company: "Empresa (opcional)",
      message: "Mensagem",
    },
    submit: "Enviar mensagem",
    sending: "Enviando...",
    success: "Mensagem enviada! Obrigado pelo contato. Vou responder pelo e-mail informado.",
    error: "Não foi possível enviar agora. Tente novamente em instantes ou fale comigo pelo LinkedIn.",
    privacy: "Seus dados são usados apenas para responder a este contato e não são compartilhados com terceiros.",
  },
  footer: {
    copyright: (year) =>
      `Copyright © ${year} Maxjannyfer Malato. Todos os direitos reservados.`,
  },
};
