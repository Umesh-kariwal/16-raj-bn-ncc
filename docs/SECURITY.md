# 16 Raj BN NCC — Security & Role-Based Access Control (RBAC)

## 1. User Roles & Hierarchy
1. **PUBLIC**: Unauthenticated visitors. Read-only access to public pages, achievements, public gallery, and public announcements.
2. **CADET**: Enrolled NCC Cadets. Access to personal dashboard, personal attendance percentage, camp participation history, announcements.
3. **INSTRUCTOR / ANO**: Officers and Instructors. Permission to start class sessions, mark attendance, generate QR attendance sessions, create camps, publish announcements, view unit registers.
4. **ADMIN**: Unit System Administrators. Full permissions including cadet promotions, user account management, database backup/export, audit log viewing, unit settings configuration.

## 2. Attendance Audit Protocol
- Original attendance status is stored upon first submission.
- Any subsequent modifications by ANO/Admin require an explicit text justification/reason.
- Overwriting records directly without an audit entry is strictly prohibited by data layer validation.
- Audit history records timestamp, editor name, previous status, new status, and reason.

## 3. Environment & Secret Management
- Zero production secrets are stored in Git.
- Frontend exposes only public configuration (`VITE_CLOUDINARY_CLOUD_NAME`).
- Private API secrets (`CLOUDINARY_API_SECRET`, `NEON_DATABASE_URL`) are stored exclusively in Netlify production environment variables.
