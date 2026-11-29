import Reveal from "./Reveal";

// Wrapper so every section has the same spacing, heading style and wall reveal
export default function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--lav-600)" }}>
          {eyebrow}
        </p>
        <h2 className="mb-10 mt-1 text-3xl font-bold sm:text-4xl">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}