import {
  BriefcaseBusiness,
  Cpu,
  Megaphone,
  MonitorSmartphone,
  Rocket,
  Send,
  Sparkles,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { services } from "../data/content";

const icons = {
  BriefcaseBusiness,
  Send,
  MonitorSmartphone,
  Rocket,
  Megaphone,
  Cpu,
};

export default function Services() {
  return (
    <>
      <PageHeader
        kicker="Xizmatlar"
        title="Kelajakda FNC GROUP orqali taklif qilinadigan xizmatlar."
        description="Platforma o‘sgani sari FNC GROUP kontentdan tashqari konsultatsiya, web, marketing va IT yechimlar bo‘yicha ham qiymat yaratadi."
      />

      <section className="section-shell bg-white text-black">
        <div className="section-inner">
          <SectionHeading
            light
            kicker="Xizmat yo‘nalishlari"
            title="Xizmatlar biznesning eng muhim nuqtalariga qaratiladi."
            description="Maqsad ko‘p xizmat sanash emas, balki biznesni o‘ylash, ko‘rsatish, sotish va raqamlashtirishga yordam beradigan yo‘nalishlarni yaratish."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = icons[service.icon] || Sparkles;
              return (
                <Reveal key={service.title} delay={index * 70} className="rounded-lg border border-black/10 bg-black/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-emerald-50">
                  <span className="grid size-12 place-items-center rounded-lg bg-black text-white">
                    <Icon size={23} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-black/[0.62]">{service.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
