import Button from "../components/common/Button.jsx";

const rules = [
  { title: "Find the pulse", description: "Click or tap the highlighted target, or press Enter or Space." },
  { title: "Collect points", description: "Each hit earns 20 points and moves the target to a new cell." },
  { title: "Watch the clock", description: "You have 15 seconds to hit as many targets as you can." },
  { title: "Aim for a high score", description: "Try to beat your personal best each round." },
];

export default function RulesPage() {
  return (
    <section className="mx-auto max-w-4xl py-10 sm:py-14 lg:py-18">
      <h1 tabIndex={-1} className="font-display text-4xl font-black tracking-tight sm:text-6xl">How to Play</h1>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {rules.map((rule, index) => (
          <li key={rule.title} className="flex gap-4 rounded-2xl border border-edge bg-panel/90 p-5">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg border border-pulse/25 bg-pulse/10 font-mono text-sm font-bold text-pulse">
              {index + 1}
            </span>
            <div>
              <h2 className="text-lg font-bold">{rule.title}</h2>
              <p className="mt-1 leading-relaxed text-muted">{rule.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button to="/game"><span aria-hidden="true" className="play-icon" /> Play Game</Button>
        <Button to="/" variant="secondary">Back to Home</Button>
      </div>
    </section>
  );
}
