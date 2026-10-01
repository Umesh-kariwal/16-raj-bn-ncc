# NETLIFY DEPLOYMENT CHECKLIST & OPERATIONAL MANUAL

**System**: 16 Raj BN NCC — Official Digital Management System  
**Target Platform**: Netlify (Static Frontend + Serverless Functions)  
**Database Platform**: Neon Serverless PostgreSQL (`noisy-poetry-34120443`, branch: `production`)

---

## 1. Exact Netlify Build Settings

| Setting Key | Exact Production Value |
| :--- | :--- |
| **Build Command** | `npm run build` (`tsc && vite build`) |
| **Publish Directory** | `dist` |
| **Functions Directory** | `netlify/functions` |
| **Node.js Version** | `20.x` or higher |
| **SPA Routing Rule** | `/*` $\rightarrow$ `/index.html` (HTTP 200) |
| **API Rewrite Rule** | `/api/*` $\rightarrow$ `/.netlify/functions/:splat` (HTTP 200) |

---

## 2. Required Server Environment Variables

Configure these variable NAMES exclusively in the **Netlify Site Configuration** (`Site settings > Environment variables`). 
**SERVER-ONLY RULE**: These variables are accessed ONLY by Netlify Serverless Functions via `process.env`. They must **NEVER** be prefixed with `VITE_`, embedded in client code, or bundled into `dist/`.

| Variable Name | Server-Only? | Required | Description / Requirements |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | **Yes (Server Only)** | **Yes** | Pooled Neon PostgreSQL connection URI (`postgres://...`) |
| `DATABASE_URL_UNPOOLED` | **Yes (Server Only)** | **Yes** | Direct unpooled Neon PostgreSQL connection URI |
| `JWT_SECRET` | **Yes (Server Only)** | **Yes** | Strong secret key for signing institutional session JWT tokens |
| `CLOUDINARY_CLOUD_NAME` | **Yes (Server/API)** | **Yes** | Cloudinary account cloud name for media assets |
| `CLOUDINARY_API_KEY` | **Yes (Server/API)** | **Yes** | Public API Key for Cloudinary |
| `CLOUDINARY_API_SECRET` | **Yes (Server Only)** | **Yes** | Private API Secret for server-side SHA-1 signed uploads |

---

## 3. Cloudinary Configuration Requirements

1. **Signed Uploads Only**: Production upload flow requires server-side parameter signing via `POST /api/cloudinary-signature`.
2. **Secret Protection**: `CLOUDINARY_API_SECRET` remains strictly in Netlify server environment variables; browser never receives secret.
3. **Media Pipeline**: Photos pass through browser WebP compression (`compressImage`/`generateThumbnail`) before signed upload.
4. **Metadata Persistence**: Only Cloudinary `public_id`, `url`, `thumbnail_url`, `media_type`, and dimensions are persisted to Neon PostgreSQL.

---

## 4. Neon PostgreSQL Configuration Requirements

1. **Target Branch**: Linked directly to project `noisy-poetry-34120443`, branch `production`.
2. **Schema & Tables**: 20 public tables migrated (`school_unit_config`, `academic_sessions`, `roles`, `cadets`, `users`, `classes`, `attendance_records`, `attendance_audit_logs`, `camps`, `events`, `announcements`, `albums`, `media`, `alumni`, `achievements`, `documents`, `audit_logs`).
3. **Service Flags**:
   - **PostgreSQL**: `ENABLED`
   - **Object Storage (`uploads` bucket)**: `ENABLED` (Private Visibility)
   - **Neon Functions**: `DISABLED`
   - **Neon Auth**: `DISABLED`
   - **AI Gateway**: `DISABLED`

---

## 5. Deployment Steps

### Option A: Automatic Git Deployment (Recommended)
1. Push `main` branch to institutional GitHub repository:
   ```bash
   git push origin main
   ```
2. Connect repository to Netlify via Dashboard (`Import an existing project`).
3. Set Build Settings (`npm run build`, `dist`, `netlify/functions`).
4. Enter Environment Variables in Netlify Control Panel.
5. Trigger initial deployment.

### Option B: Netlify CLI Manual Deployment
1. Authenticate Netlify CLI:
   ```bash
   npx netlify-cli login
   ```
2. Link project to Netlify site:
   ```bash
   npx netlify-cli link
   ```
3. Deploy to Production:
   ```bash
   npx netlify-cli deploy --build --prod
   ```

---

## 6. Post-Deployment Verification & Smoke Tests

Perform the following read-only sanity checks on the live production domain (`https://<your-site>.netlify.app`):

1. **Static PWA Shell**: Access `GET /` $\rightarrow$ Confirm institutional header ("16 Raj BN NCC") & service worker `dist/sw.js`.
2. **Redacted Public Cadets Directory**: Access `GET /api/cadets?page=1&limit=5` $\rightarrow$ Confirm HTTP 200, pagination metadata, and redacted contact details.
3. **Class Sessions Header Listing**: Access `GET /api/classes?page=1&limit=5` $\rightarrow$ Confirm HTTP 200 and pagination metadata.
4. **Unauthorized Protection**: Access `GET /api/auth-me` without Authorization header $\rightarrow$ Confirm HTTP 401 Unauthorized.
5. **Institutional Authentication**: Submit valid credentials to `POST /api/auth-login` $\rightarrow$ Confirm JWT token returned.
6. **Cloudinary Upload Signature**: Invoke `POST /api/cloudinary-signature` with JWT $\rightarrow$ Verify signed payload parameters generated without secret exposure.

---

## 7. Emergency Rollback Procedure

If any issue occurs post-deployment:
1. Open **Netlify Control Panel** $\rightarrow$ **Deploys**.
2. Select the last confirmed stable deployment.
3. Click **Options** $\rightarrow$ **Publish deploy** to instantly restore the previous build artifact within seconds.
