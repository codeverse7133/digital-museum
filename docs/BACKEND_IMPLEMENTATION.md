# Backend implementation notes

## SRS decisions retained

- Shared PostgreSQL database/schema; each museum-owned content row carries `museum_id` or derives its owner through a parent.
- UUID primary keys and the SRS join tables are preserved.
- Content states use `draft`, `pending`, `published`, and `archived`.
- Public queries require both `museum.status = active` and content `status = published`.
- Media binaries are not stored in PostgreSQL; only storage metadata and keys are stored.
- Membership roles are `museum_admin`, `editor`, and `reviewer` with `active` status required for authorization.
- Artifact/collection and artifact/exhibition relationships are updated in database transactions.
- Same-museum link invariants are validated in services and database triggers.

## Implementation-specific additions

- `auth_sessions` stores hashes of refresh tokens for rotation/revocation.
- `users.platform_role` represents the Platform Admin actor described by the SRS.
- The join triggers verify same-museum ownership without adding a `museum_id` to the SRS join tables.
- Slug lookup endpoints are added to match the Next.js `[slug]` route convention.

## Not yet complete

Object storage signed URLs and completion verification, external TTS provider/worker, email verification/password reset/invitation delivery, full admin update/delete operations for every tour scene/hotspot, and async conversion of all existing frontend pages remain follow-up work. These are called out in `backend/README.md`; no placeholder reports a successful external upload or TTS generation.
