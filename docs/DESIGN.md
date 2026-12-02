# Jackie design direction — Dev 0.21

## Reference

The approved first hybrid mock-up combines a warm cream/brown training-journal palette, dark circular rest dock and simplified equipment outline illustrations. This is a visual influence, not a literal screenshot to reproduce.

## System

- Cream: paper background #F6EFE3, cards #FAF4E9, recessed wells #F1E7D8, text #2C241E, cocoa controls #604832, group header #705743, rest dock #3D2D21.
- Graphite remains an alternative, using the same component hierarchy and restrained warm accents.
- Helvetica Neue / Helvetica / Arial; strong headings, tabular numeric data, small uppercase context labels.
- Use restrained utility icons. Omit decorative illustrations beside exercises.
- Show the essential logging inputs first; use progressive disclosure for configuration, calculations, notes and historical detail.
- Rest countdown is a high-contrast sticky dock with a ring proportional to remaining duration and explicit voice setting.
- Supersets are one group; both station weights/reps are simultaneously editable in the current round. Other rounds remain expandable.
- Prefer real measured session statistics over estimated durations or decorative placeholder metrics. Volume is completed weighted work (both dumbbells counted); excludes bodyweight and assistance.
- Use shared palette and spacing on Today, Train, Progress, Prehab and More. Never hide essential safety or sync status.

## Boundaries

This release changes presentation and local UI preferences, not database schemas or training prescriptions. Existing records and completion semantics are retained. Device rendering, audio and offline reliability require separate validation.

## Brand identity (Dev 0.20)
- Owl-and-barbell artwork extracted from the approved mock-up, with the background removed and tonal detail simplified for small-screen legibility. A nod to Leeds and strength training, not an official club or city crest.
- Center the Jackie 3.0 lockup in the main header; keep sync status and release number accessible.
- The sign-in screen uses a larger lockup; the PWA icon uses the same owl emblem.
- Exercise cards and superset rows contain text and logging controls, with no decorative movement illustrations.
- Keep the rest dock and paired-round logging intact; the selected navigation tab uses a cocoa pill.

## v1.1 — nutrition and recovery
Retain five tabs. Today gains a compact Food Journal card and renamed Morning Assessment; Progress opens weekly nutrition review. Shared theme tokens, Helvetica, rounded cards, subtle protein progress bar, 44px touch targets, selected muscle chips and sleep-quality buttons, labelled optional soreness slider. No score that implies readiness or compliance. Meal editor pre-fills favourite snapshot, saving never edits template unless explicitly managing favourites. Keep missing estimates and incomplete logging distinct. See [Nutrition and Recovery](NUTRITION_AND_RECOVERY.md).
