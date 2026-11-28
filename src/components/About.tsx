import Section from "./Section";

// Text lives in arrays so apostrophes do not break the build
const story = [
  "Hi, I am Fayroz, but my team and friends call me Rowza. I build web apps and teach computers to think a little. They are slow students, but I am a patient teacher.",
  "My coding story started with C and Java at EWU, where one missing semicolon taught me humility on day one. Then came PHP, Python and the MERN stack, where I learned that making a button finally work feels better than finding a new favourite restaurant. Machine learning came next, and now I want to build AI products people can actually use.",
  "What I enjoy most is brainstorming. Give me a messy problem and a blank page and I am happy. I love the moment an idea becomes something you can click, and I like AI that can explain why it made a choice (hello, Explainable AI).",
  "Personality check: I am an ambivert, about 70% introvert and 30% extrovert. The 30% shows up when the idea is exciting or the food is good. The other 70% is a silent observer, quietly noticing things and speaking up when it counts.",
];

const hobbies = ["New food", "New places", "New movies", "New feelings"];

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="A little more than a CV">
      <div className="grid gap-6 md:grid-cols-5">
        <div className="glass space-y-4 rounded-3xl p-6 md:col-span-3">
          {story.map((text) => (
            <p key={text} className="leading-relaxed">
              {text}
            </p>
          ))}
        </div>

        <div className="space-y-6 md:col-span-2">
          {/* Personality meter */}
          <div className="glass rounded-3xl p-6">
            <h3 className="mb-3 font-semibold">Social battery</h3>
            <div className="flex h-4 overflow-hidden rounded-full bg-white/50">
              <div style={{ width: "70%", background: "linear-gradient(90deg, var(--lav-600), var(--lav-400))" }} />
              <div style={{ width: "30%", background: "linear-gradient(90deg, var(--pink), var(--sun))" }} />
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span>70% introvert</span>
              <span>30% extrovert</span>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="mb-3 font-semibold">Outside of code I explore</h3>
            <div className="flex flex-wrap gap-2">
              {hobbies.map((h) => (
                <span key={h} className="chip">
                  {h}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm opacity-80">If it is new, I am already curious.</p>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="mb-2 font-semibold">My rule</h3>
            <p>{"If I can't help, I won't harm either."}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}