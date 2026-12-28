"use client";

export function PageFooterNavigation() {
  return (
    <footer className="border-t border-ocean/10 bg-white/55 px-4 py-6 backdrop-blur-sm sm:px-6">
      <nav aria-label="Page navigation" className="mx-auto flex w-full max-w-[90rem] items-center justify-center">
        <button type="button" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
          className="pg-page-up rounded-full border border-ocean/20 bg-white px-5 py-3 font-display text-sm font-extrabold uppercase text-ink transition hover:border-ocean hover:bg-sky/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean">
          ↑ PAGE UP
        </button>
      </nav>
    </footer>
  );
}
