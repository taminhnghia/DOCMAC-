# DOCMAC Design Digital Studio (DDS V1.0)

Official digital platform for **Công ty TNHH Thiết kế Độc Mác (DOCMAC Design)** — Ho Chi Minh City, Vietnam.

> **Rooted in Culture. Designed for Tomorrow.**  
> *Vietnamese Cultural Heritage × Wabi-Sabi Craft × Contemporary International Design*

## Architecture Overview
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, React Router, Lucide Icons, Vietnamese editorial font stack (`Noto Serif Display`, `Be Vietnam Pro`, `IBM Plex Mono`).
- **Backend Server (`server.ts`)**: Express + Vite middleware serving `/api/mac-assistant` (server-side Gemini `gemini-4-hydrogen` integration), `/api/health`, `/sitemap.xml`, and `/robots.txt`.
- **Database & Auth**: Firebase Firestore + Firebase Google Authentication with hardened Eight-Pillar `firestore.rules` (linted via `@firebase/eslint-plugin-security-rules`) and `firebase-blueprint.json`.

## Feature Status Report (Section 28 Compliance)

| Module | Status | Notes |
| :--- | :--- | :--- |
| Design System & Official Logo Preservation | **Implemented & Tested** | Uses original attached logo unmodified with Crimson `#A00000`, Carbon `#111111`, Warm Ivory `#F5F2EB`. |
| Bilingual System (VI / EN) | **Implemented & Tested** | Persistent language switcher synced across navigation, pages, and CMS copy. |
| Editorial Homepage & Cinematic Preloader | **Implemented & Tested** | Reduced-motion-safe aperture ring preloader, Hero, Manifesto, Selected Works, 7 Disciplines, Heritage Wing, 6-Step Process, Creative Tools, Journal, Crimson Contact Manifesto. |
| Portfolio & Case Studies | **Implemented & Tested** | Live search, discipline/style filter, Gallery + Index views, full Case Study template with lightbox. Sample imagery clearly marked for CMS replacement. |
| DOCMAC Art Library & Virtual Gallery | **Implemented & Tested** | Museum accession dossiers, heritage color palettes, 2D Curated & Immersive Walk exhibition modes. |
| Interactive Creative Tools | **Implemented & Tested** | Brand Discovery, 12-Style Finder, Firestore-backed Moodboard Builder with Print/PDF export, Packaging Lab, Multi-step Project Brief Builder. |
| Lead Generation & CRM Pipeline | **Implemented & Tested** | Public validated submission to Firestore `leads` collection; Admin-only pipeline management & CSV export. |
| Client Portal (RBAC & Master Gate) | **Implemented & Tested** | Google Auth sign-in, per-UID project isolation, milestone tracker, versioned feedback & approval workflow. |
| Admin CMS | **Implemented & Tested** | Live editing of Homepage slogans, Brand Crimson token, Feature Flags, Portfolio CRUD, Journal publishing, Client Portal assignments. |
| MÁC – AI Creative Concierge | **Implemented (Requires `GEMINI_API_KEY`)** | Server-side `/api/mac-assistant` grounded in studio facts & CMS snapshot. Gracefully reports if key is unconfigured. |
| 3D WebGL Exhibition Wing | **Planned (V2.0)** | Current V1.0 delivers fast 2D Curated + Immersive Walk exhibition with zero performance penalty. |
| Automated Email Notifications / n8n | **Planned (V2.0)** | Ready for webhook integration once SMTP/n8n secrets are configured. |

## Security & Rules Review
Firestore security rules enforce default-deny catch-all, verified-email checks for writes, strict PII isolation on `/leads`, `/users`, and `/newsletterSubscribers`, per-UID isolation on `/clientProjects` and `/moodboards`, and Master Gate parent verification on `/clientProjects/{id}/feedback`. Studio administrators should review `firestore.rules` before broad public launch.
