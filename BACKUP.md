# Backup / revert

Pre-change state (27 Dec 2026) is commit `aeb7460` on main, also preserved on branch `backup-pre-27dec2026`.

To revert portfolio to that state: reset main to `backup-pre-27dec2026` (or `aeb7460`) and push; Vercel redeploys automatically.

Rule: before any future portfolio change, create a dated backup branch from current main first.
