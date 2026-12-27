// Temporário: o currículo público em inglês entra na tarefa feat/site-en (docs/plano-portfolio.md).
import resumeFile from "../assets/documents/curriculo-max-malato-pt-br.pdf";

export const en = {
  nav: {
    openMenu: "Open navigation menu",
    home: "Back to top",
    sideMenu: "Side menu",
    items: {
      about: "About me",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
    },
    language: {
      label: "PT",
      href: "/",
      hrefLang: "pt-BR",
      ariaLabel: "Ler este portfólio em português",
    },
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  header: {
    photoAlt: "Photo of Maxjannyfer Malato",
    greeting: "Hi! 👋 my name is",
    role: "Full-Stack Developer",
  },
  links: {
    sectionLabel: "Resume and social links",
    resume: "Resume (Portuguese)",
    resumeFile,
  },
  about: {
    title: "About me",
    paragraphs: [
      "Hi, I'm Max, a Full-Stack Developer focused on .NET and React.",
      "I'm part of the development team at my current company, where I build and maintain RESTful APIs with C#, .NET, Entity Framework Core and SQL Server, applying Domain-Driven Design (DDD) principles, as well as dynamic, strongly typed user interfaces with React and TypeScript.",
      "I came to software development after more than 8 years in IT Support and Analysis. That background gave me a systemic view of the business, ease in diagnosing production issues and closeness to the people who use the system every day — something I bring to every solution I build.",
      "I also worked as a volunteer front-end developer at Pipoca Ágil, in the Popcorners squad, building the platform for ONG Gabriel — a suicide-prevention initiative that connects patients and psychologists — with Next.js, Tailwind CSS and Prisma, using Scrum and code reviews on GitHub.",
      "My approach is marked by attention to detail, teamwork and a constant drive to learn. Outside of code, I'm a bass player and I enjoy spending time with my family watching a good movie.",
    ],
  },
  experience: {
    title: "Experience",
    educationTitle: "Education",
    present: "Present",
    // "2025-08" -> "Aug 2025"
    formatMonth: (value) => {
      const [year, month] = value.split("-");
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return month ? `${months[Number(month) - 1]} ${year}` : year;
    },
    companyNotes: {
      vip: "Auction company",
      pipoca: "Volunteer work",
    },
    roles: {
      vipDeveloper: {
        title: "Full-Stack Developer",
        bullets: [
          "Develop and maintain RESTful APIs for the company's core system with C#, .NET, Entity Framework Core and SQL Server, applying Domain-Driven Design (DDD) principles.",
          "Build dynamic, strongly typed user interfaces with React and TypeScript, integrated with the back-end APIs.",
          "Use business knowledge from 6+ years supporting the same system to diagnose and fix production issues.",
        ],
      },
      vipSupport: {
        title: "IT Analyst / Systems Support",
        bullets: [
          "Ensured stability and systems support for operations across multiple branches, keeping the business running.",
          "Managed and resolved technical tickets (Lecom, Teams), focusing on the integrity of customer, consignor and vehicle yard data.",
          "From Aug 2025 to Aug 2026, balanced support with development until moving full-time to the development team.",
        ],
      },
      pipocaFrontend: {
        title: "Front-End Developer",
        bullets: [
          "Built the platform for ONG Gabriel, a suicide-prevention initiative that connects patients and psychologists, with Next.js, TypeScript and Tailwind CSS.",
          "Integrated a PostgreSQL database through Prisma ORM.",
          "Worked fully under Scrum, with Git/GitHub, pull requests and code reviews.",
        ],
      },
      drSuportiSupport: {
        title: "Technical Support Analyst",
        bullets: [
          "Provided on-site and remote technical support to corporate clients, including Windows Server administration and configuration.",
        ],
      },
    },
    education: {
      postgradFullStack: {
        degree: "Postgraduate Specialization in Full-Stack Development",
        school: "Faculdade Descomplica (Brazil)",
      },
      cstNetworks: {
        degree: "Technologist Degree (CST) in Computer Networks",
        school: "Faculdade Pitágoras, São Luís (Brazil)",
      },
    },
  },
  hardSkills: {
    title: "Hard Skills",
    subtitle: "Technical skills",
  },
  softSkills: {
    title: "Soft Skills",
    subtitle: "Personal skills",
    items: [
      "Organization",
      "Attention to detail",
      "Collaboration",
      "Problem solving",
      "Analytical thinking",
      "Client communication",
      "Agility",
      "Empathy",
    ],
  },
  projects: {
    title: "My projects",
    imageAlt: (title) => `Screenshot of the ${title} project`,
    demoLabel: (title) => `Open the ${title} project`,
    codeLabel: (title) => `View the ${title} source code on GitHub`,
    descriptions: {
      duoRicoPro: "New personal finance app for expense tracking.",
      screenSound: "Music catalog management, artist ratings and genre classification.",
      dgt: "Tool hub for generating and looking up data.",
      ongGabriel: "Psychological care platform for patients (in development).",
      duoRico: "Personal finance app for expense tracking.",
      assinaturaDigital: "Create a digital signature for your email.",
      monti: "A simple online store with powerful features.",
      gallery: "Search for images and save your favorite photos in a practical, personalized way.",
      atmos: "Search for your city and check the weather in real time.",
    },
  },
  footer: {
    copyright: (year) => `Copyright © ${year} Maxjannyfer Malato. All rights reserved.`,
  },
};
