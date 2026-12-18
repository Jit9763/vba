# Census Training Portal - Master Plan

This document tracks the core rules and logic of the Census Training Portal to ensure consistency and prevent regressions.

## Core Rules

### 1. Login Defaults
- **Default ID**: The login page defaults to User ID `e001` to facilitate quick access to the "in-progress" training scenario.
- **Normalization**: User IDs are converted to lowercase during login to ensure consistent data retrieval.
- **User-Specific Storage**: All pending records and synced overwrites must be stored in `localStorage` using keys suffixed with the User ID (e.g., `census_pending_records_e001`).
- **Isolation**: User `e001` should not see data from user `e002`, and vice versa.

### 2. Dummy Training Data
- **User e001**: To simulate a progress state, user `e001` is pre-loaded with 15 "Synced" dummy records in the code.
- **User e002**: Starts with 0 records to simulate a fresh training session starting from Building/House `0001`.

### 3. Building Number (Q2) Logic
- **Pre-population**: If no records exist in `localStorage` for the current user, the dropdown must pre-populate buildings `0001` through `0037` (Scenario: Manual work already done).
- **Starting Number**: 
    - For `e001`: Starts after the 15 dummy records + 37 manual records.
    - For `e002`: Starts from `0001` (or `0038` if no records exist).
- **Repeat Logic**: Copies the building number from the most recent record.

### 4. Census House Number (Q3) Logic
- **Sequential Increment**: The "New" button increments the house number from the last record (Synced or Pending).
- **User e001 Starting Point**: Since 15 houses are synced, the next new house will be `0016`.
- **User e002 Starting Point**: Starts from `0001`.

### 3. Line Numbers
- **Start Value**: Sequential numbering now starts at `001` for a fresh start.
- **User e001 Starting Point**: Since 15 entries are already synced, `e001` will start from line `016`.
- **Auto-increment**: Increases by 1 for every new record submitted (Synced + Pending + 1).

### 4. UI/Aesthetics
- **Header**: Must display the current Census House Number in the status bar for all screens after Step 1.
- **Language**: Bilingual support (Hindi/English) with high-fidelity Hindi rendering.
- **Projector Optimization**: High contrast, large fonts, and premium buttons for classroom training.

## Development History & Constraints
- **Training Scenario**: The training assumes 37 houses/buildings have already been documented in the manual process, hence the pre-population starting at 0038.
- **Instruction Fidelity**: All Hindi labels and alerts must match the provided training screenshots exactly.


---

## Phase-2: Population Enumeration (PE) Module Updates (2027)
- **Theme & Entry:** Added Royal Navy Blue (`#355C9A`) PE Mobile App interface alongside legacy Phase-1 HLO pages (`index.html` switcher + `login.html` / drawer mode switch).
- **PE Registration & EB Location (`pe_login.html`, `pe_location.html`):** 5-step Registration/OTP/Password/4-digit PIN/Important Notice declaration (with live background color switcher) leading to `LOCATION PARTICULARS - EB(1/3)` with `REFRESH` SE-ID check & `AS PER AHL` counts.
- **PE Dashboard & Workflows (`pe_dashboard.html`, `pe_data.js`):**
  1. **Household Entry (`pe_household.html`):** AHL Head search, Building/CH/Line/HH creation (`NEW CH` starts `9001+`), Self-Enumeration (`P` + 11-digit SE ID), Institutional HH fields, Repeat Locality, Non-residential quick save.
  2. **Stage-1 Members (`pe_member_q1_6.html`):** Q.1–Q.6 (Name title validation, 32 official Relationship codes, DOB <-> Age 2027 sync, Marital Status, Age-at-Marriage guard).
  3. **Stage-2 Members (`pe_members_list.html`, `pe_member_q7_40.html`):** 9-screen wizard covering **Q.7–Q.40** with live Census validation skips (SC Religion rule, Disability max 3, `<7 yrs` Literacy skip, `<18 yrs` Voter ID/DL skip, Female Married Fertility Q.31–Q.33, Non-worker Q.23/24 skip, Economic Category Q.19–22 & Travel Q.25) plus complete Country/State/41 Rajasthan District/Mother Tongue code directories.
  4. **Summary, Signatures, Sync & Complete (`pe_household_summary.html`, `pe_update.html`, `pe_summary.html`, `pe_sync.html`, `pe_complete.html`):** Member-wise Q.1–Q.40 inspector, Respondent/Witness & Enumerator digital signature canvases, Pending Summary filter, 5-6 HH Sync discipline, and final EB Completion lock.
  5. **Special Field Rounds (`pe_houseless.html`, `pe_revisional.html`, `pe_supervisor.html`):** 28 Feb Houseless Enumeration, 1 Mar 00:00 hrs Revisional Round (Birth/Death/Visitor/New HH), and Supervisor 20% Random Sample Quality Verification & Approval.
