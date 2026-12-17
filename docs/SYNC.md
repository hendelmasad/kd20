# `docs/` sync manifest

*What's in this folder, where its master lives in the MYD20v2 claude.ai Project, and when it was last synced here. See `README.md` for the policy (Project = source of truth; repo keeps handoffs + occasional dated snapshots).*

**Last sync: 2026-12-17.**

## Repo-native (authored for this repo — no Project master to drift from)

| File | What it is | Status |
|---|---|---|
| `KD20_DepthTraining_Mastery_Foundry_Handoff.md` | Handoff: the Depth Training / Mastery die-ladder job (→ v0.12.0). **Current job.** | Current |
| `KD20_Active_Feats_Foundry_Handoff.md` | Handoff: active feats (shipped v0.11.0). Historical. | Done |
| `KD20_Saves_Foundry_Handoff.md` | Handoff: saves migration (shipped v0.10.0). Historical. | Done |
| `KD20_Foundry_Build_Log.md` | Running record of what's actually in the `kd20` code. Reconciled to v0.11.0 shipped. | Current (2026-12-17) |

## Snapshots (point-in-time copies of Project docs — the Project is the master)

| File | Project path | Snapshot version | Snapped |
|---|---|---|---|
| `KD20_Feats_and_Gateways.md` | `claude/KD20_Feats_and_Gateways.md` | v0.50 | 2026-12-17 |
| `KD20_Design_TODO.md` | `KD20_Design_TODO.md` | v0.18 | 2026-12-17 |

## Canon NOT kept here (read in the Project)

These are the full canon docs. Per policy they are **not** snapshotted into the repo by default — read them in the MYD20v2 Project. Their current versions (as of this sync) for reference:

| Doc | Project path | Current version |
|---|---|---|
| Core Rules | `KD20_Rules.md` | v0.49 |
| Quick Reference | `KD20_Quick_Reference.md` | v0.49 |
| Feat Translation Guide | `KD20_Feat_Translation_Guide.md` | — |
| Capabilities (draft) | `KD20_Capabilities_DRAFT.md` | — |
| Threat Design System | `claude/KD20_Threat_Design_System.md` | — |

*(The old fantasy-only `KD20_Feats.md` is superseded by `KD20_Feats_and_Gateways.md` — the unified book contains the full fantasy content as Part I at v0.49, plus the Swords & Science layer as Part II.)*

## Removed from `docs/` on 2026-12-17

Stale copies were **deleted** from the folder (they were duplicates of Project canon; the git history retains them if ever needed). Removed:

- `KD20_Rules.md` (was v0.47 → current v0.49 in Project)
- `KD20_Quick_Reference.md` (was v0.46 → current v0.49 in Project)
- `KD20_Feats.md` (was v0.46 fantasy-only → replaced by `KD20_Feats_and_Gateways.md` v0.50)
- `KD20_Capabilities_DRAFT.md`, `KD20_Feat_Translation_Guide.md`, `KD20_Architecture_Hypothesis_StaticDefense.md`, `KD20_ClaudeCode_Prompt.md` (frozen 2026-12-09 snapshots)

For any of these, read the current version in the MYD20v2 Project. The repo no longer keeps full canon copies (see `README.md`).

## How this folder stays correct

- **Handoffs** are written here directly and quote the canon they need, so they don't go stale relative to the Project in a way that matters for the job.
- **Snapshots** are generated at implementation time by Claude working against the Project, and dated above. If a snapshot's date is old and the system has moved on, re-generate it rather than trusting it.
- The Project is always the master. This manifest just makes "is the repo copy current?" answerable at a glance.
