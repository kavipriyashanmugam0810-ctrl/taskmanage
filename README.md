# STAX — Staff Task Allocation & Execution System

**Organise Work. Track Progress. Deliver Results.**

STAX is a static departmental task-management application built with HTML5, CSS3 and vanilla JavaScript. It requires no login, backend, hosted database, build step or paid API.

## Run locally
1. Download and extract `STAX.zip`.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox or Safari).
3. Start by adding staff members in **Staff Directory**.
4. Create departmental assignments in **Task Management**.

All project files are intentionally located together at the ZIP root. No file moving or path editing is required.

## Publish using GitHub Pages
1. Download `STAX.zip` and extract it.
2. Open the extracted folder.
3. Select every file directly inside the folder.
4. Create a GitHub repository named `STAX`.
5. Upload all selected files directly into the repository root (not inside another folder).
6. Open the repository's **Settings**.
7. Select **Pages** from the sidebar.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select the `main` branch and the `/ (root)` folder.
10. Click **Save**.
11. Wait for GitHub Pages to finish deployment, then open the URL shown on the Pages settings screen.

No compilation or command-line setup is needed. The entry point is `index.html`.

## Modules
- Executive dashboard with live task, staff, priority and completion summaries.
- Staff directory with duplicate staff-ID prevention and safe task reassignment/removal on staff deletion.
- Department task management, multi-staff assignment and independent per-person assignment statuses.
- Staff workload overview.
- Personal reminders, kept separate from departmental reporting.
- Monthly calendar with task deadlines and reminder events.
- Combined search and task filters.
- Date-filtered reports, task CSV and staff workload CSV exports, and print layout.
- Task activity history.
- JSON backup, validated restore and clear-data controls.

## Task progress model
Each assigned staff member has an independent status: Pending, In Progress, Completed or On Hold. A task is considered **Completed** only when every current assignment is marked Completed. Otherwise its overall status is derived from assignment progress.

## Data storage and limitations
- STAX stores its data in the browser's `localStorage`.
- Data persists after refreshing the same browser profile on the same device.
- Data does **not** synchronise between devices, browsers or different browser profiles.
- Clearing browser site data, using private browsing, or changing devices may make locally stored records unavailable. Export JSON backups regularly.
- There is no login or access control. Anyone with access to the same browser profile can access the workspace.
- Personal reminders are not private or linked to a secure individual account; they share the same local workspace.
- This static version does not provide real-time multi-user collaboration.
- Do not store passwords, highly sensitive personal information or confidential credentials.

## Backup and restore
Use **Settings → Download JSON backup** to save all current staff, task, reminder and activity records. **Import JSON backup** validates the file and replaces the current workspace only after confirmation. Keep backup files in a safe location.

## Testing notes
A static source-level validation was run before packaging:
- Confirmed all referenced local CSS, JavaScript and favicon files exist.
- Confirmed required HTML view containers and module script references exist.
- Confirmed ZIP entries are all at the archive root (no nested directories).
- Confirmed the initial storage state is empty and dashboard values are derived from stored arrays.
- Confirmed the app contains no backend endpoint, authentication or external database dependency.

Interactive browser automation was not available in this build environment. Please complete a short acceptance check in your target browser: add staff, create a multi-assignee task, change each assignment status, refresh, export/import a backup, and verify the calendar and reports reflect those records.

## Browser compatibility
Use a current version of Chrome, Edge, Firefox or Safari with JavaScript and LocalStorage enabled. A browser configured to block LocalStorage may prevent persistence.
