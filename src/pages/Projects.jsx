import { ArrowRight, Layers3 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <>
      <PageHeader
        kicker="Loyihalar"
        title="Biznes g‘oyalar, startup loyihalar va kelajak rejalari."
        description="FNC GROUP ichida g‘oyalar faqat yozuv sifatida qolmaydi. Har bir yo‘nalish kelajakdagi mahsulot, kontent seriyasi yoki hamkorlik imkoniyatiga aylanishi mumkin."
      />

      <section className="section-shell">
        <div className="section-inner">
          <SectionHeading
            kicker="Loyihalar paneli"
            title="FNC GROUP loyihalari ekotizim kabi rivojlanadi."
            description="Quyidagi yo‘nalishlar asoschining hozirgi fikrlari, sinovlari va kelajakdagi katta rejalarini ko‘rsatadi."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 70} className="group glass-card flex min-h-[260px] flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-fnc-blue/50">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-lg bg-white text-black">
                    <Layers3 size={23} />
                  </span>
                  <span className="rounded-full border border-fnc-neon/40 bg-fnc-neon/10 px-3 py-1 text-xs font-semibold text-fnc-neon">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-white/[0.62]">{project.description}</p>
                <button type="button" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-fnc-neon">
                  Batafsil
                  <ArrowRight size={17} />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
