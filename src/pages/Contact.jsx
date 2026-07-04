import React from "react";
import { ArrowUpRight, Mail, Send, Share2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { contactLinks } from "../data/content";

export default function Contact() {
  const [sent, setSent] = React.useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <>
      <PageHeader
        kicker="Aloqa"
        title="Hamkorlik, savol yoki yangi loyiha bo‘yicha bog‘laning."
        description="FNC GROUP ochiq fikrlar, yangi g‘oyalar, hamkorlik va kelajakdagi loyihalar uchun aloqa maydonini yaratadi."
      />

      <section className="section-shell">
        <div className="section-inner grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              kicker="Aloqa"
              title="Telegram, email va ijtimoiy tarmoqlar orqali bog‘lanish mumkin."
              description="Hamkorlik taklifi, loyiha g‘oyasi yoki oddiy savol bo‘lsa, qisqa xabar qoldiring."
            />
            <div className="mt-8 grid gap-3">
              {contactLinks.map((link) => (
                <Reveal key={link.label} className="glass-card flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="text-sm text-white/[0.45]">{link.label}</p>
                    <p className="font-semibold">{link.value}</p>
                  </div>
                  <a
                    className="grid size-11 place-items-center rounded-full bg-white text-black transition hover:bg-fnc-neon"
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={`${link.label} orqali bog‘lanish`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120} className="glass-card-strong p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-lg bg-white text-black">
                <Mail size={23} />
              </span>
              <div>
                <p className="premium-kicker">Hamkorlik formasi</p>
                <h2 className="text-2xl font-semibold">Xabar yuborish</h2>
              </div>
            </div>

            <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-white/70">Ism</span>
                <input
                  required
                  className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-fnc-neon"
                  placeholder="Ismingiz"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-white/70">Telefon yoki Telegram username</span>
                <input
                  required
                  className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-fnc-blue"
                  placeholder="+998 yoki @username"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-white/70">Xabar</span>
                <textarea
                  required
                  rows="6"
                  className="resize-none rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-fnc-gold"
                  placeholder="Loyiha, hamkorlik yoki savolingizni yozing"
                />
              </label>
              <button className="btn-primary w-full sm:w-auto" type="submit">
                <Send size={18} />
                Xabar yuborish
              </button>
              {sent ? (
                <p className="inline-flex items-center gap-2 rounded-lg border border-fnc-neon/35 bg-fnc-neon/10 px-4 py-3 text-sm text-fnc-neon">
                  <Share2 size={17} />
                  Xabar formasi tayyor. Real yuborish uchun backend yoki Telegram bot ulanishi mumkin.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
