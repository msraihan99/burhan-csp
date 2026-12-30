# Project Context: Burhan SK — Bank of Baroda CSP Website

> **Last Updated**: 2026-12-29 16:13
> **Status**: Active (Full-Stack Build Verified)

---

## 1. Project Overview
- **Description**: Full-stack Customer Service Point (CSP) / Bank Mitra website for **Burhan SK (Bank of Baroda CSP)**. Allows local customers to browse authorized banking services, check required documents, calculate FD/RD/EMI estimates, submit online service requests & appointments, track request status by reference code, and view live branch notices. Includes a protected Admin Dashboard for Burhan SK to manage incoming requests and announcements.
- **Repository Root**: `E:\Raihan_Project\burhan-bob`
- **Key Stakeholders / Target Users**: Burhan SK (CSP Owner / Admin) and local Bank of Baroda banking customers.

## 2. Tech Stack & Environment
- **Core Languages & Runtimes**: Java 17 LTS (`17.0.20`), TypeScript / JavaScript (Node.js `v20.19.4`, npm `10.8.2`)
- **Frameworks & Libraries**:
  - Backend: Spring Boot `3.3.5` (Spring Web, Spring Data JPA, Jakarta Validation)
  - Frontend: React `18.3.1`, Vite `6.4.6`, Tailwind CSS `3.4.15`, Framer Motion `11.11.17`, Lucide React `0.460.0`
- **Database & Storage**: PostgreSQL 14 (`burhan_bob_csp` database)
- **Infrastructure & Tools**: Apache Maven `3.9.9`, Vite Dev Proxy (`/api` -> `http://localhost:8080`)

## 3. Architecture & Directory Structure
- **High-Level Architecture**: Decoupled client-server architecture (React SPA frontend + Spring Boot REST API backend + PostgreSQL relational database).
- **Directory Layout**:
  - `backend/`: Spring Boot Maven project (`com.burhan.bobcsp`) — 22 Java source files
    - `config/`: `CorsConfig`, `DataSeeder` (seeds 12 services, 3 notices, 2 demo requests)
    - `controller/`: `PublicController`, `AdminController`
    - `dto/`: Request/response DTOs including masked public tracking DTO
    - `entity/`: `BankingService`, `ServiceRequest`, `Notice`, `RequestStatus`
    - `exception/`: `GlobalExceptionHandler`, `ResourceNotFoundException`, `UnauthorizedException`
    - `repository/`: Spring Data JPA repositories
    - `service/`: `CspService`, `AdminAuthService`
    - `resources/application.properties`: PostgreSQL, CORS, and env-configurable admin settings
  - `frontend/`: React + TypeScript + Vite + Tailwind CSS application
    - `public/images/burhan-hero.jpg`: Edited executive studio portrait of Burhan SK (watermark & outdoor background removed)
    - `src/components/`: `Navbar`, `NoticeBanner`, `Hero`, `ServicesSection`, `AboutSection`, `CalculatorSection`, `BookingSection`, `TrackSection`, `AdminModal`, `Footer`
    - `src/lib/`: `api.ts`, `fallbackData.ts`
    - `src/types/index.ts`: Shared TypeScript interfaces
  - `database/schema.sql`: Reference PostgreSQL DDL script
  - `README.md`: Setup and launch guide

## 4. Setup, Build & Run Instructions
- **Prerequisites**: Java 17+, Maven 3.9+, Node.js 20+, PostgreSQL 14+
- **Database Setup**: Create database `burhan_bob_csp` in PostgreSQL (`CREATE DATABASE burhan_bob_csp;`).
- **Backend Run**: `cd backend && mvn spring-boot:run`
- **Frontend Run**: `cd frontend && npm install && npm run dev`
- **Environment Configuration**:
  - `DB_URL` (default `jdbc:postgresql://localhost:5432/burhan_bob_csp`)
  - `DB_USERNAME` (default `postgres`)
  - `DB_PASSWORD` (default `postgres`)
  - `ADMIN_USERNAME` (default `burhan`)
  - `ADMIN_PASSWORD` (default `bobcsp@2026`)
- **Build**:
  - Backend: `cd backend && mvn compile -DskipTests` (verified `BUILD SUCCESS`)
  - Frontend: `cd frontend && npm run build` (verified `tsc -b && vite build` success)

## 5. Current State & Roadmap
- **Implemented Features**: Full Spring Boot + PostgreSQL REST API, edited hero portrait, complete React UI (Hero, Notice Banner, Filterable Services + Document Modal, About Section, FD/RD/EMI Calculator, Online Booking Form with Reference Code Generation, Live Request Tracking Stepper, Protected Admin Console for Requests & Notices).
- **Work in Progress**: None — ready to run locally with PostgreSQL.
- **Known Issues & Technical Debt**: Default admin password and DB credentials should be overridden via environment variables before production deployment. Update shop address & phone number in `frontend/src/components/Footer.tsx`.

---

## 6. Date-Wise Change Log & Work History

### 2026-12-29 16:06 - Project Initialization & Portrait Editing
- **Author/Agent**: Agent
- **Summary**: Created project structure in `E:\Raihan_Project\burhan-bob`, verified Java 17 / Maven 3.9.9 / Node 20 / PostgreSQL 14, edited Burhan SK's uploaded photo into a clean executive banking studio portrait (`frontend/public/images/burhan-hero.jpg`), and initialized `PROJECT_CONTEXT.md`.
- **Files Affected**:
  - `PROJECT_CONTEXT.md`: Created standardized project context file
  - `frontend/public/images/burhan-hero.jpg`: Added professionally edited portrait of Burhan SK
- **Rationale & Decisions**: Selected React + TypeScript + Vite + Tailwind CSS over Angular for a faster, lighter public-facing CSP website with richer UI/motion polish, paired with Spring Boot 3.3.5 (Java 17) and PostgreSQL 14 as requested.
- **Current Verification**: Environment tool versions confirmed; portrait visually inspected.

### 2026-12-29 16:13 - Full-Stack Implementation & Build Verification
- **Author/Agent**: Agent
- **Summary**: Implemented complete Spring Boot 3.3.5 backend (22 Java source files, PostgreSQL JPA entities, repositories, public/admin REST controllers, token-based admin auth, idempotent `DataSeeder`, global exception handler) and React + TypeScript + Vite + Tailwind CSS frontend with full UI sections and Admin Console. Added `database/schema.sql` and `README.md`.
- **Files Affected**:
  - `backend/**`: Created Maven project and all 22 Java source files + `application.properties`
  - `frontend/**`: Created Vite/React/Tailwind app, components, typed API client, and fallback preview data
  - `database/schema.sql`: Added reference PostgreSQL schema DDL
  - `README.md`: Added setup and run instructions
- **Rationale & Decisions**: Used explicit Java code without Lombok for rock-solid Maven compilation, Vite dev proxy to eliminate CORS friction during local dev, and graceful fallback catalog data if the backend is offline during frontend preview.
- **Current Verification**: `mvn compile -DskipTests` passed (`BUILD SUCCESS`, 22 source files); `npm install` (0 vulnerabilities) and `npm run build` (`tsc -b && vite build`) passed cleanly (`dist/assets/index-DexFPbPN.js` 330.02 kB, gzip 101.77 kB).

### 2026-12-29 16:26 - Multi-Page Responsive Fintech UI Redesign
- **Author/Agent**: Agent
- **Summary**: Completely elevated the frontend into a rich, responsive 8-page Bank of Baroda CSP portal using `react-router-dom` with a dramatic dark-navy & Baroda-orange mesh hero, live scrolling marquee ticker, sticky mobile bottom navigation bar, and new interactive features.
- **Files Affected**:
  - `frontend/package.json`: Added `react-router-dom`
  - `frontend/tailwind.config.js` & `frontend/src/index.css`: Added mesh gradients, glassmorphism utilities, marquee & float animations, print styles, and mobile overflow guards
  - `frontend/src/lib/cspData.ts`: Added government schemes catalog, testimonials, FAQs, and branch details
  - `frontend/src/components/Layout.tsx`: Added live scrolling ticker, pill desktop navbar, mobile drawer, sticky mobile bottom app bar, rich footer, and floating calculator shortcut
  - `frontend/src/pages/HomePage.tsx`: Dark mesh hero with quick-action pills, floating cards, trust bar, featured services, 3-step journey, scheme cards, testimonials, FAQ accordion, and CTA banner
  - `frontend/src/pages/ServicesPage.tsx`: Live search, category filters, and interactive tap-to-tick document checklist modal
  - `frontend/src/pages/SchemesPage.tsx`: Dedicated govt. schemes hub with interactive age-based eligibility checker
  - `frontend/src/pages/CalculatorsPage.tsx`: Upgraded FD, RD, Loan EMI, and APY Pension planner with live SVG donut chart
  - `frontend/src/pages/AboutPage.tsx`: Full executive profile & CSP values page
  - `frontend/src/pages/TrackPage.tsx`: Dedicated live status tracker with demo quick-fill chips & printable receipt
  - `frontend/src/pages/ContactPage.tsx`: Split-layout booking page with WhatsApp/Call actions and URL pre-fill support
  - `frontend/src/pages/AdminPage.tsx`: Dedicated full-page operator dashboard for requests & notices
  - `frontend/src/App.tsx`: Wired `BrowserRouter` routes with automatic scroll-to-top
- **Rationale & Decisions**: User requested a much more attractive design, more pages & functionality, and full device responsiveness after previewing the initial single-page layout.
- **Current Verification**: Running `tsc -b && vite build` to confirm zero errors; live dev server auto-updates via Vite HMR at `http://127.0.0.1:5173/`.

### 2026-12-29 17:10 - GitHub Upload
- **Author/Agent**: Agent
- **Summary**: Added `.gitignore`, initialized Git repository on `main`, committed all 63 project files (`26c40ef`), and pushed to `https://github.com/msraihan99/burhan-csp`.
- **Files Affected**:
  - `.gitignore`: Added ignores for `node_modules/`, `dist/`, `target/`, `.env*`, IDE files, and logs
- **Current Verification**: `git push -u origin main` succeeded (`[new branch] main -> main`).

### 2026-12-30 11:57 - Added Backend Dockerfile for Free Hosting
- **Author/Agent**: Agent
- **Summary**: Added multi-stage `backend/Dockerfile` and `backend/.dockerignore` so the Spring Boot 3.3.5 (Java 17) backend can be deployed directly to Render's free Docker Web Service from GitHub.
- **Files Affected**:
  - `backend/Dockerfile`: Multi-stage Maven 3.9.9 + Eclipse Temurin 17 build and Alpine JRE runtime reading Render's `PORT` environment variable
  - `backend/.dockerignore`: Excludes `target/`, `.git/`, logs, and IDE folders from Docker build context
- **Current Verification**: Pushing directly to `origin/main` (`https://github.com/msraihan99/burhan-csp`).

### 2026-12-30 12:22 - Prepared Frontend for Vercel Deployment
- **Author/Agent**: Agent
- **Summary**: Added `frontend/vercel.json` SPA rewrite rule, `frontend/src/vite-env.d.ts` Vite client types, and updated `frontend/src/lib/api.ts` to read `VITE_API_BASE_URL` (falling back to `/api` for local dev proxy).
- **Files Affected**:
  - `frontend/vercel.json`: Rewrites all routes to `/index.html` so React Router deep links never 404 on refresh
  - `frontend/src/lib/api.ts`: Supports `VITE_API_BASE_URL` with trailing slash normalization
  - `frontend/src/vite-env.d.ts`: Enables TypeScript typing for `import.meta.env`
- **Current Verification**: `tsc -b && vite build` passed cleanly in 4.03s (`dist/assets/index-CwFu1KmD.js`, 124.27 kB gzip).
