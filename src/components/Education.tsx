import { FaGraduationCap } from "react-icons/fa6";
import Section from "./Section";

const achievements = [
  "NASA Space Apps Challenge 2026: Galactic Problem Solver certificate (Nov 14-15, 2026)",
  "AMD Developer Hackathon ACT III: certificate of completion (Oct 12-18, 2026)",
  "Intermediate Python for Developers, DataCamp (Sep 2026)",
  "ITEE Level 2 Fundamental Engineer (FE), half passer, BJET Program",
  "Finalist, Line Follower Robot, ESONANCE 2023",
  "1st TechnoXian Bangladesh National Round 2024: Fastest Line Follower challenge",
];

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I study">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <span
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white"
            style={{ background: "linear-gradient(135deg, var(--lav-600), var(--lav-400))" }}
          >
            <FaGraduationCap size={22} />
          </span>
          <h3 className="text-xl font-semibold">BSc in Computer Science and Engineering</h3>
          <p className="mt-1">East West University (EWU), Dhaka, Bangladesh</p>
          <p className="mt-1 text-sm opacity-80">March 2022 to December 2026 (expected)</p>
          <p className="mt-3 font-medium">CGPA: 3.48</p>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="mb-4 text-xl font-semibold">Certificates and achievements</h3>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}