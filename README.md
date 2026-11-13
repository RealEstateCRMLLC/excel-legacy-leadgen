# excel-legacy-leadgen — Excel Legacy Realty Lead Generation

Lead-generation strategy and blueprints for Excel Legacy Realty Group: the master plan, agent architecture, campaign playbooks, platform guides, content templates, and UI mockups for an omnipresent digital brand and an automated lead-generation engine targeting Southeast Michigan (Macomb, Oakland, St. Clair, Lapeer, and Wayne Counties, homes over $210K).

## Status

**Parked planning repo.** Version 1.7.0 per the latest commit (2026-09-04) — note `VERSION.md` and `CHANGELOG.md` still say 1.6.0. Last commit 2026-09-08 (gitignore cleanup). No activity since, including no update for the Nov 12 org transfer to RealEstateCRMLLC.

Be clear about what this repo is: **it is strategy documents and mockups, not a working lead-generation engine.** The plans, blueprints, and guides below are real and detailed, but there is no running application, no live campaigns, and no lead data in this repo.

## What's in here

| Directory | Contents |
|---|---|
| `agents/` | Agent architecture doc (`AGENT-ARCHITECTURE.md`) — the AI-agent design, not agent code |
| `campaigns/` | Campaign blueprints: Meta/Facebook-Instagram ads, Google Ads (Search + LSA), Zillow ROI strategy |
| `platforms/` | Platform guides (9 of a planned 14): Facebook, Instagram, Google Business, TikTok, X, LinkedIn, Pinterest, YouTube, Nextdoor |
| `content/` | Brand guide, seller email-drip sequences, landing-page plans, content templates, UI mockup notes |
| `config/` | Dialer config and local environment setup (docs) |
| `scripts/` | CRM integration guide, seller outreach scripts, video-automation blueprint (docs), plus a pre-commit hook and a repo-sync shell script |
| `video-engine/` | Bootstrapped Node environment only (`package.json`) — no video code |
| `ui-app/` | Next.js UI mockups (bootstrapped Sep 2026, Phase 3). The `ui-app/README.md` is still untouched create-next-app boilerplate. |

Top-level docs: `MASTER-PLAN.md` (the full plan), `VISION.md` (the goal: #1 real estate authority in Southeast Michigan), `ROADMAP.md` (Phase 1–2 marked complete, Phase 3 in progress as of mid-2026), `TODO.md`, `HANDOFF.md`, `MEMORY.md`, `IDEAS.md`, `CHANGELOG.md`, `DEPLOY.md`.

## What's working / what's not

- The strategy layer is thorough: the master plan, agent architecture, campaign blueprints, platform guides, and content templates are written and specific. Phases 1–2 (strategy + content foundation) are marked complete in the roadmap.
- There is no working software here beyond UI mockups. The `video-engine/` has no code, the `agents/` directory holds one architecture doc, and the `ui-app/` is a bootstrapped Next.js shell with boilerplate docs. Nothing in this repo generates, captures, or nurtures a lead.
- No production deployment is documented — `DEPLOY.md` exists, but there is no live URL or deployment evidence. This repo is not built by the main RealEstateCRM repo's CI.
- The live lead-generation work happens in the sibling repos ([leadG](https://github.com/RealEstateCRMLLC/leadG) for AI voice calling, [LegacyLeads](https://github.com/RealEstateCRMLLC/LegacyLeads) for prospecting/enrichment, [forclosureworkflow](https://github.com/RealEstateCRMLLC/forclosureworkflow) for foreclosure leads) — see those repos for working systems.

## Relationship to RealEstateCRM

This is a planning satellite of [RealEstateCRM](https://github.com/RealEstateCRMLLC/RealEstateCRM) — the strategy and blueprint layer for Excel Legacy Realty Group's lead generation. The working lead-gen systems live in the sibling repos above, not here.

## Running it

There is no application to run. To view the UI mockups:

```bash
cd ui-app
npm install
npm run dev
```

To read the plan, start with `MASTER-PLAN.md`, then `VISION.md` and `ROADMAP.md`.

## Links

- Main CRM: https://github.com/RealEstateCRMLLC/RealEstateCRM
- Org: https://github.com/RealEstateCRMLLC
