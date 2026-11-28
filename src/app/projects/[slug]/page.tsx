import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaArrowLeft,
  FaArrowUpRightFromSquare,
  FaGithub,
} from "react-icons/fa6";
import { projects } from "@/data/projects";

// Build one page for every project at build time
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6">
      <Link href="/#projects" className="btn btn-ghost mb-6">
        <FaArrowLeft /> Back to projects
      </Link>

      <h1 className="text-3xl font-bold sm:text-4xl">{project.name}</h1>
      <p className="mt-2 opacity-80">{project.tagline}</p>

      <div className="glass relative mt-6 aspect-video w-full overflow-hidden rounded-3xl">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 900px"
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-6xl font-bold"
            style={{
              background:
                "linear-gradient(135deg, var(--lav-200), var(--pink))",
            }}
          >
            {project.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Live Project <FaArrowUpRightFromSquare size={14} />
          </a>
        ) : (
          <span className="chip">Live link coming soon</span>
        )}
        <a
          href={project.clientRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          <FaGithub /> GitHub (Client)
        </a>
      </div>

      <section className="glass mt-8 rounded-3xl p-6">
        <h2 className="mb-2 text-xl font-semibold">About this project</h2>
        <p>{project.description}</p>
        <p
          className="mt-3 text-sm font-medium"
          style={{ color: "var(--lav-600)" }}
        >
          My part: {project.myPart}
        </p>
      </section>

      {project.stack.length > 0 && (
        <section className="glass mt-6 rounded-3xl p-6">
          <h2 className="mb-3 text-xl font-semibold">Main technology stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className="glass mt-6 rounded-3xl p-6">
        <h2 className="mb-3 text-xl font-semibold">Challenges I faced</h2>
        <ul className="list-disc space-y-2 pl-5">
          {project.challenges.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section className="glass mt-6 rounded-3xl p-6">
        <h2 className="mb-3 text-xl font-semibold">Future plans</h2>
        <ul className="list-disc space-y-2 pl-5">
          {project.future.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
