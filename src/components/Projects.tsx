import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I have built">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.slug}
            className="glass flex flex-col overflow-hidden rounded-3xl"
          >
            <div className="relative aspect-video w-full">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              ) : (
                // No screenshot yet, so show a soft gradient with the first letter
                <div
                  className="flex h-full w-full items-center justify-center text-5xl font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--lav-200), var(--pink))",
                  }}
                >
                  {p.name.charAt(0)}
                </div>
              )}
              <span className="chip absolute left-3 top-3">
                {p.type} project
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 flex-1 text-sm opacity-80">{p.tagline}</p>
              <Link
                href={`/projects/${p.slug}`}
                className="btn btn-primary mt-4 self-start"
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
