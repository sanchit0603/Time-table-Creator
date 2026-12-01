# Project Tickets

## Open Tickets

### TKT-001: Project Setup & Local State Management (MVP)
- **Status:** Done
- **Description:** Set up the Next.js application architecture using local state (React Context/Zustand) for the MVP instead of Firebase. Define the core data models (Teachers, Classes, Subjects, TimeSlots, Schedule).
- **Approval Required:** Approved by CEO.

### TKT-002: Configuration Module
- **Status:** Done
- **Description:** Build the UI for administrators to define the number of periods, specific time slots, and manage records for teachers, classes, and subjects.
- **Approval Required:** Approved by CEO.

### TKT-003: Timetable Builder (Drag & Drop) & Conflict Detection
- **Status:** Done
- **Description:** Implement the drag-and-drop grid interface. Add algorithmic conflict detection to prevent teacher overlapping across simultaneous classes.
- **Approval Required:** Approved by CEO.

### TKT-004: Multi-device Sync & Real-time UI Updates
- **Status:** Postponed
- **Description:** Postponed for MVP. Will implement real-time listeners later.

### TKT-005: Notification System
- **Status:** Postponed
- **Description:** Postponed for MVP. Will implement in-app notification center later.

### TKT-006: Export Options (Excel)
- **Status:** Done
- **Description:** Add export functionality allowing users to download the finalized timetable as an Excel (.xlsx or .csv) file.
- **Approval Required:** Approved by CEO.

### TKT-007: Apply "High Density" Design Theme
- **Status:** Done
- **Description:** Implement the provided "High Density" HTML/CSS design theme (CampusSync Pro UI). This includes the layout structure, specific color palette, typography, and density metrics.
- **Approval Required:** Approved by CEO.

### TKT-008: Class-Level Room Association & Custom Timings
- **Status:** Done
- **Description:** Update data models to associate a specific Room directly with a Class instead of individual schedule entries. Add support for custom Time Slots at the Class level to accommodate varying schedules (e.g., Primary vs. Senior classes). Update the Settings Configuration UI so administrators can assign rooms to classes and edit class-specific timetables.
- **Approval Required:** Approved by CEO.

### TKT-009: Associate Colors with Teachers
- **Status:** Done
- **Description:** Move the color property from Subjects to Teachers. Update the UI to color-code timetable tiles and sidebar items based on the assigned teacher's color rather than the subject's color, reducing visual confusion. Update the Settings UI accordingly.
- **Approval Required:** Approved by CEO.

### TKT-010: More Colors, Detailed Conflicts, Active View Modes
- **Status:** Done
- **Description:** 
  1. Add all Tailwind colors for teachers.
  2. Detail global conflicts by mentioning double-booked classes.
  3. Implement 'Weekly (Class)', 'Teacher View', and 'Room View' grid modes.
- **Approval Required:** Approved by CEO.

### TKT-011: Room Double Booking Fix
- **Status:** Done
- **Description:** Investigated and resolved the issue where room double-bookings were not detected. Updated the conflict detection engine to correctly compare overlapping time slots and shared rooms across different classes.
- **Approval Required:** Approved by CEO.

### TKT-012: Hard Room Assignment and Global Conflicts Panel
- **Status:** Done
- **Description:** 
  1. Updated the conflict engine to detect global settings-level room conflicts if the same room is assigned to multiple classes, rather than relying solely on schedule overlap.
  2. Added a Global Conflicts panel at the top of the workspace to display all active conflicts clearly, making it easy to identify when a room is double-booked across classes.
- **Approval Required:** Approved by CEO.

### TKT-013: Shared Storage and Persistent Data (Testing)
- **Status:** Done
- **Description:** 
  1. Canceled Supabase database integration as per request.
  2. Implemented `localStorage` sync in the application state (`lib/store.tsx`).
  3. Fixed hydration mismatch errors by introducing a `mounted` state check.
  4. Ensured that data (classes, teachers, schedules) is persisted across browser reloads for testing purposes.
- **Approval Required:** Approved by CEO.

### TKT-014: Enhanced Excel Export (Class-wise Sheets with Teacher Lists)
- **Status:** Done
- **Description:** 
  1. Enhanced the Excel export functionality to generate a single `.xlsx` file containing multiple sheets.
  2. Created a separate sheet for each Class's timetable, containing the table structure with subjects, teachers, and rooms.
  3. Below the timetable on each sheet, added a secondary table listing all the teachers who teach subjects to that specific class.
- **Approval Required:** Approved by CEO.

### TKT-015: Resolve Build Errors & Netlify 404 Issue
- **Status:** Done
- **Description:** 
  1. Resolved Next.js compilation errors by cleaning the `.next` cache and rebuilding.
  2. Updated `next.config.ts` to use `output: 'export'` for full static site generation.
  3. Created `netlify.toml` configuration to specify `out` as the publish directory and resolve Netlify 404 deployment errors.
- **Approval Required:** Pending Approval.

### TKT-016: Blog System & Advanced SEO Architecture
- **Status:** Pending Approval
- **Description:** 
  1. Implement a complete Markdown-based blog system under `/blog` to document the app and target specific keywords.
  2. Build a high-performance landing page layout optimized for conversion.
  3. Apply top-tier technical SEO (dynamic meta tags, OpenGraph, JSON-LD schema markup, robots.txt, sitemap.xml) targeting keywords like "time table creator".
- **Approval Required:** Pending CEO Approval.

### TKT-017: Mobile Responsive Design & Mobile View
- **Status:** Pending Approval
- **Description:** 
  1. Refactor the core application interface (`TimetableWorkspace`, `Sidebar`, `RightPanel`, `SettingsModal`) to be fully responsive for mobile phones and tablets.
  2. Introduce mobile-friendly touch interactions and responsive navigation (e.g., hamburger menus or bottom sheets).
  3. Ensure the high-density design gracefully scales down to small screens without losing functionality.
- **Approval Required:** Pending CEO Approval.

## Closed Tickets
- **TKT-001:** Project Setup & Local State Management (MVP)
- **TKT-002:** Configuration Module
- **TKT-003:** Timetable Builder (Drag & Drop) & Conflict Detection
- **TKT-006:** Export Options (Excel)
- **TKT-007:** Apply "High Density" Design Theme
- **TKT-008:** Class-Level Room Association & Custom Timings
- **TKT-009:** Associate Colors with Teachers
