"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Coins,
  Globe,
  Landmark,
  Lock,
  Mail,
  Monitor,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

// ───────────────────────── constants ─────────────────────────

const CONTACT_EMAIL = "me@ismaelsilva.com";
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=Fructus`;
const FRUCTUS_REPO = "https://github.com/ismaelthesilva/fructus";
const WEALTHFOLIO_REPO = "https://github.com/wealthfolio/wealthfolio";

// Brand palette (from the Fructus app icon): deep green + gold + cream.
const GOLD = "text-[#e3c27a]";

const featureIcons: LucideIcon[] = [
  Coins,
  Landmark,
  Wallet,
  TrendingUp,
  Target,
  Scale,
  Sparkles,
  ShieldCheck,
];

// ───────────────────────── copy (EN / PT) ─────────────────────────

const en = {
  eyebrow: "Private finance · Done for you",
  heroTitleA: "All your money.",
  heroTitleB: "One private place.",
  heroSub:
    "Fructus brings your spending, income and investments, in every currency you use, into one beautiful app, on a platform that belongs to you. No ads. No data brokers. No lock-in.",
  ctaPrimary: "Talk to us",
  ctaSecondary: "See what's inside",
  soon: "Coming soon",
  mobileNote: "Mobile apps are on the way.",
  heroImageAlt:
    "Fructus, a beautiful, simple and private investment tracker, shown on iPhone and tablet",
  pillars: [
    { title: "Multi-currency", text: "Built for how you really live" },
    { title: "11 languages", text: "Including right-to-left Arabic" },
    { title: "Web, desktop, mobile", text: "One app, every screen" },
    { title: "Open source", text: "Read every line, AGPL-3.0" },
  ],
  whyTitle: "Most finance apps make you the product.",
  whySub:
    "Fructus is built the other way around: your financial picture lives where you decide, and the people who run it answer to you.",
  usualTitle: "The usual way",
  usual: [
    "They sit on your bank logins",
    "They profit from insight into your habits",
    "They disappear, or change the rules, when the company pivots",
  ],
  fructusTitle: "The Fructus way",
  fructusWay: [
    "Your data lives on infrastructure you control",
    "Optional encryption, app lock and separate profiles",
    "Open code anyone can inspect, and a partner who keeps it running",
  ],
  featuresEyebrow: "What's inside",
  featuresTitle: "Everything you need to see, and steer, your money.",
  featuresSub:
    "A complete picture of your finances, from the coffee you bought this morning to the portfolio you're building for decades.",
  features: [
    {
      title: "Multi-currency by design",
      desc: "Income, expenses and holdings in the currencies you actually live in, with exchange rates handled for you.",
    },
    {
      title: "Your whole net worth",
      desc: "Investments, cash, loans and mortgages, plus property, vehicles and other assets in a single view.",
    },
    {
      title: "Spending & budgets",
      desc: "Categorize transactions with your own rules, set budgets and see exactly where each month went.",
    },
    {
      title: "Real returns",
      desc: "Time- and money-weighted performance, benchmark comparison and your choice of cost-basis method.",
    },
    {
      title: "Goals & FIRE planning",
      desc: "Track goals, simulate save-ups and plan retirement or financial independence with clarity.",
    },
    {
      title: "Smart rebalancing",
      desc: "Set target allocations and get a clear plan to bring your portfolio back on course.",
    },
    {
      title: "Ask, don't dig",
      desc: "An AI assistant that answers questions about your finances and imports CSVs, with a local model or your own key.",
    },
    {
      title: "Private by design",
      desc: "Optional database encryption, app lock and separate profiles for households or businesses.",
    },
  ],
  platformsTitle: "Wherever you are.",
  platformsSub:
    "Start on the web today. Mobile is next, and it will be the same Fructus you already know.",
  platforms: [
    { name: "Web", status: "Available", ready: true },
    { name: "Desktop", status: "On request", ready: true },
    { name: "iOS", status: "Coming soon", ready: false },
    { name: "Android", status: "Coming soon", ready: false },
  ],
  serviceEyebrow: "A service, not a download",
  serviceTitle: "We set it up. We shape it around you. We keep it running.",
  serviceSub:
    "You don't install anything or learn any plumbing. You just open Fructus and see your money clearly.",
  steps: [
    {
      title: "Discovery",
      desc: "We learn how you handle money: accounts, currencies, goals.",
    },
    {
      title: "Setup",
      desc: "We deploy Fructus on your own server or device and import your history.",
    },
    {
      title: "Tailoring",
      desc: "Branding, categories, rules, addons and reports shaped around you.",
    },
    {
      title: "Care",
      desc: "Backups, updates and support, so you never think about the plumbing.",
    },
  ],
  openTitle: "Open source, openly.",
  openText:
    "Fructus is free software under the GNU AGPL-3.0. You can read every line of what runs your finances, and the complete source of this version is public.",
  openCta: "View the source",
  attribution:
    "Fructus is based on Wealthfolio, an open-source project by Teymz Inc., and is not affiliated with or endorsed by the Wealthfolio project. Wealthfolio is a trademark of Teymz Inc.",
  attributionLink: "Wealthfolio on GitHub",
  finalTitle: "Ready to see all of it, clearly?",
  finalSub:
    "Tell us how you handle money today. We'll show you what Fructus looks like for you.",
  finalCta: "Talk to us",
  finalAlt: "Or write to",
  madeBy: "Made by Ismael Silva · Base Logic Labs",
};

const pt: typeof en = {
  eyebrow: "Finanças privadas · Feito para você",
  heroTitleA: "Todo o seu dinheiro.",
  heroTitleB: "Um só lugar, só seu.",
  heroSub:
    "O Fructus reúne seus gastos, ganhos e investimentos, em todas as moedas que você usa, em um único app bonito, numa plataforma que pertence a você. Sem anúncios. Sem corretores de dados. Sem amarras.",
  ctaPrimary: "Fale com a gente",
  ctaSecondary: "Veja o que tem dentro",
  soon: "Em breve",
  mobileNote: "Os apps para celular estão a caminho.",
  heroImageAlt:
    "Fructus, um app de investimentos bonito, simples e privado, mostrado em iPhone e tablet",
  pillars: [
    { title: "Multimoeda", text: "Feito para como você realmente vive" },
    {
      title: "11 idiomas",
      text: "Inclusive árabe, da direita para a esquerda",
    },
    { title: "Web, desktop, celular", text: "Um app, todas as telas" },
    { title: "Código aberto", text: "Leia cada linha, AGPL-3.0" },
  ],
  whyTitle: "A maioria dos apps de finanças transforma você no produto.",
  whySub:
    "O Fructus foi feito do jeito oposto: o retrato das suas finanças fica onde você decide, e quem cuida dele responde a você.",
  usualTitle: "O jeito comum",
  usual: [
    "Ficam com o acesso às suas contas",
    "Lucram com o que sabem dos seus hábitos",
    "Somem, ou mudam as regras, quando a empresa muda de rumo",
  ],
  fructusTitle: "O jeito Fructus",
  fructusWay: [
    "Seus dados ficam numa infraestrutura que você controla",
    "Criptografia opcional, bloqueio do app e perfis separados",
    "Código aberto que qualquer um pode inspecionar, e alguém que mantém tudo funcionando",
  ],
  featuresEyebrow: "O que tem dentro",
  featuresTitle: "Tudo para enxergar, e conduzir, o seu dinheiro.",
  featuresSub:
    "Um retrato completo das suas finanças, do cafezinho de hoje de manhã à carteira que você constrói para décadas.",
  features: [
    {
      title: "Multimoeda desde o início",
      desc: "Receitas, despesas e investimentos nas moedas em que você realmente vive, com as cotações cuidadas por nós.",
    },
    {
      title: "Seu patrimônio inteiro",
      desc: "Investimentos, dinheiro em conta, empréstimos e financiamentos, além de imóveis, veículos e outros bens em uma só visão.",
    },
    {
      title: "Gastos e orçamentos",
      desc: "Categorize transações com as suas próprias regras, defina orçamentos e veja exatamente para onde foi cada mês.",
    },
    {
      title: "Retorno de verdade",
      desc: "Rentabilidade ponderada por tempo e por dinheiro, comparação com benchmarks e o método de custo que você preferir.",
    },
    {
      title: "Metas e independência financeira",
      desc: "Acompanhe metas, simule quanto poupar e planeje a aposentadoria ou a independência financeira com clareza.",
    },
    {
      title: "Rebalanceamento inteligente",
      desc: "Defina a alocação-alvo e receba um plano claro para colocar a carteira de volta no rumo.",
    },
    {
      title: "Pergunte, não procure",
      desc: "Um assistente de IA que responde perguntas sobre as suas finanças e importa CSVs, com um modelo local ou a sua própria chave.",
    },
    {
      title: "Privado por princípio",
      desc: "Criptografia opcional do banco de dados, bloqueio do app e perfis separados para famílias ou negócios.",
    },
  ],
  platformsTitle: "Onde você estiver.",
  platformsSub:
    "Comece pela web hoje. O celular vem a seguir, e será o mesmo Fructus que você já conhece.",
  platforms: [
    { name: "Web", status: "Disponível", ready: true },
    { name: "Desktop", status: "Sob consulta", ready: true },
    { name: "iOS", status: "Em breve", ready: false },
    { name: "Android", status: "Em breve", ready: false },
  ],
  serviceEyebrow: "Um serviço, não um download",
  serviceTitle:
    "A gente configura. A gente adapta a você. A gente mantém no ar.",
  serviceSub:
    "Você não instala nada nem aprende a parte técnica. Só abre o Fructus e vê o seu dinheiro com clareza.",
  steps: [
    {
      title: "Conversa inicial",
      desc: "Entendemos como você lida com dinheiro: contas, moedas, metas.",
    },
    {
      title: "Configuração",
      desc: "Instalamos o Fructus no seu servidor ou dispositivo e importamos o seu histórico.",
    },
    {
      title: "Personalização",
      desc: "Marca, categorias, regras, addons e relatórios moldados em torno de você.",
    },
    {
      title: "Cuidado contínuo",
      desc: "Backups, atualizações e suporte, para você nunca pensar na parte técnica.",
    },
  ],
  openTitle: "Código aberto, de verdade.",
  openText:
    "O Fructus é software livre sob a licença GNU AGPL-3.0. Você pode ler cada linha do que cuida das suas finanças, e o código-fonte completo desta versão é público.",
  openCta: "Ver o código-fonte",
  attribution:
    "O Fructus é baseado no Wealthfolio, um projeto de código aberto da Teymz Inc., e não é afiliado nem endossado pelo projeto Wealthfolio. Wealthfolio é uma marca registrada da Teymz Inc.",
  attributionLink: "Wealthfolio no GitHub",
  finalTitle: "Pronto para ver tudo com clareza?",
  finalSub:
    "Conte como você lida com dinheiro hoje. Mostramos como o Fructus fica para você.",
  finalCta: "Fale com a gente",
  finalAlt: "Ou escreva para",
  madeBy: "Feito por Ismael Silva · Base Logic Labs",
};

const copy = { en, pt };

// ───────────────────────── small pieces ─────────────────────────

function ComingSoonButton({
  platform,
  soon,
}: {
  platform: string;
  soon: string;
}) {
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      aria-label={`${platform}: ${soon}`}
      className="inline-flex cursor-not-allowed items-center gap-3 rounded-xl border border-[#c79f4e]/35 bg-white/[0.04] px-4 py-2.5 text-left"
    >
      <Smartphone className={`h-5 w-5 ${GOLD}`} aria-hidden="true" />
      <span className="leading-tight">
        <span
          className={`block text-[10px] font-medium uppercase tracking-[0.16em] ${GOLD}`}
        >
          {soon}
        </span>
        <span className="block text-sm font-semibold text-[#f6efdd]">
          {platform}
        </span>
      </span>
    </button>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-medium uppercase tracking-[0.2em] ${GOLD}`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="font-[family-name:var(--font-display)] text-4xl font-normal leading-[1.1] text-[#f6efdd] sm:text-5xl">
        {title}
      </h2>
      {sub && (
        <p className="mt-4 text-base leading-relaxed text-[#f6efdd]/70 sm:text-lg">
          {sub}
        </p>
      )}
    </div>
  );
}

// ───────────────────────── page ─────────────────────────

export default function FructusPage() {
  const { language } = useLanguage();
  const c = copy[language === "pt" ? "pt" : "en"];

  const platformIcons: LucideIcon[] = [Globe, Monitor, Smartphone, Smartphone];

  return (
    <main className="relative isolate overflow-hidden bg-[#0c1812] text-[#f6efdd]">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[780px] bg-[radial-gradient(60%_60%_at_80%_0%,rgba(199,159,78,0.16),transparent),radial-gradient(50%_50%_at_0%_30%,rgba(46,92,68,0.55),transparent)]"
      />

      {/* ───────── hero ───────── */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-10 lg:px-8 lg:pt-14">
        {/* the full social image, uncropped */}
        <div className="relative animate-in fade-in zoom-in-95 duration-1000 motion-reduce:animate-none">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(199,159,78,0.22),transparent)] blur-2xl"
          />
          <div className="relative overflow-hidden rounded-3xl border border-[#c79f4e]/25 shadow-2xl shadow-black/60 ring-1 ring-white/5">
            <Image
              src="/fructus/fructus-social.webp"
              alt={c.heroImageAlt}
              width={2688}
              height={1512}
              preload
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl text-center animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c79f4e]/30 bg-[#c79f4e]/10 px-3.5 py-1.5">
            <Lock className={`h-3.5 w-3.5 ${GOLD}`} aria-hidden="true" />
            <span
              className={`text-xs font-medium uppercase tracking-[0.16em] ${GOLD}`}
            >
              {c.eyebrow}
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-5xl font-normal leading-[1.05] sm:text-6xl lg:text-7xl">
            {c.heroTitleA}
            <br />
            <span className="bg-gradient-to-r from-[#e9cd8e] via-[#c79f4e] to-[#e3c27a] bg-clip-text italic text-transparent">
              {c.heroTitleB}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#f6efdd]/75">
            {c.heroSub}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={MAILTO}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#e3c27a] to-[#c79f4e] px-6 py-3 text-sm font-semibold text-[#14261c] shadow-lg shadow-[#c79f4e]/20 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3c27a]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {c.ctaPrimary}
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-[#f6efdd]/20 px-6 py-3 text-sm font-semibold text-[#f6efdd] transition hover:border-[#c79f4e]/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3c27a]"
            >
              {c.ctaSecondary}
            </a>
          </div>

          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ComingSoonButton platform="iOS" soon={c.soon} />
              <ComingSoonButton platform="Android" soon={c.soon} />
            </div>
            <p className="mt-3 text-xs text-[#f6efdd]/50">{c.mobileNote}</p>
          </div>
        </div>
      </section>

      {/* ───────── pillars ───────── */}
      <section className="border-y border-[#f6efdd]/10 bg-black/20">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 lg:grid-cols-4 lg:px-8">
          {c.pillars.map((p) => (
            <div key={p.title} className="text-center lg:text-left">
              <dt
                className={`font-[family-name:var(--font-display)] text-2xl ${GOLD}`}
              >
                {p.title}
              </dt>
              <dd className="mt-1 text-sm text-[#f6efdd]/60">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ───────── why ───────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading title={c.whyTitle} sub={c.whySub} />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#f6efdd]/10 bg-white/[0.02] p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#f6efdd]/50">
              {c.usualTitle}
            </h3>
            <ul className="mt-6 space-y-4">
              {c.usual.map((item) => (
                <li key={item} className="flex gap-3 text-[#f6efdd]/70">
                  <X
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#f6efdd]/35"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-2xl border border-[#c79f4e]/40 bg-gradient-to-b from-[#c79f4e]/10 to-transparent p-8 shadow-[0_0_60px_-20px_rgba(199,159,78,0.4)]">
            <h3
              className={`text-sm font-semibold uppercase tracking-[0.16em] ${GOLD}`}
            >
              {c.fructusTitle}
            </h3>
            <ul className="mt-6 space-y-4">
              {c.fructusWay.map((item) => (
                <li key={item} className="flex gap-3 text-[#f6efdd]">
                  <Check
                    className={`mt-0.5 h-5 w-5 shrink-0 ${GOLD}`}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── features ───────── */}
      <section
        id="features"
        className="scroll-mt-20 border-t border-[#f6efdd]/10 bg-gradient-to-b from-[#112219] to-[#0c1812] py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow={c.featuresEyebrow}
            title={c.featuresTitle}
            sub={c.featuresSub}
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.features.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <article
                  key={f.title}
                  className="group rounded-2xl border border-[#f6efdd]/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 hover:border-[#c79f4e]/45 hover:bg-white/[0.05]"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#c79f4e]/30 bg-[#c79f4e]/10">
                    <Icon className={`h-5 w-5 ${GOLD}`} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#f6efdd]">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#f6efdd]/65">
                    {f.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── platforms ───────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading title={c.platformsTitle} sub={c.platformsSub} />

        <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {c.platforms.map((p, i) => {
            const Icon = platformIcons[i];
            return (
              <li
                key={p.name}
                className={`flex flex-col items-center rounded-2xl border p-6 text-center ${
                  p.ready
                    ? "border-[#c79f4e]/35 bg-[#c79f4e]/[0.07]"
                    : "border-dashed border-[#f6efdd]/20 bg-white/[0.02]"
                }`}
              >
                <Icon
                  className={`h-7 w-7 ${p.ready ? GOLD : "text-[#f6efdd]/40"}`}
                  aria-hidden="true"
                />
                <span className="mt-3 text-base font-semibold">{p.name}</span>
                <span
                  className={`mt-1 text-xs uppercase tracking-[0.14em] ${
                    p.ready ? GOLD : "text-[#f6efdd]/50"
                  }`}
                >
                  {p.status}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ───────── service ───────── */}
      <section className="border-y border-[#f6efdd]/10 bg-black/20 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow={c.serviceEyebrow}
            title={c.serviceTitle}
            sub={c.serviceSub}
          />

          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li
                key={s.title}
                className="relative rounded-2xl border border-[#f6efdd]/10 bg-white/[0.03] p-7"
              >
                <span
                  className={`font-[family-name:var(--font-display)] text-5xl ${GOLD} opacity-80`}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#f6efdd]/65">
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── open source + attribution ───────── */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-8">
        <h2 className="font-[family-name:var(--font-display)] text-4xl font-normal sm:text-5xl">
          {c.openTitle}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#f6efdd]/70 sm:text-lg">
          {c.openText}
        </p>
        <a
          href={FRUCTUS_REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-xl border border-[#c79f4e]/45 px-5 py-2.5 text-sm font-semibold text-[#e3c27a] transition hover:bg-[#c79f4e]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3c27a]"
        >
          {c.openCta}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <p className="mx-auto mt-10 max-w-2xl text-xs leading-relaxed text-[#f6efdd]/45">
          {c.attribution}{" "}
          <a
            href={WEALTHFOLIO_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-[#f6efdd]/80"
          >
            {c.attributionLink}
          </a>
          .
        </p>
      </section>

      {/* ───────── final CTA ───────── */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#c79f4e]/35 bg-gradient-to-br from-[#1d3a2b] via-[#16291f] to-[#0f1d15] px-8 py-16 text-center shadow-[0_0_80px_-30px_rgba(199,159,78,0.5)] sm:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(199,159,78,0.28),transparent)]"
          />
          <h2 className="relative font-[family-name:var(--font-display)] text-4xl font-normal sm:text-5xl">
            {c.finalTitle}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base text-[#f6efdd]/70 sm:text-lg">
            {c.finalSub}
          </p>

          <div className="relative mt-9 flex flex-col items-center gap-4">
            <a
              href={MAILTO}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#e3c27a] to-[#c79f4e] px-7 py-3.5 text-sm font-semibold text-[#14261c] shadow-lg shadow-[#c79f4e]/20 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3c27a]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {c.finalCta}
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <p className="text-sm text-[#f6efdd]/55">
              {c.finalAlt}{" "}
              <a
                href={MAILTO}
                className="text-[#e3c27a] underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-[#f6efdd]/40">
          {c.madeBy} ·{" "}
          <Link href="/" className="underline underline-offset-4">
            ismaelsilva.com
          </Link>
        </p>
      </section>
    </main>
  );
}
