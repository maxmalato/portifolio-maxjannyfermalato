import { en } from "./en";
import { pt } from "./pt";

// Cada idioma tem a própria página HTML (index.html em pt-BR e en/index.html em en),
// então o idioma é fixo durante a visita e vem do atributo lang do documento.
export const locale = document.documentElement.lang.toLowerCase().startsWith("en") ? "en" : "pt";

export const t = locale === "en" ? en : pt;
