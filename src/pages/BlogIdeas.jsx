import { ArrowRight, BookOpenText } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { blogPosts } from "../data/content";

export default function BlogIdeas() {
  return (
    <>
      <PageHeader
        kicker="Blog / G‘oyalar"
        title="Biznes g‘oyalar, startup tahlillar va shaxsiy fikrlar."
        description="FNC GROUP blog bo‘limi fikrni amaliy qadamga yaqinlashtiradi: sodda til, aniq xulosa va kelajak uchun yo‘nalish."
      />

      <section className="section-shell">
        <div className="section-inner">
          <SectionHeading
            kicker="G‘oyalar jurnali"
            title="Har bir maqola yangi savol, yangi reja yoki yangi imkoniyat ochishi kerak."
            description="Kontent biznes, IT, startup, moliya va shaxsiy rivojlanish o‘rtasidagi bog‘liqlikni tushunarli qiladi."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {blogPosts.map((post, index) => (
              <Reveal key={post.title} delay={index * 80} className="group glass-card p-6 transition duration-300 hover:-translate-y-1 hover:border-fnc-gold/50">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1 text-xs font-semibold text-fnc-gold">
                    <BookOpenText size={15} />
                    {post.category}
                  </span>
                  <span className="text-xs text-white/[0.45]">{post.readTime}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{post.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/[0.62]">{post.description}</p>
                <button type="button" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-fnc-gold">
                  Batafsil o‘qish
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
