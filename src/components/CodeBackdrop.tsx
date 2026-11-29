// Faint code that types itself in the background, with twinkling stars.
// Colour classes: k = keyword, v = name, s = text, c = comment, p = plain
type Seg = [string, string];

const lines: Seg[][] = [
  [["const ", "k"], ["portfolio", "v"], [" = {", "p"]],
  [["  name: ", "p"], ['"Fayroz Tasnim Rowza"', "s"], [",", "p"]],
  [["  role: ", "p"], ['"Junior AI Engineer"', "s"], [",", "p"]],
  [["  stack: [", "p"], ['"Next.js"', "s"], [", ", "p"], ['"Python"', "s"], [", ", "p"], ['"MongoDB"', "s"], ["],", "p"]],
  [["};", "p"]],
  [[" ", "p"]],
  [["function ", "k"], ["explain", "v"], ["(model, input) {", "p"]],
  [["  const ", "k"], ["result = model.predict(input);", "p"]],
  [["  return ", "k"], ["{ result, why: model.reasons(input) };", "p"]],
  [["}", "p"]],
  [[" ", "p"]],
  [["// small acts, big change", "c"]],
  [["if ", "k"], ["(!canHelp) {", "p"]],
  [["  doNoHarm();", "v"]],
  [["}", "p"]],
  [[" ", "p"]],
  [["def ", "k"], ["watch_quietly", "v"], ["(room):", "p"]],
  [["    for ", "k"], ["detail ", "p"], ["in ", "k"], ["room:", "p"]],
  [["        notice(detail)", "v"]],
  [["    speak_only_when_it_matters()", "v"]],
  [[" ", "p"]],
  [["export default ", "k"], ["portfolio;", "v"]],
];

const stars = [
  { left: "8%", top: "14%", delay: "0s", color: "#f4a8cc" },
  { left: "22%", top: "30%", delay: "1.2s", color: "#ffd27a" },
  { left: "40%", top: "12%", delay: "2s", color: "#8fb8ff" },
  { left: "55%", top: "44%", delay: "0.6s", color: "#c8b1d6" },
  { left: "70%", top: "20%", delay: "1.8s", color: "#ffd27a" },
  { left: "84%", top: "36%", delay: "0.3s", color: "#f4a8cc" },
  { left: "92%", top: "12%", delay: "2.4s", color: "#8fb8ff" },
  { left: "15%", top: "62%", delay: "1.5s", color: "#ffd27a" },
  { left: "48%", top: "74%", delay: "0.9s", color: "#f4a8cc" },
  { left: "76%", top: "66%", delay: "2.1s", color: "#c8b1d6" },
  { left: "90%", top: "82%", delay: "0.4s", color: "#ffd27a" },
  { left: "30%", top: "88%", delay: "1.7s", color: "#8fb8ff" },
];

// Work out the length and start time of every line once, outside the component.
// Each line starts typing after the one before it is finished.
const timedLines = lines.reduce<{ line: Seg[]; len: number; delay: number }[]>((all, line) => {
  const len = Math.max(
    line.reduce((n, seg) => n + seg[0].length, 0),
    1,
  );
  const prev = all[all.length - 1];
  const delay = prev ? prev.delay + prev.len * 0.045 + 0.2 : 0.5;
  return [...all, { line, len, delay }];
}, []);

export default function CodeBackdrop() {
  return (
    <div className="code-backdrop" aria-hidden="true">
      <div className="code-block">
        {timedLines.map(({ line, len, delay }, i) => (
          <span
            key={i}
            className="code-line"
            style={{ "--len": len, animationDelay: `${delay}s` } as React.CSSProperties}
          >
            {line.map(([text, cls], j) => (
              <span key={j} className={`code-${cls}`}>
                {text}
              </span>
            ))}
          </span>
        ))}
      </div>

      {stars.map((s, i) => (
        <span
          key={i}
          className="twinkle"
          style={{ left: s.left, top: s.top, animationDelay: s.delay, color: s.color }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}