import type { CSSProperties } from "react";

type JourneyStep = { name: string; subtitle: string; status: "Passed" | "Current level" | "Locked" | "Loading" };
type NextTask = { title: string; detail: string; href?: string };
type PassProgress = {level:string;games:number;study:number;studyTotal:number};

export function DashboardAtAGlance({ steps, accuracy, mastery, nextGoal, games, study, passes, example = false }: {
  steps: JourneyStep[]; accuracy: number | null; mastery: number | null; nextGoal: string; games: NextTask; study: NextTask; passes?: PassProgress; example?: boolean;
}) {
  const metric = (label: string, value: number | null, detail: string, kind: string) => (
    <div className={"pg-glance-metric pg-glance-metric--" + kind}>
      <div className="pg-score-ring" style={{"--score": Math.max(0,Math.min(100,value??0))+"%"} as CSSProperties} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value??undefined} aria-valuetext={value===null?"No recorded score":value+" out of 100"}>
        <strong>{value===null?"—":value+"%"}</strong>
      </div>
      <div className="pg-score-description"><h4>{label}</h4><p>{value===null?"No score yet":detail}</p></div>
    </div>
  );
  const task = (name:string, item:NextTask, kind:string) => <div className={"pg-glance-task pg-glance-task--"+kind}>
    <div className="pg-next-copy"><h4>{name}</h4><strong>{item.title}</strong><p>{item.detail}</p></div>
    {item.href&&!example&&<a href={item.href} aria-label={"Practise "+item.title}>PRACTISE <span aria-hidden="true">→</span></a>}
  </div>;
  const segments=(label:string, done:number,total:number,kind:string)=><div className={"pg-pass-track pg-pass-track--"+kind}><div><span>{label}</span><strong>{done}/{total}</strong></div><div className="pg-pass-segments" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={Math.max(total,1)} aria-valuenow={done}>{Array.from({length:total},(_,i)=><span key={i} data-done={i<done}/>)}</div></div>;
  return <section className="pg-dashboard-glance pg-glance-modern" aria-labelledby="glance-title">
    <h3 id="glance-title">YOUR PROGRESS</h3>
    <ol className="pg-journey" aria-label="Your learning levels">{steps.map(step=><li key={step.name} data-learning-level={step.name.toLowerCase()} data-status={step.status}>
      <strong>{step.name}</strong><span>{step.subtitle}</span><span className="pg-journey-status">{step.status==="Passed"?"✓ ":step.status==="Locked"?"🔒 ":step.status==="Current level"?"● ":""}{step.status}</span>
    </li>)}</ol>
    <div className="pg-glance-overview">
      <div className="pg-glance-metrics" aria-label="Proficiency indicators">
        {metric("GAMES ACCURACY",accuracy,"Correct answers","games")}
        {metric("STUDY PROGRESS",mastery,"Stages and tests completed","study")}
      </div>
      {passes&&<section className="pg-pass-summary" aria-label={passes.level+" pass progress"}><h4>{passes.level} · PASSES EARNED</h4>{segments("Games",passes.games,10,"games")}{segments("Study",passes.study,passes.studyTotal,"study")}</section>}
    </div>
    <p className="pg-glance-goal"><strong>NEXT MILESTONE:</strong> {nextGoal}</p>
    <h3 className="pg-glance-next-title">WHAT TO PRACTISE NEXT</h3>
    <div className="pg-glance-tasks">{task("GAMES",games,"games")}{task("STUDY",study,"study")}</div>
    <p className="pg-glance-note">Your learning indicators, not a formal language qualification.</p>
  </section>;
}
