# 16 Raj BN NCC — Database Schema & Data Modeling

## 1. Overview
The database uses a normalized PostgreSQL relational design compatible with Neon PostgreSQL Free Tier.

## 2. Entity Relationship Summary

- `school_unit_config`: Institution settings, logo, contact info, ANO details.
- `academic_sessions`: Academic years (`2026-27`, `2027-28`, etc.) with active status flags.
- `cadets`: Core cadet master table with regimental number, rank, blood group, current year level, status.
- `cadet_enrollments`: Historical session enrollments ensuring historical attendance isn't overwritten on promotion.
- `users`: Authentication accounts mapped to roles (`PUBLIC`, `CADET`, `INSTRUCTOR`, `ADMIN`).
- `classes`: Attendance sessions specifying training type, date, time, topic, instructor, QR session code.
- `attendance_records`: Individual cadet attendance per class session (`PRESENT`, `ABSENT`, `LEAVE`) with sync status (`SYNCED`, `PENDING`, `FAILED`).
- `attendance_audit_logs`: Immutable edit history storing `previous_status`, `new_status`, `edited_by_name`, `reason`, and timestamp.
- `camps` & `camp_participants`: Tracking CATC, RDC, NIC, Army Attachment, Trekking, Firing camps and certificates.
- `events` & `event_participants`: Tracking institutional events like NCC Day, Independence Day, Republic Day, Blood Donation.
- `announcements`: Institutional notices with target roles, priority, and expiration dates.
- `albums` & `media`: Media metadata with Cloudinary public IDs and CDN URLs.
- `alumni`: Graduated cadet archive.
- `achievements`: Cadet and institutional awards.
- `documents`: Controlled file archive for circulars and forms.
- `audit_logs`: Global administrative audit trail.

## 3. SQL DDL Location
The authoritative DDL script is located at [`db/schema.sql`](file:///c:/Users/UMESH/Desktop/NCC/db/schema.sql).
