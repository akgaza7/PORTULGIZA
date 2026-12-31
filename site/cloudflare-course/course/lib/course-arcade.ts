import {NextResponse} from "next/server";
import {ITEM_MATCH_RETRY_AUDIO} from "./item-match-content";
import {portugueseAudioManifest} from "./portuguese-audio-manifest";
import {ARCADE_HTML} from "./arcade-html";
import {PORTULGIZA_THEME_CSS} from "./brand-theme";
import {gameBanks} from "./frequency-games";
import {arcadeGuard} from "./course-status";
import {courseHtml} from "./course-html";
import type {JourneyLevel} from "./journey-content";

export function arcadePage(level:JourneyLevel){
 const accountKey="preview", noStore={"Cache-Control":"private, no-store"};
 const bank=gameBanks(level);
 const norm = (text: string) => text.trim().normalize("NFC").toLocaleLowerCase("pt-PT").replace(/[.!?…,;:]+$/u, "").replace(/\s+/g, " ");
  const allowedVoiceTexts = new Set<string>(["Tente outra vez.","Não faz mal"]);
  for (const row of [...bank.words, ...bank.scramble, ...bank.cafe, ...bank.words, ...bank.match, ...bank.builder, ...bank.food, ...bank.drop,...bank.calendar,...bank.transport]) {
    if ("pt" in row && typeof row.pt === "string") allowedVoiceTexts.add(row.pt);
  }
  for(const row of bank.calendar) if(row.spoken) allowedVoiceTexts.add(row.spoken);
  for(const stage of bank.stages) for(const sentence of stage.sentences||[]) allowedVoiceTexts.add(sentence);
  const allowedVoiceKeys = new Set([...allowedVoiceTexts].map(norm));
  const voiceRecordings = Object.fromEntries(Object.entries(portugueseAudioManifest).filter(([word]) => allowedVoiceKeys.has(norm(word))).map(([word, recordings]) => [norm(word), recordings]));
  // Only the authenticated learner's permitted question bank is included in this response.
  const data = JSON.stringify({ config: { level, accountKey, voiceRecordings, itemRetryAudio:ITEM_MATCH_RETRY_AUDIO, backHref:"/study/"+level,ownerAccess:false,testOnly:false }, questions: { [level]: bank.words }, scrambleQuestions:{[level]:bank.scramble}, cafeQuestions: { [level]: bank.cafe }, memoryQuestions: { [level]: bank.words }, itemQuestions: { [level]: bank.match }, builderQuestions: { [level]: bank.builder }, foodQuestions: {[level]: bank.food}, calendarQuestions:{[level]:bank.calendar},transportQuestions:{[level]:bank.transport},dropQuestions: {[level]: bank.drop}, dropStages: {[level]: bank.stages} }).replace(/</g, "\\u003c");
  const configScript = "const arcadeData=" + data + ";window.PORTULGIZA_ARCADE_CONFIG=arcadeData.config;window.ARCADE_QUESTIONS=arcadeData.questions;window.SCRAMBLE_QUESTIONS=arcadeData.scrambleQuestions;window.CAFE_QUESTIONS=arcadeData.cafeQuestions;window.MEMORY_QUESTIONS=arcadeData.memoryQuestions;window.ITEM_MATCH_QUESTIONS=arcadeData.itemQuestions;window.WORD_BUILDER_QUESTIONS=arcadeData.builderQuestions;window.FOOD_QUESTIONS=arcadeData.foodQuestions;window.CALENDAR_QUESTIONS=arcadeData.calendarQuestions;window.TRANSPORT_QUESTIONS=arcadeData.transportQuestions;window.DROP_QUESTIONS=arcadeData.dropQuestions;window.DROP_STAGES=arcadeData.dropStages;";
  return new NextResponse(courseHtml(ARCADE_HTML,level).replace("<head>",()=>"<head><script>"+arcadeGuard(level)+"</script>").replace("</style>", () => "</style><style>" + PORTULGIZA_THEME_CSS + "</style>").replace("/* PORTULGIZA_ARCADE_CONFIG */", () => configScript), {
    headers: {
      ...noStore,
      "Content-Type": "text/html; charset=UTF-8",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Content-Security-Policy": "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; media-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; object-src 'none'; frame-ancestors 'self'"
    }
  });
}

