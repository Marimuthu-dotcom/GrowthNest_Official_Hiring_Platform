# GrowthNest Careers — Official Hiring Portal (Phase 1)

A company-specific corporate hiring portal for **GrowthNest** built with React, Vite, Tailwind CSS, React Router, Axios, GSAP, Recharts, and Lucide icons, paired with a Flask + SQLAlchemy backend blueprint and MySQL Workbench schema scripts.

## Repository Structure

- `src/` — Live React frontend (runs directly at workspace root in this interactive preview)
- `Backend/` — Python Flask application factory, Blueprints, repositories, services, and 19 individual SQLAlchemy ORM models
- `Database/` — 20 MySQL Workbench SQL schema files, 5 seed scripts, reference queries, and execution guide

## Implemented in Phase 1

- Centralized brand configuration (`src/config/brandConfig.js`) and CSS theme tokens (`src/styles/theme.css`)
- Branded GSAP animated launch screen (once per session via `sessionStorage`, skip button, `prefers-reduced-motion` aware)
- Public pages: Landing (asymmetric Bento Grid), Explore Jobs (search, multi-filter, sort, expandable Quick View), Job Details (sticky summary), Culture, Hiring Process, About Us
- Auth UI previews: Login (with development-only demo role selector), Candidate Registration (password strength meter), OTP Verification, Forgot & Reset Password
- Candidate Portal: Dashboard, My Applications, Application Timeline, Single-Page Application Form (with local resume preview), Saved Jobs, Messages (local demo), Notifications, Interview Prep (static topics), My Profile
- HR Portal: Dashboard (Recharts trend chart), Job Management table + create/edit modal, Candidate Management (selection, bulk status preview, inspection modal), Interview Scheduling preview, Messages
- Admin Portal: Dashboard (Recharts department chart), HR Account Management, Branding & Pipeline Settings
- Development connectivity diagnostic route (`/dev/connectivity`)

## Deferred to Phase 2

Production authentication (JWT / Google OAuth / OTP delivery), real application submissions, AWS S3 presigned resume uploads, live HR–candidate messaging (Flask-SocketIO / Redis), email notifications, and AI interview features.
