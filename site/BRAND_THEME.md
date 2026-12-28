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


## Inclusive learning and dashboard guidance (28 December 2026)
There is no universally best learning colour. Use consistent role colours, high contrast, calm backgrounds, and written labels and symbols (not colour alone). Existing accent colours remain for navigation, level and action identity; use pastel shades for reading-heavy surfaces. The at-a-glance dashboard uses the softer Games mint #C5E7DE, Study beige #F3E8D6, cream #FFF8EC and navy text/bars. The rest of the palette has not been changed pending review.

| Purpose | Current vivid accent | Suggested softer supporting surface |
|---|---|---|
| START / Games | #50EDC0 | #C5E7DE |
| SMOOTH / Dashboard | #C2B6FF | #DAD5F5 |
| STURDY / Subscribe | #FFDC78 | #F6DF9F |
| Choice / language direction | #78C7FF | #B8D9F2 |
| Start activity | #FF8D6D | #F4B8A6 |
| Study | #F3E4CF | #F3E8D6 |
| Home / neutral | #E9EEF9 | #FFF8EC |
Use navy ink #10182A on light colours. These pairings exceed 4.5:1 for normal text; separately verify text, focus styles, borders, and control states in the actual UI. Never rely on hue for correctness or locks. Keep text plus symbols and visible outlines. Use the existing grammatical characters once per group, together with written feminine/masculine labels, not gender-coded colours.

### Typography and learning layout
Use Arial/Helvetica or similarly readable sans-serif, short uppercase control labels, headings and vocabulary choices. Keep longer explanations and translations in sentence case because long all-capitals text is harder to scan. Maintain 16px or larger learning text, adequate line spacing, visible focus, responsive layouts and clear buttons. Preserve exact Portuguese spelling, accents, casing in stored data and speech. START vocabulary dropdowns: Greetings, Reply to Greetings, Food, Food Conversations, Numbers, Numbers in sentences, Travel. All follow the START colour; the same principle applies to the SMOOTH and STURDY Study sentence challenges and the seven Arcade games (Hangman, Word Match, Neon Surge, Piglet Dash, Bubble Speak, Café Rush, Word Maze).

### Dashboard
Place the level journey, separate Games accuracy and Study mastery bars, next milestone and a specific next practice recommendation at the top. Do not treat game points as proficiency or average the two scores. Keep the existing full pass checklists, skill breakdown, first-versus-latest quiz scores and detailed review lists on one page. Recommend activities using actual saved results and existing progression rules; never manufacture scores. The preview uses explicitly fictional data, and the logged-in dashboard uses saved data.

### References
- W3C WCAG use of colour: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- W3C WCAG contrast: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C cognitive accessibility: https://www.w3.org/WAI/WCAG2/supplemental/patterns/o2p04-page-important/
- British Dyslexia Association style guide: https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide
- GOV.UK dashboard guide: https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-testing-dashboards-for-design-and-accessibility/
- GOV.UK chart guide: https://brand.design-system.service.gov.uk/data/charts-guide/
