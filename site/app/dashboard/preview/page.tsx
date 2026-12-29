import type { Metadata } from "next";
import Link from "next/link";
import { DashboardAtAGlance } from "@/components/dashboard-at-a-glance";
import { PassChecklist } from "@/components/pass-checklist";
import { gameChecklistItem, studyChecklistItem } from "@/lib/pass-checklist";

export const metadata: Metadata = { title: "Example learning dashboard | Portulgiza", description: "See an example of how Portulgiza tracks game and Study progress. No account needed." };

function DemoMeter({label,value}:{label:string;value:number}) {
  return <div className="dashboard-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}><span style={{width: value+"%"}}/></div>;
}

const demoGames=[
  gameChecklistItem("hangman",{rounds:1,bestQualifyingAccuracy:90,bestRoundAccuracy:90,passed:true}),
  gameChecklistItem("match",{rounds:1,bestQualifyingAccuracy:100,bestRoundAccuracy:100,passed:true}),
  gameChecklistItem("neon",{rounds:1,bestQualifyingAccuracy:85,bestRoundAccuracy:85,passed:true}),
  gameChecklistItem("piglet",{rounds:0,bestQualifyingAccuracy:null,bestRoundAccuracy:null,passed:false}),
  gameChecklistItem("bubble",{rounds:0,bestQualifyingAccuracy:null,bestRoundAccuracy:null,passed:false}),
  gameChecklistItem("cafe",{rounds:1,bestQualifyingAccuracy:60,bestRoundAccuracy:60,passed:false}),
  gameChecklistItem("maze",{rounds:1,bestQualifyingAccuracy:null,bestRoundAccuracy:100,passed:false}),
  gameChecklistItem("food",{rounds:0,bestQualifyingAccuracy:null,bestRoundAccuracy:null,passed:false}),
  gameChecklistItem("drop",{rounds:0,bestQualifyingAccuracy:null,bestRoundAccuracy:null,passed:false}),
  gameChecklistItem("calendar",{rounds:0,bestQualifyingAccuracy:null,bestRoundAccuracy:null,passed:false})
];
const demoStudy=[
  studyChecklistItem({slug:"greetings",title:"Greetings",bestQuiz:80,phraseDone:true,passed:true}),
  studyChecklistItem({slug:"food",title:"Food",bestQuiz:90,phraseDone:true,passed:true}),
  studyChecklistItem({slug:"numbers",title:"Numbers",bestQuiz:60,phraseDone:true,passed:false}),
  studyChecklistItem({slug:"travel",title:"Travel",bestQuiz:null,phraseDone:false,passed:false})
];

export default function DashboardPreviewPage() {
  return (
    <main className="page-shell py-4 sm:py-6">
      <section className="dashboard-overview" aria-labelledby="example-dashboard-title">
        <header className="dashboard-heading">
          <div><h1 id="example-dashboard-title" className="text-xl font-extrabold">EXAMPLE DASHBOARD</h1></div>
          <div className="dashboard-preview-cta"><Link href="/dashboard">LOG IN</Link><Link href="/sign-up">START TRIAL</Link></div>
        </header>
        <p className="dashboard-preview-notice"><strong>Sample results only.</strong> Log in to see your own progress.</p>
        <DashboardAtAGlance example steps={[{name:"START",subtitle:"Beginner",status:"Current level"},{name:"SMOOTH",subtitle:"Intermediate",status:"Locked"},{name:"STURDY",subtitle:"Advanced",status:"Locked"}]} accuracy={88} mastery={64} passes={{level:"START",games:3,study:2,studyTotal:4}} nextGoal="Pass START Games and Study to unlock SMOOTH. Subscription required." games={{title:"Café Rush",detail:"Best qualifying score: 60%. Aim for 80% or more."}} study={{title:"Numbers",detail:"Best quiz: 60%. Aim for 80% or more."}} />
        <details className="pg-progress-details"><summary>PASS CHECKLIST <span>Requirements and milestones</span></summary><div className="pg-progress-detail-body"><section className="dashboard-detail-panel dashboard-achievements">
          <h3>Unlock SMOOTH — START pass checklist</h3>
          <p>Example only: see the scores and activities this learner still needs to improve.</p>
          <div className="dashboard-summary-grid">
            <div className="dashboard-milestone dashboard-milestone--games"><h4>Games passed: 3/10</h4><DemoMeter label="Example game passes" value={30}/><p>60% accuracy in a saved round of at least 5 answers.</p><PassChecklist items={demoGames} label="Example START Games checklist" example/></div>
            <div className="dashboard-milestone dashboard-milestone--study"><h4>Study lessons passed: 2/4</h4><DemoMeter label="Example Study passes" value={50}/><p>Complete Phrase Builder and score 80% or more in each quiz.</p><PassChecklist items={demoStudy} label="Example START Study checklist" example/></div>
          </div>
          <div className="dashboard-unlock-status"><strong>SMOOTH locked — 4 games and 2 Study lessons left to pass.</strong><p>An active subscription is also required. Sample results are not saved.</p></div>
        </section></div></details>
        <details className="pg-progress-details"><summary>PERFORMANCE BREAKDOWN <span>Scores and learning curve</span></summary><div className="pg-progress-detail-body"><div className="dashboard-summary-grid">
          <section className="dashboard-score-panel dashboard-arcade-panel" aria-labelledby="demo-games">
            <h3 id="demo-games">Arcade games</h3>
            <p>See your saved game results across unlocked levels.</p>
            <div className="dashboard-metric-line"><span>Answer accuracy</span><strong>88%</strong></div>
            <DemoMeter label="Example game accuracy" value={88}/>
            <div className="dashboard-stats-grid"><div><span>Correct / attempted</span><strong>43/49</strong></div><div><span>Rounds played</span><strong>5</strong></div><div><span>Best-game points</span><strong>12,500</strong></div></div>
            <p className="dashboard-help">Accuracy measures your correct answers. Game points are personal bests, not language mastery.</p>
            <div className="dashboard-level-list"><div className="dashboard-level dashboard-level--start"><strong>START</strong><span>43/49 correct · 88%</span></div><div className="dashboard-level dashboard-level--smooth"><strong>SMOOTH</strong><span>Locked</span></div><div className="dashboard-level dashboard-level--sturdy"><strong>STURDY</strong><span>Locked</span></div></div>
          </section>
          <section className="dashboard-score-panel dashboard-study-panel" aria-labelledby="demo-study">
            <h3 id="demo-study">Study</h3>
            <p>Guided lessons, quizzes, vocabulary and sentence practice.</p>
            <div className="dashboard-metric-line"><span>Study mastery</span><strong>64/100</strong></div>
            <DemoMeter label="Example Study mastery" value={64}/>
            <div className="dashboard-stats-grid"><div><span>Lessons completed</span><strong>2/4</strong></div><div><span>Correct items</span><strong>18</strong></div><div><span>Items to revise</span><strong>4</strong></div></div>
            <p className="dashboard-help">Study mastery is a weighted score from the Study activities. Arcade points do not affect this score.</p>
          </section>
        </div>
<div className="dashboard-proficiency-grid">
          <section className="dashboard-detail-panel"><h3>Building proficiency</h3><p>See how your knowledge develops with practice.</p><div className="dashboard-skill-list">{[{name:"Quiz accuracy",value:70},{name:"Vocabulary retention",value:65},{name:"Sentence practice",value:60}].map(skill=><div key={skill.name}><div className="dashboard-metric-line"><span>{skill.name}</span><strong>{skill.value}%</strong></div><DemoMeter label={"Example "+skill.name} value={skill.value}/></div>)}</div></section>
          <section className="dashboard-detail-panel"><h3>Learning curve &amp; revision</h3><p>Compare attempts and review words you found difficult.</p><div className="dashboard-curve-list"><div><strong>Greetings</strong><p>First quiz: 50% · Latest quiz: 80%</p><DemoMeter label="Example latest greetings quiz" value={80}/></div><div><strong>Do again</strong><p><span lang="pt-PT">Por favor</span> — Please</p><p><span lang="pt-PT">Desculpe</span> — Excuse me / Sorry</p></div></div></section>
        </div>
        </div></details>
      </section>
    </main>
  );
}
