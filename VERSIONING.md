# Versioning

This project follows [Semantic Versioning](https://semver.org/)
(`MAJOR.MINOR.PATCH`, e.g. `1.4.2`) and uses
[Changesets](https://github.com/changesets/changesets) to manage version
bumps and changelogs manually, instead of inferring them from commit
messages.

## Semantic Versioning rules

```
1  .  4  .  2
▲     ▲     ▲
major minor patch
```

| Type | Use it when... | Example |
|---|---|---|
| `patch` | You fixed something that was broken, without changing how anything is used. Nobody using the library needs to change their code. | Fixed `ExampleCard` hover animation timing |
| `minor` | You added something new without removing or changing anything that already existed. Purely additive. | Added a new component; added a new optional prop; added a new state to an existing component |
| `major` | You changed or removed something that already existed. Code using the library may break and need updating. | Renamed a prop (`status` → `state`); removed a component; changed a component's rendered output in a breaking way |

Bumping `minor` resets `patch` to 0 (`1.4.2` → `1.5.0`).
Bumping `major` resets both `minor` and `patch` to 0 (`1.4.2` → `2.0.0`).

**Quick test:** ask "would someone already using this library need to
change their code after upgrading?" — if yes, it's `major`; if they get a
new capability with zero changes needed, it's `minor`; if nothing changes
for them except a bug going away, it's `patch`.

### Special case: versions below 1.0.0

While the version is `0.x.x` (the current state of this project), SemVer
treats the API as unstable/in development — there's no "stability
contract" yet, so strictly any change could be considered breaking. In
practice, `minor`/`patch` are still used normally during this phase; the
project is promoted to `1.0.0` once the API feels stable enough to commit
to.

## How Changesets combines multiple changes

Between two publishes, several changes can accumulate (each one recorded
as its own file in `.changeset/`). When it's time to publish, Changesets
does **not** add up the changes — it takes the **highest** bump level
among all pending changesets and applies only that one.

Example:
```
changeset A: minor (new component)
changeset B: patch (bug fix)
```
Result: a single `minor` bump (`0.1.0` → `0.2.0`). The patch doesn't add
an extra bump on top — it just rides along inside the minor bump that was
already happening. If any pending changeset were `major`, that would win
over everything else instead.

## The Changesets workflow, step by step

**One-time setup** (already done in this repo):
```
pnpm add -D @changesets/cli
pnpm changeset init
```
This creates the `.changeset/` folder with its config file.

**1. After finishing a change**, before committing, run:
```
pnpm changeset
```
An interactive prompt asks:
- which package(s) changed (this repo only has one: `partelier`)
- whether it's a `major`, `minor`, or `patch` bump
- a plain-text summary of the change (this becomes the changelog entry)

This writes a small markdown file into `.changeset/`, e.g.
`.changeset/funny-lion-dance.md`:
```md
---
"partelier": minor
---

Add ExampleCard component with idle/hover/active states
```

**2. Commit that file together with the code change.** Repeat steps 1-2
for every change worth recording in the changelog. Multiple changeset
files can accumulate over time; nothing needs to be published yet.

**3. When ready to release** (e.g. merging `dev` into `main`), run:
```
pnpm changeset version
```
This reads every pending file in `.changeset/`, computes the final bump
(highest wins, see above), updates `version` in `package.json`, writes/
updates `CHANGELOG.md` using the summaries you wrote, and deletes the
consumed `.changeset/*.md` files.

**4. Publish:**
```
pnpm changeset publish
```
Runs `npm publish` for the new version (only if the version in
`package.json` is newer than what's already published).

## Typical timeline

```
day 1: add ExampleCard           -> pnpm changeset -> "minor: new component"
day 3: fix a bug in it           -> pnpm changeset -> "patch: fix animation"
day 5: merge dev -> main         -> pnpm changeset version
                                     (0.1.0 -> 0.2.0, highest bump wins)
                                     CHANGELOG.md updated with both summaries
                                  -> pnpm changeset publish
```

## Why this fits a lab-style repo

You don't have to decide the final version number while still coding —
you only record the weight of each change as it happens, and the final
sum is resolved automatically at release time. This matches working for a
while on `dev` before deciding a batch of changes is ready for `main`.
