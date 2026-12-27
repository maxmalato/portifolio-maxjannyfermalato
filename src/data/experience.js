// Dados estruturados da linha do tempo. Cargos, tópicos e nomes de cursos ficam em
// src/i18n (experience.*), pela chave id. Datas no formato "AAAA-MM"; end: null = atual.
export const experience = [
  {
    id: "vip",
    company: "VIP Leilões",
    legalName: "Vip Gestão SA",
    start: "2019-02",
    end: null,
    roles: [
      {
        id: "vipDeveloper",
        start: "2025-08",
        end: null,
        techs: ["C#", ".NET", "Entity Framework Core", "SQL Server", "React", "TypeScript", "DDD"],
      },
      {
        id: "vipSupport",
        start: "2019-02",
        end: "2026-08",
        techs: ["Lecom", "Microsoft Teams"],
      },
    ],
  },
  {
    id: "pipoca",
    company: "Pipoca Ágil",
    start: "2025-04",
    end: "2026-02",
    roles: [
      {
        id: "pipocaFrontend",
        start: "2025-04",
        end: "2026-02",
        techs: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Scrum"],
      },
    ],
  },
  {
    id: "drSuporti",
    company: "Dr. SuporTI",
    start: "2017-10",
    end: "2019-02",
    roles: [
      {
        id: "drSuportiSupport",
        start: "2017-10",
        end: "2019-02",
        techs: ["Windows Server"],
      },
    ],
  },
];

export const education = [
  { id: "postgradFullStack", start: "2023", end: "2024" },
  { id: "cstNetworks", start: "2016", end: "2019" },
];
