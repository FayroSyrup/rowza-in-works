import Section from "./Section";

const items = [
  {
    role: "Academic and team projects",
    place: "East West University and hackathons",
    text: "Built and deployed full-stack apps, and worked in teams on the AMD Developer Hackathon ACT III and the NASA Space Apps Challenge 2026.",
  },
  {
    role: "Volunteer",
    place: "EWU Robotics Club",
    text: "Volunteered with the club team.", // add more detail about what you did
  },
];

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I have practised">
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.role} className="glass rounded-3xl p-6">
            <h3 className="text-xl font-semibold">{item.role}</h3>
            <p className="text-sm font-medium" style={{ color: "var(--lav-600)" }}>
              {item.place}
            </p>
            <p className="mt-3">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}