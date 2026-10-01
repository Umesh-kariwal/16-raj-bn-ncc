-- =============================================================================
-- 16 RAJ BN NCC - SAFE MIGRATION & BOOTSTRAP SCRIPT (NEON POSTGRESQL)
-- =============================================================================

-- 1. Create Core Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Execute Base Schema DDL safely (IF NOT EXISTS pattern)
\i db/schema.sql

-- 3. Ensure Database Idempotency Indexes
CREATE INDEX IF NOT EXISTS idx_audit_logs_target ON audit_logs(target_entity, target_id);
CREATE INDEX IF NOT EXISTS idx_attendance_records_sync ON attendance_records(sync_status);

-- 4. Initial Unit Config Seeding (If table is empty)
INSERT INTO school_unit_config (id, unit_name, college_name, ano_name, motto, contact_email, contact_phone, address)
SELECT 
    '00000000-0000-0000-0000-000000000001',
    '16 Raj BN NCC',
    'Government Engineering College, Barmer [Configurable]',
    'Capt. Dr. Institutional ANO [Configurable]',
    'Unity and Discipline (एकता और अनुशासन)',
    'gecbarmer.ncc@gmail.com',
    '+91-2982-XXXXXX',
    'Barmer, Rajasthan, India'
WHERE NOT EXISTS (SELECT 1 FROM school_unit_config);

-- 5. Safe Academic Session Seeding (If table is empty)
INSERT INTO academic_sessions (id, year_label, is_active, start_date, end_date)
SELECT '00000000-0000-0000-0000-000000000002', '2026-27', true, '2026-07-01', '2027-06-30'
WHERE NOT EXISTS (SELECT 1 FROM academic_sessions WHERE year_label = '2026-27');
