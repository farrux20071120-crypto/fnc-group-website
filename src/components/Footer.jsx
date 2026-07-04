import { ArrowUpRight, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { navItems } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.4fr_0.8fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-white text-sm font-black text-black">
              FNC
            </span>
            <span>
              <span className="block font-semibold">FNC GROUP</span>
              <span className="block text-sm text-white/50">Kelajak bizneslari shu yerdan boshlanadi</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/[0.58]">
            Biznes g‘oyalar, startup, IT, shaxsiy rivojlanish, moliya va kelajak loyihalari haqida shaxsiy brend
            platforma.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {navItems.map((item) => (
            <Link key={item.path} className="text-sm text-white/[0.62] transition hover:text-white" to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start gap-3 lg:items-end">
          <a className="btn-secondary min-h-11" href="https://t.me/fncgroup" target="_blank" rel="noreferrer">
            <Send size={17} />
            Telegram
          </a>
          <a
            className="inline-flex items-center gap-2 text-sm text-white/[0.58] transition hover:text-fnc-neon"
            href="mailto:hello@fncgroup.uz"
          >
            hello@fncgroup.uz
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/[0.45] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 FNC GROUP. Barcha huquqlar himoyalangan.</p>
        <p>Biznes, IT va kelajak asoschilari uchun yaratilgan.</p>
      </div>
    </footer>
  );
}
