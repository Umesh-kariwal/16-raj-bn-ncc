# 16 Raj BN NCC — Attendance Architecture & Export Guide

## 1. Class Session Structure
An NCC class is recorded as a structured session:
- **Session Header**: Date, Time, Year Level (1st/2nd/3rd Year), Training Type (Drill, Theory, Weapon Training, Map Reading, Field Craft, Firing, Physical), Topic, Instructor, Location, Duration.
- **Roll Call**: List of enrolled cadets for that year level marked as `PRESENT`, `ABSENT`, or `LEAVE`.

## 2. Offline Resilience
When network connection drops:
1. Marked attendance records are cached locally in IndexedDB / LocalStorage with state `PENDING`.
2. UI displays an amber badge: `OFFLINE MODE (3 Pending Sync)`.
3. As soon as connectivity is re-established, records attempt automatic sync to Neon backend.
4. Successful sync converts state to `SYNCED`. If sync fails, state changes to `FAILED` with retry option.

## 3. QR Code Self Attendance Workflow
1. Instructor clicks "Generate QR Code" during an active session.
2. System produces a dynamic session QR code with a 15-minute expiration timer.
3. Cadets scan QR code on their smartphone PWA.
4. System verifies token validity, cadet identity, and marks attendance for that specific class session.

## 4. Export Specifications
- **Genuine XLSX (.xlsx)**: Generates a binary spreadsheet with metadata headers, statistics summary, and full cadet attendance list.
- **CSS A4 Print Layout**: Dedicated print styling for official paper registers with repeating table headers, page breaks, and signature blocks.
- **PDF Export**: Formatted document containing battalion header, attendance summary, and cadet status table.
