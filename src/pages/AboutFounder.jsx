import { ArrowRight, Code2, Compass, Goal, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { founderQuote } from "../data/content";

const traits = [
  { icon: Goal, title: "Ambitsiya", text: "Katta kompaniya qurish maqsadi bor, lekin har bir bosqichni amaliy qadam bilan boshlaydi." },
  { icon: Code2, title: "IT fikrlash", text: "Texnologiyani faqat trend emas, real muammolarni hal qiladigan vosita sifatida ko‘radi." },
  { icon: Compass, title: "Uzoq qarash", text: "Bugungi kontent ertangi mahsulot, hamkorlik va biznes tizimiga aylanishi kerak deb hisoblaydi." },
  { icon: ShieldCheck, title: "Ishonch", text: "Brendni baland gaplar bilan emas, tartib, izchillik va foydali natijalar bilan o‘stirishga intiladi." },
];

export default function AboutFounder() {
  return (
    <>
      <PageHeader
        kicker="Asoschi haqida"
        title="Yosh, ambitsiyali va texnologiya orqali qiymat yaratishga intilayotgan asoschi."
        description="FNC GROUP asoschisi biznes, IT, startup va shaxsiy rivojlanish yo‘nalishlarini birlashtirib, kelajakda katta kompaniya qurishni maqsad qilgan."
      />

      <section className="section-shell">
        <div className="section-inner grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <SectionHeading
              kicker="Asoschi hikoyasi"
              title="FNC GROUP ortidagi qarash oddiy: o‘rganish, sinash va real qiymat yaratish."
              description="Bu loyiha yosh asoschining biznes fikrlashga bo‘lgan qiziqishi, IT imkoniyatlarini tushunishi va kelajakda katta tizim qurishga bo‘lgan ishonchidan boshlangan. Maqsad shunchaki kontent chiqarish emas, balki odamlarni amaliy fikrlashga, yangi g‘oyalar topishga va o‘z ustida ishlashga undaydigan platforma qurishdir."
            />
            <p className="mt-6 max-w-3xl text-base leading-8 text-white/[0.62]">
              Asoschi o‘zini tayyor “katta biznesmen” sifatida ko‘rsatmaydi. Aksincha, o‘sish jarayonini ochiq,
              izchil va halol olib borishni tanlaydi. FNC GROUP shu jarayonning brendi: g‘oyalar, sinovlar, xulosalar
              va kelajakdagi mahsulotlar bir joyga yig‘iladi.
            </p>
            <Link className="btn-primary mt-8" to="/projects">
              Loyihalarni ko‘rish
              <ArrowRight size={18} />
            </Link>
          </Reveal>

          <Reveal delay={120} className="glass-card-strong p-6">
            <div className="rounded-lg border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.12),rgba(38,255,140,0.08),rgba(54,163,255,0.1))] p-6">
              <p className="premium-kicker">Asoschi fikri</p>
              <blockquote className="mt-5 text-2xl font-semibold leading-snug">“{founderQuote}”</blockquote>
            </div>
            <div className="mt-6 grid gap-3">
              {["Biznes g‘oya", "IT loyiha", "Startup fikr", "Shaxsiy o‘sish"].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-lg border border-white/10 bg-black/20 px-4 py-3">
                  <span className="text-sm text-white/[0.68]">{item}</span>
                  <span className="h-2 w-16 rounded-full bg-fnc-neon/70" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell bg-white text-black">
        <div className="section-inner">
          <SectionHeading
            light
            align="center"
            kicker="Asoschi prinsiplari"
            title="Katta ko‘rinish, sokin intizom va real ijro."
            description="FNC GROUP asoschisining yo‘nalishi baland va’dalarga emas, kuchli pozitsiya, izchil kontent va o‘sish madaniyatiga tayanadi."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {traits.map((trait, index) => {
              const Icon = trait.icon;
              return (
                <Reveal key={trait.title} delay={index * 80} className="rounded-lg border border-black/10 bg-black/[0.035] p-6">
                  <span className="grid size-11 place-items-center rounded-lg bg-black text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{trait.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-black/[0.62]">{trait.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
