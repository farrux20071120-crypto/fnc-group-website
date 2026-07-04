import { ArrowRight, BarChart3, Blocks, Lightbulb, Send, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import StatsStrip from "../components/StatsStrip";
import Reveal from "../components/Reveal";
import { founderQuote } from "../data/content";

const focusAreas = [
  {
    title: "Biznes g‘oyalar",
    icon: Lightbulb,
    text: "Bozor, muammo, yechim va daromad modelini sodda, tushunarli va amaliy tarzda ko‘rsatadigan fikrlar.",
  },
  {
    title: "IT va startup",
    icon: Blocks,
    text: "Web, Telegram, avtomatlashtirish, SaaS va digital mahsulotlar orqali yangi imkoniyatlarni ochish.",
  },
  {
    title: "Moliya va o‘sish",
    icon: BarChart3,
    text: "Shaxsiy tartib, pulga munosabat, maqsadlar va asoschi fikrlashini kuchaytiradigan kontent.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[82vh] overflow-hidden px-4 pt-32 sm:px-6 lg:px-8">
        <img
          src="/images/fnc-hero.png"
          alt="FNC GROUP premium business and technology visual"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050607_0%,rgba(5,6,7,0.88)_34%,rgba(5,6,7,0.45)_68%,rgba(5,6,7,0.8)_100%)]" />
        <div className="absolute inset-0 bg-metal-grid bg-[length:52px_52px] opacity-[0.08]" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-center pb-20 pt-12 sm:pb-24 lg:min-h-[72vh]">
          <Reveal className="max-w-4xl">
            <p className="premium-kicker">FNC GROUP</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
              FNC GROUP — Kelajak bizneslari shu yerdan boshlanadi
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/[0.72] sm:text-xl">
              Biznes g‘oyalar, IT loyihalar, startup fikrlar va shaxsiy rivojlanish uchun zamonaviy platforma.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="btn-primary" href="https://t.me/fncgroup" target="_blank" rel="noreferrer">
                <Send size={19} />
                Telegram kanalga qo‘shilish
              </a>
              <Link className="btn-secondary" to="/projects">
                Loyihalarni ko‘rish
                <ArrowRight size={19} />
              </Link>
              <Link className="btn-secondary" to="/about-founder">
                <UserRound size={19} />
                Men haqimda
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      <section className="section-shell">
        <div className="section-inner">
          <SectionHeading
            kicker="Platforma yo‘nalishi"
            title="FNC GROUP biznes fikrlash, texnologiya va real harakatni bitta brendga birlashtiradi."
            description="Bu yerda kontent faqat motivatsiya emas. Har bir fikr g‘oya, reja, amaliy qadam yoki kelajakdagi mahsulotga bog‘lanadi."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={index * 90} className="glass-card p-6 transition duration-300 hover:-translate-y-1 hover:border-fnc-neon/45">
                  <span className="grid size-12 place-items-center rounded-lg bg-white text-black">
                    <Icon size={23} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{area.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/[0.62]">{area.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell bg-white text-black">
        <div className="section-inner grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="mesh-panel min-h-[360px] rounded-lg border border-black/10 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.14)]">
            <div className="flex h-full flex-col justify-between">
              <div className="grid gap-3">
                <div className="h-2 w-28 rounded-full bg-black/70" />
                <div className="h-2 w-40 rounded-full bg-emerald-500/80" />
                <div className="h-2 w-24 rounded-full bg-sky-500/80" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase text-black/[0.55]">Asoschi fikri</p>
                <blockquote className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
                  “{founderQuote}”
                </blockquote>
              </div>
            </div>
          </Reveal>
          <SectionHeading
            light
            kicker="Asoschi vizioni"
            title="Jiddiy loyiha kichik, lekin aniq qadamlar bilan boshlanadi."
            description="FNC GROUP bugungi auditoriya uchun foydali fikrlar berish, ertangi kun uchun esa mahsulotlar, hamkorliklar va katta kompaniya poydevorini qurish maqsadida yaratilgan."
          />
        </div>
      </section>
    </>
  );
}
