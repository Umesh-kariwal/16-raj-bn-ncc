# 16 Raj BN NCC — Architecture & System Design Document (Phase 3 Backend Integrated)

## 1. System Architecture
The application targets a zero-cost infrastructure footprint built around Netlify Serverless Functions and Neon PostgreSQL Serverless DB.

```
+-----------------------------------------------------------------+
|               CLIENT LAYER (React 18 + Vite PWA)               |
| Fast Mobile Roll Call | QR Attendance | Genuine XLSX | CSS A4 Print |
+-----------------------------------------------------------------+
                                │
                       (HTTPS API Calls)
                                ▼
+-----------------------------------------------------------------+
|             NETLIFY SERVERLESS BACKEND FUNCTIONS                |
|  /.netlify/functions/auth-login   /.netlify/functions/classes     |
|  /.netlify/functions/attendance   /.netlify/functions/cadets     |
|  /.netlify/functions/qr-verify    /.netlify/functions/reports    |
+-----------------------------------------------------------------+
                                │
                 (Server-Side Connection Pool)
                                ▼
+-----------------------------------------------------------------+
|                   NEON POSTGRESQL DATABASE                      |
| PostgreSQL 15 Serverless Pool with Relational DDL & Audit Logs  |
+-----------------------------------------------------------------+
```

## 2. Server-Side Security Isolation
- **Environment Isolation**: `DATABASE_URL`, `JWT_SECRET`, `CLOUDINARY_API_SECRET` exist ONLY on Netlify Server Environment variables. They are NEVER imported into client Vite code or prefixed with `VITE_`.
- **JWT Authentication**: Password hashes are salted and verified with `bcryptjs`. Session tokens are signed using server-side `JWT_SECRET`.
- **Server Authorization (RBAC)**: Netlify serverless functions enforce minimum role permissions (`ADMIN`, `INSTRUCTOR`, `CADET`) on all mutation operations.
