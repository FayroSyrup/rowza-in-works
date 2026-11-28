import { FaEnvelope, FaGithub, FaLinkedin, FaPhone, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { site } from "@/data/site";
import Section from "./Section";

export default function Contact() {
  // Phone and WhatsApp only show if you fill them in site.ts
  const items = [
    { label: site.email, href: `mailto:${site.email}`, Icon: FaEnvelope },
    site.phone && { label: site.phone, href: `tel:${site.phone}`, Icon: FaPhone },
    site.whatsapp && {
      label: "WhatsApp",
      href: `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`,
      Icon: FaWhatsapp,
    },
    { label: "X: @Rowza_z", href: site.socials.x, Icon: FaXTwitter },
    { label: "LinkedIn", href: site.socials.linkedin, Icon: FaLinkedin },
    { label: "GitHub", href: site.socials.github, Icon: FaGithub },
  ].filter(Boolean) as { label: string; href: string; Icon: React.ElementType }[];

  return (
    <Section id="contact" eyebrow="Contact" title="Let us talk">
      <div className="glass rounded-3xl p-6 sm:p-8">
        <p className="mb-6 max-w-xl">
          Have an idea, a role, or a messy problem? Send me a message. I read everything, and I reply faster than
          my 30% extrovert would suggest.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="btn btn-ghost justify-start"
            >
              <Icon size={18} /> {label}
            </a>
          ))}
        </div>
        <a
          href={`mailto:${site.email}?subject=Hello%20Rowza`}
          className="btn btn-primary mt-6"
        >
          Send me an email
        </a>
      </div>
    </Section>
  );
}