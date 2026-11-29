import Image from "next/image";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { site } from "@/data/site";
import ParticleName from "./ParticleName";

export default function Hero() {
  const socials = [
    { label: "GitHub", href: site.socials.github, Icon: FaGithub },
    { label: "LinkedIn", href: site.socials.linkedin, Icon: FaLinkedin },
    { label: "X", href: site.socials.x, Icon: FaXTwitter },
  ];

  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 md:grid-cols-2 md:pt-36"
    >
      {/* The name is drawn with particles. The real heading stays for screen readers */}
      <div className="md:col-span-2">
        <h1 className="sr-only">{site.name}</h1>
        <ParticleName text="FAYROZ TASNIM ROWZA" />
      </div>

      <div>
        <span className="chip">Open to entry-level AI and MERN roles</span>
        <p className="mt-6 text-xl font-semibold" style={{ color: "var(--lav-600)" }}>
          {site.title}
        </p>
        <p className="text-lg opacity-80">{site.subtitle}</p>
        <p className="mt-5 max-w-xl opacity-90">
          I build full-stack web apps and AI-powered products, and I like making both easy to use and easy to
          understand.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View Resume
          </a>
          <a href={site.resume} download className="btn btn-ghost">
            Download Resume
          </a>
        </div>

        <div className="mt-8 flex gap-3">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="glass flex h-11 w-11 items-center justify-center rounded-full transition hover:-translate-y-1"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm">
        <div className="glass rounded-[2rem] p-3">
          <Image
            src="/images/profile.png"
            alt="Portrait of Fayroz Tasnim Rowza"
            width={600}
            height={600}
            priority
            className="rounded-[1.5rem] object-cover"
          />
        </div>
      </div>
    </section>
  );
}