import { ARCADE_QUESTIONS, type ArcadeLevel } from "./arcade-content";

const games = ["hangman", "match", "neon", "piglet", "bubble", "cafe", "maze"] as const;
type GameId = typeof games[number];
type ReviewWord = { pt: string; prompt: string; answer: string; audio: string };
export type ArcadeRound = {
  id: string; level: ArcadeLevel; game: GameId; score: number; correct: number; total: number;
  playedAt: string; daily: boolean; missed: Record<string, ReviewWord>; mastered: string[];
};
export type ArcadeSummary = {
  bests: Record<string, number>; played: number; correct: number; total: number;
  dates: string[]; review: Record<string, ReviewWord>; daily: string[];
};
export const emptyArcadeSummary = (): ArcadeSummary => ({
  bests: {}, played: 0, correct: 0, total: 0, dates: [], review: {}, daily: []
});
export function isArcadeLevel(value: unknown): value is ArcadeLevel {
  return value === "start" || value === "smooth" || value === "sturdy";
}
export function validateArcadeRound(raw: unknown, expectedLevel: ArcadeLevel, now = Date.now()): ArcadeRound | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Partial<ArcadeRound>;
  if (typeof r.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(r.id)
      || r.level !== expectedLevel || !games.includes(r.game as GameId)
      || !Number.isInteger(r.score) || !Number.isInteger(r.correct) || !Number.isInteger(r.total)
      || r.score! < 0 || r.score! > 1000000 || r.total! < 0 || r.total! > 1000 || r.correct! < 0 || r.correct! > r.total!
      || typeof r.playedAt !== "string") return null;
  const played = Date.parse(r.playedAt);
  if (!Number.isFinite(played) || played > now + 300000 || played < now - 90 * 86400000) return null;
  const questions = new Map(ARCADE_QUESTIONS[expectedLevel].map(q => [q.pt + "|" + q.prompt, q]));
  const missed: Record<string, ReviewWord> = {};
  const input = r.missed && typeof r.missed === "object" && !Array.isArray(r.missed) ? Object.keys(r.missed) : [];
  for (const key of input.slice(0, 120)) {
    const q = questions.get(key);
    if (q) missed[key] = { pt: q.pt, prompt: q.prompt, answer: q.answer, audio: q.audio };
  }
  const mastered = Array.isArray(r.mastered) ? [...new Set(r.mastered.filter(k => typeof k === "string" && questions.has(k)))].slice(0, 120) : [];
  return { id: r.id, level: expectedLevel, game: r.game as GameId, score: r.score!, correct: r.correct!, total: r.total!,
    playedAt: new Date(played).toISOString(), daily: r.daily === true, missed, mastered };
}
export function addArcadeRound(summary: ArcadeSummary, round: ArcadeRound): ArcadeSummary {
  const key = round.game + "-" + round.level;
  summary.bests[key] = Math.max(summary.bests[key] ?? 0, round.score);
  summary.played += 1; summary.correct += round.correct; summary.total += round.total;
  for (const k of round.mastered) delete summary.review[k];
  Object.assign(summary.review, round.missed);
  const date = round.playedAt.slice(0, 10);
  if (!summary.dates.includes(date)) summary.dates.push(date);
  if (round.daily && !summary.daily.includes(date)) summary.daily.push(date);
  return summary;
}
