# Fitness App (Ajax PRO Style for Trainers)

## Architecture
- Backend: PocketBase (`backend/pocketbase.exe`) serving `frontend/` via `--publicDir=frontend`.
- Frontend: Responsive plain HTML/CSS/JS (mobile-first, adapts to landscape/desktop; future Capacitor wrapper for Android/iOS).
  - `frontend/shared/`: API connection (`window.location.origin`), responsive CSS, white-label trainer branding loader.
  - `frontend/trainer/`: Trainer app (manage clients, workouts, sets, invite collaborators).
  - `frontend/client/`: Client read-only watch mode styled with their trainer's logo and color.

## Multi-Tenant & Full Ajax-Style Permissions
- `users`: `role` (`trainer`/`client`), `owner` (client's primary trainer), `brand_name`, `brand_logo`, `brand_color`.
- `client_access`: `client`, `trainer`, `permission` (`viewer`/`editor`), `status` (`pending`/`accepted`), `invited_by`.
- `workouts`: `client`, `owner`, `title`, `notes`, `date`.
- `sets`: `workout` (cascade delete), `exercise`, `reps`, `weight`.