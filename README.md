# codebase-reading-tutor-sample

Minimal TS/React repository with a single feature chain used to verify codebase-reading trajectories.

## Request chain

`ProfileForm` (React) -> `updateProfile` (API client) -> `updateProfileHandler` (Express route) -> `updateProfileRecord` (service) -> `saveProfile` (persistence).

Entry point: `src/client/ProfileForm.tsx` submits to `PUT /api/profile`, mounted by `src/server/index.ts`.
