import Link from "next/link";

type JourneyStep = { name: string; subtitle: string; status: "Passed" | "Current level" | "Locked" | "Loading" };
type NextTask = { title: string; detail: string; href?: string };
export function DashboardAtAGlance({ steps, accuracy, mastery, nextGoal, games, study, example = false }: {
  steps: JourneyStep[]; accuracy: number | null; mastery: number | null; nextGoal: string; games: NextTask; study: NextTask; example?: boolean;
}) {
  const metric = (label: string, value: number | null, detail: string, kind: string) => (
    <div className={"pg-glance-metric pg-glance-metric--" + kind}>
      <div className="pg-glance-metric-label"><h4>{label}</h4><strong>{value === null ? "—" : value + "%"}</strong></div>
      <div className="pg-glance-bar" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value ?? undefined} aria-valuetext={value === null ? "No score available" : value + " out of 100"}><span style={{width: (value ?? 0) + "%"}} /></div>
      <p>{detail}</p>
    </div>
  );
  const task = (name: string, item: NextTask, kind: string) => <div className={"pg-glance-task pg-glance-task--" + kind}>
    <h4>{name}</h4><strong>{item.title}</strong><p>{item.detail}</p>
    {item.href && !example && <Link href={item.href}>CONTINUE {name.toUpperCase()} →</Link>}
  </div>;
  return <section className="pg-dashboard-glance" aria-labelledby="glance-title">
    <h3 id="glance-title">Your learning at a glance</h3>
    <ol className="pg-journey" aria-label="Your learning levels">{steps.map(step => <li key={step.name} data-learning-level={step.name.toLowerCase()} data-status={step.status}>
      <strong>{step.name}</strong><span>{step.subtitle}</span><span className="pg-journey-status">{step.status === "Passed" ? "✓ " : step.status === "Locked" ? "🔒 " : step.status === "Current level" ? "● " : ""}{step.status}</span>
    </li>)}</ol>
    <p className="pg-glance-goal"><strong>Next milestone:</strong> {nextGoal}</p>
    <div className="pg-glance-metrics" aria-label="Your proficiency indicators">
      {metric("Games accuracy", accuracy, "Correct answers in saved games.", "games")}
      {metric("Study mastery", mastery, "Progress across guided Study activities.", "study")}
    </div>
    <p className="pg-glance-note">These measure different skills. Neither is a formal language proficiency grade.</p>
    <h3 className="pg-glance-next-title">What to practise next</h3>
    <div className="pg-glance-tasks">{task("Games", games, "games")}{task("Study", study, "study")}</div>
  </section>;
}
