# Brief: personal site

Target: a one-page personal site with sammyfarnum.com's structure (numbered left rail, bio column, "recently read" scroll window) composed centered like emilkowal.ski, in the user's violet instead of sammy's blue.
Stack: static HTML + CSS + vanilla JS, no build step, no dependencies. Honestly: a framework buys nothing for this.

References:
- R01 sammyfarnum.com (structure, colors, type scale, recently-read scroller). Exact tokens: bg #fffbef, ink #171717, body #4b5563, muted #9ca3af, primary #0f47b6, Inter, 14px body, 1.625 leading, rail at left 3rem / top 8rem, column max-width 36rem.
- R02 emilkowal.ski (centered column, generous whitespace, quiet list rhythm).

Bar (0-100 per dimension, critic-scored): composition 99.9, type 99.9, color 99.9, spacing 99.9, motion 9/10. Plus: web-design-guidelines and impeccable audit clean.
Calibration offset: none yet.

Rules: zero external assets (system UI type stack, inline SVG only). Violet accent, solid, no gradients. Slop ban list applies. No em dashes in copy. Must keep: numbered rail, centered composition, recently-read scroll with fade mask.
Time: user answered "15 minutes". Treated as a first-pass checkpoint, not a quality cap: first complete build now, then rounds. Started: 2026-11-13 23:28.
Deliverable: runnable static site in project root, screenshots per round, audit notes.
Permissions: download refs only, no push, no publish.

Decisions logged (user asleep/absent):
- Violet not supplied: --accent #5b3fd9 (contrast 7.5:1 on #fffbef), hover #4a2fc4, selection #e3dcff. One token to swap.
- Nav becomes in-page sections with scrollspy, so the single page works statically and content is easy to replace.
- Contact/build copy is placeholder, marked in HTML comments.

User's words:
"I want a structure like that and also similar colors... I want to go with the violet... I want it to be more centered... especially in the 01 sami tab, there is like a recently read scroll bar. I do love that."
"maybe you need like React... but I was thinking that we could pull this off in static HTML CSS vanilla JS very minimal but still super super good design and animation... I would prioritize the experience."
