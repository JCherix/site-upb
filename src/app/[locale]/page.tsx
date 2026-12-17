/* eslint-disable @next/next/no-img-element -- static export, images are pre-sized */
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  Beaker,
  CloudOff,
  Cog,
  Dna,
  Factory,
  FlaskConical,
  Flag,
  Flower2,
  Fuel,
  Globe2,
  Leaf,
  Mail,
  MapPin,
  Microscope,
  PawPrint,
  Pill,
  Recycle,
  Sparkles,
  Utensils,
  Wheat,
} from "lucide-react";

import { LoopSegmentVideo } from "@/components/LoopSegmentVideo";
import { SiteHeader } from "@/components/SiteHeader";
import { asset, CONTACTS, PARTNERS } from "@/lib/site";

type Item = { title: string; text: string };

const STEP_IMAGES = ["usina-tanques", "labup-biorreator", "tech-reator-piloto", "destilacao-coluna", "destilacao-valvulas"];
const ADVANTAGE_ICONS = [Dna, Beaker, Wheat, Recycle, Leaf, Flag];
const ADVANTAGE_IMAGES = ["dif-microrganismos", "dif-culturas", "dif-materia-prima", "dif-lixo-zero", "dif-alimentos", "dif-pioneirismo"];
const APPLICATION_ICONS = [Flower2, PawPrint, Utensils, Pill, Sparkles, Cog];
const APPLICATION_IMAGES = ["app-aromas", "app-animal", "app-alimentos", "app-farma", "app-cosmeticos", "app-quimica"];
const SUSTAINABILITY_ICONS = [Recycle, Fuel, CloudOff, Globe2];
const RESEARCH = [
  ["destilacao-recheio", "packing", "col-span-2 md:row-span-2"],
  ["lab-coluna-operacao", "column", "md:col-span-2"],
  ["lab-simulacao", "simulation", "md:col-span-2"],
] as const;
const PILOT = [
  ["piloto-tanques", "tanks", ""],
  ["piloto-reator-painel", "reactor", ""],
  ["piloto-interior", "interior", "sm:col-span-2 lg:col-span-1"],
] as const;
const LAB_PHOTOS = [
  ["labup-biorreator", "bioreactor", "object-center"],
  ["labup-centrifuga", "centrifuge", "object-center"],
  ["labup-capela", "hood", "object-[center_35%]"],
] as const;
const LAB_ICONS = [FlaskConical, Microscope, Factory];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase ${
        light ? "text-leaf-400" : "text-leaf-600"
      }`}
    >
      <span className={`h-px w-6 ${light ? "bg-leaf-400" : "bg-leaf-500"}`} />
      {children}
    </p>
  );
}

function img(name: string) {
  return asset(`/images/${name}.jpg`);
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const steps = t.raw("technology.steps") as Item[];
  const stepImages = t.raw("technology.images") as string[];
  const advantages = t.raw("advantages.items") as Item[];
  const applications = t.raw("applications.items") as Item[];
  const sustainability = t.raw("sustainability.items") as Item[];
  const journey = t.raw("journey.steps") as Item[];
  const labHighlights = t.raw("lab.highlights") as Item[];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-teal-900 focus:px-4 focus:py-2 focus:text-white"
      >
        {t("nav.skip")}
      </a>
      <SiteHeader />

      <main id="main" className="flex-1">
        {/* HERO — looping video of the pilot distillation column */}
        <section className="relative overflow-hidden bg-teal-950 text-white">
          <img
            src={img("destilacao-coluna")}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <video
            className="absolute inset-0 size-full object-cover motion-reduce:hidden"
            src={asset("/videos/destilacao.mp4")}
            poster={img("destilacao-coluna")}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-950 via-teal-950/80 to-teal-950/20" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-teal-950/70 to-transparent" />
          <div className="relative container-page flex min-h-[88vh] flex-col justify-center py-24 md:py-32">
            <div className="max-w-2xl">
              <Eyebrow light>{t("hero.eyebrow")}</Eyebrow>
              <h1 className="text-4xl leading-[1.05] font-extrabold text-balance md:text-7xl">
                {t("hero.title")}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-teal-100 md:text-xl">
                {t("hero.lead")}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 rounded-full bg-leaf-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-400"
                >
                  {t("hero.ctaPrimary")}
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href="#tecnologia"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
                >
                  {t("hero.ctaSecondary")}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="py-24 md:py-36">
          <div className="container-page">
            <p className="max-w-5xl font-display text-3xl leading-tight font-bold text-balance text-teal-950 md:text-5xl md:leading-[1.15]">
              {t("statement.text")}
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-ink-soft">
              {t("statement.sub")}
            </p>
          </div>
        </section>

        {/* TECHNOLOGY — image-led steps */}
        <section id="tecnologia" className="py-20 md:py-28">
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <Eyebrow>{t("technology.eyebrow")}</Eyebrow>
                <h2 className="text-3xl font-bold text-balance text-teal-950 md:text-4xl">
                  {t("technology.title")}
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-pretty text-ink-soft">{t("technology.lead")}</p>
            </div>

            <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {steps.map((step, i) => (
                <li key={step.title} className="group overflow-hidden rounded-2xl bg-white shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={img(STEP_IMAGES[i] ?? "piloto-reator")}
                      alt={stepImages[i] ?? step.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-sm font-bold text-teal-900 backdrop-blur">
                      {String.fromCharCode(65 + i)}
                    </span>
                  </div>
                  <div className="p-6 xl:p-5">
                    <h3 className="text-lg font-bold text-teal-950">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ORIGIN — full-width image + concept */}
        <section id="usina" className="relative">
          <div className="grid lg:grid-cols-2">
            <div className="flex min-w-0 items-center bg-white px-6 py-12 md:px-14 lg:py-24">
              <figure className="relative mx-auto w-full max-w-[640px] overflow-hidden rounded-3xl shadow-card-hover">
                <img
                  src={img("usina-galpao")}
                  alt={t("origin.caption")}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 text-xs text-white backdrop-blur">
                  <MapPin className="size-3.5" />
                  {t("origin.caption")}
                </figcaption>
              </figure>
            </div>
            <div className="flex items-center bg-teal-50 px-6 py-16 md:px-14 lg:py-24">
              <div className="max-w-xl">
                <Eyebrow>{t("origin.eyebrow")}</Eyebrow>
                <h2 className="text-3xl font-bold text-balance text-teal-950 md:text-4xl">
                  {t("origin.title")}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-pretty text-ink-soft">{t("origin.text")}</p>
                <div className="mt-10 grid gap-4">
                  <div className="rounded-2xl border border-line bg-white p-6">
                    <h3 className="font-bold text-ink-soft">{t("concept.traditionalTitle")}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t("concept.traditionalText")}</p>
                  </div>
                  <div className="rounded-2xl bg-teal-900 p-6 text-white shadow-card">
                    <h3 className="font-bold">{t("concept.upbTitle")}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-teal-100">{t("concept.upbText")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LAB — background video segment, highlights and photos */}
        <section id="laboratorio" className="relative overflow-hidden bg-teal-900 text-white">
          <div className="absolute inset-x-0 top-0 h-[640px]">
            <LoopSegmentVideo
              className="size-full object-cover opacity-45 motion-reduce:hidden"
              src={asset("/videos/laboratorio.mp4")}
              poster={img("labup-biorreator")}
              end={29}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900 via-teal-900/70 to-teal-900/30" />
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-teal-900 to-transparent" />
          </div>
          <div className="relative container-page py-20 md:py-28">
            <div className="max-w-2xl">
              <Eyebrow light>{t("lab.eyebrow")}</Eyebrow>
              <h2 className="text-3xl font-bold text-balance md:text-5xl">{t("lab.title")}</h2>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-teal-100">{t("lab.text")}</p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {labHighlights.map((item, i) => {
                const Icon = LAB_ICONS[i] ?? FlaskConical;
                return (
                  <li
                    key={item.title}
                    className="flex gap-4 rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/15 backdrop-blur-sm"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-leaf-500/20 text-leaf-400">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-teal-100">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-10 grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-3">
              {LAB_PHOTOS.map(([file, key, position], i) => (
                <figure
                  key={file}
                  className={`group relative overflow-hidden rounded-3xl ring-1 ring-white/10 ${
                    i === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <img
                    src={img(file)}
                    alt={t(`lab.photos.${key}`)}
                    loading="lazy"
                    className={`h-full w-full object-cover ${position} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-950/90 to-transparent px-5 pt-10 pb-4 text-sm font-medium">
                    {t(`lab.photos.${key}`)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* PILOT PLANT — photo grid */}
        <section id="planta-piloto" className="bg-teal-950 py-20 text-white md:py-28">
          <div className="container-page">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <Eyebrow light>{t("video.eyebrow")}</Eyebrow>
                <h2 className="text-3xl font-bold text-balance md:text-4xl">{t("video.title")}</h2>
              </div>
              <div>
                <p className="text-lg leading-relaxed text-pretty text-teal-100">{t("video.text")}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-leaf-400">
                  <MapPin className="size-4" />
                  {t("video.place")}
                </p>
              </div>
            </div>
            <div className="mt-12 grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[340px] lg:grid-cols-3">
              {PILOT.map(([file, key, span]) => (
                <figure
                  key={file}
                  className={`group relative overflow-hidden rounded-3xl ring-1 ring-white/10 ${span}`}
                >
                  <img
                    src={img(file)}
                    alt={t(`video.photos.${key}`)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-950/90 to-transparent px-5 pt-10 pb-4 text-sm font-medium">
                    {t(`video.photos.${key}`)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* RESEARCH — concentration and purification mosaic */}
        <section id="purificacao" className="bg-teal-50 py-20 md:py-28">
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <Eyebrow>{t("research.eyebrow")}</Eyebrow>
                <h2 className="text-3xl font-bold text-balance text-teal-950 md:text-4xl">
                  {t("research.title")}
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-pretty text-ink-soft">{t("research.text")}</p>
            </div>
            <div className="mt-12 grid auto-rows-[13rem] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[14rem]">
              {RESEARCH.map(([file, key, span]) => (
                <figure key={file} className={`group relative overflow-hidden rounded-2xl ${span}`}>
                  <img
                    src={img(file)}
                    alt={t(`research.items.${key}`)}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-950/85 to-transparent px-4 pt-10 pb-3 text-sm font-semibold text-white">
                    {t(`research.items.${key}`)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ADVANTAGES */}
        <section id="diferenciais" className="py-20 md:py-28">
          <div className="container-page">
            <div className="max-w-2xl">
              <Eyebrow>{t("advantages.eyebrow")}</Eyebrow>
              <h2 className="text-3xl font-bold text-balance text-teal-950 md:text-4xl">
                {t("advantages.title")}
              </h2>
            </div>
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {advantages.map((item, i) => {
                const Icon = ADVANTAGE_ICONS[i] ?? Leaf;
                return (
                  <li
                    key={item.title}
                    className="group overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-line transition-shadow hover:shadow-card-hover"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={img(ADVANTAGE_IMAGES[i] ?? "dif-alimentos")}
                        alt={item.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-xl bg-white text-leaf-600 shadow-card-hover">
                        <Icon className="size-5" />
                      </span>
                    </div>
                    <div className="p-7">
                      <h3 className="text-lg font-bold text-teal-950">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink-soft">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* APPLICATIONS */}
        <section id="aplicacoes" className="relative overflow-hidden bg-teal-900 py-20 text-white md:py-28">
          <div className="relative container-page">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
              <div>
                <Eyebrow light>{t("applications.eyebrow")}</Eyebrow>
                <h2 className="text-3xl font-bold text-balance md:text-4xl">{t("applications.title")}</h2>
              </div>
              <p className="text-lg leading-relaxed text-pretty text-teal-100">{t("applications.lead")}</p>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {applications.map((item, i) => {
                const Icon = APPLICATION_ICONS[i] ?? Beaker;
                return (
                  <li
                    key={item.title}
                    className="group overflow-hidden rounded-3xl bg-teal-950/50 ring-1 ring-white/10 transition-colors hover:ring-leaf-400/50"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={img(APPLICATION_IMAGES[i] ?? "app-quimica")}
                        alt={item.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-xl bg-white text-leaf-600 shadow-card-hover">
                        <Icon className="size-6" />
                      </span>
                    </div>
                    <div className="p-7">
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-teal-100/90">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* SUSTAINABILITY — full-bleed photo with cards */}
        <section id="sustentabilidade" className="relative overflow-hidden py-20 md:py-32">
          <img
            src={img("canavial")}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-950/80 via-teal-950/70 to-teal-950/90" />
          <div className="relative container-page">
            <div className="max-w-2xl text-white">
              <Eyebrow light>{t("sustainability.eyebrow")}</Eyebrow>
              <h2 className="text-3xl font-bold text-balance md:text-5xl">{t("sustainability.title")}</h2>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {sustainability.map((item, i) => {
                const Icon = SUSTAINABILITY_ICONS[i] ?? Leaf;
                return (
                  <li key={item.title} className="rounded-2xl bg-white/95 p-7 shadow-card-hover backdrop-blur">
                    <Icon className="size-7 text-leaf-500" />
                    <h3 className="mt-4 text-lg font-bold text-teal-950">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* JOURNEY */}
        <section id="trajetoria" className="bg-leaf-50 py-20 md:py-28">
          <div className="container-page">
            <div className="max-w-2xl">
              <Eyebrow>{t("journey.eyebrow")}</Eyebrow>
              <h2 className="text-3xl font-bold text-balance text-teal-950 md:text-4xl">
                {t("journey.title")}
              </h2>
            </div>
            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              <div
                className="absolute top-[11px] right-0 left-0 hidden h-0.5 bg-gradient-to-r from-leaf-500 via-leaf-400 to-leaf-200 md:block"
                aria-hidden
              />
              {journey.map((step, i) => (
                <li key={step.title} className="relative pl-10 md:pl-0">
                  <span
                    className={`absolute top-0 left-0 flex size-6 items-center justify-center rounded-full border-4 border-leaf-50 md:relative ${
                      i === journey.length - 1 ? "bg-leaf-200 ring-2 ring-leaf-500" : "bg-leaf-500"
                    }`}
                  />
                  <h3 className="text-lg font-bold text-teal-950 md:mt-6">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PARTNERS */}
        <section id="parceiros" className="border-y border-line bg-white py-16">
          <div className="container-page">
            <div className="text-center">
              <h2 className="text-xl font-bold text-teal-950">{t("partners.title")}</h2>
              <p className="mx-auto mt-2 max-w-xl text-ink-soft">{t("partners.lead")}</p>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {PARTNERS.map((p) => (
                <li
                  key={p.name}
                  className="flex flex-col items-center justify-center rounded-xl border border-line px-4 py-6 text-center"
                >
                  <span className="font-display text-lg font-extrabold tracking-wide text-teal-800">
                    {p.name}
                  </span>
                  <span className="mt-1 text-xs text-ink-soft">{p.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contato" className="py-20 md:py-28">
          <div className="container-page">
            <div className="relative overflow-hidden rounded-3xl bg-teal-900 text-white">
              <img
                src={img("molecula")}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-right opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-teal-950 via-teal-950/85 to-teal-900/50" />
              <div className="relative grid gap-12 p-8 md:p-14 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <Eyebrow light>{t("contact.eyebrow")}</Eyebrow>
                  <h2 className="text-3xl font-bold text-balance md:text-5xl">{t("contact.title")}</h2>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-teal-100">{t("contact.lead")}</p>
                  <a
                    href={`mailto:${CONTACTS.commercial.email}`}
                    className="mt-9 inline-flex items-center gap-2 rounded-full bg-leaf-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-400"
                  >
                    <Mail className="size-4" />
                    {t("contact.cta")}
                  </a>
                </div>
                <dl className="grid content-center gap-6">
                  {(
                    [
                      ["commercial", CONTACTS.commercial],
                      ["technical", CONTACTS.technical],
                    ] as const
                  ).map(([key, c]) => (
                    <div key={key} className="rounded-2xl bg-white/[0.08] p-5 backdrop-blur-sm">
                      <dt className="text-xs font-semibold tracking-[0.18em] text-leaf-400 uppercase">
                        {t(`contact.${key}`)}
                      </dt>
                      <dd className="mt-2">
                        <p className="font-semibold">{c.name}</p>
                        <a
                          href={`mailto:${c.email}`}
                          className="text-sm text-teal-100 underline-offset-4 hover:underline"
                        >
                          {/* break only after the @ on narrow screens */}
                          {c.email.split("@")[0]}@<wbr />
                          {c.email.split("@")[1]}
                        </a>
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-start gap-3 px-1">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-leaf-400" />
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.18em] text-leaf-400 uppercase">
                        {t("contact.location")}
                      </dt>
                      <dd className="mt-1 text-teal-100">{t("contact.locationValue")}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white">
        <div className="container-page flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
          <img src={asset("/images/logo-upb.png")} alt="UP Bioprodutos" className="h-16 w-auto" />
          <div className="text-center text-sm text-ink-soft md:text-right">
            <p className="font-medium text-teal-900">{t("footer.tagline")}</p>
            <address className="mt-1 not-italic">{t("footer.address")}</address>
            <p className="mt-1">© UP Bioprodutos Ltda · {t("footer.rights")}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
