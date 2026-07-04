import Reveal from "./Reveal";

export default function PageHeader({ kicker, title, description }) {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-metal-grid bg-[length:46px_46px] opacity-[0.08]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-[linear-gradient(135deg,rgba(38,255,140,0.12),transparent_38%),linear-gradient(225deg,rgba(54,163,255,0.13),transparent_45%)]" />
      <Reveal className="mx-auto max-w-7xl">
        <p className="premium-kicker">{kicker}</p>
        <h1 className="mt-4 max-w-5xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-white/[0.68] sm:text-lg">{description}</p>
      </Reveal>
    </section>
  );
}
