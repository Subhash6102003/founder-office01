# Founder's Office Proof-of-Work Portfolio

> **Five shippable, interactive web applications built to prove 0-to-1 execution across every core Founder's Office pillar: Gathering People, Supply Ops, Growth Strategy, Outbound GTM, and Chief-of-Staff Systems.**

---

## Portfolio Progression (Basic → Flagship)

```text
Level 1 [LIVE]       01-community-engine      ──▶  Gathering People (₹0 CAC Cold-Start Engine)
Level 2 [LIVE]       02-supply-seeding        ──▶  Marketplace Supply Onboarding & Unit Economics
Level 3 [NEXT]       03-startup-gtm-audit     ──▶  Scroll-Driven Target Startup GTM Audit + Fix
Level 4 [PLANNED]    04-outbound-engine       ──▶  Automated B2B Outbound & Enrichment Pipeline
Level 5 [PLANNED]    05-founder-os            ──▶  Founder's Command Center (KPIs, Hiring, Memos)
```

---

## Project 01: GuildZero — Cold-Start Community & Event Engine

A unified 0-to-100 gathering engine combining **AI Builders Demo Night**, **Ops & Founders Roundtable**, and **D2C Growth Guild** into a single interactive telemetry & RSVP system.

### 1. Cold-Start Acquisition Funnel (ASCII Telemetry)

```text
Outreach Touches       ████████████████████████████████████████  640  (100.0%)
Page Visits            ██████████████████████████                412  ( 64.4%)
Applications           ███████████                               168  ( 40.8% of visits)
Curated & Approved     ████████                                  120  ( 71.4% of apps)
Checked-In (Projected) ███████                                   103  ( 85.8% show-up)
```

### 2. Channel Attribution Mix (`₹0 Paid CAC`)

```text
LinkedIn Founder DMs   [██████████████████████░░░░░░░░░░░░░░░░░░░░]  44%  (38% RSVP conv.)
X / Twitter Threads    [█████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░]  26%  (24% RSVP conv.)
Partner Communities    [█████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░]  18%  (41% RSVP conv.)
Member Referrals       [██████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░]  12%  (64% RSVP conv.)
```

### 3. System Architecture & Data Flow

```text
+-----------------------------------------------------------------------+
|                        GUILDZERO WEB CLIENT                           |
|  React 19 + Vite + Tailwind CSS + Recharts + Canvas Dot Shader        |
+-----------------------------------------------------------------------+
        |                        |                        |
        v                        v                        v
+---------------+      +-------------------+      +-------------------+
| Track Filter  |      | Cold-Start        |      | Live RSVP Modal   |
| & Hero CTA    |      | Capacity Sim      |      | + .ICS Generator  |
| (All/AI/Ops/  |      | (DMs, Reply Rate, |      | (Appends to       |
|  D2C Guild)   |      |  48h Protocol)    |      |  Roster Ledger)   |
+---------------+      +-------------------+      +-------------------+
        |                        |                        |
        +------------------------+------------------------+
                                 |
                                 v
              +------------------------------------+
              |  Interactive Telemetry Dashboard   |
              |  - Donut/Pie Attribution Chart     |
              |  - 10-Day Growth Area Graph        |
              |  - 5-Stage Funnel Bar Chart        |
              |  - Searchable Operator Ledger      |
              +------------------------------------+
```

### 4. Growth Flywheel (Mermaid Graph)

```mermaid
flowchart LR
    A["Personalized DMs & X Threads"] --> B["Track-Filtered Landing Page"]
    B --> C["Curated Roster & Seat Approval"]
    C --> D["48h Show-Up Protocol + .ICS Invite"]
    D --> E["High-Signal Room (86% Attendance)"]
    E -->|"64% Referral Conv."| A
```

### 5. Roadmap Dependency Graph

```mermaid
graph TD
    P1["01 · GuildZero Community Engine (Live)"] --> P2["02 · Supply Seeding & Unit Economics"]
    P2 --> P3["03 · Target Startup GTM Audit"]
    P3 --> P4["04 · Automated Outbound Engine (Workers + D1)"]
    P4 --> P5["05 · Founder's OS Command Center (Oracle VM + DB)"]
```

---

## Quick Start (`01-community-engine`)

```bash
cd 01-community-engine
npm install
npm run dev
```

### Production Build & Free Deployment (Cloudflare Pages)

```bash
cd 01-community-engine
npm run build
npx wrangler pages deploy dist --project-name guildzero-community-engine
```
