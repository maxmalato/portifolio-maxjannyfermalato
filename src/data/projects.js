import signatureImage from "../assets/images/signature.png";
import galleryImage from "../assets/images/gallery.png";
import montiImage from "../assets/images/monti.png";
import duoRicoImage from "../assets/images/duo-rico.png";
import ongGabrielImage from "../assets/images/ong-gabriel.png";
import dgtImage from "../assets/images/dgt.png";
import screenSoundImage from "../assets/images/screensound.png";
import duoRicoProImage from "../assets/images/duorico-pro.png";
import atmosImage from "../assets/images/atmos.png";

const techs = {
  blazor: { name: "Blazor", icon: "devicon-blazor-original colored" },
  bootstrap: { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
  csharp: { name: "C#", icon: "devicon-csharp-plain colored" },
  docker: { name: "Docker", icon: "devicon-docker-plain colored" },
  dotnet: { name: ".NET", icon: "devicon-dotnetcore-plain colored" },
  javascript: { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  nextjs: { name: "Next.js", icon: "devicon-nextjs-plain colored" },
  postgresql: { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  prisma: { name: "Prisma", icon: "devicon-prisma-original colored" },
  react: { name: "React", icon: "devicon-react-original colored" },
  sqlserver: { name: "SQL Server", icon: "devicon-microsoftsqlserver-plain colored" },
  tailwind: { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
  typescript: { name: "TypeScript", icon: "devicon-typescript-plain colored" },
};

// As descrições ficam em src/i18n (projects.descriptions), pela chave id.
export const projects = [
  {
    id: "duoRicoPro",
    title: "Duo Rico Pro",
    image: duoRicoProImage,
    demoLink: "https://github.com/maxmalato/DuoRico.Pro",
    codeLink: "https://github.com/maxmalato/DuoRico.Pro",
    techs: [techs.csharp, techs.dotnet, techs.blazor, techs.postgresql, techs.docker],
  },
  {
    id: "screenSound",
    title: "ScreenSound",
    image: screenSoundImage,
    demoLink: "https://github.com/maxmalato/ScreenSound",
    codeLink: "https://github.com/maxmalato/ScreenSound",
    techs: [techs.csharp, techs.dotnet, techs.sqlserver, techs.blazor],
  },
  {
    id: "dgt",
    title: "DGT",
    image: dgtImage,
    demoLink: "https://dgt-data.netlify.app/",
    codeLink: "https://github.com/maxmalato/dev-tools",
    techs: [techs.react, techs.typescript, techs.tailwind],
  },
  {
    id: "ongGabriel",
    title: "ONG Gabriel",
    image: ongGabrielImage,
    demoLink: "https://onggabriel.com/",
    codeLink: "https://github.com/usrmaia/ong-gabriel",
    techs: [techs.typescript, techs.nextjs, techs.tailwind, techs.prisma],
  },
  {
    id: "duoRico",
    title: "Duo Rico",
    image: duoRicoImage,
    demoLink: "https://github.com/maxmalato/DuoRico",
    codeLink: "https://github.com/maxmalato/DuoRico",
    techs: [techs.csharp, techs.dotnet, techs.bootstrap, techs.postgresql],
  },
  {
    id: "assinaturaDigital",
    title: "Assinatura Digital",
    image: signatureImage,
    demoLink: "https://assinatura-digital.netlify.app/",
    codeLink: "https://github.com/maxmalato/assinatura-digital",
    techs: [techs.javascript, techs.react, techs.tailwind],
  },
  {
    id: "monti",
    title: "Monti.",
    image: montiImage,
    demoLink: "https://monti-ecommerce.vercel.app/",
    codeLink: "https://github.com/maxmalato/monti",
    techs: [techs.typescript, techs.nextjs, techs.tailwind],
  },
  {
    id: "gallery",
    title: "Gallery",
    image: galleryImage,
    demoLink: "https://gallery-maxmalato.netlify.app/",
    codeLink: "https://github.com/maxmalato/desafio-galeria-de-imagem-frontendfusion",
    techs: [techs.javascript, techs.react, techs.tailwind],
  },
  {
    id: "atmos",
    title: "Atmos",
    image: atmosImage,
    demoLink: "https://v0-previsao-do-tempo-app.vercel.app/",
    codeLink: "https://github.com/maxmalato/atmos",
    techs: [techs.typescript, techs.nextjs, techs.tailwind],
  },
];
