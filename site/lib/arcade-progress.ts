import { SCRAMBLE_QUESTIONS } from "./scramble-content";
import { CALENDAR_QUESTIONS, TRANSPORT_QUESTIONS } from "./quest-content";
import { FOOD_QUESTIONS } from "./food-content";
import { DROP_QUESTIONS } from "./drop-content";
import { ARCADE_QUESTIONS, type ArcadeLevel } from "./arcade-content";
import { CAFE_QUESTIONS } from "./cafe-content";
import { ITEM_MATCH_QUESTIONS } from "./item-match-content";
import { WORD_BUILDER_QUESTIONS } from "./word-builder-content";
import { MEMORY_QUESTIONS } from "./memory-content";

const games = ["hangman", "match", "neon", "piglet", "bubble", "cafe", "maze", "food", "drop", "calendar", "transport"] as const;
type GameId = typeof games[number];
type ReviewWord = { pt: string; prompt: string; answer: string; audio: string };
export type ArcadeRound = {
  id: string; level: ArcadeLevel; game: GameId; score: number; correct: number; total: number;
  completed?: number; firstCorrect?: number;
  playedAt: string; daily: boolean; missed: Record<string, ReviewWord>; mastered: string[];
};
export type ArcadeSummary = {
  bests: Record<string, number>; played: number; correct: number; total: number;
  dates: string[]; review: Record<string, ReviewWord>; daily: string[];
  cafeCompleted: Partial<Record<ArcadeLevel, string[]>>;
  mazeCompleted: Partial<Record<ArcadeLevel, string[]>>;
  hangmanCompleted: Partial<Record<ArcadeLevel, string[]>>;
};
export const emptyArcadeSummary = (): ArcadeSummary => ({
  bests: {}, played: 0, correct: 0, total: 0, dates: [], review: {}, daily: [], cafeCompleted: {}, mazeCompleted: {}, hangmanCompleted: {}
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
  // Retain support for pending rounds from the previous question bank, while validating new café words.
  if ((r.game==="food"||r.game==="drop") && (r.correct!==25||r.total!<25||(r.game==="drop"&&r.total!>27))) return null;
  const pool = r.game === "hangman" ? [...ARCADE_QUESTIONS[expectedLevel], ...SCRAMBLE_QUESTIONS[expectedLevel]] : r.game === "calendar" ? CALENDAR_QUESTIONS[expectedLevel] : r.game === "transport" ? TRANSPORT_QUESTIONS[expectedLevel] : r.game === "food" ? FOOD_QUESTIONS[expectedLevel] : r.game === "drop" ? DROP_QUESTIONS[expectedLevel] : r.game === "cafe" ? [...ARCADE_QUESTIONS[expectedLevel], ...CAFE_QUESTIONS[expectedLevel]] : r.game === "match" ? [...ARCADE_QUESTIONS[expectedLevel], ...MEMORY_QUESTIONS[expectedLevel], ...ITEM_MATCH_QUESTIONS[expectedLevel]] : r.game === "maze" ? [...ARCADE_QUESTIONS[expectedLevel], ...WORD_BUILDER_QUESTIONS[expectedLevel]] : r.game === "bubble" ? [...ARCADE_QUESTIONS[expectedLevel], ...MEMORY_QUESTIONS[expectedLevel]] : ARCADE_QUESTIONS[expectedLevel];
  const questions = new Map(pool.map(q => [q.pt + "|" + q.prompt, q]));
  const missed: Record<string, ReviewWord> = {};
  const input = r.missed && typeof r.missed === "object" && !Array.isArray(r.missed) ? Object.keys(r.missed) : [];
  for (const key of input.slice(0, 120)) {
    const q = questions.get(key);
    if (q) missed[key] = { pt: q.pt, prompt: q.prompt, answer: q.answer, audio: q.audio };
  }
  const mastered = Array.isArray(r.mastered) ? [...new Set(r.mastered.filter(k => typeof k === "string" && questions.has(k)))].slice(0, Math.min(120, r.correct!)) : [];
  const hasQuestionResults=Number.isInteger(r.completed)&&Number.isInteger(r.firstCorrect)&&r.completed!>=0&&r.completed!<=r.total!&&r.firstCorrect!>=0&&r.firstCorrect!<=Math.min(r.correct!,r.completed!);
  return { id: r.id, level: expectedLevel, game: r.game as GameId, score: r.score!, correct: r.correct!, total: r.total!, ...(hasQuestionResults?{completed:r.completed!,firstCorrect:r.firstCorrect!}:{}),
    playedAt: new Date(played).toISOString(), daily: r.daily === true, missed, mastered };
}
export function addArcadeRound(summary: ArcadeSummary, round: ArcadeRound): ArcadeSummary {
  const key = round.game + "-" + round.level;
  summary.bests[key] = Math.max(summary.bests[key] ?? 0, round.score);
  summary.played += 1; summary.correct += round.correct; summary.total += round.total;
  if (round.game === "cafe") {
    const allowed = new Set(CAFE_QUESTIONS[round.level].map(q => q.pt + "|" + q.prompt));
    const previous = summary.cafeCompleted[round.level] ?? [];
    summary.cafeCompleted[round.level] = [...new Set([...previous, ...round.mastered])].filter(k => allowed.has(k));
  }
  if (round.game === "maze" || round.game === "hangman") {
    const allowed = new Set((round.game === "maze" ? [...ARCADE_QUESTIONS[round.level], ...WORD_BUILDER_QUESTIONS[round.level]] : [...ARCADE_QUESTIONS[round.level], ...SCRAMBLE_QUESTIONS[round.level]]).map(q => q.pt + "|" + q.prompt));
    const completed = round.game === "maze" ? summary.mazeCompleted : summary.hangmanCompleted;
    const previous = completed[round.level] ?? [];
    completed[round.level] = [...new Set([...previous, ...round.mastered])].filter(k => allowed.has(k));
  }
  for (const k of round.mastered) delete summary.review[k];
  Object.assign(summary.review, round.missed);
  const date = round.playedAt.slice(0, 10);
  if (!summary.dates.includes(date)) summary.dates.push(date);
  if (round.daily && !summary.daily.includes(date)) summary.daily.push(date);
  return summary;
}

