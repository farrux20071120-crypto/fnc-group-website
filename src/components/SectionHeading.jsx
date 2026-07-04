import Reveal from "./Reveal";

export default function SectionHeading({ kicker, title, description, align = "left", light = false }) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <Reveal className={`max-w-3xl ${alignment}`}>
      {kicker ? <p className="premium-kicker">{kicker}</p> : null}
      <h2 className={`mt-3 text-3xl font-semibold sm:text-4xl lg:text-5xl ${light ? "text-black" : "text-white"}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-8 sm:text-lg ${light ? "text-black/[0.65]" : "text-white/[0.68]"}`}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
