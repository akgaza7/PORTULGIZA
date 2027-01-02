# Portulgiza · Cloudflare learning preview

Preview-only overlay for the standalone Pages test project. No changes to the production app, accounts, billing or Vercel project. The existing static preview preparation is pinned to the source revision in prepare.cjs and is required before running the overlay. The static progress checks are for testing only. Real account unlocks must be enforced on the server before launch.

In the disposable build checkout, run the existing preview preparation, then node cloudflare-course/prepare.cjs from site, then the usual dependency installation, voice preparation and Next static export. The tests use TypeScript 5.9 and Node. The course pages, curriculum, sound-out guides, game banks and status rules live under course. Each game uses the original engine and art. The classroom reference material in EXTRAS is included in pronunciation, alongside the core sets.

Each of four units has seven stages and a unit check. The 10 core games require a minimum of five completed questions and 60% first-time accuracy. Transport is optional. A new final draw takes three words and two sentence prompts per unit. Passing at 12/20 or higher unlocks the next level. The separate Cloudflare test keeps results in this browser only.

From site/cloudflare-course run `node tests/compile.cjs && node tests/check.cjs`. Compilation creates local test fixtures under tests. Use a scratch checkout.


Run `node tests/voice-check.mjs` before export. The static test export fills missing course clips with the established Portugal speakers, then assembles available same-speaker phrases offline. It rejects any build that would use the basic synthetic voice in the first ten female sentence examples. Review the per-voice backup count in the build log. Recheck speech service permissions and licensing before any commercial release.
