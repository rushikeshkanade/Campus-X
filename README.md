# Campus X

**One App for Students & College** — A practical digital campus ecosystem uniting verified off-campus accommodation, daily messes, campus issue tracking, student exchange, official notices, placements, and senior–junior community in a single platform.

---

## Overview

Campus X replaces fragmented student WhatsApp groups, informal broker leads, and disconnected noticeboards with one organized, college-verified web application. This repository contains the Campus X startup website and an interactive student portal preview built with React, TypeScript, Vite, and Tailwind CSS.

### Seven Core Modules

1. **Stay & Food Finder** — Search and filter verified PGs, rooms, shared flats, and student messes by monthly rent, walking distance from campus, facilities, and availability, with direct owner contact.
2. **CollegePulse** — Submit categorized campus issues (Wi-Fi, Classroom, Lab, Cleanliness, Canteen, Library, Transport, Academic) with exact location details and track resolution stages from *Submitted* to *Resolved*.
3. **Student Exchange** — Peer-to-peer campus marketplace for approved study and hostel essentials (scientific calculators, drawing instruments, textbooks, lab coats) with condition grading and one-tap *Sold* status updates.
4. **College Hub** — Central official desk for verified circulars, examination timetables, academic calendars, and department/emergency contact directories.
5. **Placement Hub** — Verified campus placement drives and internships with live CGPA and branch eligibility matching, role/CTC details, prep focus topics, and deadline reminders.
6. **Student Community** — Structured space for senior–junior mentorship, club events, buildathons, and everyday peer help.
7. **Smart Notifications** — Targeted alerts tied to open CollegePulse tickets, placement drive deadlines, visit inquiries, and official notices.

---

## Interactive Demo Capabilities

The embedded **Interactive Campus X Student Portal** supports live client-side workflows persisted in browser `localStorage`:

- **Stay & Food**: Filter by property/mess type, search areas or facilities, adjust the max monthly rent slider, inspect full listing details, and send owner visit inquiries.
- **CollegePulse**: Filter tickets by status, upvote active campus issues, advance resolution stages, and submit new tickets via an inline validated form.
- **Student Exchange**: Filter by category or availability, publish new used items, request on-campus pickup, and toggle *Sold* / *Available* status.
- **Placement Hub**: Enter your CGPA and branch to dynamically evaluate drive eligibility and toggle applications with active reminders.
- **College Hub & Community**: Switch between official notices, copyable department/emergency contacts, and community discussion threads.
- **Notifications & Pilot Form**: Real-time unread notification counter updated by demo actions, plus a validated Campus Pilot request form for colleges and student councils.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Lucide React
- **Typography**: Bricolage Grotesque (display), Plus Jakarta Sans (body), JetBrains Mono (tabular data)

---

## Project Structure

```text
.
├── index.html                          # Entry HTML, meta tags, and Google Fonts
├── metadata.json                       # Application metadata
├── package.json                        # Dependencies and npm scripts
├── vite.config.ts                      # Vite + Tailwind v4 configuration
├── public/                             # Static public assets
└── src/
    ├── main.tsx                        # React root mount
    ├── index.css                       # Tailwind v4 imports, theme tokens, base styles
    ├── App.tsx                         # Top-level layout and persisted demo state
    ├── data/
    │   └── campusXData.ts              # Types and seed data for all 7 modules
    └── components/
        ├── Navbar.tsx                  # Sticky top navigation bar
        ├── Hero.tsx                    # Hero section and quick-launch module directory
        ├── WhyCampusX.tsx              # Problem vs. Campus X vision comparison
        ├── ModulesShowcase.tsx         # Asymmetric bento showcase of all 7 modules
        ├── LiveDemoWorkspace.tsx       # Interactive multi-tab Campus X portal preview
        ├── JourneySection.tsx          # 6-step user journey and concrete workflows
        ├── ArchitectureTrustSection.tsx # 3-layer architecture, trust, benefits & future scope
        └── RoadmapPilotSection.tsx     # 5-phase rollout roadmap, pilot form & footer
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (or Bun)
- npm

### Installation

```bash
npm install
```

### Run Development Server

Starts the Vite development server on port `3000`:

```bash
npm run dev
```

### Type Check & Lint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

To preview the production bundle locally:

```bash
npm run preview
```

---

## Phased Rollout Roadmap

- **Phase 1 — Core Foundation**: Verified login, unified home, PG/Room/Flat & Mess listings, search and filters.
- **Phase 2 — CollegePulse**: Campus issue reporting, category routing, live ticket status, and admin triage dashboard.
- **Phase 3 — Student Exchange**: Approved campus marketplace, condition tags, direct peer contact, and sold status toggles.
- **Phase 4 — College + Placement**: Official notices, department contact directory, verified placement drives, and eligibility matching.
- **Phase 5 — Scale & Intelligence**: Campus maps, student reviews, push notifications, digital student ID/QR services, and multi-college expansion.

---

## License

SPDX-License-Identifier: Apache-2.0
