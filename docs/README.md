# `docs/` — what lives here, and what's authoritative

**The canonical KD20 design docs live in the MYD20v2 claude.ai Project, not in this repo.** That Project is the single source of truth for the rules, the feat library, the quick reference, and all design/lore material. When this folder and the Project disagree, **the Project wins** — this folder is a convenience, not the master copy.

## Why it's set up this way

The repo and the claude.ai Project are two separate stores with no automatic link. In the past, full copies of the rules/feats were kept here and quietly went stale (they froze on one date while the Project kept moving), so an implementer could end up reading out-of-date canon. To stop that:

- **This repo keeps the *implementer handoffs* only** — the per-job specs written *for* Foundry work. Each handoff **quotes the exact canon rules it implements** in its "canon rules this implements" section, so you can build the job from the handoff alone without needing a full rules copy on disk.
- **The full canon docs are NOT kept here** as if they were authoritative. If you need the complete rules or feat library, read them in the MYD20v2 Project.
- When a job genuinely needs a full doc on disk, a **current snapshot is generated at implementation time** (by Claude working against the Project) and dropped in alongside the handoff, dated, so there's no guessing whether it's current. Treat any such snapshot as a point-in-time copy — check `SYNC.md` for its date.

## What you'll find here

- **Handoff docs** (`*_Foundry_Handoff.md`) — repo-native. These are the specs for implementing a piece of the system in the `kd20` Foundry build. Current and past jobs.
- **`SYNC.md`** — a dated manifest: which docs were snapshotted into this folder, their version, and when. Check it to see if a snapshot is stale.
- **Occasional dated snapshots** of a canon doc, when a specific job needed one. Not kept current between jobs — the Project is.

## If you're an implementer (human or AI) working in this repo

1. Read the relevant **handoff** — it's self-contained and quotes the canon it needs.
2. If you need more rules context than the handoff quotes, ask for the current text from the MYD20v2 Project rather than trusting an old snapshot here.
3. Never treat a file in this folder as the latest canon without checking `SYNC.md` for its date (and, for anything important, confirming against the Project).
