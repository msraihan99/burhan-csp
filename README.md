# Burhan SK — Bank of Baroda CSP Website

A modern full-stack Customer Service Point (CSP) / Bank Mitra website built for **Burhan SK (Bank of Baroda CSP)** using:
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide Icons
- **Backend**: Spring Boot 3.3.5 (Java 17)
- **Database**: PostgreSQL 14+

---

## Features
- Professionally edited executive studio portrait of **Burhan SK** (watermark & outdoor background removed)
- Filterable **Bank of Baroda CSP Services** catalog (Accounts & KYC, Cash & AEPS, Insurance & Pension, Transfers & Bills) with required documents modal
- Interactive **FD, RD & Loan EMI Calculator**
- **Online Service Request / Visit Booking** saved directly in PostgreSQL with instant tracking code (`BOB-CSP-YYYY-XXXX`)
- **Live Request Tracking** stepper by reference code (masked phone number for privacy)
- **Protected Admin Console** for Burhan SK to view/filter requests, update statuses & remarks, and publish/delete live announcement notices
- **Live Notice Banner** synced from PostgreSQL

---

## 1. PostgreSQL Setup
Create the database once:
```sql
CREATE DATABASE burhan_bob_csp;
```
Tables and seed data (12 services, 3 notices, 2 demo requests) are automatically created by Spring Boot on first run. A reference script is also available at `database/schema.sql`.

---

## 2. Run Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```
API starts at `http://localhost:8080`.

Optional environment variables:
- `DB_URL` (default: `jdbc:postgresql://localhost:5432/burhan_bob_csp`)
- `DB_USERNAME` (default: `postgres`)
- `DB_PASSWORD` (default: `postgres`)
- `ADMIN_USERNAME` (default: `burhan`)
- `ADMIN_PASSWORD` (default: `bobcsp@2026`)

---

## 3. Run React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. Vite automatically proxies `/api/*` requests to `http://localhost:8080`.

---

## Default Admin Login
Click **Admin** in the top navigation bar:
- **Username**: `burhan`
- **Password**: `bobcsp@2026`

*(Change these via environment variables before deploying publicly.)*

---

## Quick Customization
- Update exact shop address / phone number inside `frontend/src/components/Footer.tsx`.
- Replace portrait anytime at `frontend/public/images/burhan-hero.jpg`.
