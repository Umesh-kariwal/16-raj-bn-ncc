# 16 Raj BN NCC — Architecture & System Design Document

## 1. Overview
The **16 Raj BN NCC Digital Management System** is designed to provide a highly reliable, zero-cost, installable institutional management application and website.

## 2. Target Technical Stack (₹0/Month Infrastructure)
- **Frontend Framework**: React 18 with TypeScript 5 & Vite 6
- **Styling**: Tailwind CSS (Restrained military-inspired color scheme: Deep Navy `#0f172a`, Crimson Red `#991b1b`, Sky Blue `#0284c7`, Gold `#d97706`)
- **PWA System**: Service Worker with Network-First/Cache-First strategy + Web App Manifest
- **Data Persistence**:
  - Local Adapter: IndexedDB & LocalStorage for offline capability and fallback
  - Remote DB: Neon Serverless PostgreSQL (Free Tier 0.5GiB storage)
- **Media Delivery**: Cloudinary Free Tier (25GB Bandwidth, 25K Transformations)
- **Deployment**: Netlify Free Tier (100GB Bandwidth, Serverless Functions)

## 3. Data Flow Architecture

```
[ Cadet / Instructor Smartphone ]
              │
              ├──(PWA Offline Cache)───> [ IndexedDB Local Store ]
              │                                      │ (Sync when online)
              └──(API Request)─────────> [ Netlify Serverless Functions ]
                                                     │
                                       ┌─────────────┴─────────────┐
                                       ▼                           ▼
                           [ Neon PostgreSQL DB ]       [ Cloudinary Media CDN ]
```

## 4. Key Architectural Subsystems
1. **Public Presentation Engine**: Renders institutional history, college NCC unit info, camp achievements, announcements, and official song player.
2. **Attendance Subsystem**: Fast mobile UI, temporary QR session generation, offline local queue, immutable edit audit log, and multi-format exports (A4 CSS Print, genuine `.xlsx`).
3. **Promotion Engine**: Promotes cadets across academic sessions (1st -> 2nd -> 3rd Year) while maintaining historical enrollment records intact.
4. **Media Engine**: Serves transformed thumbnails and responsive photos via Cloudinary without exposing API secrets to public clients.
5. **Security & Audit Subsystem**: Client & server-side RBAC token verification, mandatory justification logging for attendance edits.
