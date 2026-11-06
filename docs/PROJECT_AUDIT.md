# Digital Museum – Technical Audit and MVP Readiness

Audit basis: current source tree in this delivery and `Digital_Museum_SRS_MVP.md`. This is a code-level review, not a claim of production certification.

## Current feature assessment

| Area | Assessment | Evidence / remaining work |
|---|---|---|
| Cookie auth | Implemented with security follow-ups | Access and rotating refresh tokens are issued as HttpOnly cookies; login/refresh JSON returns user only. Logout is public so an expired access cookie does not prevent refresh-session revocation and cookie clearing. Origin validation rejects cross-origin unsafe methods. Still validate reverse-proxy HTTPS, cookie domain/site policy, CSRF behavior in deployed topology, and refresh race/reuse handling. |
| Museum membership scope | Partially implemented | Guard checks active membership and role. Add cross-museum E2E tests for every admin route; platform-role claims can remain stale until access token expiry. |
| Artifact CRUD | Implemented at API/admin page level | CRUD persists via NestJS/TypeORM; delete archives. Create currently publishes immediately and bypasses SRS draft/review workflow by product choice. Add media/source editing UI and audit before/after coverage. |
| Public artifact detail | Connected to backend | Detail page reads published API record, renders metadata, sources, image gallery, transcript/audio when media is ready, and GLB model when linked. Listing/search/museum/collection/exhibition pages still need a complete migration away from mock repositories. |
| Media upload | Local-development implementation added | Multipart upload stores validated media under local `MEDIA_STORAGE_DIR`, checks MIME and basic file signatures, and serves only when linked to published content. This is not a production object-storage/CDN solution; use S3-compatible storage and malware scanning before production. |
| Audio guide | Partially implemented | Transcript creation exists; audio file can be uploaded and attached to a narration, then public artifact/tour page renders native audio controls. Automated TTS generation is explicitly not implemented; endpoint returns 501 instead of falsely queuing a job. Add provider adapter/worker, retry, idempotency, and audio waveform/duration metadata. |
| Virtual tour | Partially implemented | Published tour detail loads scenes, panorama media and hotspots. Three.js equirectangular sphere viewer supports drag/zoom, projected hotspots, scene switching, artifact links, and fallback. Tour authoring UI, scene/hotspot edit/delete, map/minimap, and real panorama content still need work. |
| GLB/glTF viewer | Implemented viewer, integration depends on media | Three.js GLTFLoader loads linked model media and supports orbit/zoom. Needs real licensed model assets and large-file optimization/DRACO/KTX2 support for production. |
| Collections/exhibitions | Backend partial, public pages still mock | API and relation endpoints exist, but full frontend CRUD and end-to-end publication are not yet complete. |
| Favorites/search | API exists, UX incomplete | Add public search/listing integration, pagination/filter UI, and favorites controls tied to cookie auth. |
| TTS/object storage production | Not complete | Provider credentials, job queue/worker, S3-compatible signed upload, CDN, and operational monitoring remain unimplemented. |

## Security and correctness checks added in this revision

- Login and refresh responses are contract-tested to ensure tokens are absent from JSON bodies.
- Access and refresh cookies have distinct API/auth paths and HttpOnly attributes.
- Logout can revoke the refresh session and clear cookies even after access expiry.
- Unsafe requests with a browser `Origin` outside `CORS_ORIGIN` are rejected.
- Upload validates media type, maximum size, basic file signature, generated storage key, and media publication linkage before public serving.
- TTS generation no longer returns a fake `queued` result when no provider exists.
- TypeORM CLI DataSource has a single named export.

## Verification status

Verification performed in this environment: TypeScript `transpileModule` syntax pass for 57 TS/TSX files (0 syntax diagnostics), package JSON parse pass, and 5 direct workflow smoke assertions passed. `node scripts/validate-data.mjs` ran and reported its documented data-integrity note. The execution environment did not complete `npm install` before timeout and the archive has no installed dependencies. Therefore Jest, Nest build/typecheck, Next build, migration execution, PostgreSQL integration, browser tests, cookie HTTP round-trip, and real audio/3D asset tests are **not verified** in this audit. Syntax transpilation is not equivalent to a successful build.

## Local acceptance sequence

1. Install frontend and backend dependencies.
2. Start PostgreSQL and apply migrations.
3. Seed local-only demo users/data.
4. Run backend typecheck, unit tests and build.
5. Run frontend build.
6. Verify login, cookies, refresh after access expiry, logout after access expiry, and CSRF origin rejection.
7. Create a real artifact; upload/link image and GLB; verify public artifact page.
8. Create narration transcript; upload an audio file; attach it; verify playback and transcript.
9. Create a tour with at least two 2:1 panorama scenes; add scene/artifact/info hotspots; submit and publish; verify 360 navigation and fallback.
10. Attempt cross-museum CRUD and draft access with visitor/editor/reviewer/admin roles; expect 403/404 as appropriate.
11. Test mobile, keyboard accessibility, media failures, and throttled network.

## Local media API

`POST /api/v1/museums/:museumId/media/upload` multipart fields:
- `file`: binary file
- `mediaType`: `image | video | audio | panorama | model3d | document`

Attach image/model to artifact with `POST /api/v1/museums/:museumId/artifacts/:artifactId/media` and `{ "mediaAssetId": "...", "role": "cover|gallery|model3d" }`.

Attach audio to an existing narration with `POST /api/v1/museums/:museumId/narrations/:narrationId/audio` and `{ "audioMediaId": "..." }`.

Local storage is intentionally for development. Production must use private object storage, signed uploads, CDN delivery, malware scanning, backups and lifecycle policy.
