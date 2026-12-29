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
`;
