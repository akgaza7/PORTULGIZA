# Portulgiza colour and navigation specification
Established 28 December 2026. Source of truth: `site/lib/brand-theme.ts` exports the shared CSS tokens and header styles for both Next.js and the standalone Arcade.

## Section identity (menu, home cards, dashboard summaries)
| Area | Colour | Hex | CSS token |
|---|---|---|---|
| Home | Cool off-white | #E9EEF9 | --pg-home |
| Study | Warm beige | #F3E4CF | --pg-study |
| Games | Mint/turquoise | #50EDC0 | --pg-games |
| Dashboard | Lavender | #C2B6FF | --pg-dashboard |
| Subscribe | Warm gold | #FFDC78 | --pg-subscribe |

## Level identity (both Games and Study)
| Level | Difficulty | Colour | Hex | CSS token |
|---|---|---|---|---|
| START | Beginner | Mint | #50EDC0 | --pg-start |
| SMOOTH | Intermediate | Lavender | #C2B6FF | --pg-smooth |
| STURDY | Advanced | Gold | #FFDC78 | --pg-sturdy |

## Action identity (all levels; proposed colours established for review)
| Purpose | Colour | Hex | CSS token |
|---|---|---|---|
| Choose / select, including either language | Sky blue | #78C7FF | --pg-decision |
| Start / begin / play again | Coral | #FF8D6D | --pg-action-start |

Use `pg-decision` on neutral and selected choice controls; selected state uses the blue fill, an inset outline and pressed accessibility state. Use `pg-start-action` only for beginning or restarting activities, not for the START level label or level navigation. Correct/incorrect answer feedback retains its semantic colours.

## Foundation and feedback
- Navy #141E38: shared header and dark game frames/arcade surfaces.
- Cream #F8E7D4: logo panel.
- Ink #10182A: text on the light accent colours.
- Success #046A38 and error #C8102E remain independent of level colours. Never rely on colour alone for pass/fail, locked states or answers; keep the text and symbols.
- Keep the exact accent on level controls, badges, headings/stripes and associated lesson plan; use lighter tints for neutral answer backgrounds where needed for readability.
- Use exact section colours for the home Games and Study panels and their Dashboard summary panels. Dark game cabinets/artwork are retained for game readability; use level accents on level outlines and labels. Use the action colours for decision and Start controls.
- A level accent has the same meaning everywhere, irrespective of whether the learner is playing a game or studying. Mark locked levels with a lock and reduced emphasis, not a different level colour.
- Only genuine access checks, not colours, govern access.

## Header
The same navy header, original wordmark (without old tagline), two-line learning copy, navigation and community illustration are used on user-facing pages. The homepage omits Home; every other page includes Home, Study, Games, Dashboard and Subscribe. Dashboard wording is consistent. All navigation buttons use uppercase lettering. Game pages use one pre-round overlay inside the selected game's cabinet; both language choices sit side by side above the Start Game button. The language stays locked throughout the round. Return to the game list via GAMES in the header. In active arcade games the same header is compact to preserve the playing area; voice/effects remain accessible just below it.

## Maintenance
Add or update a colour in the shared tokens, and reuse `var(--pg-…)` in CSS. For level-scoped elements add `data-learning-level="start|smooth|sturdy"` and use `var(--pg-level-accent)`. Update this guide when agreeing a palette change. Keep progression, subscriptions, permissions and scoring separate from visual changes.
