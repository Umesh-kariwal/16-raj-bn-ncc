# 16 Raj BN NCC — Official NCC Digital Management System & Website

> **Institutional Digital Platform for 16 Rajasthan Battalion NCC Unit**
> College: Government Engineering College, Barmer (Configurable)
> Motto: Unity and Discipline (*एकता और अनुशासन*)

---

## 🎖️ Executive Summary

This repository contains the production-grade, ₹0/month cost web application and Progressive Web App (PWA) built specifically for **16 Raj BN NCC**. Designed with official institutional rigor, discipline, and security, this system bridges public institutional presentation with internal cadet administration, offline-capable digital attendance, camp tracking, media management, document archives, and verifiable audit logging.

---

## 🏛️ System Architecture Overview

```
+-----------------------------------------------------------------+
|                   CLIENT LAYER (PWA Enabled)                    |
| React 18 + Vite 6 + TypeScript 5 + Tailwind CSS + Lucide Icons  |
+-----------------------------------------------------------------+
                                |
             +------------------+------------------+
             |                                     |
+--------------------------+             +--------------------------+
|  DATABASE (₹0/mo Target) |             |  MEDIA STORAGE (Cloudinary)|
|  Neon Serverless PG      |             |  Photos, Camp Videos,    |
|  (Normalized PostgreSQL) |             |  Transformed CDN Delivery|
+--------------------------+             +--------------------------+
             |                                     |
+-----------------------------------------------------------------+
|               HOSTING & SERVERLESS EXECUTION (Netlify)           |
| Netlify Edge / Functions API endpoints with Auth & Audit Guards |
+-----------------------------------------------------------------+
```

---

## 🚀 Key System Features

1. **PWA Mobile First Application**: Installable on Android/iOS smartphones, offline-ready shell, instant home screen launch.
2. **Attendance Management (Core Feature)**:
   - Superfast instructor attendance workflow (Drill, Theory, Weapon Training, Map Reading, Firing).
   - Time-limited QR-based cadet self-check-in workflow.
   - Offline-tolerant local marking with `SYNCED`, `PENDING`, `FAILED` sync indicators.
   - Immutable audit logging for post-submission edits with required justifications.
   - Institutional A4 Attendance Register generation.
   - Multi-format exports: **Genuine XLSX** (`.xlsx`), Print-optimized CSS, PDF, and HTML registers.
   - Analytics: Attendance %, Year-wise, Class-wise, Low-attendance threshold alerts.
3. **Cadet Lifecycle & Promotion**:
   - 1st Year → 2nd Year → 3rd Year promotion engine without destroying historical attendance.
   - Dedicated Alumni archive for graduated batches.
4. **Camps & Events Module**:
   - CATC, NIC, RDC, TSC, Army Attachment, Trekking, Firing, and Social Service tracking.
   - Cadet participant roll call and certificate archival.
5. **Media & Document Archival**:
   - Cloudinary integration for optimized CDN photo and video delivery.
   - Controlled document archive for circulars, notices, and training materials.
6. **Role-Based Access Control (RBAC)**:
   - `PUBLIC`, `CADET`, `INSTRUCTOR/ANO`, `ADMIN`.

---

## 📁 Repository Structure

```
NCC/
├── db/
│   └── schema.sql              # Normalized PostgreSQL Schema DDL
├── docs/
│   ├── ARCHITECTURE.md         # System Architecture & Component Design
│   ├── ATTENDANCE.md           # Deep Dive into Attendance Workflows & Exports
│   ├── DATABASE.md             # Schema Dictionary, Relationships & Indexes
│   ├── DEPLOYMENT.md           # Netlify & Neon Deployment Step-by-Step
│   ├── HANDOVER.md             # Institutional Account Handover & Zero-Cost Guide
│   └── SECURITY.md             # Security Posture, RBAC & Audit Trail Specifications
├── public/
│   ├── icons/                  # PWA Manifest & App Icons
│   └── manifest.json           # Web App Manifest
├── src/
│   ├── components/             # Reusable Institutional UI Components
│   ├── context/                # Auth & App State Providers
│   ├── data/                   # Institutional Demo & Seed Data
│   ├── pages/                  # Public & Admin Module Pages
│   ├── services/               # Storage, Database & Cloudinary Adapters
│   ├── types/                  # TypeScript Interfaces & Schemas
│   └── utils/                  # Export, XLSX, Print & QR Utilities
├── .env.example                # Zero-Cost Environment Variable Template
├── package.json
└── vite.config.ts
```

---

## 🛠️ Quick Start (Local Development)

```bash
# 1. Clone repository
git clone https://github.com/gecbarmer-ncc/16-raj-bn-ncc.git
cd 16-raj-bn-ncc

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env

# 4. Start local development server
npm run dev
```

Visit `http://localhost:5173` to experience the website and management app.

---

## 📄 Documentation Sitemap

- [ARCHITECTURE.md](file:///c:/Users/UMESH/Desktop/NCC/docs/ARCHITECTURE.md)
- [ATTENDANCE.md](file:///c:/Users/UMESH/Desktop/NCC/docs/ATTENDANCE.md)
- [DATABASE.md](file:///c:/Users/UMESH/Desktop/NCC/docs/DATABASE.md)
- [DEPLOYMENT.md](file:///c:/Users/UMESH/Desktop/NCC/docs/DEPLOYMENT.md)
- [HANDOVER.md](file:///c:/Users/UMESH/Desktop/NCC/docs/HANDOVER.md)
- [SECURITY.md](file:///c:/Users/UMESH/Desktop/NCC/docs/SECURITY.md)

---

## ⚖️ License & Institutional Ownership

Developed for **16 Raj BN NCC Unit**. Dedicated project email: `gecbarmer.ncc@gmail.com`.
