import { ArrowRight, Send } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="section-shell bg-white text-black">
      <div className="section-inner">
        <Reveal>
          <div className="grid items-center gap-8 rounded-lg border border-black/10 bg-[linear-gradient(135deg,#ffffff,#eefcf5_48%,#f8f0dd)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.12)] md:grid-cols-[1.3fr_0.7fr] md:p-10">
            <div>
              <p className="text-sm font-semibold uppercase text-emerald-700">FNC GROUP hamjamiyati</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Yangi g‘oyalar, IT va biznes fikrlashni bir joyda kuzating.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-black/[0.65]">
                Telegram kanalga qo‘shiling va FNC GROUP’ning kelajak loyihalari, blog fikrlari hamda amaliy
                biznes kuzatuvlarini birinchilardan bo‘lib o‘qing.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <a className="btn-dark" href="https://t.me/fncgroup" target="_blank" rel="noreferrer">
                <Send size={18} />
                Telegramga qo‘shilish
              </a>
              <Link className="btn-secondary border-black/15 bg-black/[0.04] text-black hover:bg-black/[0.08]" to="/contact">
                Hamkorlik
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
