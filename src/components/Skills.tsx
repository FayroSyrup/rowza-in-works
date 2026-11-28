import { FaBrain, FaCode, FaLaptopCode, FaLock, FaScrewdriverWrench, FaServer } from "react-icons/fa6";
import Section from "./Section";

const groups = [
  { title: "Languages", Icon: FaCode, items: ["Python", "Java", "JavaScript (ES6+)", "TypeScript", "C++", "C"] },
  {
    title: "Frontend",
    Icon: FaLaptopCode,
    items: ["React", "Next.js (App Router)", "Vite", "Tailwind CSS", "DaisyUI", "Hero UI", "HTML5", "CSS3"],
  },
  {
    title: "Backend and Database",
    Icon: FaServer,
    items: ["Node.js", "Express.js", "PHP", "REST APIs", "MongoDB", "SQL", "PL/SQL"],
  },
  {
    title: "AI and Machine Learning",
    Icon: FaBrain,
    items: ["Machine Learning", "Deep Learning", "Computer Vision", "Image Processing", "Explainable AI"],
  },
  { title: "Auth and Payments", Icon: FaLock, items: ["Better Auth", "JWT", "OAuth", "Stripe"] },
  {
    title: "Tools and Platforms",
    Icon: FaScrewdriverWrench,
    items: ["Git", "GitHub", "Vercel", "Netlify", "Render", "Railway", "Streamlit", "Arduino IDE"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ title, Icon, items }) => (
          <div key={title} className="glass rounded-3xl p-6">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-2xl text-white"
                style={{ background: "linear-gradient(135deg, var(--lav-600), var(--lav-400))" }}
              >
                <Icon size={18} />
              </span>
              <h3 className="font-semibold">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}