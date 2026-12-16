"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";

import { asset, localeHome } from "@/lib/site";

// [message key, anchor id, shown in the desktop bar]
const SECTIONS = [
  ["technology", "tecnologia", true],
  ["plant", "usina", true],
  ["lab", "laboratorio", true],
  ["pilot", "planta-piloto", true],
  ["purification", "purificacao", false],
  ["advantages", "diferenciais", false],
  ["applications", "aplicacoes", true],
  ["sustainability", "sustentabilidade", true],
  ["journey", "trajetoria", true],
  ["partners", "parceiros", false],
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const other = locale === "pt" ? "en" : "pt";

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur transition-shadow ${
        scrolled ? "border-line shadow-sm" : "border-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <a href={localeHome(locale)} className="flex items-center gap-3" aria-label="UP Bioprodutos">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/images/logo-upb-simbolo.png")} alt="" className="h-9 w-auto md:h-11" />
          <span className="font-display text-sm font-extrabold tracking-[0.18em] text-teal-900 md:text-base">
            BIOPRODUTOS
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Principal">
          {SECTIONS.filter(([, , desktop]) => desktop).map(([key, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-teal-800"
            >
              {t(key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={localeHome(other)}
            hrefLang={other === "pt" ? "pt-BR" : "en"}
            className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold tracking-wide text-teal-900 transition-colors hover:border-teal-700"
            aria-label={t("switchLabel")}
          >
            {t("switchShort")}
          </a>
          <a
            href="#contato"
            className="hidden rounded-full bg-teal-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 sm:inline-flex"
          >
            {t("contact")}
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-teal-900 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t("menu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-white xl:hidden" aria-label="Principal">
          <ul className="container-page flex flex-col py-3">
            {[...SECTIONS, ["contact", "contato", false] as const].map(([key, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-teal-900"
                >
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
