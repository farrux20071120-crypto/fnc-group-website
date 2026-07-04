import { stats } from "../data/content";
import Reveal from "./Reveal";

export default function StatsStrip({ light = false }) {
  return (
    <section className={`${light ? "bg-white text-black" : "bg-fnc-ink/80 text-white"} px-4 py-8 sm:px-6 lg:px-8`}>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 80}
            className={`${light ? "border-black/10 bg-black/[0.035]" : "border-white/10 bg-white/[0.055]"} rounded-lg border px-4 py-5`}
          >
            <p className={`${light ? "text-black" : "text-white"} text-2xl font-semibold sm:text-3xl`}>
              {stat.value}
            </p>
            <p className={`${light ? "text-black/60" : "text-white/[0.58]"} mt-1 text-sm`}>{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
