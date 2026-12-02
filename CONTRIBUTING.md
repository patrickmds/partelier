# Commit Message Convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/).
Every commit message must start with a type prefix describing the nature of
the change, so the history stays readable and tooling (changelogs, release
automation) can rely on it.

## Format

```
type: short description
```

- Use the imperative mood ("add", not "added" or "adds").
- Keep the short description under ~72 characters.
- Add a longer explanation in the commit body if needed, separated by a
  blank line.

## Types

| Type | Use it for |
|---|---|
| `feat` | A new feature or component (e.g. `feat: add ExampleCard component with idle/hover/active states`) |
| `fix` | A bug fix |
| `chore` | Maintenance/infrastructure work with no effect on the library's behavior (config files, dependency bumps, `.gitignore`, etc.) |
| `docs` | Documentation only changes |
| `style` | Formatting only, no logic change (whitespace, semicolons, etc.) |
| `refactor` | Code restructuring with no behavior change |
| `test` | Adding or adjusting tests |
| `ci` | Changes to the CI/CD pipeline (GitHub Actions workflows) |

## Breaking changes

If a change breaks the public API of a component, mention it in the commit
body with a `BREAKING CHANGE:` line, e.g.:

```
feat: change ExampleCard state prop name

BREAKING CHANGE: `status` prop renamed to `state`.
```

## Examples

```
chore: initial commit
feat: add ExampleCard component with idle/hover/active states
fix: correct ExampleCard hover animation timing
docs: document commit message convention
style: format ExampleCard.module.css with prettier
ci: add release workflow to publish on push to main
```

## Note on versioning

This project uses [Changesets](https://github.com/changesets/changesets) to
manage version bumps and changelogs manually (see `CHANGELOG.md` once
generated), rather than inferring the version automatically from commit
types. Following this convention is still required — it keeps the project
history clear, especially in a lab-style repository with many experimental
commits.

# Branching Strategy

This repository does **not** keep one branch per released version. Each
published version is a git **tag** (e.g. `v0.1.0`), created by the release
pipeline from a Changeset on `main`, with the matching entry recorded in
`CHANGELOG.md`. Branches are only for work-in-progress; tags are the
permanent record of what shipped.

## Branches

```
main  ─────●────────●────────●──────▶   always stable, every push publishes a new version
            \        \        \
dev    ──────●────●───●────●───●────▶   playground: tests and rough ideas, can be broken
              \    \        /
feature/x      ●────●──────╱              one specific idea, merged back into dev
```

- **`main`** — always stable. Every push to `main` triggers the release
  pipeline (build, version bump, publish to npm, deploy Storybook). Nothing
  is committed to `main` directly; it only receives merges from `dev` (or a
  `hotfix/` branch in an emergency).
- **`dev`** — the integration/playground branch. Experiments and
  work-in-progress features are merged here first. It is fine for `dev` to
  be temporarily broken. Once it looks stable and ready, `dev` is merged
  into `main`.
- **`feature/*`** — one isolated idea or component, branched from `dev`,
  merged back into `dev` when done.
- **`experiment/*`** — a styling technique or library being tried out with
  no commitment to finish it (e.g. `experiment/vanilla-extract`). This
  reflects the lab nature of the repo: keep it if it works, discard it
  without guilt if it doesn't.
- **`fix/*`** — a bug fix branched from `dev`.
- **`hotfix/*`** — an urgent fix branched directly from `main`, for a bug in
  the published version that cannot wait for the normal `dev` → `main`
  flow. Merged into both `main` and `dev` once resolved.

## Branch naming examples

```
feature/example-card
feature/color-blob
experiment/vanilla-extract
experiment/css-houdini
fix/example-card-hover-timing
hotfix/broken-build-output
```

# Release Pipeline

On every push to `main`, GitHub Actions runs:

1. Install dependencies and run `pnpm lint` + `pnpm build` — the pipeline
   stops here if either fails.
2. `changeset version` — if there are pending files in `.changeset/`,
   this bumps `package.json` and updates `CHANGELOG.md` (see
   `VERSIONING.md`). If there's nothing pending, this step is a no-op.
3. `changeset publish` — publishes the new version to npm, only if the
   version actually changed.
4. `build-storybook` — builds the static Storybook site.
5. Deploy that static site to **GitHub Pages**, publishing it at
   `https://<github-username>.github.io/partelier/`.

GitHub Pages was chosen over Netlify/Vercel/Chromatic because it needs no
extra account or service — the repo is already on GitHub — and it fully
covers the goal of letting anyone view the components live without
installing anything. Chromatic (visual regression testing: screenshot
diffs between versions) remains a natural upgrade path later if needed;
swapping the deploy step for it does not require changing anything else
in the pipeline.

# CSS Property Order

CSS/SCSS declarations are ordered **outside-in**: properties that affect
whether and where an element participates in layout come first, then its
box shape, then its edges, then its visual fill, then its content styling.
This mirrors how the browser actually builds the box, which makes rules
easier to scan — you read position, then shape, then skin, then content,
top to bottom.

The groups, in order:

1. **Positioning** — `position`, `top`/`right`/`bottom`/`left`, `z-index`
2. **Box model** — `display`, `flex-*`, `grid-*`, `align-*`, `justify-*`,
   `gap`, `width`/`height` (+ `min-`/`max-`), `margin-*`, `padding-*`
3. **Border** — `border*`, `border-radius`, `outline`
4. **Visual** — `background*`, `box-shadow`, `opacity`, `filter`
5. **Typography** — `font*`, `line-height`, `text-*`, `letter-spacing`,
   `color`
6. **Misc** — `cursor`, `pointer-events`, `transition`, `animation`

Example:
```scss
.hat {
  position: relative; // 1. positioning
  display: flex; // 2. box model
  flex-direction: column;
  align-items: center;
  width: 80%;
  height: calc(var(--size) * 0.3);
  padding-top: calc(var(--size) * 0.02);
  border-radius: 4px; // 3. border
  background: $santa-red; // 4. visual
  color: white; // 5. typography
  transition: transform 0.2s; // 6. misc
}
```

**This is enforced automatically, not just a style guide to remember.**
Stylelint (via the `stylelint-order` plugin) checks and can auto-fix the
order:
```
pnpm lint:fix
```
It also runs automatically on every commit through the pre-commit hook
(Husky + lint-staged), so files are re-ordered on save/commit without
needing to think about it while writing styles.
