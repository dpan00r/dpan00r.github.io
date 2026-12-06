# personal site

Daniel's homepage. Astro, static output, no runtime dependencies.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/
```

## Routes

Three pages, each rendered by the same shell:

| route    | view              | component             |
| -------- | ----------------- | --------------------- |
| `/`      | `daniel` (about)  | `src/components/About.astro`   |
| `/build` | projects          | `src/components/Build.astro`   |
| `/think` | writing           | `src/components/Think.astro`   |

`src/layouts/Base.astro` holds the head, the left rail and the content
column. Astro's `ClientRouter` swaps the content in place on navigation, so
moving between pages does not reload the document.

## Editing

All copy lives in **`src/content/`** as Markdown.

- **`profile.md`** is the page metadata plus your bio: name, role, email,
  description, the rail (`sections`) and the `socials` list. Everything after
  the second `---` is the bio, one paragraph per blank-line-separated block;
  normal Markdown works, so links are `[text](https://…)`.
- **`builds.md`** is the project list, one block per row with `title`,
  `description` and `href`, shown top to bottom in the order written.

Adding a rail link means an entry in `sections` (with an `id`) plus a page in
`src/pages/` that renders a section with that `id`.

`src/content.config.ts` defines which fields each file may have. A typo or a
missing required field fails the build with a clear message instead of
rendering a blank spot.

## Layout and motion

- The rail sticks (`position: sticky`) and is offset down from the top of the
  shell (`margin-top` on `.rail`) so it sits level with the copy beside it
  rather than with the page heading. On mobile it becomes a horizontal top bar.
- The rail is persisted across navigations (`transition:persist`), so its
  entrance plays once per visit. `src/scripts/reveal.ts` then marks it
  `is-settled`, which removes the CSS animation: a persisted element restarts
  its animation when it is re-inserted, which used to flash the whole sidebar
  on every tab click.
- Only the incoming content animates: a 150ms fade-up with an 18ms stagger,
  capped after a few items. It is staged in `astro:after-swap`, before paint,
  so a reload shows the page as it is and a swap never animates twice.
- The browser's default view-transition cross-fade of the whole page is
  disabled in `global.css` so it cannot fight that cascade, and
  `scrollbar-gutter: stable` keeps the column from shifting when a short page
  swaps for a tall one.
- `prefers-reduced-motion: reduce` removes the movement and keeps the
  colour/feedback states.

**Violet:** the three `--accent*` values at the top of `src/styles/global.css`.
Everything else derives from them.

`legacy/` holds the previous static HTML/CSS/JS version for reference.
