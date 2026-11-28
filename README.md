# Jackie 3.0

Phone-first training PWA. Initial development build; not yet validated on iPhone. No personal data or private credentials belong in this public repository.

## Local development

`npm install`, `npm test`, `npm run build`, `npm run dev`. Commit a generated lockfile before production deployment.

## Supabase

The initial schema is in supabase/schema/001_initial.sql and has been applied to the dedicated Jackie project. The frontend contains only the project's publishable key. Set up one owner user in Authentication > Users, disable public signups, disable anonymous sign-ins, and test sign-in and row isolation before using the app for real data. Email/password login is implemented; no signup UI.

## Scope

Initial A/B logger, editable loads and reps, expandable exercise cards, optional final RPE, warmup calculator, rest countdown, equipment/setup notes, prior workout notes, bodyweight and waist charts, estimated 1RM and local backup export. IndexedDB stores pending writes scoped by user. Cloud sync is an initial implementation: needs integration tests, concurrency protection and restore tests before production use. Existing prehab app remains separate. Programme editing, progression rules, multiweek blocks, rep records, recovery, Garmin, private resource storage, full prehab migration, reminders and reliable offline shell are outstanding.

## Deployment

GitHub Pages via Actions; select GitHub Actions as the Pages source in repository Settings > Pages. This is a public frontend; access to data is controlled by Supabase auth and RLS. Never publish service-role credentials, personal rehab files or exports.