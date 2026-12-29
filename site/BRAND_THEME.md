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
| PLAY / START GAME / START LESSON / RESTART | Soft pink | #FFD0E6 | #10182A | 13.00:1 | --pg-action-start |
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
Use Arial/Helvetica or similarly readable sans-serif. All visible learning-screen text, game titles, vocabulary and controls use uppercase by owner request; preserve the original text casing for stored vocabulary, speech, and answer checking. Maintain 16px or larger learning text, adequate line spacing, visible focus, responsive layouts and clear buttons. Preserve exact Portuguese spelling, accents, casing in stored data and speech. START vocabulary dropdowns: Greetings, Reply to Greetings, Food, Food Conversations, Numbers, Numbers in sentences, Travel. All follow the START colour; the same principle applies to the SMOOTH and STURDY Study sentence challenges and the seven Arcade games (Hangman, Word Match, Word Invaders, Cat Dash, Bubble Match, Café Rush, Word Builder).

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
All games have a thicker 24px pressure bar (21px on narrow screens). Bubble Match is a 10-question shooting round ending on completion or full pressure, with no timer, shields, score or word count visible during play. Use three matching, unnumbered glossy bubble colours: sky blue #13BFF4, raspberry pink #FF5291, sunshine yellow #FFBE21. No ordinal numbers appear on bubbles or answer badges, so number vocabulary is unambiguous. Mouse/touch aiming and text answer cards (Tab and Enter) launch the same shooter; hovering or focusing a text answer outlines its matching bubbles in navy and white, offering a non-colour route; a correct shot bursts every bubble with a celebratory board-wide confetti effect, resets pressure to zero and automatically generates a fresh board for the next question. Scores are still saved under the existing `bubble` game ID subject to the usual access rules. START uses the four core Study topics: Greetings, Food, Numbers and Travel; SMOOTH and STURDY use their respective Study sentence vocabulary. Trial/access information sits beneath Study beside the game library; level headings in the library are plain text, not level buttons.


**MATCH THE ITEM:** The stable game ID is `match`. Full rounds present exactly 25 distinct taught prompts per level with six picture options, live SCORE: 0/25 through 25/25, explicit check/cross feedback, automatic advance after a correct answer, unlimited time and no shields. All choices come from the same level. No language direction controls; keyboard keys 1–6 are available. Hangman uses the same centred layout: written clue and Portuguese spelling blank, then the centred typing field, two spelling-help options, and the game illustration below on all screen sizes.

**Hangman:** No on-screen alphabet keyboard; physical keyboard or a single touch-friendly native typing field. Allow 60/75/90 seconds per question and 180/210/240 seconds per round (START/SMOOTH/STURDY). Pressure rises at just 0.18 percentage points per second after a 12-second grace period; wrong letters add 3 points.

**Standard pre-game language-choice button size:** 200 CSS pixels wide × 76 CSS pixels high, 8px between buttons, 9px corner radius, 14px bold title and 11px supporting copy. Use identical dimensions for all games and free previews. Stack when two buttons cannot fit; allow width to shrink only if available space is below 200px. Approved source colours remain blue for Portuguese and peach for English.


**Bubble Match visual standard:** Place LEVEL on the left and BUBBLE MATCH centrally. Centre the Portuguese question and the replay control in the bright full-width question panel, with answer cards immediately below and the pressure bar under the answers. Hide the redundant question-type label and instructional copy beneath the question. Arrange the three answers in one equal-width horizontal row, wrapping text within each card; stack only at phone widths of 600px or less for readability. Use the identical glossy canvas bubble renderer and colours for both the board and answer icons, with no numbers or numbered centre badges. Answer icon display size: 48 × 48 CSS px, 40 × 40 on phones; retain the separate language choice standard of 200 × 76 px. Use a tapered pointed arcade launcher and aim/projectile origin at its tip. Auto-speak only each new European Portuguese prompt; REPLAY repeats that word or phrase without speaking the potential English answers. Freeze the pressure and shooting during speech. After a correct hit, show the full-board burst, then display and speak the next Portuguese prompt with a freshly shuffled board. Respect the learner’s voice toggle and reduced-motion preferences. Use a sunny sky-to-cream playfield, dimensional glossy bubbles and pale question/pressure panels. Curriculum, access and scoring stay unchanged.

**Portuguese immersion exceptions (all levels and previews):** MATCH THE ITEM, HANGMAN, CAT DASH and BUBBLE MATCH have no language selection. A single soft pink START GAME button (200 × 48 CSS px) begins the activity inside the question panel; other games retain their language buttons. Match the Item speaks the same European Portuguese prompt on display and on a correct image selection, then advances automatically. A wrong image fades and disables, with gentle “Tente outra vez.” feedback and a retry of the same question. Hangman uses the written English meaning as a clue, speaks the European Portuguese phrase, and accepts Portuguese spelling through the native input. Focus the input immediately on each question and after resuming or choosing spelling help. Preserve scoring, previews, voice on/off and access rules.

**Word Invaders:** Game ID remains `neon` to preserve progress and links. Centred WORD INVADERS title, level at left and pause/forfeit at right; pressure bar immediately beneath title and score/time/words beneath pressure. Remove the shield hearts and redundant text from play. Centre the current vocabulary prompt separately above the full-width galaxy field, with Replay. Ten unique original alien shapes and ten bright colours per wave, reshuffled for each correct answer. Ten distinct taught answer options from the selected level, exactly one correct; original English/Portuguese choices preserved. Click/tap or use keyboard focus and Enter to shoot; ship glides with mouse or arrow keys. Occasional downward bolts add five pressure points if they hit; no additional shields. Slow descent (50/65/75 seconds by level), reduced motion disables movement/fire and focus holds targets still. Correct hit resets pressure, repeats Portuguese automatically and sends in a fresh wave. Wrong hit restarts the same question, preserving previous correct progress. **All arcade games:** a correct answer immediately resets pressure to zero; wrong answers retain existing game-specific behaviour.

**Hangman centred layout:** The English meaning clue is centred in its approved peach language colour; the incomplete Portuguese phrase is centred in blue. The typing field is at most 420 CSS px wide, centred and focused on new questions. Two spelling suggestions occupy one centred row with an 8px gap. The illustration sits below, never alongside the question. Apply the same order in free previews.

**Cat Dash:** Game ID remains `piglet` for existing links, scores and trial rules. Portuguese-only listening practice with JUMP TO THE CORRECT WORD, REPLAY and pressure below. Four distinct taught same-level Portuguese words or sentences inside the pale bellies of colourful original birds, whose wings flap as they fly along individual curved paths across two rows; no English hints, coins or shields. Each bird is a real accessible button with readable text, stops on hover/focus or while audio plays, and remains still with reduced motion. Coastal mountains and sea, an expressive ginger cat with big eyes and a springing jump toward the selected bird. The desktop playfield is 470–590px high (580–680px for long phrases); phones use 560px or 690px. Mouse/tap or keyboard focus and Enter selects a bird; wrong choices gently invite a retry, correct choices repeat the Portuguese, reset pressure and advance automatically. Preserve existing round timing, scoring and access rules.

**Round completion (all seven full games):** Show MUITO BEM! and the game’s score, correct/attempted and accuracy directly within the existing game playfield. Keep the shared main header and show the same five menu buttons inside the results panel. PLAY AGAIN starts the same game and direction without another choice; all menu exits are available without an unfinished-round warning. No separate results page. Preserve the existing account save and test-only rules. Public samples remain inline with close/replay and unsaved practice results.

**Word replay and exit dialog:** MATCH THE ITEM automatically speaks each new European Portuguese prompt. Both the word itself (a keyboard-focusable replay button with a speaker icon) and REPLAY repeat it without changing the score; the correct image repeats the prompt again. Use this in full games and free previews. All seven games share a compact bright yellow (#FFDB4F) leave confirmation with exactly two visible buttons: blue CARRY ON AND PROGRESS and ice blue PROGRESS NOT ADDED — LEAVE. No visible heading or paragraph; explanatory information remains available to screen readers. Carry on or Escape resumes the unfinished round; leave resets or navigates without recording it, preserving completed rounds. Keep the separate dashboard-sync warning intact.

**Home level captions:** BEGINNER, INTERMEDIATE, ADVANCE (display only; internal Advanced curriculum keys remain unchanged). Trial copy is three short lines: START: All 7 games and study lessons. SMOOTH & STURDY: 3 free game previews per level. Pass Games and Study, then subscribe to unlock the next level.

**Cookie preferences and owner usage analytics:** Use the sunshine-cream notice and equal-weight ALLOW ANALYTICS / ESSENTIAL ONLY buttons. No recording before consent; a persistent COOKIE SETTINGS button allows withdrawal. First-party daily aggregate counts cover browser visits (not unique people), round starts, free preview starts, and opened study topics. No names, scores, answers or individual histories in statistics. The owner-only SITE ANALYTICS report shows a rolling 30 days; the database setup must be applied separately to each environment.

## WORD BUILDER (approved replacement for Word Maze)
Retain the stable internal game id `maze` to preserve existing rounds, analytics, links and pass requirements. Display WORD BUILDER for all three levels. START builds individual taught words with accented letter tiles; SMOOTH and STURDY use taught phrases and sentences as word tiles. Each full round has exactly 25 distinct level-matched questions. Display SCORE: 0/25, one centered English clue (approved peach), and Portuguese tiles (approved sky blue). Automatically read the Portuguese answer before and after correct completion; offer REPLAY, HINT, UNDO and CLEAR. No separate language choice or time limit; wrong attempts allow retry, and correct answers reset pressure to zero. Free previews remain three unsaved questions. The other approved activity concepts are deferred; no changes to the seven required games or trial access.

**Homepage breathing space:** Keep section and level colours, but place Games, Study, the game gallery and trial information in separate panels with 24–42 CSS px desktop gaps (22px on phones). Use single-layer 48px-high level buttons, with a fine outline, smaller difficulty caption, and a clear selected or locked state. No thick navy outer button frames. Use white game tiles with light borders and soft pink PLAY buttons; maintain the same action token across games.

**Homepage level key:** One shared LEVEL KEY box defines START — BEGINNER, SMOOTH — INTERMEDIATE, STURDY — ADVANCE. Remove repeated difficulty captions in both panels; use transparent, thin-outlined level controls, preserving selected, locked and focus states. Keep the Games and Study panel palette and soft pink PLAY actions.

## Creative direction — preview-only visual refresh (29 December 2026)
- Retain the current bright section and level palette, transparent level selection controls, uppercase learning labels, and semantic colour roles. No changes to unlocks, trial, payment, scoring or content.
- Shared compact header, minimum 44px controls, generous 18–24px group spacing, subtle lift on game cards (disabled for reduced-motion preference).
- Original Lisbon/Tagus illustration anchors the home trial information. Game library spans the full content width: 4 columns desktop, 3 tablet, 2 phones; no duplicated lesson-level labels.
- Study selection stays on the shared yellow surface with subtle row separators; proficiency uses clearly labelled meter bars rather than decorative charts.
- Use the same visual treatment across all seven game cabinets and the yellow leave confirmation. Free previews explicitly do not record results.
- Responsive play: keep the logo, community image and all menu controls in a compact header on small screens; suppress only repeated instructions during active/paused play (retain them before starting), never hide answers or replay/feedback. Six images use 3×2, ten invaders use compact 3-column phone formation, Cat Dash adapts to available height. Long sentences and unusually short/zoomed displays retain natural scrolling rather than clipping or shrinking type.


## Preview refinement — Study, games and speech
- Compact STUDY index: 30px heading, 16–17px links, 48px targets, 24px column spacing; mobile one-column.
- WORD BUILDER uses typed answers, 25 questions per level; START words, SMOOTH/STURDY sentences. Check with Enter. Accept equivalent case, punctuation and accentless input; show the exact Portuguese spelling on success. Continue automatically, retain scoring, audio, hint, pause, access and progress.
- Voice selection: shared local male/female preference, existing recorded Portuguese voices when available; fallback to compatible native Portuguese voices. Character-specific Study voice assignments still take priority.
- Play panels use layered blues, pale clear question areas for picture/word exercises, glow on success, and reduced-motion support. Maintain the real 900×520 desktop artwork aspect ratio; mobile can scroll where long sentences require it.
