/** Single source of truth for Portulgiza section and lesson-level colours.
 * Used by Next.js pages and the standalone Arcade document.
 * See BRAND_THEME.md for usage rules.
 */
export const PORTULGIZA_THEME_CSS = `
:root{
  --pg-navy:#164573;
  --pg-ink:#10182a;
  --pg-cream:#f8e7d4;
  --pg-home:#f0f5fa;
  --pg-games:#1aa99a;
  --pg-study:#ffecae;
  --pg-dashboard:#3459c9;
  --pg-subscribe:#ffcf57;
  --pg-start:#51e1bd;
  --pg-smooth:#cab9ff;
  --pg-sturdy:#ffae78;
  --pg-success:#046a38;
  --pg-error:#c8102e;
  --pg-decision:#bce6fc;
  --pg-language-pt:#83d3ff;
  --pg-language-en:#ffd7a8;
  --pg-action-start:#ffd0e6;
  --pg-level-accent:var(--pg-start);
  --pg-level-ink:var(--pg-ink);
  --pg-level-on-dark:var(--pg-start);
  --pg-dashboard-ink:#ffffff;
  --pg-reading:#fffcf5;
  --pg-games-surface:#bdf4e8;
  --pg-decision-border:#315a83;
  --pg-action-border:#b64e81;
}
[data-learning-level="start"],.learning-choice-level--start,.dashboard-level--start{--pg-level-accent:var(--pg-start);--pg-level-ink:var(--pg-ink);--pg-level-on-dark:var(--pg-start)}
[data-learning-level="smooth"],.learning-choice-level--smooth,.dashboard-level--smooth{--pg-level-accent:var(--pg-smooth);--pg-level-ink:var(--pg-ink);--pg-level-on-dark:var(--pg-smooth)}
[data-learning-level="sturdy"],.learning-choice-level--sturdy,.dashboard-level--sturdy{--pg-level-accent:var(--pg-sturdy);--pg-level-ink:var(--pg-ink);--pg-level-on-dark:var(--pg-sturdy)}
.pg-header,.pg-header *{box-sizing:border-box}
.pg-header{
  --pg-header-side-width:clamp(12rem,24vw,23rem);
  width:100%;max-width:90rem;margin:0 auto;padding:clamp(1rem,2vw,1.5rem) clamp(1rem,2.4vw,2rem) 0;
  font-family:Arial,sans-serif;
}
.pg-header-bar{
  display:grid;grid-template-columns:var(--pg-header-side-width) minmax(0,1fr) var(--pg-header-side-width);
  align-items:center;gap:.65rem;padding:.5rem;border:1px solid #376c9b;border-radius:1.5rem;
  background:linear-gradient(115deg,var(--pg-navy),#205d8f 46%,#233f7d);box-shadow:0 16px 40px #10253d2b;
}
.pg-brand{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.45rem;min-width:0;
  padding:0 .75rem .8rem;border-radius:1rem;background:var(--pg-cream);color:var(--pg-ink);text-decoration:none;text-align:center;overflow:hidden}
.pg-brand-wordmark{display:block;width:100%;aspect-ratio:4.5;overflow:hidden}
.pg-brand-wordmark img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 50%}
.pg-brand-copy{display:flex;flex-direction:column;align-items:center;gap:.35rem;width:100%}
.pg-brand-copy strong{font-weight:800;font-size:clamp(.84rem,1.3vw,1.14rem);line-height:1.2}
.pg-brand-copy>span{font-size:clamp(.67rem,.94vw,.85rem);font-weight:500;line-height:1.42;max-width:32ch}
.pg-header-centre{min-width:0;width:100%;padding:.3rem}
.pg-nav{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:.55rem}
.pg-nav .pg-nav-item{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;min-height:44px;padding:.7rem .85rem;border:0;
  border-radius:.72rem;color:var(--pg-ink);font:800 clamp(.9rem,1.5vw,1.12rem)/1.2 Arial,sans-serif;text-align:center;text-decoration:none;cursor:pointer;text-transform:uppercase}
.pg-nav .pg-nav-home{background:var(--pg-home)}
.pg-nav .pg-nav-study{background:var(--pg-study)}
.pg-nav .pg-nav-games{background:var(--pg-games-surface)}
.pg-nav .pg-nav-dashboard{background:var(--pg-dashboard);color:var(--pg-dashboard-ink);border:1px solid #a7c7ff}
.pg-nav .pg-nav-subscribe{background:var(--pg-subscribe);flex-direction:column;gap:.1rem;font-size:.86rem;padding:.48rem .7rem}
.pg-nav-subscribe small{font-size:.65rem;text-transform:uppercase;letter-spacing:.08em;font-weight:700}
.pg-nav .pg-nav-item:hover{box-shadow:0 0 0 2px #fff}
.pg-nav .pg-nav-item[aria-current="page"]{box-shadow:0 0 0 2px #fff,inset 0 0 0 2px var(--pg-navy)}
.pg-header a:focus-visible,.pg-header button:focus-visible{outline:3px solid #fff;outline-offset:3px}
.pg-header-picture{position:relative;width:100%;aspect-ratio:2.3;overflow:hidden;border-radius:1rem}
.pg-header-picture img{display:block;width:100%;height:100%;object-fit:cover;object-position:center}
.pg-trial-row:has(#home-trial-info:not(:empty)){display:grid;grid-template-columns:minmax(0,1fr) var(--pg-header-side-width);gap:.85rem;padding:.8rem .5rem 0}
.pg-trial-row #home-trial-info{grid-column:2}
.pg-trial-row:has(#home-trial-info:empty){display:none}
.pg-level-badge,.pg-level-button{background:var(--pg-level-accent);color:var(--pg-level-ink);border:1px solid var(--pg-level-accent);border-radius:.65rem;font-weight:800}
.pg-level-badge{display:inline-flex;padding:.25em .5em;align-items:center}
.pg-level-button[aria-pressed="true"]{outline:2px solid var(--pg-ink);outline-offset:2px}
.pg-level-button:disabled{cursor:not-allowed;border-style:dashed}
@media(min-width:1024px) and (max-width:1180px){.pg-header{--pg-header-side-width:clamp(10rem,20vw,14rem)}}
@media(max-width:1023px){
  .pg-header{--pg-header-side-width:clamp(12rem,39vw,21rem)}
  .pg-header-bar{grid-template-columns:repeat(2,minmax(0,1fr))}
  .pg-brand{grid-row:1;grid-column:1;justify-self:start;width:100%;max-width:var(--pg-header-side-width)}
  .pg-header-picture{grid-row:1;grid-column:2;justify-self:end;width:100%;max-width:var(--pg-header-side-width)}
  .pg-header-centre{grid-row:2;grid-column:1/-1}
}
@media(max-width:759px){
  .pg-header{--pg-header-side-width:100%;padding-inline:.75rem}
  .pg-brand{padding:0 .45rem .6rem;gap:.35rem}
  .pg-brand-copy strong{font-size:clamp(.75rem,2.2vw,.96rem)}
  .pg-brand-copy>span{font-size:clamp(.62rem,1.8vw,.77rem)}
  .pg-nav{gap:.35rem}
  .pg-nav .pg-nav-item{font-size:.85rem;padding:.55rem .5rem}
  .pg-nav .pg-nav-subscribe{font-size:.78rem}
  .pg-trial-row:has(#home-trial-info:not(:empty)){grid-template-columns:minmax(0,1fr);padding-inline:0}
  .pg-trial-row #home-trial-info{grid-column:1}
}
.pg-arcade.playing .pg-header{flex:none;--pg-header-side-width:clamp(9rem,18vw,15rem);padding-top:.45rem}
.pg-arcade.playing .pg-brand{padding:0 .4rem .4rem;gap:.25rem}
.pg-arcade.playing .pg-brand-copy strong{font-size:clamp(.7rem,.9vw,.92rem)}
.pg-arcade.playing .pg-brand-copy>span{font-size:clamp(.57rem,.72vw,.68rem);line-height:1.2}
.pg-arcade .headstatus{display:flex;justify-content:flex-end;gap:.45rem;padding:.45rem .25rem}
.pg-arcade.playing .headstatus>span{display:none}
@media(max-width:759px){.pg-arcade.playing .pg-header{--pg-header-side-width:100%}.pg-arcade.playing .pg-header-bar{gap:.35rem}.pg-arcade.playing .pg-nav .pg-nav-item{font-size:.8rem;min-height:40px}.pg-arcade.playing .pg-brand-copy>span{font-size:.62rem}}
 .pg-decision,.pg-start-action{text-transform:uppercase}
/* Action purpose is distinct from the learner's level. */
.pg-decision:not(:disabled),.pg-arcade #gameDirectionPicker button.pg-decision:not(:disabled),.arcade-taster .pg-decision:not(:disabled){
  background:var(--pg-decision)!important;color:var(--pg-ink)!important;border-color:var(--pg-decision-border)!important;text-transform:uppercase;
}
.pg-decision:not(:disabled):hover,.pg-decision[aria-pressed="true"]:not(:disabled){
  box-shadow:inset 0 0 0 2px var(--pg-ink);
}
.pg-decision[aria-pressed="true"]:not(:disabled){box-shadow:inset 0 0 0 3px var(--pg-ink)}
.pg-decision:disabled,.pg-start-action:disabled{
  background:var(--pg-home)!important;color:var(--pg-ink)!important;border:1px dashed #526477!important;opacity:1!important;cursor:not-allowed;
}
.pg-start-action:not(:disabled){
  background:var(--pg-action-start)!important;color:var(--pg-ink)!important;border-color:var(--pg-action-border)!important;font-weight:800;text-transform:uppercase;
}
.pg-start-action:not(:disabled):hover{box-shadow:inset 0 0 0 2px var(--pg-ink);filter:none}
.pg-decision:focus-visible,.pg-start-action:focus-visible,.pg-level-button:focus-visible{outline:3px solid var(--pg-ink)!important;outline-offset:3px;box-shadow:0 0 0 3px white}
.pg-arcade .pg-decision:focus-visible,.pg-arcade .pg-start-action:focus-visible{outline-color:white!important;box-shadow:0 0 0 3px var(--pg-navy)}
/* Audio settings retain their own neutral controls, never a level colour. */
.pg-audio-control,.pg-arcade .headstatus .iconbtn,.pg-arcade #pauseVoiceToggle{
  background:var(--pg-home)!important;color:var(--pg-ink)!important;border:1px solid #526477!important;text-transform:uppercase;
}
.pg-audio-control[aria-pressed="true"],.pg-arcade .headstatus .iconbtn[aria-pressed="true"],.pg-arcade #pauseVoiceToggle[aria-pressed="true"]{
  box-shadow:inset 0 0 0 2px var(--pg-ink);
}
.pg-arcade.playing .headstatus{padding:.24rem .2rem}
/* Direction buttons use the source language, not the generic choice colour. */
.pg-decision[data-source-language="pt"]:not(:disabled),.pg-arcade #gameDirectionPicker button.pg-decision[data-source-language="pt"]:not(:disabled),.arcade-taster .pg-decision[data-source-language="pt"]:not(:disabled){
 background:var(--pg-language-pt)!important;color:var(--pg-ink)!important;border-color:var(--pg-ink)!important;
}
.pg-decision[data-source-language="en"]:not(:disabled),.pg-arcade #gameDirectionPicker button.pg-decision[data-source-language="en"]:not(:disabled),.arcade-taster .pg-decision[data-source-language="en"]:not(:disabled){
 background:var(--pg-language-en)!important;color:var(--pg-ink)!important;border-color:var(--pg-ink)!important;
}
.pg-decision[data-source-language] small{text-transform:uppercase;color:inherit!important}
/* Creative direction: compact, familiar site-wide navigation. */
.pg-header{--pg-header-side-width:clamp(10rem,17vw,15rem);padding-top:clamp(.6rem,1vw,1rem)}
.pg-header-bar{gap:clamp(.5rem,1vw,1rem);padding:.65rem;border-radius:1.3rem;box-shadow:0 7px 22px #16457322}
.pg-brand{gap:.25rem;padding:0 .45rem .5rem}
.pg-brand-copy strong{font-size:clamp(.75rem,1.05vw,.99rem)}
.pg-brand-copy>span{font-size:clamp(.66rem,.82vw,.78rem);line-height:1.3}
.pg-header-picture{aspect-ratio:2.15;border-radius:.8rem}
.pg-nav{gap:.5rem}
.pg-nav .pg-nav-item{font-size:clamp(.82rem,1.22vw,1rem);border-radius:.75rem;min-height:44px;padding:.58rem .75rem}
.pg-nav .pg-nav-subscribe{font-size:.82rem}
.pg-header .pg-nav-item{transition:transform .15s,box-shadow .15s}
.pg-header .pg-nav-item:hover{transform:translateY(-2px)}
@media(max-width:1023px){.pg-header{--pg-header-side-width:clamp(9rem,37vw,15rem)}.pg-header-bar{gap:.5rem}.pg-header-picture{aspect-ratio:2.3}}
@media(max-width:759px){.pg-header{--pg-header-side-width:100%;padding-inline:.65rem}.pg-header-bar{padding:.45rem;gap:.35rem}.pg-brand-copy strong{font-size:.75rem}.pg-brand-copy>span{font-size:.63rem;line-height:1.2}.pg-nav{gap:.4rem}.pg-nav .pg-nav-item{font-size:.76rem;padding:.45rem .63rem;min-height:44px}.pg-header-centre{padding:.15rem}.pg-arcade.playing .pg-nav .pg-nav-item{min-height:44px}}
@media(prefers-reduced-motion:reduce){.pg-header .pg-nav-item{transition:none}.pg-header .pg-nav-item:hover{transform:none}}
/* Visual refinement only: keep the existing canvas coordinates and learning engine. */
.pg-arcade.playing .play-page{gap:10px;padding-top:7px}
.pg-arcade.playing .game-heading{padding:7px 10px;gap:8px;border-radius:12px;background:#163c5d; border:1px solid #47789e}
.pg-arcade.playing .game-heading h2{letter-spacing:.015em}
.pg-arcade.playing .game-heading-actions button{border-radius:10px}
.pg-arcade.playing .cabinet{border-radius:18px;padding:clamp(8px,1.15vw,16px);gap:12px;box-shadow:0 8px 24px #081d3a24}
.pg-arcade.playing .game-hud{padding:8px 10px;gap:10px;border-radius:10px}
.pg-arcade.playing .pressure{padding:7px 10px;border-radius:12px}
.pg-arcade.playing .game-screen{border-radius:14px;overflow:hidden}
.pg-arcade.playing .quiz{border-radius:14px;padding:clamp(9px,1.25vw,16px)}
.pg-arcade.playing #question{line-height:1.2;letter-spacing:.01em}
.pg-arcade.playing .question-top .listen,.pg-arcade.playing .maze-toolbar button,.pg-arcade.playing .memory-toolbar button{min-height:44px;border-radius:9px}
.pg-arcade.playing .memory-grid,.pg-arcade.playing .maze-grid{gap:clamp(8px,1.2vw,16px)}
.pg-arcade.playing .memory-grid button,.pg-arcade.playing .maze-grid button{border-radius:12px}
.pg-arcade.playing #memoryPrompt,.pg-arcade.playing #mazeQuestion{border-radius:12px}
.pg-arcade.playing .game-overlay .overlay-card{border-radius:18px}
.pg-arcade.playing .game-heading-actions button:focus-visible,.pg-arcade.playing .game-screen button:focus-visible,.pg-arcade.playing .quiz button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.pg-arcade.playing #playPage[data-game=bubble] .quiz button:focus-visible,.pg-arcade.playing #playPage[data-game=piglet] .quiz button:focus-visible{outline-color:#164573}
@media(max-width:640px){.pg-arcade.playing .play-page{padding-inline:8px;gap:8px}.pg-arcade.playing .game-heading{padding:6px;gap:5px}.pg-arcade.playing .cabinet{padding:7px;gap:8px;border-radius:13px}.pg-arcade.playing .game-hud{padding:6px 4px;gap:5px}.pg-arcade.playing .quiz{padding:8px}.pg-arcade.playing .pressure{padding:5px}.pg-arcade.playing .game-screen{border-radius:11px}}
/* A single game view whenever the viewport and taught phrase length allow it.
   Keep the full navigation, replay, score, feedback and all answer controls. */
.pg-arcade.playing{--pg-stage-budget:calc(100dvh - 340px)}
.pg-arcade.playing .game-instructions{font-size:14px;line-height:1.3;padding:0 4px}
.pg-arcade.playing #playPage[data-phase=playing] .game-instructions,
.pg-arcade.playing #playPage[data-phase=paused] .game-instructions{display:none}
.pg-arcade.playing #playPage[data-phase=playing] .controls:has(.control-label):not(:has(button)),
.pg-arcade.playing #playPage[data-phase=paused] .controls:has(.control-label):not(:has(button)){display:none}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{height:clamp(320px,var(--pg-stage-budget),600px);min-height:320px}
.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{height:clamp(350px,var(--pg-stage-budget),540px);min-height:350px}
.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen:has(.piglet-target[data-sentence=true]){height:clamp(460px,var(--pg-stage-budget),640px);min-height:460px}
.pg-arcade.playing #playPage[data-game=hangman]:not([data-phase=ended]) .game-screen{height:clamp(145px,calc(100dvh - 510px),280px);min-height:145px}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-grid{max-width:min(100%,640px,calc((100dvh - 305px)*1.55));grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,auto);gap:9px;min-height:0}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-board{gap:7px;padding:8px}
.pg-arcade.playing #playPage[data-game=maze] .maze-board{gap:10px;padding:clamp(10px,1.5vw,22px)}
.pg-arcade.playing #playPage[data-game=maze] .maze-grid{padding:4px;gap:8px}
.pg-arcade.playing #playPage .question-top{min-width:0}
.pg-arcade.playing #playPage #voiceStatus:empty,.pg-arcade.playing #playPage #memoryVoiceStatus:empty,.pg-arcade.playing #playPage #mazeVoiceStatus:empty{display:none;min-height:0}
@media(min-width:850px) and (max-height:850px){
 .pg-arcade.playing .pg-header{--pg-header-side-width:clamp(9rem,15vw,13rem)}
 .pg-arcade.playing .pg-brand-copy>span{display:none}
 .pg-arcade.playing .pg-header-picture{aspect-ratio:3}
 .pg-arcade.playing .pg-header-bar{padding:.35rem .55rem;gap:.6rem}
 .pg-arcade.playing .game-hud{padding:4px 8px}
 .pg-arcade.playing .cabinet{padding:7px;gap:7px}
}
@media(max-width:849px){
 .pg-arcade.playing{--pg-stage-budget:calc(100dvh - 310px)}
 .pg-arcade.playing .pg-header{padding:.35rem .55rem 0}
 .pg-arcade.playing .pg-header-bar{grid-template-columns:1fr 1fr;padding:.35rem;gap:.25rem}
 .pg-arcade.playing .pg-brand{grid-column:1;max-width:150px;justify-self:start;padding:0;background:var(--pg-cream)}
 .pg-arcade.playing .pg-brand-wordmark{aspect-ratio:4.4}
 .pg-arcade.playing .pg-brand-copy{display:none}
 .pg-arcade.playing .pg-header-picture{grid-column:2;width:110px;height:34px;aspect-ratio:auto;justify-self:end;border-radius:5px}
 .pg-arcade.playing .pg-header-centre{grid-row:2;grid-column:1/-1;padding:0}
 .pg-arcade.playing .pg-nav{display:flex;flex-wrap:wrap;gap:4px}
 .pg-arcade.playing .pg-nav .pg-nav-item{padding:5px 6px;min-height:44px;font-size:clamp(10px,2.95vw,14px);flex:1 1 auto;border-radius:7px}
 .pg-arcade.playing .pg-nav .pg-nav-subscribe{font-size:clamp(10px,2.95vw,13px)}
 .pg-arcade.playing .headstatus{padding:.25rem 0;gap:5px}
 .pg-arcade.playing .headstatus .iconbtn{min-height:44px;font-size:12px;padding:6px 8px}
 .pg-arcade.playing .game-heading{padding:5px;gap:5px}
 .pg-arcade.playing .game-heading h2{font-size:clamp(15px,4vw,19px)}
 .pg-arcade.playing #gameSubtitle{font-size:clamp(11px,2.8vw,15px)}
 .pg-arcade.playing .game-heading button{font-size:12px;padding:5px 7px}
 .pg-arcade.playing #playPage[data-game=neon] .game-heading,.pg-arcade.playing #playPage[data-game=bubble] .game-heading{grid-template-columns:minmax(0,1fr) auto;gap:4px;margin-bottom:0}
 .pg-arcade.playing #playPage[data-game=neon] .game-heading>div:first-child,.pg-arcade.playing #playPage[data-game=bubble] .game-heading>div:first-child{grid-column:1;grid-row:1;text-align:left}
 .pg-arcade.playing #playPage[data-game=neon] #gameSubtitle,.pg-arcade.playing #playPage[data-game=bubble] #gameSubtitle{grid-column:1;grid-row:2;text-align:left}
 .pg-arcade.playing #playPage[data-game=neon] .game-heading-actions,.pg-arcade.playing #playPage[data-game=bubble] .game-heading-actions{grid-column:2;grid-row:1/3}
 .pg-arcade.playing #playPage[data-game=neon] .game-heading h2{font-size:clamp(16px,4.2vw,22px)}
 .pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{height:clamp(390px,var(--pg-stage-budget),620px);min-height:390px}
 .pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) #neonTargets{grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;inset-inline:2%}
 .pg-arcade.playing #playPage[data-game=neon] .neon-target{font-size:12px;gap:2px;padding:2px;min-height:44px}
 .pg-arcade.playing #playPage[data-game=neon] .neon-target canvas{width:34px!important}
 .pg-arcade.playing #playPage[data-game=neon] .neon-target span{padding:3px 4px;line-height:1.16}
 .pg-arcade.playing[data-learning-level=smooth] #playPage[data-game=neon]:not([data-phase=ended]) .game-screen,.pg-arcade.playing[data-learning-level=sturdy] #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{min-height:530px;height:clamp(530px,var(--pg-stage-budget),700px)}
 .pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{height:clamp(370px,var(--pg-stage-budget),510px);min-height:370px}
 .pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen:has(.piglet-target[data-sentence=true]){min-height:510px;height:clamp(510px,var(--pg-stage-budget),650px)}
 .pg-arcade.playing #playPage[data-game=piglet] #pigletActor{width:90px}
 .pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-grid{max-width:100%;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,auto);gap:5px}
 .pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .item-card{aspect-ratio:1}
 .pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-board{padding:6px;gap:6px}
 .pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) #memoryPrompt{font-size:clamp(18px,5vw,25px);padding:8px}
 .pg-arcade.playing #playPage[data-game=cafe] .quiz{grid-row:3;grid-column:1}
 .pg-arcade.playing #playPage[data-game=cafe] .game-screen{grid-row:4;grid-column:1;min-height:clamp(180px,36dvh,330px);height:auto}
 .pg-arcade.playing #playPage[data-game=cafe] .controls{grid-row:5;grid-column:1}
 .pg-arcade.playing #playPage[data-game=bubble] .game-screen{min-height:clamp(210px,35dvh,360px)}
 .pg-arcade.playing #playPage[data-game=bubble] .quiz{padding:7px;gap:5px}
 .pg-arcade.playing #playPage[data-game=bubble] #question{font-size:clamp(19px,4.5vw,26px)}
 .pg-arcade.playing #playPage[data-game=maze] .maze-board{padding:8px;gap:8px}
 .pg-arcade.playing #playPage[data-game=maze] .maze-grid{padding:2px;gap:5px}
}
@media(max-width:360px){.pg-arcade.playing .pg-nav .pg-nav-item{font-size:11px;padding:4px 5px}.pg-arcade.playing #playPage[data-game=neon] .neon-target{font-size:12px}}

/* Arcade cabinet: layered surfaces, consistent controls and undistorted scenes. */
.pg-arcade.playing{background:radial-gradient(ellipse at 12% 18%,#235e90 0%,transparent 48%),radial-gradient(ellipse at 92% 54%,#393d80 0%,transparent 47%),#102743}
.pg-arcade.playing .play-page{max-width:1380px}
.pg-arcade.playing .game-heading{background:linear-gradient(145deg,#255e8e,#143655);border-color:#72b6d9;box-shadow:0 5px 0 #0e2945,0 10px 22px #0003}
.pg-arcade.playing .cabinet{background:linear-gradient(145deg,#1c5278,#132c4b 75%);border:1px solid #73aac6;box-shadow:inset 0 1px 0 #ffffff38,0 8px 0 #0a2138,0 15px 35px #0004}
.pg-arcade.playing .game-hud{background:linear-gradient(135deg,#244766,#203654);border:1px solid #84aecc55;box-shadow:inset 0 1px 0 #ffffff26}
.pg-arcade.playing .pressure{background:#102b46;border:1px solid #80add155}
.pg-arcade.playing .game-screen{border:1px solid #80add1;box-shadow:inset 0 0 20px #11284460,0 5px 12px #0003}
.pg-arcade.playing .quiz{box-shadow:inset 0 1px 0 #ffffff40,0 5px 14px #0d24433a}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .game-screen,.pg-arcade.playing #playPage[data-game=maze] .game-screen{background:radial-gradient(ellipse at top,#d9f7ff,#a8d5ee 58%,#8bb8df);color:#153655}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-board,.pg-arcade.playing #playPage[data-game=maze] .maze-board{background:transparent;color:#153655;max-width:980px;margin:auto}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-status,.pg-arcade.playing #playPage[data-game=maze] .maze-status,.pg-arcade.playing #playPage[data-game=maze] .memory-voice,.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-voice{color:#143655}
.pg-arcade.playing .item-card{border:2px solid #fff;box-shadow:0 4px 0 #6ba6ce,0 7px 12px #14365530;transition:transform .16s,box-shadow .16s}
.pg-arcade.playing .item-card:not(:disabled):hover{transform:translateY(-3px);box-shadow:0 7px 0 #6ba6ce,0 12px 16px #14365535}
.pg-arcade.playing .item-card[data-state=matched]{animation:pg-correct-celebrate .65s ease-out}
.pg-arcade.playing .item-card[data-state=mismatch]{opacity:.3}
.pg-arcade.playing #playPage[data-game=maze] .maze-board{padding:clamp(14px,2.2vw,26px);gap:12px}
.pg-arcade.playing #playPage[data-game=maze] .maze-board-heading:has(#mazeTileLabel:empty){display:none}
.pg-arcade.playing #playPage[data-game=maze] #mazeWord{display:block;width:min(100%,680px);margin-inline:auto;background:transparent;border:0;padding:0}
.pg-arcade.playing #playPage[data-game=maze] #mazeWord[hidden]{display:none}
.pg-arcade.playing #playPage[data-game=maze] #mazeInput{box-sizing:border-box;width:100%;font:700 clamp(1rem,2.5vw,1.4rem)/1.5 Arial,sans-serif;color:#102b46;background:#fff;border:2px solid #72aaca;border-radius:12px;padding:14px;text-align:center;text-transform:uppercase;min-height:56px;outline-offset:3px}
.pg-arcade.playing #playPage[data-game=maze] #mazeWord[data-state=correct] #mazeInput{background:#defff0;border-color:#09896f;animation:pg-correct-celebrate .65s ease-out}
.pg-arcade.playing #playPage[data-game=maze] #mazeWord[data-state=wrong] #mazeInput{border-color:#c87526}
.pg-arcade.playing #playPage[data-game=maze] .maze-actions button{min-height:44px}
.pg-arcade .pg-voice-gender{background:var(--pg-home)!important;color:var(--pg-ink)!important;border:1px solid #526477!important;min-height:44px;font-size:12px}
.pg-arcade.playing .answer,.pg-arcade.playing .game-heading-actions button,.pg-arcade.playing .primary{transition:transform .15s,box-shadow .15s}
.pg-arcade.playing .answer:not(:disabled):hover,.pg-arcade.playing .primary:not(:disabled):hover{transform:translateY(-2px);box-shadow:0 4px 10px #112c4c45}
@keyframes pg-correct-celebrate{0%,100%{transform:scale(1)}40%{transform:scale(1.035);box-shadow:0 0 0 7px #3ae1a555,0 7px 25px #27c49b80}}
/* On desktop use the real 900 × 520 stage proportion, never stretch the art. */
@media(min-width:850px){.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen,.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{width:min(100%,calc(max(350px,var(--pg-stage-budget))*1.73));height:auto;min-height:0;aspect-ratio:900/520;justify-self:center}
.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen:has(.piglet-target[data-sentence=true]){width:min(100%,calc(max(460px,var(--pg-stage-budget))*1.73));height:auto;min-height:0;aspect-ratio:900/520}}
@media(max-width:849px){.pg-arcade.playing .play-page{padding-inline:7px}.pg-arcade.playing .headstatus{justify-content:center}.pg-arcade.playing .game-heading{grid-template-columns:minmax(0,1fr) auto;gap:6px}.pg-arcade.playing #gameSubtitle{grid-column:1;grid-row:2;text-align:left}.pg-arcade.playing .game-heading-actions{grid-column:2;grid-row:1/3}.pg-arcade.playing #playPage[data-game=maze] .maze-board{padding:10px}.pg-arcade.playing #playPage[data-game=maze] #mazeInput{font-size:16px}}
@media(prefers-reduced-motion:reduce){.pg-arcade.playing .item-card,.pg-arcade.playing .item-card[data-state=matched],.pg-arcade.playing #playPage[data-game=maze] #mazeWord[data-state=correct] #mazeInput,.pg-arcade.playing .answer,.pg-arcade.playing .primary{animation:none;transition:none;transform:none}}

/* Game geometry: invaders must stay well above the ship; use a deeper field, not a compressed strip. */
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{width:min(100%,1080px);height:clamp(550px,calc(100dvh - 245px),700px);min-height:550px;aspect-ratio:auto;align-self:start;justify-self:center;background:#0a1740}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) #neonTargets{grid-template-columns:repeat(5,minmax(0,1fr));gap:14px 12px;inset-inline:3%}
.pg-arcade.playing #playPage[data-game=neon] .neon-target canvas{width:clamp(42px,5vw,70px)!important}
.pg-arcade.playing #playPage[data-game=neon] .neon-target{gap:3px;min-height:44px;font-size:clamp(12px,1.15vw,15px)}
.pg-arcade.playing #playPage[data-game=neon] .neon-target span{padding:4px 6px;line-height:1.2}
.pg-arcade.playing #playPage[data-game=hangman] .game-screen{width:min(100%,840px);height:auto;aspect-ratio:900/520;min-height:0;background:#173b70;border:1px solid #9aeaff;box-shadow:0 0 24px #4adfff35,0 8px 0 #102743}
.pg-arcade.playing #playPage[data-game=hangman] #gameCanvas{object-fit:contain}
@media(max-width:850px){.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{width:100%;height:clamp(510px,calc(100dvh - 220px),650px);min-height:510px}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) #neonTargets{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px 6px}
.pg-arcade.playing #playPage[data-game=neon] .neon-target canvas{width:36px!important}
.pg-arcade.playing #playPage[data-game=neon] .neon-target{font-size:12px;padding:2px;gap:2px}
.pg-arcade.playing #playPage[data-game=neon] .neon-target span{padding:3px 4px}
.pg-arcade.playing #playPage[data-game=hangman] .game-screen{width:100%;aspect-ratio:900/520;height:auto;min-height:0}}

/* Keep the whole game within easy reach; the full site menu remains available. */
.pg-arcade.playing .pg-header{padding:5px 9px 0}
.pg-arcade.playing .pg-header-bar{display:flex;align-items:center;justify-content:center;gap:9px;padding:5px 8px;border-radius:11px}
.pg-arcade.playing .pg-brand{width:clamp(100px,12vw,150px);padding:0;flex:none}
.pg-arcade.playing .pg-brand-copy,.pg-arcade.playing .pg-header-picture{display:none}
.pg-arcade.playing .pg-header-centre{padding:0;flex:1}
.pg-arcade.playing .pg-nav{justify-content:center;gap:5px}
.pg-arcade.playing .pg-nav .pg-nav-item{padding:5px 9px;min-height:40px;font-size:clamp(11px,1.15vw,15px)}
.pg-arcade.playing .headstatus{padding:4px 0;gap:5px}
.pg-arcade.playing .headstatus .iconbtn{min-height:38px;padding:5px 8px;font-size:12px}
.pg-arcade.playing .play-page{padding-top:0;gap:6px}
.pg-arcade.playing .game-heading{margin:0;padding:5px 8px;box-shadow:none}
.pg-arcade.playing .game-heading h2{font-size:clamp(17px,2vw,25px)}
.pg-arcade.playing #gameSubtitle{font-size:clamp(11px,1.1vw,14px)}
.pg-arcade.playing .game-hud{padding:4px 8px;gap:4px}
.pg-arcade.playing .game-hud strong{font-size:20px;line-height:1.05}
.pg-arcade.playing .game-hud span{font-size:10px}
.pg-arcade.playing .pressure{padding:4px 8px;min-height:30px}
.pg-arcade.playing .meter{height:15px;min-height:15px}
.pg-arcade.playing .cabinet{padding:6px;gap:6px}
.pg-arcade.playing .quiz{padding:8px;gap:6px}
.pg-arcade.playing .controls:empty{display:none}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{height:clamp(390px,calc(100dvh - 220px),660px);min-height:390px}
.pg-arcade.playing #playPage[data-game=neon] .neon-target canvas{width:clamp(38px,4.2vw,62px)!important}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) #neonTargets{gap:8px 8px}
.pg-arcade.playing #playPage[data-game=hangman] .game-screen{width:min(100%,calc(clamp(190px,100dvh - 395px,420px)*1.73));aspect-ratio:900/520;height:auto}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .cabinet{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto auto auto;gap:0;background:linear-gradient(150deg,#f8e6bb,#f7d9a6);border-color:#daa162;padding:7px}
.pg-arcade.playing #playPage[data-game=cafe] .game-hud{grid-column:1;grid-row:1;margin-bottom:5px}
.pg-arcade.playing #playPage[data-game=cafe] .pressure{grid-column:1;grid-row:2;margin-bottom:5px}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen{grid-column:1;grid-row:3;width:min(100%,calc(clamp(180px,100dvh - 360px,340px)*2.25));height:auto;min-height:0;aspect-ratio:900/400;justify-self:center;border-radius:12px 12px 0 0;background:#ffe9c5;border:1px solid #bf845c;border-bottom:0;position:relative}
.pg-arcade.playing #playPage[data-game=cafe] #gameCanvas{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .quiz{grid-column:1;grid-row:4;width:min(100%,calc(clamp(180px,100dvh - 360px,340px)*2.25));justify-self:center;border-radius:0 0 12px 12px;border:1px solid #bf845c;border-top:6px solid #b7734c;background:linear-gradient(145deg,#ffedc7,#ffdfab);box-shadow:0 5px 10px #7b4a2c35;color:#27334b;text-align:center;padding:8px;gap:6px}
.pg-arcade.playing #playPage[data-game=cafe] .question{width:100%;text-align:center}
.pg-arcade.playing #playPage[data-game=cafe] #question{color:#172a42;font-size:clamp(18px,2.2vw,27px)}
.pg-arcade.playing #playPage[data-game=cafe] #feedback,.pg-arcade.playing #playPage[data-game=cafe] #questionType{color:#284e5a}
.pg-arcade.playing #playPage[data-game=cafe] .answers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%}
.pg-arcade.playing #playPage[data-game=cafe] .answer{min-width:0;min-height:44px;white-space:normal;overflow-wrap:anywhere;font-size:clamp(12px,1.15vw,15px);background:#fff8e6;color:#152c43;border-color:#b3845a;box-shadow:0 3px 0 #c38b56}
.pg-arcade.playing #playPage[data-game=cafe] .answer[data-state=correct]{background:#a8f0d7}
.pg-arcade.playing #playPage[data-game=cafe] .controls{grid-row:5;grid-column:1;color:#20354b}
@media(max-width:850px){
 .pg-arcade.playing .pg-brand{display:none}
 .pg-arcade.playing .pg-nav .pg-nav-item{min-height:44px;padding:4px 5px;font-size:clamp(10px,2.8vw,13px)}
 .pg-arcade.playing .pg-header-bar{padding:3px;gap:3px}
 .pg-arcade.playing .headstatus .iconbtn{min-height:44px;padding:4px 6px}
 .pg-arcade.playing .pg-voice-gender{min-height:44px}
 .pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{height:clamp(360px,calc(100dvh - 235px),610px);min-height:360px}
 .pg-arcade.playing #playPage[data-game=neon] .neon-target canvas{width:34px!important}
 .pg-arcade.playing #playPage[data-game=hangman] .game-screen{width:min(100%,520px)}
 .pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen,.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .quiz{width:100%}
 .pg-arcade.playing #playPage[data-game=cafe] .answers{grid-template-columns:1fr}
 .pg-arcade.playing #playPage[data-game=cafe] .answer{padding:7px 8px}
}
@media(max-height:760px) and (min-width:851px){.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-grid{max-width:min(100%,calc((100dvh - 255px)*1.5));gap:6px}.pg-arcade.playing #playPage[data-game=bubble] .game-screen{height:clamp(225px,calc(100dvh - 325px),410px)}.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{width:min(100%,calc(clamp(310px,100dvh - 285px,460px)*1.73));aspect-ratio:900/520;height:auto;min-height:0}}

/* Pause is a compact toolbar state, never a page-covering overlay. */
.pg-arcade.playing #playPage[data-phase=paused] #gameOverlay{display:none!important}
.pg-arcade.playing #playPage[data-phase=paused] #pauseBtn{background:#36cda9;color:#102e44;border-color:#b8f4e7}
.pg-arcade.playing #pauseLeaveBtn{background:#ffdc85;color:#112e46;border:1px solid #e3ad51}
.pg-arcade.playing #pauseLeaveBtn[hidden]{display:none!important}
.pg-arcade.playing #playPage[data-phase=paused] .game-screen{outline:1px solid #a7dfec}
.pg-arcade.playing #playPage[data-phase=paused] .game-heading-actions{display:flex;gap:5px}

/* Use the whole stage width, with real circular bubbles maintained by the renderer. */
.pg-arcade.playing #playPage[data-game=bubble]:not([data-phase=ended]) .game-screen{width:100%;max-width:none;min-height:265px;max-height:720px;height:clamp(265px,calc(100dvh - 280px),720px);aspect-ratio:auto;justify-self:stretch;align-self:start;border-radius:10px}
.pg-arcade.playing #playPage[data-game=bubble]:not([data-phase=ended]) #gameCanvas{object-fit:fill;width:100%;height:100%;position:absolute;inset:0}
.pg-arcade.playing #playPage[data-game=bubble]:not([data-phase=ended]) .cabinet{grid-template-rows:auto auto minmax(0,1fr);gap:5px;padding:6px}
.pg-arcade.playing #playPage[data-game=bubble] .quiz{gap:4px;padding:6px}
.pg-arcade.playing #playPage[data-game=bubble] .question{gap:3px}
.pg-arcade.playing #playPage[data-game=bubble] #question{font-size:clamp(18px,2vw,25px)}
.pg-arcade.playing #playPage[data-game=bubble] .answers{max-width:none;gap:6px}
.pg-arcade.playing #playPage[data-game=bubble] .answer{min-height:46px;padding:4px 8px;font-size:clamp(12px,1.3vw,16px)}
.pg-arcade.playing #playPage[data-game=bubble] .bubble-answer-icon{width:34px;height:34px;flex-basis:34px}
.pg-arcade.playing #playPage[data-game=bubble] .controls,.pg-arcade.playing #playPage[data-game=cafe] .controls{display:none}
.pg-arcade.playing .game-instructions{font-size:clamp(11px,1.1vw,14px);line-height:1.25;padding:1px 3px}
@media(max-width:600px){.pg-arcade.playing #playPage[data-game=bubble] .answers{grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}.pg-arcade.playing #playPage[data-game=bubble] .answer{display:flex;flex-direction:column;text-align:center;justify-content:center;min-height:54px;padding:4px 3px;font-size:11px;gap:2px;line-height:1.2}.pg-arcade.playing #playPage[data-game=bubble] .bubble-answer-icon{width:26px;height:26px;flex-basis:26px}.pg-arcade.playing #playPage[data-game=bubble] .game-screen{min-height:265px}}

/* Unified, quiet gameplay layout. Compact controls, stable question area and full playfield. */
.pg-arcade.playing .play-page{max-width:1320px;margin-inline:auto;width:100%;padding-inline:clamp(6px,1.25vw,15px);gap:5px;box-sizing:border-box}
.pg-arcade.playing .game-heading h2{font-size:clamp(17px,2vw,25px);font-weight:750}
.pg-arcade.playing .game-heading-actions{gap:4px}
.pg-arcade.playing .game-heading-actions button{font-size:12px;min-height:40px;padding:6px 10px}
.pg-arcade.playing .game-hud{font-variant-numeric:tabular-nums}
.pg-arcade.playing .cabinet{gap:5px;border-radius:12px;box-shadow:none;padding:6px}
.pg-arcade.playing .game-hud,.pg-arcade.playing .quiz,.pg-arcade.playing .pressure{box-shadow:none;border-radius:8px}
.pg-arcade.playing .controls{display:none}
.pg-arcade.playing .question-top>span{font-weight:650;letter-spacing:.02em}
.pg-arcade.playing .answer:not(:disabled):hover,.pg-arcade.playing .primary:not(:disabled):hover{transform:none;box-shadow:0 0 0 2px #9bd8f0}
.pg-arcade.playing .answer,.pg-arcade.playing .primary{font-weight:700}
.pg-arcade.playing #playPage[data-game=hangman] .quiz{gap:4px;padding:8px;max-width:none;min-height:0;background:#152f4c;border-color:#557a9b}
.pg-arcade.playing #playPage[data-game=hangman] .question{padding:0;gap:3px;width:min(100%,760px);border:0}
.pg-arcade.playing #playPage[data-game=hangman] .question-top{width:100%;justify-content:center}
.pg-arcade.playing #playPage[data-game=hangman] #question{min-height:1.35em;line-height:1.3;font-size:clamp(16px,1.8vw,23px);font-weight:700;background:transparent!important;color:#ecf9ff!important;padding:0!important}
.pg-arcade.playing #playPage[data-game=hangman] #feedback{min-height:1.25em;line-height:1.2;font-size:12px;display:block;color:#b3f6df}
.pg-arcade.playing #playPage[data-game=hangman] #voiceStatus{min-height:14px;font-size:11px;line-height:1.1}
.pg-arcade.playing #playPage[data-game=hangman] #voiceStatus:empty{display:block}
.pg-arcade.playing #playPage[data-game=hangman] #answers{gap:4px;width:min(100%,760px)}
.pg-arcade.playing #playPage[data-game=hangman] .hang-prompt{background:transparent!important;color:#9be9ff!important;min-height:1.5em;padding:4px 6px;font-weight:750;line-height:1.25;font-size:clamp(16px,2vw,24px);border:0}
.pg-arcade.playing #playPage[data-game=hangman] .hang-type-entry{width:min(100%,390px);gap:4px}
.pg-arcade.playing #playPage[data-game=hangman] .hang-type-entry label{font-size:11px;font-weight:650;color:#c5dff2}
.pg-arcade.playing #playPage[data-game=hangman] .hang-input{min-height:44px;padding:7px 10px;font-weight:650;font-size:clamp(16px,1.65vw,20px);border-color:#8dcced}
.pg-arcade.playing #playPage[data-game=hangman] .hang-tried{display:block;min-height:1.3em;font-size:11px;line-height:1.3;margin:0}
.pg-arcade.playing #playPage[data-game=hangman] .hang-help{width:min(100%,390px);padding:0;border:0;gap:3px}
.pg-arcade.playing #playPage[data-game=hangman] .hang-help-label{font-size:11px;font-weight:650}
.pg-arcade.playing #playPage[data-game=hangman] .hang-spelling-choice{font-size:clamp(13px,1.4vw,18px);min-height:40px;padding:4px 6px;font-weight:650;box-shadow:none;background:#204d70;border:1px solid #7aa8c5;color:#eaf9ff}
.pg-arcade.playing #playPage[data-game=hangman] .game-screen{width:min(100%,calc(var(--pg-live-stage-height,240px)*1.73));min-height:150px!important;height:clamp(150px,calc(100dvh - 450px),370px);aspect-ratio:auto;box-shadow:none;align-self:start}
.pg-arcade.playing #playPage[data-game=hangman] .game-screen canvas{object-fit:contain}
.pg-arcade.playing #playPage[data-game=hangman] .announce{display:none}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{width:100%;max-width:none;min-height:260px!important;aspect-ratio:auto;height:clamp(260px,calc(100dvh - 210px),700px)}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) #neonTargets{display:block;position:absolute;inset:0;pointer-events:none}
.pg-arcade.playing #playPage[data-game=neon] #neonTargets[hidden]{display:none!important}
.pg-arcade.playing #playPage[data-game=neon] .neon-target{position:absolute;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:0 2px;gap:1px;min-height:36px;border:none;box-shadow:none;background:transparent;pointer-events:auto;transition:opacity .25s;outline-offset:2px}
.pg-arcade.playing #playPage[data-game=neon] .neon-target canvas{width:clamp(31px,4.9vw,62px)!important}
.pg-arcade.playing #playPage[data-game=neon] .neon-target span{border:0!important;box-shadow:none!important;padding:0 2px!important;background:#0e2153a6!important;color:#f2f8ff;font-size:clamp(10px,1.15vw,14px);font-weight:650;line-height:1.15;letter-spacing:.01em;border-radius:4px;white-space:normal;overflow-wrap:anywhere}
.pg-arcade.playing #playPage[data-game=neon] .neon-prompt{position:absolute;z-index:4;bottom:16%;left:50%;transform:translateX(-50%);max-width:80%;width:max-content;min-height:36px;background:#0a1c46b8;color:#c7f1ff;font-size:clamp(17px,2.3vw,27px);font-weight:700;line-height:1.2;text-align:center;text-shadow:0 0 10px #63bdff;box-shadow:none;border:0;border-radius:8px;padding:3px 9px}
.pg-arcade.playing #playPage[data-game=neon] .neon-prompt[hidden]{display:none}
.pg-arcade.playing #playPage[data-game=neon]:is([data-phase=playing],[data-phase=paused]) .quiz{display:none}
.pg-arcade.playing #playPage[data-game=neon]:is([data-phase=playing],[data-phase=paused]) .game-screen{grid-row:3}
.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{width:min(100%,calc(var(--pg-live-stage-height,360px)*1.73));min-height:210px!important;aspect-ratio:auto}
.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen:has(.piglet-target[data-sentence=true]){min-height:210px!important}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen,.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .quiz{width:min(100%,calc(var(--pg-live-stage-height,270px)*2.25))}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen{min-height:145px!important;aspect-ratio:auto}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-grid{width:100%;max-width:min(100%,calc(var(--pg-grid-height,360px)*1.7));height:var(--pg-grid-height,auto);grid-template-rows:repeat(2,minmax(0,1fr));grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .item-card{height:100%;aspect-ratio:auto;min-height:0;box-shadow:none;border-width:2px}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .item-card img{width:100%;height:100%;object-fit:cover}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-board{gap:4px;padding:6px}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-status,.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-voice{font-size:12px;margin:0}
.pg-arcade.playing #playPage[data-game=maze] .maze-board{padding:clamp(10px,2vw,20px);gap:7px}
.pg-arcade.playing #playPage[data-game=bubble]:not([data-phase=ended]) .game-screen{min-height:215px!important}
@media(max-width:600px){.pg-arcade.playing .play-page{padding-inline:5px}.pg-arcade.playing .cabinet{padding:4px;gap:4px}.pg-arcade.playing .headstatus{gap:3px}.pg-arcade.playing .headstatus .iconbtn,.pg-arcade.playing .pg-voice-gender{min-height:40px;font-size:10px}.pg-arcade.playing #playPage[data-game=neon] .neon-target canvas{width:30px!important}.pg-arcade.playing #playPage[data-game=neon] .neon-target span{font-size:10px}.pg-arcade.playing #playPage[data-game=neon] .neon-prompt{font-size:17px}.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen,.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .quiz{width:100%}.pg-arcade.playing #playPage[data-game=cafe] .answers{grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}.pg-arcade.playing #playPage[data-game=cafe] .answer{font-size:11px;padding:5px 3px;line-height:1.2}.pg-arcade.playing #playPage[data-game=hangman] .question-top{gap:5px}.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=drop],[data-game=calendar],[data-game=transport]) .memory-grid{max-width:100%}.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{width:100%}}

/* Cat Dash: give the actual playfield the space; the word is heard, not a repeated heading. */
.pg-arcade.playing #playPage[data-game=piglet] #gameInstructions{display:none!important}
.pg-arcade.playing #playPage[data-game=piglet] .cabinet{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto minmax(0,1fr);gap:6px;padding:6px}
.pg-arcade.playing #playPage[data-game=piglet] .game-hud{grid-row:1;grid-column:1/-1;padding:4px 9px;gap:4px;min-height:0}
.pg-arcade.playing #playPage[data-game=piglet] .game-hud>div{padding:0;min-height:0}
.pg-arcade.playing #playPage[data-game=piglet] .game-hud strong{font-size:18px;line-height:1.1}
.pg-arcade.playing #playPage[data-game=piglet] .game-hud span{font-size:10px}
.pg-arcade.playing #playPage[data-game=piglet] .pressure{grid-row:2;grid-column:1;width:100%;min-width:0;min-height:40px;padding:4px 8px;align-self:center}
.pg-arcade.playing #playPage[data-game=piglet] .quiz{grid-row:2;grid-column:2;width:auto;min-width:0;max-width:none;min-height:0;align-self:center;padding:0;border:0;background:transparent;gap:0;box-shadow:none}
.pg-arcade.playing #playPage[data-game=piglet] .quiz .question{display:flex;width:auto;min-height:0;padding:0;gap:0;border:0;background:transparent}
.pg-arcade.playing #playPage[data-game=piglet] .question-top{display:flex;justify-content:center;gap:0}
.pg-arcade.playing #playPage[data-game=piglet] #question,.pg-arcade.playing #playPage[data-game=piglet] #questionType,.pg-arcade.playing #playPage[data-game=piglet] #answers:empty,.pg-arcade.playing #playPage[data-game=piglet] #readyDirectionSlot:not(:has(#fixedGameStart:not([hidden]))){display:none!important}
.pg-arcade.playing #playPage[data-game=piglet] #listen{min-height:40px;padding:6px 10px;background:#e9f8ff;color:#164573;font-size:12px;font-weight:700;white-space:nowrap}
.pg-arcade.playing #playPage[data-game=piglet] #voiceStatus:empty{display:none}
.pg-arcade.playing #playPage[data-game=piglet] #voiceStatus:not(:empty){font-size:10px;max-width:145px;color:#e9f8ff}
.pg-arcade.playing #playPage[data-game=piglet][data-phase=ready] .quiz .question{display:none}
.pg-arcade.playing #playPage[data-game=piglet][data-phase=ready] #fixedGameStart{padding:0}
.pg-arcade.playing #playPage[data-game=piglet][data-phase=ready] #fixedStartButton{min-height:40px;padding:5px 10px;font-size:12px;white-space:nowrap;min-width:0;width:auto}
.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen,.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen:has(.piglet-target[data-sentence=true]){grid-row:3;grid-column:1/-1;width:100%;max-width:none;justify-self:stretch;align-self:start;aspect-ratio:auto;height:clamp(300px,calc(100dvh - 220px),680px);min-height:285px!important;max-height:680px;overflow:hidden;border-radius:10px}
.pg-arcade.playing #playPage[data-game=piglet][data-phase=ended] .game-screen{grid-row:3;grid-column:1/-1;width:100%;max-width:none}
.pg-arcade.playing #playPage[data-game=piglet] #gameCanvas{width:100%;height:100%;object-fit:fill;inset:0}
.pg-arcade.playing #playPage[data-game=piglet] #pigletTargets{inset:0}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true]{width:clamp(125px,17vw,235px);aspect-ratio:200/160;min-height:0;height:auto}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target strong,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-long=true] strong,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true] strong{left:61%;top:74%;width:54%;min-height:0;height:auto;padding:1px 2px;text-wrap:balance;overflow-wrap:anywhere;color:#50372a;font:750 clamp(11px,1.15vw,17px)/1.06 Arial,Helvetica,sans-serif;background:transparent!important;text-shadow:0 1px 0 #fff9;box-shadow:none!important}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-long=true] strong{font-size:clamp(10px,1vw,14px)}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true] strong{font-size:clamp(9px,.95vw,13px);width:57%;top:72%;line-height:1.04}
.pg-arcade.playing #playPage[data-game=piglet] #pigletActor{width:clamp(80px,11vw,146px);z-index:3;filter:drop-shadow(0 4px 2px #59462f40)}
@media(max-width:850px){.pg-arcade.playing #playPage[data-game=piglet] .piglet-target,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true]{width:min(43%,180px)}}
@media(max-width:600px){.pg-arcade.playing #playPage[data-game=piglet] .cabinet{padding:4px;gap:4px}.pg-arcade.playing #playPage[data-game=piglet] .pressure{padding:3px 4px;min-height:38px;gap:4px}.pg-arcade.playing #playPage[data-game=piglet] .pressure strong,.pg-arcade.playing #playPage[data-game=piglet] .pressure span{font-size:10px}.pg-arcade.playing #playPage[data-game=piglet] #listen{min-height:38px;padding:4px 6px;font-size:11px}.pg-arcade.playing #playPage[data-game=piglet] .piglet-target,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true]{width:min(45%,160px)}.pg-arcade.playing #playPage[data-game=piglet] .piglet-target strong{font-size:11px}.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true] strong{font-size:9.5px}.pg-arcade.playing #playPage[data-game=piglet] #pigletActor{width:91px}}
 
/* Light comic burst in the playfield, based on the visual direction rather than stock artwork. */
.pg-arcade.playing #playPage[data-game=bubble] .announce.show{color:#192e4c;background:#ffe15c;box-shadow:none;text-shadow:none;padding:24px 40px;font-size:clamp(20px,3vw,34px);font-weight:850;clip-path:polygon(0 48%,10% 35%,4% 14%,24% 21%,31% 0%,43% 15%,56% 1%,65% 16%,85% 7%,88% 31%,100% 45%,87% 57%,96% 80%,76% 76%,65% 100%,51% 84%,34% 99%,28% 79%,9% 90%,14% 66%)}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen,.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .quiz{width:100%;max-width:none;justify-self:stretch}
.pg-arcade.playing #playPage[data-game=cafe] .quiz{background:linear-gradient(180deg,#ffd7b1,#f7b98e);border-color:#aa634a}
.pg-arcade.playing #playPage[data-game=cafe] .answer{background:#fff5df;border-color:#b67f62}

/* Word Builder: warm sunshine and polished teal controls, retaining the keyboard workflow. */
.pg-arcade.playing #playPage[data-game=maze] .game-screen{background:radial-gradient(ellipse at 10% 5%,#fffdf4 0%,#ffe5a0 35%,#ffbf70 80%,#ffa574 100%);border-color:#e1b671;color:#4e321b}
.pg-arcade.playing #playPage[data-game=maze] .maze-board{color:#4e321b;background:transparent}
.pg-arcade.playing #playPage[data-game=maze] #mazeQuestion{background:#fff7df;color:#4e321b;border:1px solid #dba95c;box-shadow:0 3px 8px #9e62251f;font-weight:750}
.pg-arcade.playing #playPage[data-game=maze] #mazeInput{background:#fffdf9;color:#123a42;border:2px solid #1595a6;box-shadow:0 3px 0 #117e8e33}
.pg-arcade.playing #playPage[data-game=maze] .maze-status,.pg-arcade.playing #playPage[data-game=maze] .memory-voice,.pg-arcade.playing #playPage[data-game=maze] .maze-language{color:#55351c}
.pg-arcade.playing #playPage[data-game=maze] .maze-actions .primary,.pg-arcade.playing #playPage[data-game=maze] #fixedStartButton{background:linear-gradient(160deg,#38d2d8,#0495a6 75%);color:#073843;border:1px solid #0a7586;box-shadow:0 3px 0 #0e6b78;border-radius:14px;font-weight:800}
.pg-arcade.playing #playPage[data-game=maze] .maze-actions .secondary,.pg-arcade.playing #playPage[data-game=maze] .maze-toolbar .secondary{background:#fff9e8;color:#37545b;border:1px solid #b19d6e;box-shadow:none}
/* Word Fishing: original illustrated answer sprites and a water scene. */
.pg-arcade.playing #playPage[data-game=neon] .cabinet{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr);gap:5px;padding:5px;background:linear-gradient(160deg,#18587b,#18556f);border-color:#9ad6e5}
.pg-arcade.playing #playPage[data-game=neon] .game-hud{grid-row:1;padding:3px 8px;min-height:0}
.pg-arcade.playing #playPage[data-game=neon] .game-hud strong{font-size:18px;line-height:1.1}
.pg-arcade.playing #playPage[data-game=neon] .pressure{grid-row:2;padding:3px 8px;min-height:34px}
.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{width:100%;max-width:none;min-height:285px!important;height:clamp(285px,calc(100dvh - 210px),680px);grid-row:3;aspect-ratio:auto;background:#37c6dc;border:1px solid #a6e6f7;border-radius:12px;overflow:hidden}
.pg-arcade.playing #playPage[data-game=neon][data-phase=ready] .quiz{grid-row:3;width:100%;padding:4px;min-height:0}
.pg-arcade.playing #playPage[data-game=neon][data-phase=ready] .game-screen{grid-row:4;height:clamp(270px,calc(100dvh - 265px),600px)}
.pg-arcade.playing #playPage[data-game=neon] #gameCanvas{position:absolute;inset:0;object-fit:fill;width:100%;height:100%;cursor:default}
.pg-arcade.playing #playPage[data-game=neon] #neonTargets{position:absolute!important;display:block;inset:0!important;z-index:2}
.pg-arcade.playing #playPage[data-game=neon] #neonTargets[hidden]{display:none!important}
.pg-arcade.playing #playPage[data-game=neon] .neon-target.fish-target{position:absolute;display:block;min-height:0;margin:0;padding:0!important;border:0!important;border-radius:50%;outline-offset:2px;color:#163f53;background:transparent!important;box-shadow:none!important;cursor:pointer;filter:drop-shadow(0 4px 4px #145b6e45);transition:opacity .25s}
.pg-arcade.playing #playPage[data-game=neon] .neon-target.fish-target canvas{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;aspect-ratio:auto;object-fit:fill;filter:none!important}
.pg-arcade.playing #playPage[data-game=neon] .neon-target.fish-target span{position:absolute;left:56%;top:53%;transform:translate(-50%,-50%);width:57%;max-width:none;padding:0!important;white-space:normal;overflow-wrap:anywhere;line-height:1.1;color:#16374b!important;background:transparent!important;box-shadow:none!important;border:0!important;text-shadow:none!important;font:750 var(--fish-font,14px)/1.12 Arial,Helvetica,sans-serif;text-align:center;text-wrap:balance}
.pg-arcade.playing #playPage[data-game=neon] .neon-target.fish-target:focus-visible,.pg-arcade.playing #playPage[data-game=neon] .neon-target.fish-target:hover:not(:disabled){outline:3px solid #fff8ca}
.pg-arcade.playing #playPage[data-game=neon] .neon-target.fish-target[data-result=correct]{opacity:0}
.pg-arcade.playing #playPage[data-game=neon] .neon-target.fish-target[data-result=wrong]{opacity:.26}
.pg-arcade.playing #playPage[data-game=neon] .neon-prompt{min-height:44px;max-width:60%;width:max-content;top:5%;bottom:auto;left:67%;background:#fff9db;color:#154c65;font-size:clamp(14px,2.1vw,25px);font-weight:750;line-height:1.18;text-shadow:none;border:1px solid #ffcb70;border-radius:20px;padding:7px 15px;box-shadow:0 3px 7px #236b8640}
@media(max-width:640px){.pg-arcade.playing #playPage[data-game=neon]:not([data-phase=ended]) .game-screen{min-height:330px!important;height:clamp(330px,calc(100dvh - 225px),600px)}.pg-arcade.playing #playPage[data-game=neon] .neon-prompt{max-width:60%;font-size:13px;padding:5px 8px;top:3%}}

#playPage[data-game=food] #screen{background:radial-gradient(ellipse at 10% 15%,#fff7dc,#ffe6a9 60%,#ffd8a0);border:2px solid #eaa54a;border-radius:22px;box-shadow:inset 0 2px 8px #b76f1835,0 12px 24px #071e3e3b}
#playPage[data-game=food] .memory-board{background:transparent;color:#562f21}
#playPage[data-game=food] .memory-toolbar strong{color:#6f3b24}
#playPage[data-game=food] .item-prompt{background:#fffaf0;color:#472b1e;border:1px solid #efc47d;border-radius:13px;box-shadow:0 3px 0 #e8aa58;font-weight:700;text-transform:none}
#playPage[data-game=food] .memory-card{background:#fff7e7;border:2px solid #f2c680;border-radius:16px;box-shadow:0 4px 0 #d99e52,0 8px 15px #a9762826;transition:transform .18s,box-shadow .18s}
#playPage[data-game=food] .memory-card:not(:disabled):hover{transform:translateY(-3px);box-shadow:0 7px 0 #d99e52,0 10px 15px #a9762826}
#playPage[data-game=food] .memory-status{color:#5a3528}
#playPage[data-game=food] #foodGuide{display:block;color:#6d3c20;font-size:.85rem;font-weight:700;text-align:center;padding:2px;margin:0}
#playPage[data-game=food] #foodGuide[hidden]{display:none}


#playPage[data-game=drop] #screen{background:radial-gradient(ellipse at 10% 10%,#d4fcff,#a8d8fd 70%,#9fa8f8);border:1px solid #9edcff;border-radius:22px}
#playPage[data-game=drop] .memory-board{background:transparent;color:#153b66}
#playPage[data-game=drop] .memory-toolbar strong{color:#153b66}
#playPage[data-game=drop] .item-prompt{background:#f6fbff;color:#153b66;border:1px solid #a9dafa;border-radius:12px;font-weight:700;text-transform:none}
#playPage[data-game=drop] .memory-status{color:#153b66;font-weight:600}
#playPage[data-game=drop] #foodGuide{font-size:.85rem;color:#153b66;text-align:center;font-weight:700}
#playPage[data-game=drop] .pg-drop-grid{display:flex!important;flex-direction:column;gap:6px;align-items:center;max-width:820px;width:100%;margin:auto;min-height:0}
.pg-drop-tray{display:flex;align-items:center;justify-content:center;gap:6px;min-height:45px;width:100%;flex-wrap:wrap}
.pg-drop-token{display:flex;align-items:center;justify-content:center;min-height:36px;max-width:100%;padding:4px 11px;border-radius:24px;color:#152e52;background:radial-gradient(ellipse at 30% 22%,#ffffffa0,transparent 38%),linear-gradient(155deg,var(--token-color,#ffd36b),var(--token-color,#ffd36b));border:1px solid #ffffff70;box-shadow:inset 0 -3px 5px #0002,0 3px 4px #173a6a44;font-size:clamp(10px,1.6vw,17px);line-height:1.15;text-align:center;font-weight:750;overflow-wrap:anywhere}
.pg-drop-active{cursor:grab}
.pg-drop-pick{background:none;border:2px solid transparent;padding:2px;border-radius:30px;cursor:pointer}
.pg-drop-pick[aria-pressed=true]{border-color:#1754ab;transform:translateY(-3px)}
.pg-drop-board{display:grid;gap:5px;width:min(100%,750px);background:linear-gradient(150deg,#3581cf,#214b95);padding:7px;border-radius:16px;box-shadow:0 6px 0 #16376f,0 9px 16px #214b9550;border:2px solid #79c9ff}
.pg-drop-column{min-width:0}
.pg-drop-column-button{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;width:100%;color:white;background:transparent;border:0;border-radius:9px;padding:2px;cursor:pointer;text-align:center;}
.pg-drop-column-button:not(:disabled):hover{background:#ffffff20}
.pg-drop-label{display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:32px;font-size:clamp(10px,1.4vw,15px);line-height:1.05;font-weight:700;color:white;overflow-wrap:anywhere;box-shadow:inset 0 -2px var(--column-color);padding-bottom:4px}
.pg-drop-label small{font-size:clamp(8px,1vw,12px);font-weight:500;color:#d8efff}
.pg-drop-slot{display:flex;align-items:center;justify-content:center;border-radius:30px;min-width:0;height:clamp(24px,4.8vh,42px);background:#174071;box-shadow:inset 0 3px 6px #0b224a88;border:1px solid #95c8f388;overflow:hidden}
.pg-drop-slot .pg-drop-token{width:100%;height:100%;min-height:0;padding:2px 4px;font-size:clamp(9px,1.3vw,14px)}
.pg-drop-next{outline:2px solid #ffda69;outline-offset:0}
.pg-drop-landed{animation:pg-token-land .22s cubic-bezier(.3,1.3,.5,1) both}
@keyframes pg-token-land{from{transform:translateY(-28px);opacity:.35}to{transform:translateY(0);opacity:1}}
@media(prefers-reduced-motion:reduce){.pg-drop-landed{animation:none}}
@media(max-width:480px){.pg-drop-board{gap:2px;padding:4px}.pg-drop-column-button{padding:1px;gap:3px}.pg-drop-slot{height:36px}.pg-drop-label{min-height:32px}.pg-drop-token{padding:4px 6px}.pg-drop-tray{min-height:40px}}


/* Unified cabinet heading. Equal outer columns keep game title centred. */
.pg-arcade.playing #playPage .game-heading{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.55fr) minmax(0,1fr)!important;grid-template-rows:auto!important;align-items:center;gap:5px;padding:5px 8px}
.pg-arcade.playing #playPage .game-heading .game-title-centred{grid-column:2!important;grid-row:1!important;text-align:center!important;min-width:0}
.pg-arcade.playing #playPage .game-heading .game-title-centred h2{font-size:clamp(14px,2.2vw,25px)!important;line-height:1.12;font-weight:750;overflow-wrap:anywhere;text-align:center}
.pg-arcade.playing #playPage .game-heading #gameSubtitle{grid-column:1!important;grid-row:1!important;justify-self:start;text-align:left!important;font-size:clamp(10px,1.3vw,15px)!important;line-height:1.1}
.pg-arcade.playing #playPage .game-heading .game-heading-actions{grid-column:3!important;grid-row:1!important;justify-self:end;justify-content:flex-end;flex-wrap:wrap;gap:3px;min-width:0}
.pg-arcade.playing #playPage .game-heading .game-heading-actions button{min-height:35px;font-size:clamp(10px,1.1vw,13px);padding:5px 7px}
@media(max-width:480px){.pg-arcade.playing #playPage .game-heading{grid-template-columns:minmax(0,1fr) minmax(0,1.65fr) minmax(0,1fr)!important;padding:5px 4px;gap:3px}.pg-arcade.playing #playPage .game-heading .game-title-centred h2{font-size:clamp(13px,4vw,18px)!important}.pg-arcade.playing #playPage .game-heading .game-heading-actions button{padding:4px 5px;min-height:32px}.pg-arcade.playing #playPage .game-heading #gameModeStatus{font-size:9px}}
/* An unchanging picture grid avoids flickering as voice and feedback text changes. */
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) .memory-grid{height:clamp(145px,calc(100dvh - 330px),420px)!important;max-width:min(100%,clamp(235px,calc((100dvh - 330px)*1.65),690px))!important;margin-inline:auto}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) .item-prompt{height:clamp(50px,9dvh,68px);min-height:0!important;display:flex;align-items:center;justify-content:center;line-height:1.13;padding:4px 7px;overflow-wrap:anywhere;text-transform:none}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) .memory-status,.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) .memory-voice{min-height:1.2em;line-height:1.2}
.pg-arcade.playing #playPage[data-game=drop] .memory-grid{height:auto!important;max-width:750px!important;gap:5px}
@media(max-width:480px){.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) .memory-grid{height:clamp(120px,calc(100dvh - 300px),310px)!important;max-width:100%!important}.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) .item-prompt{font-size:clamp(13px,4vw,18px)}}


/* Cat Dash: a fixed-height coastal scene, plain English cue, smaller moving birds. */
.pg-arcade.playing #playPage[data-game=piglet] .cabinet{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto auto auto minmax(0,1fr)!important;gap:5px}
.pg-arcade.playing #playPage[data-game=piglet] .quiz{grid-column:1!important;grid-row:2!important;width:100%!important;min-height:38px!important;margin:0!important;align-self:stretch}
.pg-arcade.playing #playPage[data-game=piglet] .quiz .question{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,2.5fr) minmax(0,1fr);grid-template-rows:1fr;align-items:center;width:100%!important;min-height:40px;gap:4px}
.pg-arcade.playing #playPage[data-game=piglet] .question-top{grid-column:3;grid-row:1;justify-content:flex-end}
.pg-arcade.playing #playPage[data-game=piglet] #question{display:block!important;grid-column:2;grid-row:1;margin:0;text-align:center;color:#f7fbff;font-size:clamp(14px,2vw,24px)!important;font-weight:650;line-height:1.1;text-transform:none;overflow-wrap:anywhere}
.pg-arcade.playing #playPage[data-game=piglet] #feedback,.pg-arcade.playing #playPage[data-game=piglet] #voiceStatus{display:none!important}
.pg-arcade.playing #playPage[data-game=piglet][data-phase=ready] .quiz .question{display:none!important}
.pg-arcade.playing #playPage[data-game=piglet] .pressure{grid-column:1!important;grid-row:3!important;min-height:33px!important;padding:3px 7px}
.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{grid-column:1!important;grid-row:4!important;height:clamp(250px,calc(100dvh - 280px),620px)!important;width:100%!important;max-width:none!important;min-height:0!important;aspect-ratio:auto!important}
.pg-arcade.playing #playPage[data-game=piglet][data-phase=ended] .game-screen{grid-row:4!important}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target strong,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-long=true] strong,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true] strong{font:650 var(--bird-font,11px)/1.02 Arial,Helvetica,sans-serif!important;left:60%;top:73%;width:60%;letter-spacing:0;text-transform:none;padding:0}
@media(max-width:600px){.pg-arcade.playing #playPage[data-game=piglet] .quiz .question{grid-template-columns:minmax(0,1fr) minmax(0,2.3fr) minmax(0,1fr);min-height:44px}.pg-arcade.playing #playPage[data-game=piglet] #question{font-size:clamp(12px,3.8vw,16px)!important}.pg-arcade.playing #playPage[data-game=piglet]:not([data-phase=ended]) .game-screen{height:clamp(238px,calc(100dvh - 270px),490px)!important}}


/* Colour sorting tests recall: unlabelled glossy colour counters, neutral column labels. */
.pg-drop-tray .pg-colour-chip{display:block;width:42px;height:42px;min-height:42px;border-radius:50%;padding:0;border:2px solid #fff9}
.pg-drop-board[data-stage=colours] .pg-drop-label{box-shadow:inset 0 -2px #a9d3fa;font-weight:700}
.pg-drop-board[data-stage=colours] .pg-drop-slot{width:clamp(27px,5.1vh,46px);height:clamp(27px,5.1vh,46px);border-radius:50%;justify-self:center}
.pg-drop-board[data-stage=colours] .pg-drop-slot .pg-colour-chip{width:100%;height:100%;border-radius:50%;padding:0}

/* Barcelos folk palette: hand-painted red, sunshine yellow, cobalt, leaf green and ivory.
   Small repeating dot bands decorate the frame, leaving the learning content readable. */
:root{
 --pg-navy:#164b78;--pg-ink:#202733;--pg-cream:#fff7df;--pg-home:#fffaf0;
 --pg-games:#078f80;--pg-study:#ffdd57;--pg-dashboard:#2470bf;--pg-subscribe:#ffe15c;
 --pg-start:#55d6a0;--pg-smooth:#64c8e8;--pg-sturdy:#ffcb54;
 --pg-games-surface:#c7f5df;--pg-reading:#fffdfa;--pg-decision:#d8f5ff;
 --pg-folk-red:#e32935;--pg-folk-yellow:#ffda36;--pg-folk-blue:#32a8d1;--pg-folk-green:#31ad6d;
 --pg-folk-dots:radial-gradient(circle at 8px 8px,#f9d83b 2px,transparent 2.6px),radial-gradient(circle at 24px 8px,#e94349 2px,transparent 2.6px),radial-gradient(circle at 40px 8px,#38b9d7 2px,transparent 2.6px),radial-gradient(circle at 56px 8px,#4bc981 2px,transparent 2.6px);
}
.pg-header-bar,.pg-arcade.playing .pg-header-bar{
 background:var(--pg-folk-dots) left bottom/64px 16px repeat-x,linear-gradient(112deg,#124979,#185f87 55%,#1c456c)!important;
 border-color:#f7ce4e!important;box-shadow:0 5px 0 #0c315a,0 8px 25px #18304b28;
 padding-bottom:16px!important;
}
.pg-nav .pg-nav-item{font-weight:720}
.pg-nav .pg-nav-games{background:#a9ead1!important}
.pg-nav .pg-nav-study,.pg-nav .pg-nav-subscribe{background:#ffdf65!important}
.pg-nav .pg-nav-dashboard{background:#1e66b6!important}
.pg-arcade.playing .cabinet{
 background:var(--pg-folk-dots) left bottom/64px 16px repeat-x,linear-gradient(135deg,#155477,#174765 54%,#183d5a)!important;
 padding-bottom:15px!important;border-color:#70b6c6;
}
.pg-arcade.playing .game-heading{
 border-bottom:2px solid #f5cc4a!important;border-radius:10px;
 background:linear-gradient(90deg,#175275,#163d5f)!important;
}
.pg-arcade.playing .game-screen{border-color:#b6e7e5!important}
.pg-arcade.playing .meter>div{background:linear-gradient(90deg,#49d79b,#ffe05c,#ef4650)!important}
.pg-arcade.playing .primary{background:#ffe26b!important;color:#172a39!important;border-color:#ffe98e!important}
.pg-arcade.playing #playPage .pg-hidden-score,.pg-arcade.playing #playPage #mazeScore[hidden],.pg-arcade.playing #playPage #memoryPairs[hidden]{display:none!important}
.pg-arcade.playing #playPage .game-hud{grid-template-columns:repeat(3,minmax(0,1fr));align-items:center}
.pg-arcade.playing #playPage[data-game=piglet] .game-hud{grid-template-columns:repeat(2,minmax(0,1fr))}
.pg-arcade.playing #playPage #hearts{display:flex;gap:4px;align-items:center;line-height:1;height:33px}
.pg-arcade.playing #playPage #hearts .pg-life{width:29px;height:33px;object-fit:contain;border-radius:5px;background:white;box-shadow:0 1px 3px #00193488}
.pg-arcade.playing #playPage #hearts .pg-life.spent{filter:grayscale(1);opacity:.28}
.pg-arcade.playing #playPage .memory-toolbar,.pg-arcade.playing #playPage .maze-toolbar{justify-content:flex-end}
.pg-arcade.playing #playPage[data-game=hangman] .quiz{background:#fdf9eb!important;color:#202733;border:1px solid #f8d66e;justify-content:center;min-height:0!important}
.pg-arcade.playing #playPage[data-game=hangman] #question{color:#25334a!important;font:650 clamp(20px,2.5vw,30px)/1.2 "Arial Rounded MT Bold","Trebuchet MS",Arial,sans-serif!important;text-transform:none}
.pg-arcade.playing #playPage[data-game=hangman] .question-top>span,.pg-arcade.playing #playPage[data-game=hangman] #gameInstructions,.pg-arcade.playing #playPage[data-game=hangman] .hang-help-label{display:none!important}
.pg-arcade.playing #playPage[data-game=hangman] #feedback{color:#9f302f;font-size:12px;min-height:1.2em}
.pg-arcade.playing #playPage[data-game=hangman] #voiceStatus{color:#9f302f;font-size:12px;min-height:0}
.pg-arcade.playing #playPage[data-game=hangman] #voiceStatus:empty{display:none!important}
.pg-arcade.playing #playPage[data-game=hangman] .hang-prompt{
 color:#12618b!important;background:#d7f0f5!important;font-family:"Courier New",Courier,monospace!important;font-size:clamp(16px,2.1vw,25px)!important;font-weight:600;letter-spacing:.06em;white-space:pre-wrap;line-height:1.55;padding:9px 12px;border-radius:12px;text-transform:none;
}
.pg-arcade.playing #playPage[data-game=hangman] .hang-type-entry label{font-family:"Arial Rounded MT Bold","Trebuchet MS",Arial,sans-serif;color:#12546e;font-weight:650;font-size:13px;text-transform:none}
.pg-arcade.playing #playPage[data-game=hangman] .hang-input{background:white;color:#24333c;border:2px solid #54a3b5;font:600 clamp(16px,2vw,22px)/1.3 "Courier New",Courier,monospace!important;text-transform:none}
.pg-arcade.playing #playPage[data-game=hangman] .hang-tried{color:#a03a36}
.pg-arcade.playing #playPage[data-game=hangman] .hang-spelling-choice{color:#174975;background:#eef8fa;border:1px solid #97c6d7;font-family:"Trebuchet MS",Arial,sans-serif;text-transform:none;font-weight:600}
.pg-arcade.playing #playPage[data-game=hangman] .game-screen{max-height:none!important;max-width:none!important;width:100%!important;height:clamp(150px,calc(100dvh - 440px),280px)!important;min-height:150px!important}
@media(min-width:720px){
 .pg-arcade.playing #playPage[data-game=hangman] .cabinet{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr)!important;grid-template-rows:auto auto minmax(0,1fr)!important;align-items:stretch!important}
 .pg-arcade.playing #playPage[data-game=hangman] .game-hud,.pg-arcade.playing #playPage[data-game=hangman] .pressure{grid-column:1/-1!important}
 .pg-arcade.playing #playPage[data-game=hangman] .quiz{grid-column:1!important;grid-row:3!important;height:100%;min-width:0}
 .pg-arcade.playing #playPage[data-game=hangman] .game-screen{grid-column:2!important;grid-row:3!important;align-self:stretch!important;height:clamp(255px,calc(100dvh - 245px),575px)!important;min-height:255px!important}
}
@media(max-width:719px){
 .pg-arcade.playing #playPage[data-game=hangman] .quiz{grid-column:1!important;grid-row:3!important;padding:6px!important}
 .pg-arcade.playing #playPage[data-game=hangman] .game-screen{grid-column:1!important;grid-row:4!important}
 .pg-arcade.playing #playPage[data-game=hangman] .hang-spelling-choice{min-height:35px}
 .pg-arcade.playing #playPage #hearts .pg-life{width:23px;height:27px}
 .pg-arcade.playing #playPage #hearts{height:27px}
}
/* The error/replay message has a fixed slot so image cards never jump. */
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) #memoryVoiceStatus{display:block!important;min-height:1.35em!important;max-height:2.7em;line-height:1.2;font-size:12px}
.pg-arcade.playing #playPage:is([data-game=match],[data-game=food],[data-game=transport]) #memoryVoiceStatus:empty{visibility:hidden}
/* Small folk-art trim on the primary site surfaces, never beneath text. */
.pg-home-hero,.learning-choice-panel,.dashboard-milestone,.dashboard-detail-panel,.home-level-key{
 border-bottom:3px dotted #e6b83e;
}
.learning-choice-panel--study{background-color:#fff0ad!important}
.learning-choice-panel--games{background-color:#c9f5da!important}
.pg-assessment{max-width:850px;margin:0 auto;padding:14px;display:grid;gap:12px}
.pg-assessment-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.pg-assessment-head h1{font:750 clamp(19px,3vw,28px)/1.15 "Trebuchet MS",Arial,sans-serif;color:#164b78}
.pg-assessment-card{display:grid;gap:14px;background:var(--pg-folk-dots) left bottom/64px 16px repeat-x,#fff7df;border:1px solid #e5bf53;border-radius:19px;padding:clamp(15px,3vw,25px) clamp(12px,3vw,28px) 27px;box-shadow:0 7px 18px #1d395516;text-align:center}
.pg-assessment-card h2{font-size:clamp(20px,3.4vw,29px);font-weight:700;color:#174975}
.pg-assessment-card p{font-size:clamp(14px,2vw,17px)}
.pg-assessment-card button,.pg-assessment-card a{border:1px solid #6da6bf;background:#e0f5f6;color:#174975;padding:10px 14px;border-radius:11px;font-weight:650;min-height:44px}
.pg-assessment-card button:focus-visible,.pg-assessment-card a:focus-visible{outline:3px solid #0d75ad;outline-offset:3px}
.pg-assessment-card .pg-assessment-start{justify-self:center;background:#ffe05c;color:#203441;border-color:#ddaf30}
.pg-assessment-card .pg-assessment-start:disabled{opacity:.5}
.pg-assessment-tools{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:6px}
.pg-assessment-tempo{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;font-weight:650;font-size:12px}
.pg-assessment-tempo div{height:13px;background:#d4e3e6;border-radius:20px;overflow:hidden}
.pg-assessment-tempo i{display:block;height:100%;background:linear-gradient(90deg,#36b97e,#ffd946,#ec3840);transition:width .12s linear;border-radius:20px}
.pg-assessment-card .pg-assessment-prompt{font-size:clamp(20px,4.2vw,32px);font-weight:650;background:#fff;border-color:#b8e0db;padding:15px}
.pg-assessment-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.pg-assessment-choices button{min-height:55px;background:#fff}
.pg-assessment-choices button:hover{background:#c6f5db}
.pg-assessment-card .pg-assessment-result{font-size:clamp(45px,9vw,68px);font-weight:750;color:#07815d}
.pg-level-tests{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:12px 15px;border:1px solid #dfc15e;border-bottom:3px dotted #e7b51c;border-radius:12px;background:#fff6d9}
.pg-level-tests a,.pg-level-tests .pg-test-locked{border:1px solid #8cc2c4;border-radius:9px;background:#d7f3e4;color:#144d6d;padding:7px 12px;text-decoration:none;font-weight:650}
.pg-level-tests .pg-test-locked{opacity:.66}
@media(max-width:480px){.pg-assessment-choices{grid-template-columns:1fr;gap:5px}.pg-assessment-card{gap:8px}.pg-assessment-choices button{min-height:44px}.pg-assessment{padding:8px}.pg-assessment-head{gap:5px}}

/* All nine games: one uninterrupted compact header, no points or countdown. */
.pg-arcade.playing #playPage .game-hud[hidden]{display:none!important}
.pg-arcade.playing #playPage .game-heading{grid-template-columns:minmax(60px,.85fr) minmax(0,1.7fr) minmax(0,1.2fr)!important;align-items:center!important;padding:6px 10px!important}
.pg-arcade.playing #playPage .pg-game-title-group{display:flex;justify-content:center;align-items:center;gap:clamp(10px,2.1vw,25px);min-width:0}
.pg-arcade.playing #playPage .pg-question-progress{display:grid;gap:1px;text-align:center;color:#d9f8f7;white-space:nowrap;font:600 12px/1.1 "Trebuchet MS",Arial,sans-serif}
.pg-arcade.playing #playPage .pg-question-progress small{color:#b6e6ec;font-size:9px;font-weight:600;letter-spacing:.03em}
.pg-arcade.playing #playPage .pg-question-progress strong{font-family:"Courier New",Courier,monospace;font-size:clamp(12px,1.45vw,18px);line-height:1.1;color:#fff}
.pg-arcade.playing #playPage .game-heading-actions{display:flex!important;gap:5px!important;align-items:center!important;flex-wrap:wrap}
.pg-arcade.playing #playPage .pg-header-lives{display:flex;margin-inline-end:5px}
.pg-arcade.playing #playPage #hearts{height:31px}
.pg-arcade.playing #playPage #hearts .pg-life{height:31px;width:27px}
.pg-arcade.playing #playPage[data-game=hangman] .cabinet{grid-template-rows:auto minmax(0,1fr)!important}
.pg-arcade.playing #playPage[data-game=hangman] .pressure{grid-column:1/-1!important;grid-row:1!important}
.pg-arcade.playing #playPage[data-game=hangman] .quiz{grid-row:2!important;background:linear-gradient(140deg,#183c63,#183651)!important;border:1px solid #6fa4bd;color:white;gap:7px;min-width:0}
.pg-arcade.playing #playPage[data-game=hangman] .question{display:grid!important;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;align-items:center;width:100%!important;gap:4px}
.pg-arcade.playing #playPage[data-game=hangman] .question-top{grid-column:2;grid-row:1;width:auto;justify-content:flex-end}
.pg-arcade.playing #playPage[data-game=hangman] #question{grid-column:1;grid-row:1;color:#fff6df!important;font-weight:650;text-align:center}
.pg-arcade.playing #playPage[data-game=hangman] #listen{font-size:19px;min-width:42px;min-height:36px;padding:4px 8px}
.pg-arcade.playing #playPage[data-game=hangman] #feedback,.pg-arcade.playing #playPage[data-game=hangman] #voiceStatus{grid-column:1/-1;grid-row:auto;color:#ffe5a2!important}
.pg-arcade.playing #playPage[data-game=hangman] #feedback:empty{visibility:hidden}
.pg-arcade.playing #playPage[data-game=hangman] .hang-prompt{color:#8fe4f5!important;background:#153855!important;letter-spacing:.075em;font-weight:600}
.pg-arcade.playing #playPage[data-game=hangman] .hang-entry-label{color:#fff4c1}
.pg-arcade.playing #playPage[data-game=hangman] #hangEntryLabel{min-height:0;font-size:12px;color:#ffe58c!important}
.pg-arcade.playing #playPage[data-game=hangman] #hangEntryLabel[style*="hidden"]{display:none}
.pg-arcade.playing #playPage[data-game=hangman] .hang-tried{display:none!important}
.pg-arcade.playing #playPage[data-game=hangman] .hang-spelling-choice{color:#ffdc4d!important;background:#204d6d!important;border:1px solid #739bb3!important;font-size:clamp(15px,1.8vw,20px);font-weight:650}
.pg-arcade.playing #playPage[data-game=hangman] .hang-input{font-size:clamp(18px,2.2vw,25px)!important}
.pg-arcade.playing #playPage[data-game=hangman] .game-screen{background:radial-gradient(ellipse at 65% 28%,#483373,#183b68 75%)!important}
@media(min-width:720px){
 .pg-arcade.playing #playPage[data-game=hangman] .quiz{grid-column:1!important;grid-row:2!important}
 .pg-arcade.playing #playPage[data-game=hangman] .game-screen{grid-column:2!important;grid-row:2!important;height:clamp(250px,calc(100dvh - 205px),600px)!important}
}
@media(max-width:719px){
 .pg-arcade.playing #playPage .game-heading{grid-template-columns:minmax(0,.8fr) minmax(0,1.3fr) minmax(0,.9fr)!important;padding:4px!important;gap:3px}
 .pg-arcade.playing #playPage .pg-game-title-group{flex-wrap:wrap;gap:2px;flex-direction:column}
 .pg-arcade.playing #playPage .pg-question-progress{display:flex;align-items:center;gap:4px}
 .pg-arcade.playing #playPage .pg-header-lives{margin:0!important}
 .pg-arcade.playing #playPage #hearts{height:24px;gap:2px}
 .pg-arcade.playing #playPage #hearts .pg-life{height:24px;width:20px}
 .pg-arcade.playing #playPage[data-game=hangman] .quiz{grid-column:1!important;grid-row:2!important}
 .pg-arcade.playing #playPage[data-game=hangman] .game-screen{grid-column:1!important;grid-row:3!important;height:clamp(150px,calc(100dvh - 365px),295px)!important}
}

/* Compact shared headers and scene-specific proportional play spaces. */
.pg-arcade.playing #playPage #headerReplay{min-height:34px;padding:5px 10px;font:650 12px/1.2 "Trebuchet MS",Arial,sans-serif;text-transform:none;background:#e2f7fd;color:#163b57;border:1px solid #83d8e8;border-radius:9px}
.pg-arcade.playing #playPage #headerReplay[hidden],.pg-arcade.playing #playPage[data-game=drop] .memory-toolbar,.pg-arcade.playing #memoryPrompt:empty,.pg-arcade.playing #question:empty{display:none!important}
.pg-arcade.playing #playPage[data-game=drop] .memory-board{width:100%;max-width:1050px!important;padding:8px 10px!important;gap:5px!important}
.pg-arcade.playing #playPage[data-game=drop] #memoryPrompt{font:650 clamp(16px,2vw,22px)/1.18 "Trebuchet MS",Arial,sans-serif;min-height:0!important;padding:4px 8px!important;max-width:100%;border:0!important;background:transparent!important;box-shadow:none!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-grid{width:100%!important;max-width:960px!important;min-height:0!important;height:auto!important;margin:0 auto!important;gap:5px!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-tray{min-height:48px;gap:5px;padding:0!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-board{width:100%!important;padding:clamp(5px,1.2vw,13px);gap:6px;background:linear-gradient(145deg,#388bd5,#164883);border:2px solid #a8e5ff;box-shadow:0 6px 0 #173a69,0 8px 18px #1742733d}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-column-button{gap:5px;padding:2px}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-label{font:650 clamp(10px,1.35vw,17px)/1.15 "Trebuchet MS",Arial,sans-serif;min-height:29px;color:#fff;overflow-wrap:anywhere;padding:3px 1px}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-slot{min-height:clamp(30px,6.4dvh,54px);height:clamp(30px,6.4dvh,54px)}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-board[data-stage=colours] .pg-drop-slot{width:clamp(37px,8.2dvh,75px);height:clamp(37px,8.2dvh,75px);min-height:0;max-width:100%;aspect-ratio:1}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-tray .pg-colour-chip{width:49px;height:49px;min-height:49px}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-column-button:disabled{opacity:1}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-column-button:disabled .pg-drop-slot{opacity:1}
.pg-arcade.playing #playPage[data-game=drop] #memoryStatus{min-height:1.35em;font-size:12px;text-transform:none}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-token{font-weight:650}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .cabinet{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,57%)!important;grid-template-rows:auto auto!important;gap:8px!important;align-items:center!important;background:linear-gradient(145deg,#234d61,#142e46)!important;border-color:#dfb963!important}
.pg-arcade.playing #playPage[data-game=cafe] .pressure{grid-column:1/-1!important;grid-row:1!important;margin:0!important;min-height:32px!important;padding:4px 8px!important}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .quiz{grid-column:1!important;grid-row:2!important;display:flex!important;flex-direction:column;justify-content:center;align-items:center;align-self:stretch;width:100%!important;max-width:none!important;border:1px solid #c29655!important;border-radius:15px!important;padding:clamp(9px,1.5vw,20px)!important;gap:8px!important;background:linear-gradient(145deg,#fff3d5,#ffe0a6)!important}
.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen{grid-column:2!important;grid-row:2!important;width:100%!important;max-width:none!important;aspect-ratio:900/520!important;height:auto!important;min-height:0!important;max-height:none!important;align-self:center!important;border:1px solid #edc48a!important;border-radius:15px!important;overflow:hidden}
.pg-arcade.playing #playPage[data-game=cafe] #gameCanvas{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain!important}
.pg-arcade.playing #playPage[data-game=cafe] .question{display:grid!important;grid-template-columns:minmax(0,1fr) auto;gap:5px!important;align-items:center;width:100%!important}
.pg-arcade.playing #playPage[data-game=cafe] .question-top{grid-column:2;grid-row:1;justify-self:end;width:auto!important}
.pg-arcade.playing #playPage[data-game=cafe] #questionType{display:none!important}
.pg-arcade.playing #playPage[data-game=cafe] #question{grid-column:1;grid-row:1;font:700 clamp(20px,2.25vw,33px)/1.14 "Trebuchet MS",Arial,sans-serif;color:#153a56;text-transform:none;overflow-wrap:anywhere}
.pg-arcade.playing #playPage[data-game=cafe] #feedback,.pg-arcade.playing #playPage[data-game=cafe] #voiceStatus{grid-column:1/-1;font-size:12px;line-height:1.25;color:#284e5a;margin:0}
.pg-arcade.playing #playPage[data-game=cafe] #feedback:empty,.pg-arcade.playing #playPage[data-game=cafe] #voiceStatus:empty{display:none}
.pg-arcade.playing #playPage[data-game=cafe] #listen{min-width:38px;min-height:38px;padding:6px;background:#214f70;border:1px solid #80c4ca;border-radius:10px;color:#fff4af}
.pg-arcade.playing #playPage[data-game=cafe] .answers{display:grid!important;grid-template-columns:1fr!important;gap:7px;width:100%!important}
.pg-arcade.playing #playPage[data-game=cafe] .answer{justify-content:center!important;text-align:center;min-height:43px!important;padding:7px 10px!important;background:linear-gradient(150deg,#27566a,#173b52)!important;color:#ffdf6b!important;border:1px solid #538395!important;border-radius:10px;box-shadow:0 3px 0 #123445!important;font:650 clamp(14px,1.45vw,19px)/1.2 "Trebuchet MS",Arial,sans-serif;text-transform:none;opacity:1}
.pg-arcade.playing #playPage[data-game=cafe] .answer.correct{background:#207653!important;color:#fff1a0!important;border-color:#a3e5b8!important}
.pg-arcade.playing #playPage[data-game=cafe] .answer.wrong{background:#963d47!important;color:#fff1a0!important;border-color:#f3b6aa!important}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true]{aspect-ratio:auto!important;padding:0!important;min-height:0!important;background:transparent!important;overflow:visible!important}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target canvas{position:absolute!important;top:auto!important;bottom:0!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;width:var(--bird-art-w,90px)!important;height:var(--bird-art-h,72px)!important;max-width:none!important}
.pg-arcade.playing #playPage[data-game=piglet] .piglet-target strong,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-long=true] strong,.pg-arcade.playing #playPage[data-game=piglet] .piglet-target[data-sentence=true] strong{position:absolute!important;top:0!important;left:50%!important;right:auto!important;bottom:auto!important;transform:translateX(-50%)!important;width:100%!important;max-width:none!important;min-height:0!important;height:auto!important;display:block!important;padding:5px 6px!important;box-sizing:border-box!important;border-radius:9px!important;border:1px solid #d79c48!important;background:#fff6d9!important;color:#18344d!important;box-shadow:0 2px 5px #19324e55!important;text-shadow:none!important;font:650 var(--bird-font,13px)/1.16 "Trebuchet MS",Arial,sans-serif!important;text-align:center!important;overflow-wrap:anywhere;text-transform:none!important}
.pg-arcade .pg-leave-dialog[data-kind=leave]{width:min(92vw,510px)!important;max-width:510px!important;padding:21px 18px!important;border:2px solid #e7b43f!important;border-radius:22px!important;background:radial-gradient(circle at 14px 10px,#d33b36 0 3px,transparent 3.5px),radial-gradient(circle at 25px 10px,#24a4bd 0 3px,transparent 3.5px),radial-gradient(circle at 36px 10px,#459b69 0 3px,transparent 3.5px),linear-gradient(145deg,#fff09e,#ffcf51)!important;box-shadow:0 12px 0 #71541944,0 20px 45px #0005!important}
.pg-arcade .pg-leave-dialog[data-kind=leave] .pg-leave-actions{gap:10px!important}
.pg-arcade .pg-leave-dialog[data-kind=leave] .pg-leave-actions button{border-radius:13px!important;font:650 16px/1.22 "Trebuchet MS",Arial,sans-serif!important;text-transform:none!important;min-height:58px!important;padding:10px!important}
.pg-arcade .pg-leave-dialog[data-kind=leave] #leaveCancel{background:linear-gradient(145deg,#55d3b2,#219f88)!important;color:#112f3c!important;border:1px solid #177f76!important;box-shadow:0 3px 0 #18786b!important}
.pg-arcade .pg-leave-dialog[data-kind=leave] #leaveConfirm{background:#fff8e7!important;color:#8b353d!important;border:1px solid #ca746a!important;box-shadow:0 3px 0 #b86c55!important}
@media(min-width:720px) and (max-height:780px){.pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .cabinet{grid-template-columns:minmax(0,1fr) minmax(0,min(57%,calc(max(235px,100dvh - 245px)*1.73)))!important}}
@media(max-width:719px){
 .pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .cabinet{grid-template-columns:1fr!important;grid-template-rows:auto auto auto!important;gap:5px!important}
 .pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .quiz{grid-column:1!important;grid-row:2!important;gap:5px!important;padding:7px!important}
 .pg-arcade.playing #playPage[data-game=cafe]:not([data-phase=ended]) .game-screen{grid-row:3!important;grid-column:1!important}
 .pg-arcade.playing #playPage[data-game=cafe] .answer{min-height:35px!important;padding:5px 6px!important}
 .pg-arcade.playing #playPage[data-game=drop] .game-heading-actions{flex-wrap:wrap!important;gap:3px!important}
 .pg-arcade.playing #playPage[data-game=drop] #headerReplay{min-height:29px;font-size:10px;padding:4px 5px}
 .pg-arcade.playing #playPage[data-game=drop] .memory-board{padding:4px 3px!important;gap:3px!important}
 .pg-arcade.playing #playPage[data-game=drop] .pg-drop-board{gap:2px;padding:4px}
 .pg-arcade.playing #playPage[data-game=drop] .pg-drop-column-button{gap:3px;padding:1px}
 .pg-arcade.playing #playPage[data-game=drop] .pg-drop-label{min-height:26px;font-size:clamp(9px,2.6vw,12px)}
 .pg-arcade.playing #playPage[data-game=drop] .pg-drop-board[data-stage=colours] .pg-drop-slot{width:clamp(32px,11.2vw,50px);height:clamp(32px,11.2vw,50px)}
 .pg-arcade.playing #playPage[data-game=drop] .pg-drop-tray .pg-colour-chip{width:43px;height:43px;min-height:43px}
 .pg-arcade.playing #playPage[data-game=piglet] .game-screen:has(.piglet-target[data-sentence=true]){min-height:340px!important}
}


.pg-arcade.playing #playPage #pressureLabel{display:none!important}
.pg-arcade.playing #playPage .pressure{grid-template-columns:auto minmax(0,1fr)!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-board{background:linear-gradient(145deg,#25282e,#0b0d14)!important;border:2px solid #66717e!important;box-shadow:0 6px 0 #060709,0 9px 18px #12172070!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-label{color:#fff!important;text-shadow:0 1px 1px #000;font-weight:750!important;opacity:1!important;box-shadow:inset 0 -2px #f4cc58!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-label small{color:#f5dc85!important;font-weight:600}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-slot{background:#07090d!important;border:1px solid #535d6b!important;box-shadow:inset 0 3px 6px #0009!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-column-button:not(:disabled):hover{background:#ffffff15!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip{background:radial-gradient(ellipse at 35% 23%,#fff8 0%,transparent 42%),var(--token-color)!important;border:5px solid color-mix(in srgb,var(--token-color) 76%,#15151c)!important;box-shadow:inset 0 1px 0 #fff9,inset 0 -3px 6px #0004,0 4px 6px #0004!important}

.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue]{background-image:url('/arcade-art/token-jewels.webp')!important;background-size:300% 200%!important;background-repeat:no-repeat!important;border:0!important;clip-path:circle(49.4%);box-shadow:none!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue=red]{background-position:0% 0%!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue=yellow]{background-position:50% 0%!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue=purple]{background-position:100% 0%!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue=blue]{background-position:0% 100%!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue=green]{background-position:50% 100%!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue=silver]{background-position:100% 100%!important}

/* The waiting token sits in a separate launch bay, not over a column. */
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-grid{gap:clamp(13px,2.5vh,28px)!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-tray{min-height:clamp(74px,10vh,105px)!important;padding:6px 0!important;box-sizing:border-box}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-tray:not([data-kind=sentence]){justify-content:flex-start!important;padding-left:56%!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-active{display:grid;place-items:center;padding:7px 13px;background:#fff9;border:2px solid #fff;border-radius:18px;box-shadow:0 5px 14px #1d5e8d28}
.pg-arcade.playing #playPage[data-game=drop] .pg-drop-tray[data-kind=sentence]{justify-content:center!important}
@media(max-width:719px){.pg-arcade.playing #playPage[data-game=drop] .pg-drop-grid{gap:10px!important}.pg-arcade.playing #playPage[data-game=drop] .pg-drop-tray{min-height:64px!important}.pg-arcade.playing #playPage[data-game=drop] .pg-drop-active{padding:4px 7px}}

#playPage[data-game=calendar] #screen{background:radial-gradient(ellipse at 20% 10%,#fcf5d7,#ffd98a 85%);border:2px solid #dfad4f;border-radius:22px}
#playPage[data-game=calendar] .memory-board{background:transparent;color:#143c48}
#playPage[data-game=calendar] .item-prompt{background:#fff7e5;color:#173e4d;border:2px solid #d2af61;font-size:clamp(16px,2.6vw,27px);font-weight:750;text-transform:none;min-height:56px;padding:8px}
#playPage[data-game=calendar] .pg-calendar-strip{width:100%;max-width:1000px;margin:4px auto 10px;display:grid;grid-template-columns:repeat(var(--calendar-columns,7),minmax(0,1fr));gap:5px}
#playPage[data-game=calendar] .pg-calendar-strip[hidden]{display:none!important}
#playPage[data-game=calendar] .pg-calendar-slot{display:grid;place-items:center;min-height:35px;padding:4px 2px;background:#f7edcc;border:2px dashed #c2a66b;border-radius:8px;color:#69532c;font:650 clamp(10px,1.4vw,16px)/1.05 "Trebuchet MS",sans-serif;overflow-wrap:anywhere;text-align:center}
#playPage[data-game=calendar] .pg-calendar-slot[data-state=filled]{background:#c3eee1;color:#144f46;border:2px solid #269c83}
#playPage[data-game=calendar] .pg-calendar-slot[data-state=next]{background:#fff3a9;border:2px solid #c5732a;box-shadow:0 0 0 3px #f8ba6470}
.pg-arcade.playing #playPage[data-game=calendar] .memory-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(56px,1fr))!important;width:100%!important;max-width:800px!important;height:auto!important;gap:10px!important;margin:auto}
#playPage[data-game=calendar] .memory-card{background:#154e70;border:2px solid #3e92ad;border-radius:13px;min-height:clamp(60px,10vh,100px)!important;aspect-ratio:auto!important;box-shadow:0 4px 0 #123e50}
#playPage[data-game=calendar] .pg-calendar-choice{display:grid!important;place-items:center;width:100%;height:100%;min-height:48px;padding:8px;box-sizing:border-box;font:700 clamp(13px,2.65vw,23px)/1.16 "Trebuchet MS",sans-serif;color:#fff9e6;overflow-wrap:anywhere;background:transparent;text-align:center}
#playPage[data-game=calendar] .memory-card[data-state=matched]{background:#167c5d;border-color:#a1f1b5}
#playPage[data-game=calendar] .memory-card[data-state=mismatch]{background:#93424c;border-color:#f4b6a5}
#playPage[data-game=calendar] .memory-status{color:#183e4d;text-transform:none}
#playPage[data-game=transport] #screen{background:linear-gradient(145deg,#d9f6ec,#b2dcf7);border:2px solid #94ddd6;border-radius:22px}
#playPage[data-game=transport] .memory-board{background:transparent;color:#164153}
#playPage[data-game=transport] .item-prompt{background:#fffaf0;color:#174660;border:2px solid #8ac4cc;font-weight:700;text-transform:none}
#playPage[data-game=transport] .memory-card{background:#fcf8e9;border:2px solid #93bfc5;border-radius:14px}
@media(max-width:540px){#playPage[data-game=calendar] .pg-calendar-strip{grid-template-columns:repeat(4,minmax(0,1fr));gap:3px}.pg-arcade.playing #playPage[data-game=calendar] .memory-grid{gap:5px!important}#playPage[data-game=calendar] .pg-calendar-choice{padding:4px}}

/* An order ticket and illustrated service choices make the café a serving game. */
.pg-arcade.playing #playPage[data-game=cafe] .quiz{background:linear-gradient(145deg,#fff4d7,#ffdf8c)!important}
.pg-arcade.playing #playPage[data-game=cafe] .question-top{display:flex!important;align-items:center!important;justify-content:space-between!important}
.pg-arcade.playing #playPage[data-game=cafe] #questionType{font:750 clamp(12px,1.1vw,16px)/1.1 "Trebuchet MS",sans-serif!important;color:#794b28!important;text-transform:none!important}
.pg-arcade.playing #playPage[data-game=cafe] #question{background:#fffaf0!important;border:1px dashed #c58a53!important;border-radius:11px;padding:9px 8px!important;color:#183d4e!important;box-shadow:0 3px 0 #d39a5940!important}
.pg-arcade.playing #playPage[data-game=cafe] .answer{display:grid!important;grid-template-columns:clamp(42px,5.5vw,66px) minmax(0,1fr)!important;align-items:center!important;justify-content:start!important;gap:10px!important;padding:5px 11px!important;text-align:left!important;min-height:54px!important;background:linear-gradient(135deg,#174b63,#163d54)!important}
.pg-arcade.playing #playPage[data-game=cafe] .answer b{font:700 clamp(13px,1.3vw,19px)/1.15 "Trebuchet MS",sans-serif!important;color:#ffdf6b!important;text-align:left}
.pg-arcade.playing #playPage[data-game=cafe] .pg-cafe-choice-visual{display:grid!important;place-items:center!important;width:100%!important;aspect-ratio:1!important;max-height:66px!important;min-width:0!important;border-radius:9px!important;background-color:#fff8e8!important;background-repeat:no-repeat!important;box-shadow:0 2px 3px #0b293866!important}
.pg-arcade.playing #playPage[data-game=cafe] .pg-cafe-service-icon{font-size:clamp(23px,2.9vw,35px)!important}
.pg-arcade.playing #playPage[data-game=cafe] .answer:not(:disabled):hover{transform:translateX(3px);border-color:#ffdd7f!important}
.pg-arcade.playing #playPage[data-game=cafe] .answer.correct{background:#218160!important;box-shadow:0 3px 0 #166044!important}
.pg-arcade.playing #playPage[data-game=cafe] .answer.wrong{background:#873d49!important;box-shadow:none!important;opacity:.8}
.pg-arcade.playing #playPage[data-game=cafe] #feedback{min-height:1.3em!important;display:block!important;font:650 14px/1.15 "Trebuchet MS",sans-serif!important;color:#204d49!important}
@media(max-width:719px){.pg-arcade.playing #playPage[data-game=cafe] .answers{grid-template-columns:1fr!important;gap:4px!important}.pg-arcade.playing #playPage[data-game=cafe] .answer{grid-template-columns:37px minmax(0,1fr)!important;min-height:42px!important;gap:7px!important;padding:3px 7px!important}.pg-arcade.playing #playPage[data-game=cafe] .pg-cafe-choice-visual{max-height:36px!important}}

/* Match item counts: one visual theme per question. */
#playPage[data-game=match] .item-count[data-count-theme=triangle] i{border-radius:0;background:#d94b4b;clip-path:polygon(50% 0,100% 100%,0 100%)}
#playPage[data-game=match] .item-count[data-count-theme=square] i{border-radius:3px;background:#15966b}
#playPage[data-game=match] .item-count[data-count-theme=diamond] i{border-radius:0;background:#9b56c0;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
#playPage[data-game=match] .item-count[data-count-theme=star] i{border-radius:0;background:#d99718;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 95%,50% 72%,21% 95%,32% 57%,2% 35%,39% 35%)}
#playPage[data-game=match] .item-count[data-count-theme=apple] i{border-radius:3px;background: url('/arcade-art/food-everyday.webp') 100% 100% / 300% 300% no-repeat}
#playPage[data-game=scramble] #screen{background:linear-gradient(145deg,#fff7dc,#ffd982);border:2px solid #e5bb63;border-radius:22px}
#playPage[data-game=scramble] .memory-board{background:transparent;color:#193c4d;padding:clamp(10px,2vw,24px)}
#playPage[data-game=scramble] .item-prompt{background:#fff8e9;color:#1b4254;border:2px solid #e2b85b;font-size:clamp(18px,2.6vw,30px);font-weight:800;text-transform:none}
.pg-arcade.playing #playPage[data-game=scramble] .pg-scramble-practice{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;grid-template-rows:auto!important;width:100%!important;max-width:1100px!important;height:auto!important;gap:10px!important;margin:12px auto}
#playPage[data-game=scramble] .pg-scramble-study{display:grid;gap:6px;align-content:center;min-height:100px;padding:12px 4px;background:#fffaf0;color:#183d4d;border:2px solid #e2b85b;border-radius:13px;box-shadow:0 4px 0 #ca9649;text-align:center}
#playPage[data-game=scramble] .pg-scramble-study strong{font-size:clamp(15px,2vw,23px)}#playPage[data-game=scramble] .pg-scramble-study span{font-size:13px}#playPage[data-game=scramble] .pg-scramble-study small{font-weight:800;color:#15766d}#playPage[data-game=scramble] .pg-scramble-study[data-practised=true]{background:#d7f7e8;border-color:#329b7a;box-shadow:0 4px 0 #329b7a}
.pg-arcade.playing #playPage[data-game=scramble] .pg-scramble-game{display:flex!important;flex-direction:column!important;align-items:center!important;gap:14px!important;width:100%!important;max-width:1000px!important;height:auto!important;margin:12px auto}
.pg-scramble-slots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:min(100%,650px)}
.pg-scramble-slot{display:grid;place-items:center;padding:10px;color:#25404c;background:#fff8e9;border:2px dashed #c39850;border-radius:12px;min-height:65px}.pg-scramble-slot strong{font:800 clamp(16px,2.3vw,26px)/1.1 "Trebuchet MS",sans-serif}.pg-scramble-slot span{font-size:14px}.pg-scramble-slot[data-found=true]{background:#d7f7e8;border:2px solid #278c6e}
.pg-scramble-entry{min-height:58px;width:min(100%,450px);text-align:center;background:#fffdf5;border:2px solid #cc9d49;border-radius:12px;padding:9px;font:800 clamp(22px,3vw,36px)/1.1 "Trebuchet MS",sans-serif;letter-spacing:.13em}
.pg-scramble-rack,.pg-scramble-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.pg-scramble-letter{width:clamp(38px,7vw,70px);height:clamp(48px,8vw,80px);background:#17786d;border:2px solid #fff6c5;color:white;border-radius:13px;font-size:clamp(20px,3vw,36px);font-weight:800;box-shadow:0 5px 0 #10544d}.pg-scramble-letter:nth-child(3n+1){background:#b53843;box-shadow:0 5px 0 #7b2732}.pg-scramble-letter:nth-child(3n+2){background:#176aab;box-shadow:0 5px 0 #124f77}.pg-scramble-letter:disabled{opacity:.3;box-shadow:none}
.pg-scramble-actions button{background:#fffdf3;color:#154454;padding:12px 15px;font-weight:800;border:1px solid #ca9c4c;border-radius:10px}.pg-scramble-actions button:last-child{background:#174c64;color:#fff5b5}.pg-scramble-actions button:disabled{opacity:.45}
#playPage[data-game=scramble] .memory-status{color:#193e4e;text-transform:none}
@media(max-width:700px){.pg-arcade.playing #playPage[data-game=scramble] .pg-scramble-practice{grid-template-columns:repeat(2,minmax(0,1fr))!important}.pg-scramble-study{min-height:68px!important;padding:6px!important}}

/* Token Drop: illuminated candy jars, with a clear centre replay button and no board. */
.pg-arcade.playing #playPage[data-game=drop] #screen{background:radial-gradient(ellipse at 25% 4%,#fffbe9 0%,#e6f9f0 47%,#c2e8fa 100%)!important;border:2px solid #b9e6e1!important;border-radius:22px}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-game{position:relative;width:100%!important;max-width:1200px!important;gap:clamp(8px,2.5vh,27px)!important;margin:0 auto!important;padding:0 4px 10px}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-game .pg-drop-tray{justify-content:center!important;padding:4px 0!important;min-height:clamp(76px,11vh,115px)!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-active{position:relative;display:flex!important;align-items:center;justify-content:center;min-width:106px;min-height:78px;padding:7px 16px!important;background:linear-gradient(180deg,#fffefa,#fff1c9)!important;border:2px solid #fff!important;border-radius:22px!important;box-shadow:0 5px 0 #dfa94f,0 9px 20px #31576424!important;cursor:grab;color:#1e566b}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-active:not(:disabled):hover{box-shadow:0 5px 0 #dfa94f,0 0 0 4px #ffd66370!important;transform:translateY(-2px)}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-active[data-state=moving]{opacity:0!important;pointer-events:none}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-active .pg-colour-chip{width:clamp(55px,7vh,72px)!important;height:clamp(55px,7vh,72px)!important;min-height:0!important;flex-shrink:0}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-active .pg-drop-token:not(.pg-colour-chip){font-size:clamp(16px,2.1vw,24px);padding:10px 18px;min-height:52px;max-width:min(64vw,360px)}
.pg-jar-audio{font-size:16px;position:absolute;right:-10px;bottom:-6px;border:2px solid #fff;background:#e3f4ff;border-radius:50%;width:30px;height:30px;display:grid;place-items:center;box-shadow:0 2px 5px #174a6840}
.pg-jars{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(8px,1.4vw,22px);width:100%;align-items:end;margin:0 auto}
.pg-jars[data-count="5"]{grid-template-columns:repeat(5,minmax(0,1fr))}
.pg-jars[data-count="4"]{grid-template-columns:repeat(4,minmax(0,1fr))}
.pg-jars[data-count="2"]{grid-template-columns:repeat(2,minmax(0,1fr));max-width:480px}
.pg-jar{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:0;gap:7px;background:transparent!important;padding:3px 2px!important;border:0!important;box-shadow:none!important;color:#123e4e;opacity:1!important;transition:transform .18s ease;cursor:pointer}
.pg-jar:not(:disabled):hover{transform:translateY(-5px)}
.pg-jar:not(:disabled):hover .pg-jar-glass{box-shadow:inset 8px 0 14px #ffffff80,inset -8px 0 14px #928ea22c,0 0 0 3px #f4bf4b,0 12px 17px #3e809a20}
.pg-jar-vessel{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;width:min(100%,184px);height:clamp(154px,29vh,268px);position:relative;isolation:isolate}
.pg-jar-mouth{position:absolute;top:2%;left:15%;width:70%;height:13%;border-radius:50%;z-index:3;background:linear-gradient(180deg,#edf8ff,#d5e4f6 44%,#9cafc9 48%,#d8e6f2 100%);border:3px solid #f9fcff;box-shadow:0 1px 2px #4d698e54,0 5px 0 #afbed2}
.pg-jar-mouth::after{content:"";position:absolute;inset:14% 10%;border-radius:50%;background:#6b849f50;box-shadow:inset 0 2px 3px #47658440}
.pg-jar-glass{position:absolute;top:10%;left:3%;right:3%;bottom:0;border:3px solid #9aafc8;border-top:4px solid #c5d6e6;border-bottom:6px solid #aabbd1;border-radius:24% 24% 19% 19% / 17% 17% 13% 13%;background:linear-gradient(105deg,#ffffffb0 0%,#dbeaf749 25%,#b5d1ed44 67%,#eff7ffbe 100%);box-shadow:inset 8px 0 14px #ffffff80,inset -8px 0 14px #928ea22c,0 12px 17px #3e809a20;overflow:hidden}
.pg-jar-glass::before{content:"";position:absolute;z-index:3;pointer-events:none;left:10%;top:12%;height:45%;width:10%;border-radius:100px;background:linear-gradient(180deg,#ffffffe8,#ffffff22);transform:rotate(4deg)}
.pg-jar-glass::after{content:"";position:absolute;z-index:3;pointer-events:none;right:10%;bottom:8%;height:42%;width:9%;border-radius:100px;background:linear-gradient(0deg,#ffffffda,#ffffff08)}
.pg-jar-pile{position:absolute;left:9%;right:9%;bottom:6%;display:flex;flex-wrap:wrap;align-content:flex-end;align-items:flex-end;justify-content:center;gap:3px;min-height:18%;max-height:86%;overflow:hidden}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-pile .pg-colour-chip{flex:0 0 clamp(24px,4vw,48px);width:clamp(24px,4vw,48px)!important;height:clamp(24px,4vw,48px)!important;min-height:0!important;display:block;padding:0!important;border-radius:50%;filter:drop-shadow(0 1px 2px #172c4b66)}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-pile .pg-drop-token:not(.pg-colour-chip){background:linear-gradient(155deg,#fff3b8,#ffcf63);font-size:clamp(9px,1.12vw,13px);min-height:24px;padding:3px 6px;line-height:1.12;box-shadow:0 2px 2px #71551544}
.pg-jar-label{width:100%;max-width:194px;min-height:36px;padding:8px 3px 7px;border:1px solid #e2b75b;border-radius:10px;background:#fffaf0;color:#183e4b;font:800 clamp(11px,1.4vw,19px)/1.05 "Trebuchet MS",Arial,sans-serif;text-align:center;box-shadow:0 3px 0 #d6ad63;overflow-wrap:anywhere}
.pg-jar-label small{display:block;font:600 clamp(9px,1vw,12px)/1.1 "Trebuchet MS",Arial,sans-serif;color:#365767;margin-top:4px}
.pg-jar-flight{position:absolute;top:0;left:0;z-index:15;pointer-events:none;display:grid;place-items:center;transform:translate(0,0);will-change:transform}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-flight .pg-colour-chip{height:clamp(55px,7vh,72px)!important;width:clamp(55px,7vh,72px)!important;min-height:0!important}
.pg-arcade.playing #playPage[data-game=drop] .pg-jar-flight .pg-drop-token:not(.pg-colour-chip){min-height:48px;padding:9px 15px;font-size:clamp(14px,1.8vw,20px)}
.pg-arcade.playing #playPage[data-game=drop] .pg-colour-chip[data-hue=orange]{background-position:50% 0%!important;filter:hue-rotate(-28deg) saturate(1.35)!important}
.pg-sentence-rows{display:grid;gap:12px;width:min(100%,800px);padding:14px;background:transparent}
.pg-sentence-row{display:grid;gap:6px}
.pg-sentence-slot{display:grid;place-items:center;min-height:55px;padding:4px;border:2px dashed #87b5c2;border-radius:12px;color:#527785;background:#fff9e9;font-weight:750;opacity:1!important;min-width:0}
.pg-sentence-slot[data-next=true]{border-color:#deac39;background:#ffeda7;box-shadow:0 0 0 3px #ffdc7445}
.pg-sentence-slot[data-filled=true]{border:1px solid #4cae92;background:#d7f7e8}
.pg-sentence-slot .pg-drop-token{width:100%;font-size:clamp(10px,1.7vw,16px)}
@media(max-width:719px){.pg-jars{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px 7px}.pg-jars[data-count="2"]{grid-template-columns:repeat(2,minmax(0,1fr))!important;max-width:300px}.pg-jar-vessel{height:clamp(105px,18vh,160px)}.pg-jar-pile{gap:2px}.pg-jar-pile .pg-colour-chip{width:clamp(25px,9vw,35px)!important;height:clamp(25px,9vw,35px)!important;flex-basis:clamp(25px,9vw,35px)!important}.pg-jar-label{font-size:12px;min-height:30px;padding:6px 2px}.pg-jar-active{min-height:65px!important}.pg-jar-game{padding-bottom:3px!important}}
@media(prefers-reduced-motion:reduce){.pg-jar,.pg-jar-active{transition:none!important}}

/* Calendar Quest: learn the full week or year, then gradually fill missing words. */
.pg-arcade.playing #playPage[data-game=calendar] #screen{min-height:0!important;height:auto!important;aspect-ratio:auto!important;overflow:visible;background:radial-gradient(ellipse at 15% 5%,#fff9e8,#ffe3a2 80%);padding:clamp(9px,1.6vw,24px)}
.pg-arcade.playing #playPage[data-game=calendar] .memory-board{width:100%;max-width:1320px!important;margin:0 auto;display:flex;flex-direction:column;gap:12px;padding:0}
.pg-arcade.playing #playPage[data-game=calendar] .pressure,.pg-arcade.playing #playPage[data-game=calendar] .pg-header-lives,.pg-arcade.playing #playPage[data-game=calendar] .memory-toolbar,.pg-arcade.playing #playPage[data-game=calendar] #memoryPrompt,.pg-arcade.playing #playPage[data-game=calendar] #gameInstructions,.pg-arcade.playing #playPage[data-game=calendar] #itemDirectionSlot{display:none!important}
.pg-arcade.playing #playPage[data-game=calendar] .memory-grid.pg-week-grid{display:flex!important;flex-direction:column;align-items:stretch;justify-content:start;width:100%!important;max-width:1320px!important;height:auto!important;min-height:0;gap:clamp(12px,1.6vw,24px)!important;margin:0}
.pg-calendar-tabs{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.pg-calendar-tab{min-height:48px;padding:10px 24px;border:2px solid #92adae;border-radius:12px;background:#fff9eb;color:#194862;font-family:inherit;font-size:clamp(15px,1.5vw,21px);font-weight:800;line-height:1.15;cursor:pointer;text-align:center}
.pg-calendar-tab[aria-pressed=true]{background:#154e70;color:#fff9db;border-color:#f3c64d;box-shadow:0 0 0 3px #f2c74f70,0 3px 0 #0c354c}
.pg-calendar-instruction{margin:0;color:#163e51;text-align:center;font-size:clamp(14px,1.45vw,20px);font-weight:650;line-height:1.35;text-transform:none}
.pg-week-board{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(4px,.7vw,12px);width:100%;align-items:stretch}
.pg-week-grid[data-activity=months] .pg-week-board{grid-template-columns:repeat(6,minmax(0,1fr))}
.pg-week-day{min-width:0;display:flex;flex-direction:column;border:1px solid #8ba6ae;border-radius:12px;overflow:hidden;background:#fffaf0;box-shadow:0 3px 0 #ba9b6160}
.pg-week-en{display:flex;justify-content:center;align-items:center;text-align:center;min-height:44px;padding:9px 3px;background:#174e70;color:#fff8e7;font-size:clamp(11px,1.28vw,18px);font-weight:850;letter-spacing:.005em;line-height:1.1;overflow-wrap:normal}
.pg-week-slot{min-height:clamp(68px,9.4vh,112px);height:100%;margin:7px;display:flex;align-items:center;justify-content:center;border-radius:8px;border:2px dashed #a3b8b6;background:#f8f2dd;color:#164d48;font-size:clamp(12px,1.45vw,21px);font-weight:800;line-height:1.15;text-transform:none;white-space:normal;overflow-wrap:normal;hyphens:manual;cursor:pointer;padding:5px 1px;box-sizing:border-box;min-width:0}
.pg-week-slot[data-state=filled]{background:#c9f1de;border:2px solid #269b84;box-shadow:inset 0 2px 0 #fff7}
.pg-week-slot[data-state=next]{border:3px dashed #b37014;background:#fff1ad;box-shadow:0 0 0 2px #ffd96166}
.pg-week-slot:not(:disabled):hover,.pg-week-tile:not(:disabled):hover{outline:2px solid #17a28b;outline-offset:2px}
.pg-week-slot:focus-visible,.pg-week-tile:focus-visible,.pg-calendar-tab:focus-visible,.pg-week-next:focus-visible,.pg-week-repeat:focus-visible{outline:3px solid #1e7197!important;outline-offset:3px}
.pg-week-tray{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;min-height:66px;padding:12px;background:#fffaf0ad;border:2px solid #e0be72;border-radius:15px}
.pg-week-tile{min-height:48px;padding:10px 16px;background:#175575;color:#fff9df;border:2px solid #0b405f;box-shadow:0 4px 0 #092e47;border-radius:11px;font-size:clamp(14px,1.7vw,21px);font-weight:800;line-height:1.1;cursor:grab;text-transform:none;touch-action:manipulation}
.pg-week-tile[aria-pressed=true]{background:#ffdc6a;color:#173e51;border-color:#a97118;box-shadow:0 0 0 3px #cda43d88,0 3px 0 #a77824}
.pg-week-actions{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap}
.pg-week-next,.pg-week-repeat{min-height:50px;min-width:175px;padding:11px 26px;border-radius:11px;border:2px solid #d3a52d;background:#ffdf6b;color:#16384b;font-size:clamp(16px,1.6vw,21px);font-weight:850;line-height:1.2;cursor:pointer;box-shadow:0 4px 0 #be9635;text-transform:none}
.pg-week-repeat{background:#d7f4eb;border-color:#4b9e97;box-shadow:0 4px 0 #4b9e97}
.pg-week-next:disabled,.pg-week-repeat:disabled{opacity:.46;cursor:not-allowed;box-shadow:none}
.pg-arcade.playing #playPage[data-game=calendar] .memory-status{color:#153f4c;font-size:clamp(14px,1.4vw,19px);line-height:1.35;text-align:center;min-height:1.3em;margin:0;font-weight:700}
.pg-calendar-pass{font-size:clamp(16px,1.8vw,22px);color:#ffdb77;font-weight:800;text-align:center;margin:10px 0}
.pg-calendar-pass[data-passed=true]{color:#7bf0bc}
.pg-calendar-other{display:block;margin:12px auto 0;color:#143c51;background:#d5f3e9;font-weight:800;padding:12px 20px;border-radius:10px}
@media(max-width:1000px){.pg-week-board,.pg-week-grid[data-activity=months] .pg-week-board{grid-template-columns:repeat(4,minmax(0,1fr))}.pg-week-en{font-size:clamp(12px,1.8vw,18px)}.pg-week-slot{font-size:clamp(14px,2.1vw,20px);min-height:65px}}
@media(max-width:600px){.pg-week-board,.pg-week-grid[data-activity=months] .pg-week-board{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.pg-week-en{font-size:14px;min-height:38px;padding:6px 2px}.pg-week-slot{min-height:55px;margin:5px;font-size:17px}.pg-calendar-tabs{gap:6px;flex-wrap:nowrap}.pg-calendar-tab{flex:1;min-width:0;padding:8px 6px;font-size:14px;min-height:46px}.pg-week-tile{font-size:15px;padding:8px 12px;min-height:44px}.pg-week-tray{gap:7px;padding:8px}.pg-week-actions{gap:9px}.pg-week-next,.pg-week-repeat{width:auto;min-width:145px;font-size:16px;padding:10px 14px}}

.pg-arcade.playing #playPage[data-game=calendar][data-phase=ended] #memoryBoard{display:none!important}
.pg-arcade.playing #playPage[data-game=calendar][data-phase=ended] #gameOverlay{position:relative!important;inset:auto!important;height:auto!important;min-height:415px;width:100%;max-height:none;overflow:visible;border-radius:14px;padding:12px;box-sizing:border-box}
@media(max-width:600px){.pg-arcade.playing #playPage[data-game=calendar][data-phase=ended] #gameOverlay{min-height:430px;padding:6px}}
`;
