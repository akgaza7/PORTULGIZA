// Keep the original canvas games, voice engine and touch controls.
import type {JourneyLevel} from './journey-content';
export function courseHtml(source:string,level:JourneyLevel){
 const edits:[string,string][]=[
  ['<h1>A little <em>play</em><br>every day.</h1>','<h1>Choose a game</h1>'],
  ['<div class="pg-header-picture"><img src="/portulgiza-community-banner-v2.png" alt="Learners enjoying European Portuguese in Portugal"></div>',''],
  ['function hero(){let cv=','function hero(){if(!$("heroCanvas").offsetWidth)return;let cv='],
  ['<div class="hero-buttons">','<div class="hero-buttons"><a class="pg-word-trail" href="/word-trail?level='+level+'">★ WORD TRAIL · BONUS</a>'],
  ["href=\"/subscribe\"><span>Subscribe £4.99</span><small>Monthly</small>","href=\"/sounds/"+level+"\"><span>Sound it out</span>"],
  ["id=\"pauseSubscribe\" class=\"pg-pause-subscribe\">SUBSCRIBE","id=\"pauseSubscribe\" class=\"pg-pause-subscribe\">SOUND IT OUT"],
  ["else navigateArcade(\"progress\",true)","else window.location.assign(\"/dashboard\")"],
  ["else if(new URLSearchParams(location.search).get(\"view\")===\"progress\")showView(\"progress\")","else if(new URLSearchParams(location.search).get(\"view\")===\"progress\")location.replace(\"/dashboard\")"],
  ["Pick a game, learn real Portuguese, and beat your own best score.","Answer at least five questions and score 60% to pass a core game."],
  ["\"LEVEL: \"+LEVELS[level].label","LEVELS[level].label+\" · HIGH-FREQUENCY WORDS\""],
  ["renderGameCards(\"gameGrid\",GAMES,","renderGameCards(\"gameGrid\",[\"hangman\",\"drop\",\"neon\",\"piglet\",\"bubble\",\"maze\",\"match\",\"food\",\"cafe\",\"calendar\",\"transport\"].map(id=>GAMES.find(g=>g.id===id)),"],
  ["<span>Best: '+fmt(bestFor(g.id))+'</span>","<span>'+(g.id===\"transport\"?\"Extra practice\":data.frequencyMarks?.[g.id]===undefined?\"Practise\":(data.frequencyMarks[g.id]>=60?\"✓ Passed · \":\"Best · \")+data.frequencyMarks[g.id]+\"%\")+'</span>"],
  ["\"Find \"+s.words.length+\" words\"","\"Build the word for “\"+s.words[0].answer+\"”\""],
  ["\"Find the words you practised.\"","\"Use every letter. Keep the accents.\""],
  ["rack:shuffle([...words[0].rack])","rack:(()=>{const a=shuffle([...words[0].rack]);if(a.join(\"\")===words[0].rack)a.push(a.shift());return a})()"],
  ["\"Practise the ten words first\"","\"High-frequency words · Practise all ten first\""],
  ["Complete 25 taught words or situations at your level.","Practise words and situations from your lessons."],
  ["Match 25 foods or orders to six illustrations.","Match 10 foods or requests to the right illustration."],
  ["Tap a column or drag a token. On sentence rows, choose a token first.","Choose the jar that matches the English meaning."],
  ["(level===\"start\"?memoryPool(level).filter(q=>[\"Greetings\",\"Numbers\",\"Food\",\"Travel\"].includes(q.topic)):memoryPool(level))","memoryPool(level)"],
  ["$(\"foodGuide\").href=dropGame()?\"/token-study\":game.id===\"transport\"?\"/transport-study?level=\"+level:\"/food\";","$(\"foodGuide\").href=\"/sounds/\"+level+(dropGame()?\"\":game.id===\"transport\"?\"?unit=vehicles\":\"?unit=orders\");"],
  ["data.bests[key]=Math.max","const frequencyPct=m.completed?Math.floor(100*m.firstCorrect/m.completed):0;\n if(m.completed>=5){\n  data.frequencyMarks??={};\n  data.frequencyMarks[game.id]=Math.max(data.frequencyMarks[game.id]||0,frequencyPct);\n }\n data.bests[key]=Math.max"],
  ["if(config.testOnly&&mistakes)","summary+='<p class=\"pg-calendar-pass\">'+(game.id===\"transport\"?\"Extra practice\":m.completed<5?\"Complete at least five questions for a score\":frequencyPct+\"% · \"+(frequencyPct>=60?\"Game passed\":\"Practise again · pass mark 60%\"))+\"</p>\";\n if(mistakes)"],
  [" to review in your dashboard."," to review below."],
  ["summary+='<div class=\"pg-calendar-pass\" data-passed=\"'+passed+'\">'+percent+'% · Pass mark 60%</div><button","summary+='<button"],
  ["\"MUITO BEM!\",text,\"▶ PLAY AGAIN\",summary","m.completed>=5&&frequencyPct>=60?\"MUITO BEM!\":\"KEEP PRACTISING\",text,\"▶ PLAY AGAIN\",summary"],
  ["</head>","<style>\n.pg-arcade .pg-scramble-game .pg-scramble-rack{display:flex!important;justify-content:center;flex-wrap:wrap;gap:6px}\n.pg-arcade .pg-scramble-letter{min-width:34px;max-width:14%;flex:1}\n.pg-arcade .pg-jar-label{overflow-wrap:anywhere;font-size:clamp(11px,1.3vw,17px)}\n.pg-arcade .pg-week-tile,.pg-arcade .pg-week-slot{overflow-wrap:anywhere;white-space:normal;height:auto;min-height:48px}\n.pg-arcade .pg-jar-pile{justify-content:center}\n.pg-arcade .hero-buttons .pg-word-trail{display:inline-flex;align-items:center;justify-content:center;min-height:46px;border-radius:12px;padding:10px 14px;background:#ffdb52;color:#142e45;font-weight:900;font-size:15px;line-height:1.35;text-align:center;text-decoration:none}\n@media(max-width:760px){.pg-arcade .lobby .game-info .cafe-count,.pg-arcade .lobby .game-info .game-meta{font-size:13px;line-height:1.38;white-space:normal}.pg-arcade .lobby .game-info{gap:7px}.pg-arcade .lobby .game-info strong{font-size:15px;line-height:1.3}.pg-arcade .lobby .game-card{padding:10px;gap:8px}.pg-arcade .lobby .game-grid{row-gap:14px}.pg-arcade .lobby .game-info .game-meta span:last-child{color:#e3f8ef}}\n\n.pg-arcade:not(.playing) .pg-header-picture,.pg-arcade:not(.playing) .pg-brand-copy,.pg-arcade .lobby .hero-art,.pg-arcade .lobby .kicker{display:none!important}\n.pg-arcade:not(.playing) .pg-header-bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:12px 18px;border:0;box-shadow:none}\n.pg-arcade:not(.playing) .pg-brand{width:162px;margin:0 auto;max-width:100%;padding:0}\n.pg-arcade:not(.playing) .pg-nav .pg-nav-item{box-shadow:none;background:transparent;color:white;border:none;text-decoration:underline;text-underline-offset:4px;min-height:44px}\n.pg-arcade:not(.playing) .pg-nav .pg-nav-item.active{background:#e4f3ee;color:#163e4a;text-decoration:none}\n.pg-arcade:not(.playing) .lobby .hero{display:block;background:transparent;box-shadow:none;border:0;text-align:center;padding:18px 0 26px;margin:0 auto;min-height:auto}\n.pg-arcade .lobby .hero-copy{max-width:620px;padding:0;margin:auto}\n.pg-arcade .lobby .hero-copy h1{font-size:clamp(26px,4vw,38px);letter-spacing:-.025em;color:#fff;line-height:1.2;margin:0 auto 12px}\n.pg-arcade .lobby .hero-copy p{font-size:16px;letter-spacing:0;line-height:1.55;margin:0 auto 18px;max-width:39ch;color:#dfefef}\n.pg-arcade .lobby .hero-buttons{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}\n.pg-arcade .lobby .hero-buttons button{background:#184564;color:#fff;border:1px solid #79a3ac;box-shadow:none;min-height:46px;white-space:normal;padding:10px;font-size:14px}\n.pg-arcade .lobby .game-grid{gap:18px}\n.pg-arcade .lobby .game-card{box-shadow:none;border:1px solid #587688;border-radius:18px}\n@media(max-width:759px){\n.pg-arcade:not(.playing) .pg-header-bar{padding:10px;gap:8px}\n.pg-arcade:not(.playing) .pg-nav{gap:3px}\n.pg-arcade:not(.playing) .pg-nav .pg-nav-item{padding:6px 7px;font-size:13px}\n.pg-arcade .lobby .hero-buttons .pg-word-trail{flex-basis:100%}\n.pg-arcade .lobby .hero-buttons button{flex:1 1 110px}\n.pg-arcade .lobby .game-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}\n}\n</style></head>"]
 ];
 for(const [from,to] of edits){
  if(!source.includes(from))throw new Error('Unexpected arcade revision near '+from.slice(0,30));
  source=source.replace(from,()=>to);
 }
 return source;
}
