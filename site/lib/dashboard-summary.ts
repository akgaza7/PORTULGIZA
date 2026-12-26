// Shared read-only scoring definitions used by the Study and Arcade dashboards.
export const DASHBOARD_LEVELS = ["start","smooth","sturdy"] as const;
export type DashboardLevel = typeof DASHBOARD_LEVELS[number];
export const DASHBOARD_GAMES = ["hangman","match","neon","piglet","bubble","cafe","maze"] as const;
type DashboardGame = typeof DASHBOARD_GAMES[number];
export type GameMetric = { bestPoints: number; rounds: number; correct: number; attempted: number };
export type ArcadeMetric = { rounds: number; correct: number; attempted: number; accuracy: number | null; bestPoints: number };
export type LevelMetric = ArcadeMetric & { level: DashboardLevel; unlocked: boolean; games: Record<DashboardGame, GameMetric> };
export type LearningSummary = { study: { score: number; completed: number; totalLessons: number }; arcade: ArcadeMetric; levels: LevelMetric[] };

function blankGame(): GameMetric { return {bestPoints:0,rounds:0,correct:0,attempted:0}; }
function blankMetric(): ArcadeMetric { return {rounds:0,correct:0,attempted:0,accuracy:null,bestPoints:0}; }
function safeInt(value: unknown, maximum: number) { return typeof value==="number" && Number.isInteger(value) && value>=0 && value<=maximum ? value : null; }
export function newLevelMetrics(unlocked: readonly DashboardLevel[]): LevelMetric[] {
  return DASHBOARD_LEVELS.map(level=>({...blankMetric(),level,unlocked:unlocked.includes(level),games:Object.fromEntries(DASHBOARD_GAMES.map(game=>[game,blankGame()])) as Record<DashboardGame,GameMetric>}));
}
export function countRound(levels: LevelMetric[], level: unknown, raw: unknown) {
  const target=levels.find(item=>item.level===level && item.unlocked);
  if(!target || !raw || typeof raw!=="object")return;
  const round=raw as {game?:unknown;score?:unknown;correct?:unknown;total?:unknown};
  if(typeof round.game!=="string" || !DASHBOARD_GAMES.includes(round.game as DashboardGame))return;
  const points=safeInt(round.score,1000000),correct=safeInt(round.correct,1000),attempted=safeInt(round.total,1000);
  if(points===null || correct===null || attempted===null || correct>attempted)return;
  const game=target.games[round.game as DashboardGame];
  game.bestPoints=Math.max(game.bestPoints,points);game.rounds++;game.correct+=correct;game.attempted+=attempted;
  target.rounds++;target.correct+=correct;target.attempted+=attempted;
  target.accuracy=target.attempted ? Math.round(100*target.correct/target.attempted) : null;
  target.bestPoints=Object.values(target.games).reduce((sum,value)=>sum+value.bestPoints,0);
}
export function combineArcadeMetrics(levels: LevelMetric[]): ArcadeMetric {
  const total=blankMetric();
  for(const level of levels.filter(item=>item.unlocked)){total.rounds+=level.rounds;total.correct+=level.correct;total.attempted+=level.attempted;total.bestPoints+=level.bestPoints;}
  total.accuracy=total.attempted ? Math.round(100*total.correct/total.attempted) : null;
  return total;
}
