import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Send, X } from "lucide-react";
import { navItems } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-medium transition ${
      isActive ? "bg-white text-black" : "text-white/[0.72] hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav className="mx-auto max-w-7xl rounded-full border border-white/10 bg-black/[0.55] px-4 py-3 shadow-premium backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid size-10 place-items-center rounded-full bg-white text-sm font-black text-black">
              FNC
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-semibold">FNC GROUP</span>
              <span className="block text-xs text-white/50">Biznes • IT • Kelajak</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <a className="btn-primary min-h-10 px-4 py-2" href="https://t.me/fncgroup" target="_blank" rel="noreferrer">
              <Send size={17} />
              Telegram
            </a>
          </div>

          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white lg:hidden"
            aria-label={open ? "Menyuni yopish" : "Menyuni ochish"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {open ? (
          <div className="mt-3 grid gap-2 border-t border-white/10 pt-3 lg:hidden">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={linkClass} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            <a
              className="btn-primary mt-2"
              href="https://t.me/fncgroup"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <Send size={18} />
              Telegram kanalga qo‘shilish
            </a>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
