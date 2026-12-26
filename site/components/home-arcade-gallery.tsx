"use client";
import Script from "next/script";
import { useRef } from "react";

const games = [
  {id:"hangman",name:"Hangman"},
  {id:"match",name:"Word Match"},
  {id:"neon",name:"Neon Surge"},
  {id:"piglet",name:"Piglet Dash"},
  {id:"bubble",name:"Bubble Speak"},
  {id:"cafe",name:"Café Rush"},
  {id:"maze",name:"Word Maze"},
];

export function HomeArcadeGallery({start}: {start:boolean}) {
  const ref=useRef<HTMLElement>(null);
  const draw=()=>{const render=(window as Window & {PortulgizaHomeArt?: (root: HTMLElement)=>void}).PortulgizaHomeArt;if(ref.current&&render)render(ref.current);};
  return <section className="home-arcade-gallery" aria-label="START arcade games" ref={ref}>
    <Script src="/arcade-home-art.js" strategy="afterInteractive" onReady={draw}/>
    <div className="home-arcade-art-banner">
      <div className="home-arcade-art-copy">
        <p className="home-arcade-art-kicker">🇵🇹 EU PORTUGUESE</p>
        <h3>A little <em>play</em> every day.</h3>
        <p>Pick a game and build your language skills.</p>
      </div>
      <canvas width={580} height={330} data-arcade-art="hero" aria-hidden="true"/>
    </div>
    <div className="home-arcade-gallery-heading">
      <h3>START games</h3>
      <span>Included in the 14-day free trial</span>
    </div>
    <div className="home-arcade-game-tiles">
      {games.map(game=><a key={game.id} href={start?"/arcade/start?game="+game.id:"/sign-up"} className="home-arcade-game-tile" aria-label={start?"Open "+game.name+" in START arcade":"Start your free trial to play "+game.name}>
        <canvas width={450} height={260} data-arcade-art={game.id} aria-hidden="true"/>
        <strong>{game.name}</strong>
      </a>)}
    </div>
  </section>;
}
