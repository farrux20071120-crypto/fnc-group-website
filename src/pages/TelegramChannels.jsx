import { ArrowUpRight, MessagesSquare, Send, UserRound } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { channels } from "../data/content";

const icons = {
  Send,
  MessagesSquare,
  UserRound,
};

export default function TelegramChannels() {
  return (
    <>
      <PageHeader
        kicker="Telegram sahifalar"
        title="FNC GROUP kontenti va hamjamiyat kanallari."
        description="Telegram FNC GROUP uchun tezkor fikr, amaliy kuzatuv va auditoriya bilan yaqin muloqot maydoni."
      />

      <section className="section-shell">
        <div className="section-inner">
          <SectionHeading
            kicker="Telegram ekotizimi"
            title="Kanal, hamjamiyat va asoschi sahifasi bitta kuchli platformaga xizmat qiladi."
            description="Har bir sahifa o‘z vazifasiga ega: asosiy kontent, fikr almashish va asoschining shaxsiy jarayoni."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {channels.map((channel, index) => {
              const Icon = icons[channel.icon] || Send;
              return (
                <Reveal key={channel.title} delay={index * 100} className="glass-card p-6 transition duration-300 hover:-translate-y-1 hover:border-fnc-neon/50">
                  <span className="grid size-14 place-items-center rounded-lg bg-white text-black">
                    <Icon size={25} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold">{channel.title}</h3>
                  <p className="mt-4 min-h-24 text-sm leading-7 text-white/[0.62]">{channel.description}</p>
                  <a className="btn-primary mt-6" href={channel.href} target="_blank" rel="noreferrer">
                    Qo‘shilish
                    <ArrowUpRight size={17} />
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
