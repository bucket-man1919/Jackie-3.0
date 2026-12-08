# Reliability review — Dev 0.22

## Design decisions
- Local IndexedDB transactions complete before reporting durable workout closure.
- Unacknowledged edits remain pending; a fresh local edit gets a revision identifier. Cloud writes use the last observed cloud timestamp as a conditional revision, not blind upserts. Missing or conflicting cloud records are not silently overwritten.
- One failing record does not prevent attempting the remaining queue. Errors and pending counts are reported.
- Periodic sync pushes queued changes. Cloud refresh is explicit (More > Data > Sync & refresh cloud records) and on online startup, rather than silently replacing an open editor.
- Backup export reads one local snapshot and includes pending count and sync issues. It remains an unencrypted private JSON file. Restore is insert-only; duplicate records are not overwritten. PDF attachments and device-only voice/appearance preferences are not included.
- No schema or RLS change. No test records deleted.

## Verification
Six new pure sync-policy tests and five existing backup tests passed in a JavaScript harness. Full CI build, actual IndexedDB transactions, network requests, offline authentication, iOS installation and Mac recovery require live testing.

## Launch acceptance
1. While online, confirm new release and sync. Download and privately retain an initial backup.
2. With the app already signed in and cached, switch to airplane mode (Wi-Fi off). Create an unmistakably named TEST quick workout, complete a set, wait for saved/queued status.
3. Close and reopen; verify original draft, load, reps and completion. Finish the test offline; reopen and confirm completed history.
4. Reconnect; wait until Synced. Open same account on Mac; sync & refresh if necessary. Verify matching record and no duplicate.
5. Export backup; preview the same file and verify existing records are skipped. A successful preview is not a full restore test. To test actual missing-record restore, use a separately prepared, unique, explicitly marked synthetic backup record; do not delete real data.
6. Resolve any sync attention before production training. Keep private backups periodically.

## Remaining limitations
One active editing device/browser tab per record is recommended. There is no automated field-level conflict merge or remote deletion propagation. Conflict resolution requires review of both versions and a retained backup. Older app versions can still use the old write path, so update both devices. Offline cold start depends on the cached app shell, retained browser storage and session validity. Browser storage can be evicted; local pending data is not a substitute for cloud sync and private backups. A full backup restore and concurrent-device end-to-end test have not been performed.

## v1.0.1 — session restoration
Explicitly enable the SDK's persisted-session and auto-refresh defaults. Retry recoverable startup auth failures instead of immediately presenting a login form; check again on foreground and reconnection. Request persistent browser storage when supported. Sign out with local scope only. No password storage, JWT lifetime change, auth bypass, or database change. Four pure auth-policy checks passed. Live iOS cold-start after more than one hour, network-loss recovery, and deployment remain to be tested. If a token is revoked or browser storage is removed, sign in again. Persistent browser storage is not guaranteed.

## v1.1 — nutrition and morning assessment
See [Nutrition and Recovery](NUTRITION_AND_RECOVERY.md) for schema, sync, optional-field and backup semantics plus verification. Additive database migration, existing history preserved. Deleted nutrition records remain tombstones. Sync/backup registries extended; complete-day nutrition averages explicitly exclude incomplete estimates. 25 relevant pure logic checks and rollback-only database tests passed. Full CI and real device acceptance remain separate. Update older clients before using nutrition data.

## v1.1.1 — weigh-in clarity
Actual latest weight is the headline on Today and Progress; smoothed trend is secondary. Raw history retains all stored entries, including earlier same-date duplicates. Daily trend takes the most recently updated reading per date deterministically. Local commit is awaited before reporting saved; duplicate taps locked and repeated identical latest date/value prevented on the same device. No schema migration or historical record removal. Four targeted logic checks passed; CI/device acceptance outstanding.
