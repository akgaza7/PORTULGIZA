# Portulgiza colour and navigation specification — bright refresh
Updated 29 December 2026 at the owner's request for a brighter, more uplifting look. This replaces the previous muted palette. The single source of truth is `site/lib/brand-theme.ts` (shared between Next.js and standalone Arcade).

## Colour roles
| Role | Colour | Background | Foreground | Text contrast | CSS token |
|---|---|---|---|---|---|
| HOME / neutral | Ice blue | #F0F5FA | #10182A | 16.14:1 | --pg-home |
| GAMES (menu and section panels) | Fresh mint | #BDF4E8 | #10182A | 14.56:1 | --pg-games-surface |
| GAMES accent borders | Turquoise | #1AA99A | #10182A | 6.06:1 | --pg-games |
| START level | Bright aqua | #51E1BD | #10182A | 10.84:1 | --pg-start |
| STUDY | Sunshine cream | #FFECAE | #10182A | 15.06:1 | --pg-study |
| DASHBOARD | Royal blue | #3459C9 | #FFFFFF | 6.14:1 | --pg-dashboard |
| SMOOTH level | Lavender | #CAB9FF | #10182A | 10.03:1 | --pg-smooth |
| STURDY level | Apricot orange | #FFAE78 | #10182A | 9.76:1 | --pg-sturdy |
| SUBSCRIBE | Golden yellow | #FFCF57 | #10182A | 12.07:1 | --pg-subscribe |
| CHOOSE / general answer selections | Pale sky | #BCE6FC | #10182A | 13.37:1 | --pg-decision |
| PORTUGUESE vocabulary background | Clear sky blue | #83D3FF | #10182A | 10.73:1 | --pg-language-pt |
| ENGLISH vocabulary background | Warm peach | #FFD7A8 | #10182A | 13.10:1 | --pg-language-en |
| START GAME / START LESSON / RESTART | Coral | #FF7B83 | #10182A | 7.09:1 | --pg-action-start |
| Reading surface | Soft white | #FFFCF5 | #10182A | 17.28:1 | --pg-reading |

All listed default text pairs meet WCAG AA 4.5:1 for normal text. White lettering is required on royal blue; use dark navy lettering on light colours. Use visible outlines for hover and selection. The azulejo-blue header (#164573) retains the original cream logo plate (#F8E7D4). Games navigation and home panels share fresh mint; START, SMOOTH and STURDY have separate aqua, lavender and apricot accents. Dashboard chart bars use blue. Study uses sunshine cream. Arcade retains its game artwork with brighter ocean-blue surrounding panels; levels are shown as plain text headings where previously specified.

## Rules
- Section identity colours match navigation and home panels; START/SMOOTH/STURDY colours apply to level badges, lesson titles, cards and controls in both Games and Study. Use `data-learning-level="start|smooth|sturdy"` with `--pg-level-accent`, `--pg-level-ink` and `--pg-level-on-dark`.
- Use `pg-decision` on general choice controls; language-direction buttons use the source-language token instead. Portuguese → English is sky blue; English → Portuguese is warm peach. Use `pg-start-action` only on beginning/restarting activities, never level navigation. Indicate the selected option using a visible outline and pressed state. Retain explicit disabled/locked labels and symbols; do not rely on colour alone.
- In paired vocabulary matching, use sky blue for Portuguese words and warm peach for English words, with navy text, explicit language headers, checkmarks and visible selection borders. Use the same language tokens in future bilingual vocabulary components; use the source-language colours for direction buttons too. Error feedback temporarily takes precedence over language colour.
- Audio preferences use ice blue with written on/off labels. Correct/incorrect feedback retains separate success #046A38 and error #C8102E, with text and symbols. Preserve gameplay artwork, meaningful game-state colours, scoring, access and subscription rules.
- Use neutral surfaces and dark text for longer reading; use role colours on controls and section/level accents. All primary text combinations, borders, focus and interactive states should be checked in context; palette compliance alone isn't a full accessibility audit.

## Header
The same azulejo-blue header, original wordmark (without old tagline), two-line learning copy, navigation and community illustration are used on user-facing pages. The homepage omits Home; every other page includes Home, Study, Games, Dashboard and Subscribe. Dashboard wording is consistent. All navigation buttons use uppercase lettering. Games with language choices place both choices directly below READY TO LEARN in the actual question panel, which starts at the top of its table, without covering the game. Selecting a direction starts play immediately; there is no separate page or Start Game step for those games. The language stays locked throughout the round. Return to the game list via GAMES in the header. In active arcade games the same header is compact to preserve the playing area; voice/effects remain accessible just below it.

## Maintenance
Add or update a colour in the shared tokens, and reuse `var(--pg-…)` in CSS. For level-scoped elements add `data-learning-level="start|smooth|sturdy"` and use `var(--pg-level-accent)`. Update this guide when agreeing a palette change. Keep progression, subscriptions, permissions and scoring separate from visual changes.


### Typography and learning layout
Use Arial/Helvetica or similarly readable sans-serif. All visible learning-screen text, game titles, vocabulary and controls use uppercase by owner request; preserve the original text casing for stored vocabulary, speech, and answer checking. Maintain 16px or larger learning text, adequate line spacing, visible focus, responsive layouts and clear buttons. Preserve exact Portuguese spelling, accents, casing in stored data and speech. START vocabulary dropdowns: Greetings, Reply to Greetings, Food, Food Conversations, Numbers, Numbers in sentences, Travel. All follow the START colour; the same principle applies to the SMOOTH and STURDY Study sentence challenges and the seven Arcade games (Hangman, Word Match, Neon Surge, Piglet Dash, Bubble Match, Café Rush, Word Builder).

### Dashboard
Place the level journey, separate Games accuracy and Study mastery bars, next milestone and a specific next practice recommendation at the top. Do not treat game points as proficiency or average the two scores. Keep the existing full pass checklists, skill breakdown, first-versus-latest quiz scores and detailed review lists on one page. Recommend activities using actual saved results and existing progression rules; never manufacture scores. The preview uses explicitly fictional data, and the logged-in dashboard uses saved data.

### References
- Paul Tol's colour schemes: https://personal.sron.nl/~pault/
- W3C WCAG use of colour: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- W3C WCAG contrast: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C cognitive accessibility: https://www.w3.org/WAI/WCAG2/supplemental/patterns/o2p04-page-important/
- British Dyslexia Association style guide: https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide
- GOV.UK dashboard guide: https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-testing-dashboards-for-design-and-accessibility/
- GOV.UK chart guide: https://brand.design-system.service.gov.uk/data/charts-guide/

### Game and Study selection
Show all seven original game illustrations directly below the Games level selection. Filter in place by START, SMOOTH or STURDY. Clearly indicate PLAY, FREE PREVIEW or LOCKED in writing, with a lock symbol on unavailable games. START has seven full trial games; SMOOTH and STURDY have three public previews each (Match the Item, Hangman, Word Builder), with the other four locked until full access is earned. Public preview scores are never saved. Language choices immediately begin play. Study lesson titles sit directly on the sunshine-cream Study background, without separate coloured boxes or arrows; keep real disclosure controls, visible keyboard focus and expanded-state indication. Interactive level buttons retain their approved colours. Centred Study level headings are plain dark text without a coloured badge, border or padding.

### Learning level and owner testing
Centre LEVEL: START, LEVEL: SMOOTH or LEVEL: STURDY beneath the shared header (or at the centre of the active game heading). Use plain navy text for light-background Study headings; preserve the designated level colour for the game heading and actual level controls. Owner testing requires a verified signed-in account on the existing server-side administrator allowlist; all levels are accessible without modifying the subscriber's billing or earned passes. When the owner has no active trial or subscription, test results are not persisted to the learner record. Regular learner access and scoring rules are unchanged.

The game gallery itself uses the centred heading LEVEL: START / LEVEL: SMOOTH / LEVEL: STURDY, not START GAMES. Game names are uppercase. Free game previews display the initial game board and language choices within one dialog.

### Paused games
Every game has RESUME and the full main menu (HOME, STUDY, GAMES, DASHBOARD, SUBSCRIBE) on the paused game overlay, using the same official colours. Navigation offers a clear confirmation before forfeiting an unfinished round, and completed rounds are not removed.

### Game instructions
Use the shared heading “Choose an option before playing:” on the game direction chooser. Keep the short gameplay instructions centred directly above the game cabinet, visible before and throughout the round. Do not repeat instructions inside the inline choice panel. Display access errors there; retain pause/results overlays.

### BUBBLE MATCH and game selection updates
All games have a thicker 24px pressure bar (21px on narrow screens). Bubble Match is a 10-question shooting round ending on completion or full pressure, with no timer, shields, score or word count visible during play. Use three matching, unnumbered glossy bubble colours: purple #B79BFF, pink #FF8CBD, green #65E6B6. No ordinal numbers appear on bubbles or answer badges, so number vocabulary is unambiguous. Mouse/touch aiming and text answer cards (Tab and Enter) launch the same shooter; hovering or focusing a text answer outlines its matching bubbles in white, offering a non-colour route; correct pops trigger confetti and automatically advance after feedback. Scores are still saved under the existing `bubble` game ID subject to the usual access rules. START uses the four core Study topics: Greetings, Food, Numbers and Travel; SMOOTH and STURDY use their respective Study sentence vocabulary. Trial/access information sits beneath Study beside the game library; level headings in the library are plain text, not level buttons.


**MATCH THE ITEM:** The stable game ID is `match`. Full rounds present exactly 25 distinct taught prompts per level with six picture options, live SCORE: 0/25 through 25/25, explicit check/cross feedback, automatic advance after a correct answer, unlimited time and no shields. All choices come from the same level. No language direction controls; keyboard keys 1–6 are available. Hangman uses the same centred layout: written clue and Portuguese spelling blank, then the centred typing field, two spelling-help options, and the game illustration below on all screen sizes.

**Hangman:** No on-screen alphabet keyboard; physical keyboard or a single touch-friendly native typing field. Allow 60/75/90 seconds per question and 180/210/240 seconds per round (START/SMOOTH/STURDY). Pressure rises at just 0.18 percentage points per second after a 12-second grace period; wrong letters add 3 points.

**Standard pre-game language-choice button size:** 200 CSS pixels wide × 76 CSS pixels high, 8px between buttons, 9px corner radius, 14px bold title and 11px supporting copy. Use identical dimensions for all games and free previews. Stack when two buttons cannot fit; allow width to shrink only if available space is below 200px. Approved source colours remain blue for Portuguese and peach for English.


**Bubble Match visual standard:** Centre the question, single START GAME control and replay control in the full-width question panel above the playfield. Arrange the three answers in one equal-width horizontal row, wrapping text within each card; stack only at phone widths of 600px or less for readability. Use the identical glossy canvas bubble renderer and colours for both the board and answer icons, with no numbers or numbered centre badges. Answer icon display size: 48 × 48 CSS px, 40 × 40 on phones; retain the separate language choice standard of 200 × 76 px. Use a tapered pointed arcade launcher and aim/projectile origin at its tip. Use a European Portuguese prompt followed automatically by all three English answers in visual order, without identifying the correct answer; HEAR QUESTION & ANSWERS replays the sequence. Freeze the pressure and shooting during speech. Repeat the Portuguese phrase and English meaning after a shot; respect the user’s voice toggle. Curriculum, access and scoring stay unchanged.

**Portuguese immersion exceptions (all levels and previews):** MATCH THE ITEM, HANGMAN, PIGLET DASH and BUBBLE MATCH have no language selection. A single rose START GAME button (200 × 48 CSS px) begins the activity inside the question panel; other games retain their language buttons. Match the Item speaks the same European Portuguese prompt on display and on a correct image selection, then advances automatically. A wrong image fades and disables, with gentle “Tente outra vez.” feedback and a retry of the same question. Hangman uses the written English meaning as a clue, speaks the European Portuguese phrase, and accepts Portuguese spelling through the native input. Focus the input immediately on each question and after resuming or choosing spelling help. Preserve scoring, previews, voice on/off and access rules.

**Neon Surge:** Maintain the original neon space sprites; three original-size glowing invaders carry smaller readable answer labels and weave side to side independently in a staggered descending formation. Reduced-motion users see static targets. Centre the spoken prompt above the playfield and omit numbered choices. Click/tap an invader (or focus it and press Enter) to fire an aimed laser. Correct hit repeats the European Portuguese phrase and advances after audio. A wrong hit ends that wave and automatically retries the identical source question; previous correct progress remains. Descend slowly so learners can read. Keep the two approved source-language choices for this game. **All arcade games:** a correct answer immediately resets pressure to zero; wrong answers retain the existing game-specific behaviour.

**Hangman centred layout:** The English meaning clue is centred in its approved peach language colour; the incomplete Portuguese phrase is centred in blue. The typing field is at most 420 CSS px wide, centred and focused on new questions. Two spelling suggestions occupy one centred row with an 8px gap. The illustration sits below, never alongside the question. Apply the same order in free previews.

**Piglet Dash:** Portuguese listening practice with no language chooser and one rose START GAME button. Speak the European Portuguese word/phrase and centre the listen/replay instruction above the compact playfield (maximum 860px wide, 285–355px high on desktop; 420–430px on phones). Do not reveal the answer as a written question: four distinct taught same-level options appear as round gold arcade coins with the Portuguese word inside and its English meaning in brackets in a separate readable caption above. The original running piglet and village scroll continuously while playing, at the original scenery speed (205 canvas px/s); bilingual word coins drift left at 3.5% of the stage per second, re-enter from the right, and stop on hover, keyboard focus, audio or a jump. All four are visible at the start of each question; reduced-motion mode keeps scenery and options still, and keyboard focus restores the full static choice row. Mouse/tap or Tab and Enter triggers a deliberate jump to the selected word. No hazards, forced jumps or shields; wrong choices fade and invite retry; correct choices repeat the Portuguese, show the meaning, reset pressure and advance automatically. Keep existing round clock and account scoring, allowing the current question to finish at zero seconds.

**Round completion (all seven full games):** Show MUITO BEM! and the game’s score, correct/attempted and accuracy directly within the existing game playfield. Keep the shared main header and show the same five menu buttons inside the results panel. PLAY AGAIN starts the same game and direction without another choice; all menu exits are available without an unfinished-round warning. No separate results page. Preserve the existing account save and test-only rules. Public samples remain inline with close/replay and unsaved practice results.

**Word replay and exit dialog:** MATCH THE ITEM automatically speaks each new European Portuguese prompt. Both the word itself (a keyboard-focusable replay button with a speaker icon) and REPLAY repeat it without changing the score; the correct image repeats the prompt again. Use this in full games and free previews. Replace browser forfeit popups with a branded sunshine-cream confirmation, blue KEEP LEARNING and ice blue LEAVE ROUND, clear saved-progress wording, Escape to cancel and a visible focus outline. Cancel returns to the game or paused screen; confirm navigates or resets only the unfinished round.

**Home level captions:** BEGINNER, INTERMEDIATE, ADVANCE (display only; internal Advanced curriculum keys remain unchanged). Trial copy is three short lines: START: All 7 games and study lessons. SMOOTH & STURDY: 3 free game previews per level. Pass Games and Study, then subscribe to unlock the next level.

**Cookie preferences and owner usage analytics:** Use the sunshine-cream notice and equal-weight ALLOW ANALYTICS / ESSENTIAL ONLY buttons. No recording before consent; a persistent COOKIE SETTINGS button allows withdrawal. First-party daily aggregate counts cover browser visits (not unique people), round starts, free preview starts, and opened study topics. No names, scores, answers or individual histories in statistics. The owner-only SITE ANALYTICS report shows a rolling 30 days; the database setup must be applied separately to each environment.

## WORD BUILDER (approved replacement for Word Maze)
Retain the stable internal game id `maze` to preserve existing rounds, analytics, links and pass requirements. Display WORD BUILDER for all three levels. START builds individual taught words with accented letter tiles; SMOOTH and STURDY use taught phrases and sentences as word tiles. Each full round has exactly 25 distinct level-matched questions. Display SCORE: 0/25, one centered English clue (approved peach), and Portuguese tiles (approved sky blue). Automatically read the Portuguese answer before and after correct completion; offer REPLAY, HINT, UNDO and CLEAR. No separate language choice or time limit; wrong attempts allow retry, and correct answers reset pressure to zero. Free previews remain three unsaved questions. The other approved activity concepts are deferred; no changes to the seven required games or trial access.
