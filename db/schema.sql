-- =============================================================================
-- 16 RAJ BN NCC - OFFICIAL DATABASE SCHEMA (NEON POSTGRESQL FREE TIER)
-- =============================================================================
-- Target Database: PostgreSQL 15+ (Neon Serverless PostgreSQL)
-- Description: Normalized relational schema for Cadet Management, Attendance,
--              Camps, Events, Media, Announcements, and Audit Security.
-- =============================================================================

-- Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------------------------------
-- 1. INSTITUTION & UNIT CONFIGURATION
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS school_unit_config (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    unit_name VARCHAR(100) NOT NULL DEFAULT '16 Raj BN NCC',
    college_name VARCHAR(255) NOT NULL DEFAULT 'Government Engineering College, Barmer [Configurable]',
    ano_name VARCHAR(150) DEFAULT 'Capt. Institutional ANO [Configurable]',
    logo_url TEXT,
    motto VARCHAR(150) DEFAULT 'Unity and Discipline (एकता और अनुशासन)',
    contact_email VARCHAR(150) DEFAULT 'gecbarmer.ncc@gmail.com',
    contact_phone VARCHAR(50) DEFAULT '+91-2982-XXXXXX',
    address TEXT DEFAULT 'Barmer, Rajasthan, India',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 2. ACADEMIC & NCC SESSIONS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS academic_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    year_label VARCHAR(20) NOT NULL UNIQUE, -- e.g., '2026-27'
    is_active BOOLEAN DEFAULT false,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 3. ROLES LOOKUP TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(30) NOT NULL UNIQUE, -- 'PUBLIC', 'CADET', 'INSTRUCTOR', 'ADMIN'
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 4. CADETS MASTER RECORD
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS cadets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(150) NOT NULL,
    regimental_no VARCHAR(50) NOT NULL UNIQUE, -- e.g., 'RJ/26/SD/A/100123'
    rank VARCHAR(50) NOT NULL DEFAULT 'Cadet', -- SUO, JUO, CQMS, Sgt, Cpl, L/Cpl, Cadet
    company VARCHAR(50) DEFAULT 'A Coy',
    blood_group VARCHAR(10) DEFAULT 'Unknown',
    joining_year INT NOT NULL,
    current_year_level VARCHAR(20) NOT NULL DEFAULT '1st Year', -- '1st Year', '2nd Year', '3rd Year', 'Alumni'
    status VARCHAR(20) NOT NULL DEFAULT 'Active', -- 'Active', 'Graduated', 'Discontinued'
    profile_photo_url TEXT,
    contact_no VARCHAR(20),
    email VARCHAR(150),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_cadets_year ON cadets(current_year_level);
CREATE INDEX IF NOT EXISTS idx_cadets_status ON cadets(status);

-- -----------------------------------------------------------------------------
-- 5. CADET HISTORICAL ENROLLMENTS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS cadet_enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cadet_id UUID NOT NULL REFERENCES cadets(id) ON DELETE CASCADE,
    academic_session_id UUID NOT NULL REFERENCES academic_sessions(id) ON DELETE CASCADE,
    year_level VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT idx_cadet_session_unique UNIQUE(cadet_id, academic_session_id)
);

-- -----------------------------------------------------------------------------
-- 6. USERS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'CADET', -- 'PUBLIC', 'CADET', 'INSTRUCTOR', 'ADMIN'
    cadet_id UUID REFERENCES cadets(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT true,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 7. CLASS SESSIONS (ATTENDANCE HEADERS)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS classes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    academic_session_id UUID REFERENCES academic_sessions(id),
    year_level VARCHAR(20) NOT NULL, -- '1st Year', '2nd Year', '3rd Year'
    training_type VARCHAR(50) NOT NULL, -- 'Drill', 'Theory', 'Weapon Training', 'Map Reading', 'Field Craft', 'Firing', 'Physical'
    topic VARCHAR(200) NOT NULL,
    instructor_name VARCHAR(150) NOT NULL,
    location VARCHAR(150) DEFAULT 'Parade Ground',
    class_date DATE NOT NULL,
    start_time TIME NOT NULL,
    duration_hours NUMERIC(3,1) DEFAULT 2.0,
    total_enrolled INT DEFAULT 0,
    present_count INT DEFAULT 0,
    absent_count INT DEFAULT 0,
    leave_count INT DEFAULT 0,
    qr_session_code VARCHAR(100) UNIQUE,
    qr_expires_at TIMESTAMPTZ,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_classes_date ON classes(class_date);

-- -----------------------------------------------------------------------------
-- 8. ATTENDANCE RECORDS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    cadet_id UUID NOT NULL REFERENCES cadets(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'ABSENT', -- 'PRESENT', 'ABSENT', 'LEAVE'
    marked_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    sync_status VARCHAR(20) DEFAULT 'SYNCED', -- 'SYNCED', 'PENDING', 'FAILED'
    remarks TEXT,
    CONSTRAINT idx_class_cadet_unique UNIQUE(class_id, cadet_id)
);

CREATE INDEX IF NOT EXISTS idx_attendance_class ON attendance_records(class_id);

-- -----------------------------------------------------------------------------
-- 9. ATTENDANCE AUDIT LOGS (IMMUTABLE EDIT HISTORY)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    attendance_record_id UUID NOT NULL REFERENCES attendance_records(id) ON DELETE CASCADE,
    class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    cadet_id UUID NOT NULL REFERENCES cadets(id) ON DELETE CASCADE,
    previous_status VARCHAR(20) NOT NULL,
    new_status VARCHAR(20) NOT NULL,
    edited_by_user_id UUID REFERENCES users(id),
    edited_by_name VARCHAR(150) NOT NULL,
    reason TEXT NOT NULL,
    timestamp TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 10. CAMPS & PARTICIPATION
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS camps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    camp_name VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'CATC', 'NIC', 'RDC', 'TSC', 'Army Attachment', 'Trekking', 'Shooting', 'Combined Annual Training', 'Other'
    location VARCHAR(200) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    description TEXT,
    ano_incharge VARCHAR(150),
    achievements TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS camp_participants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    camp_id UUID NOT NULL REFERENCES camps(id) ON DELETE CASCADE,
    cadet_id UUID NOT NULL REFERENCES cadets(id) ON DELETE CASCADE,
    role_or_achievement VARCHAR(150) DEFAULT 'Participant',
    certificate_url TEXT,
    remarks TEXT,
    CONSTRAINT idx_camp_cadet_unique UNIQUE(camp_id, cadet_id)
);

-- -----------------------------------------------------------------------------
-- 11. EVENTS & PARTICIPATION
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'NCC Day', 'Independence Day', 'Republic Day', 'Social Service', 'Tree Plantation', 'Blood Donation', 'Other'
    event_date DATE NOT NULL,
    location VARCHAR(200) NOT NULL,
    description TEXT,
    cover_image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_participants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    cadet_id UUID NOT NULL REFERENCES cadets(id) ON DELETE CASCADE,
    role VARCHAR(100) DEFAULT 'Participant',
    remarks TEXT,
    CONSTRAINT idx_event_cadet_unique UNIQUE(event_id, cadet_id)
);

-- -----------------------------------------------------------------------------
-- 12. ANNOUNCEMENTS & NOTICES
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    priority VARCHAR(20) DEFAULT 'NORMAL', -- 'HIGH', 'NORMAL', 'LOW'
    publish_date DATE NOT NULL DEFAULT CURRENT_DATE,
    expiry_date DATE,
    target_role VARCHAR(30) DEFAULT 'ALL', -- 'ALL', 'CADET', 'INSTRUCTOR'
    attachment_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_by VARCHAR(150) DEFAULT 'ANO Office',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 13. CLOUDINARY MEDIA & ALBUMS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS albums (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) DEFAULT 'General',
    description TEXT,
    cover_image_url TEXT,
    is_public BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS media (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    album_id UUID REFERENCES albums(id) ON DELETE SET NULL,
    title VARCHAR(150),
    media_type VARCHAR(20) DEFAULT 'IMAGE', -- 'IMAGE', 'VIDEO'
    url TEXT NOT NULL,
    cloudinary_public_id VARCHAR(255),
    thumbnail_url TEXT,
    caption TEXT,
    tags TEXT,
    is_public BOOLEAN DEFAULT true,
    photographer VARCHAR(150) DEFAULT 'NCC Media Team',
    uploaded_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 14. ALUMNI RECORDS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS alumni (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cadet_id UUID REFERENCES cadets(id) ON DELETE SET NULL,
    full_name VARCHAR(150) NOT NULL,
    batch_session VARCHAR(50) NOT NULL, -- e.g. '2023-26'
    rank VARCHAR(50) DEFAULT 'Cadet',
    major_achievements TEXT,
    current_profession VARCHAR(200),
    contact_opt_in BOOLEAN DEFAULT false,
    photograph_url TEXT,
    memories TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 15. INSTITUTIONAL ACHIEVEMENTS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'Cadet', 'Camp', 'Sports', 'Shooting', 'Institutional'
    achievement_date DATE NOT NULL,
    description TEXT,
    cadet_id UUID REFERENCES cadets(id) ON DELETE SET NULL,
    certificate_url TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 16. DIGITAL ARCHIVE & DOCUMENTS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'Circular', 'Notice', 'Form', 'Training Material', 'Attendance Register', 'Certificate'
    document_url TEXT NOT NULL,
    file_size VARCHAR(20),
    access_role VARCHAR(30) DEFAULT 'PUBLIC', -- 'PUBLIC', 'CADET', 'INSTRUCTOR', 'ADMIN'
    uploaded_by VARCHAR(150) DEFAULT 'ANO Office',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 17. SYSTEM AUDIT LOGS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    user_email VARCHAR(150),
    action VARCHAR(100) NOT NULL,
    target_entity VARCHAR(50) NOT NULL,
    target_id VARCHAR(100),
    timestamp TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    details_json JSONB
);

CREATE INDEX IF NOT EXISTS idx_audit_timestamp ON audit_logs(timestamp DESC);
