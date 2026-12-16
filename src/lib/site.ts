// Public URL of the site and helpers for static assets.
// `NEXT_PUBLIC_BASE_PATH` is empty on the custom domain; set it only to preview
// under a GitHub Pages project subpath (see next.config.ts).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://upbioprodutos.com.br";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

export function localeHome(locale: string): string {
  return locale === "pt" ? asset("/") : asset(`/${locale}/`);
}

export const CONTACTS = {
  commercial: {
    name: "Patrick Cherix",
    email: "patrick.cherix@upbioprodutos.com.br",
  },
  technical: {
    name: "Juliano Cherix",
    email: "juliano.cherix@upbioprodutos.com.br",
  },
} as const;

export const PARTNERS = [
  { name: "FAPESP", detail: "Programa PIPE" },
  { name: "UNICAMP", detail: "Faculdade de Engenharia Química" },
  { name: "USP", detail: "Escola de Engenharia de São Carlos" },
  { name: "UFSCar", detail: "Campus Araras" },
] as const;
