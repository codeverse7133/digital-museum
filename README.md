# Digital Museum — Frontend MVP

A new Next.js App Router frontend based on the uploaded `Digital_Museum_SRS_MVP.md` and `style.md`.

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS 3 + custom CSS design tokens
- Lucide React icons
- In-memory relational mock dataset and repository layer

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

Build check:

```bash
pnpm build
```

## Main routes

- `/` — public homepage
- `/museums` and `/museums/[slug]` — museum directory and detail
- `/collections` and `/collections/[slug]` — collection directory and detail
- `/artifacts/[slug]` — artifact record, metadata, provenance, source list and narration transcript
- `/exhibitions` and `/exhibitions/[slug]` — exhibitions and linked artifacts
- `/search` — client-side search and filters
- `/tours` and `/tours/[slug]` — tour viewer prototype with scenes and hotspots
- `/admin` — content-management interface foundation
- `/admin/review` — review queue prototype

## Data model and relationships

`lib/data.ts` contains stable UUID-shaped IDs and normalized records corresponding to the SRS entities:

- `users`, `museums`, `memberships`
- `collections`, `artifacts`, `collectionArtifacts` (many-to-many join)
- `exhibitions`, `exhibitionArtifacts` (many-to-many join with display order, section title and curator note)
- `mediaAssets`, `artifactMedia` (many-to-many join)
- `virtualTours`, `tourScenes`, `tourHotspots`
- `narrations`, `contentSources`, `favorites`

`lib/repositories.ts` exposes read-oriented repository methods. Replace these methods with API calls when the NestJS backend is introduced; page components should continue to consume repository methods rather than importing raw arrays wherever possible.

## Important demo-data notice

All artifact records, accession numbers, dates, descriptions, images, provenance statements and source entries are fictional demonstration data. They are not authentic collection records, historical sources, archival evidence or legal evidence. In particular, the map-like record and maritime content must not be represented as evidence concerning sovereignty or maritime boundaries. Replace them only with records whose provenance, rights and references have been verified by the responsible museum/editorial team.

The remote image URLs are illustrative Unsplash images. Confirm licensing and replace them with museum-authorized assets before production.

## Current frontend limitations

- Public pages still read from the in-memory relational demo repositories. `lib/backend-api.ts` provides the API adapter, but the page components have not yet been migrated to asynchronous API loading.
- Admin actions remain UI prototypes and are not yet wired to the backend CRUD/workflow endpoints.
- The tour viewer demonstrates scene navigation and hotspots over static illustrative images; it is not a true 360° panorama renderer yet.
- Narration transcripts can be created without audio; audio is uploaded and attached manually or generated through the configured Google Cloud TTS provider. When no audio is available the public page can read the transcript with the browser SpeechSynthesis API.
- The backend reserves media metadata and storage keys, but a signed S3-compatible upload and completion-verification adapter is still required.
- Favorite and share controls are not yet connected to authenticated API calls.

The NestJS backend and PostgreSQL/TypeORM migration are included under `backend/`. See its README for implemented endpoints and the exact remaining integration boundaries. Do not use TypeORM `synchronize: true` in production.

## Windows PowerShell

```powershell
npm install
npm run dev
```

If PowerShell blocks `npm.ps1`, run the command from Git Bash, or use `npm.cmd install` and `npm.cmd run dev` from PowerShell.

## Backend (NestJS + PostgreSQL + TypeORM)

The backend has been added under `backend/` as a modular NestJS application. It uses the SRS relational entities, explicit migrations, museum membership roles, JWT authentication, workflow endpoints, public visibility filters and audit logging.

Start PostgreSQL and the API:

```bash
docker compose up -d postgres
cp backend/.env.example backend/.env
cd backend
npm install
npm run migration:run
npm run seed:demo
npm run start:dev
```

API base URL: `http://localhost:4000/api/v1`. See [backend/README.md](./backend/README.md) for the endpoint list, seeded demo accounts, integration details and limitations.

The optional Next.js API adapter is `lib/backend-api.ts`; set `NEXT_PUBLIC_API_BASE_URL` using `.env.local.example`. Existing pages continue to use the stable relational mock data until their repository calls are migrated to asynchronous API calls.


## Admin artifact CRUD (direct publish)

The `/admin` page is connected to the NestJS API. Sign in with a user that has an active `editor` or `museum_admin` membership, choose one of the museums returned by `GET /api/v1/users/me/museums`, and manage artifact metadata directly in PostgreSQL.

- Create: `POST /museums/:museumId/artifacts`; new artifacts are immediately `published` and receive `publishedAt`.
- Read: `GET /museums/:museumId/manage/artifacts`; authenticated and museum-scoped, includes archived records.
- Update: `PATCH /museums/:museumId/artifacts/:id`; changes are saved directly and do not automatically move published records to `pending`.
- Delete: `DELETE /museums/:museumId/artifacts/:id`; soft-deletes by setting `archived`, preserving relations and audit history.

The admin form includes accession number, title, slug, summary, full description, historical period, display date, material, dimensions, origin/location, provenance and category. This MVP does not yet implement real media upload from the form; image/media management remains a separate backend feature. The user explicitly requested direct artifact CRUD without a draft-creation step, so this differs from the broader draft/review workflow described in the initial SRS.

The museum directory includes a small set of Vietnamese institutions with links to their official websites. The directory copy and museum descriptions should be rechecked by the site owner before production. The current sample artifact records remain clearly labeled as fictional/demo content and are seeded as archived so they are not exposed through the public API.


## Latest technical review

See [`docs/PROJECT_AUDIT.md`](docs/PROJECT_AUDIT.md) for the implementation assessment, test evidence, known limitations, and local acceptance checklist. The current revision includes cookie-auth hardening, backend-backed public artifact/tour detail pages, Three.js panorama and GLB viewers, local development media upload, narration transcript/audio management, optional Google Cloud TTS generation and a browser speech fallback. Production object storage remains an integration task.

## Thử nghiệm hồ sơ trống đồng Đông Sơn

1. Chạy backend migrations và `npm run seed:demo` trong thư mục `backend`.
2. Chạy `npm run seed:dong-son` trong `backend` để import hồ sơ thật dựa trên nguồn Bảo tàng Lịch sử Quốc gia.
3. Mở `/artifacts/trong-dong-dong-son`, `/collections/trong-dong-va-van-hoa-dong-son`, `/exhibitions/trong-dong-dong-son-van-minh-thoi-dung-nuoc` và tìm `trống đồng` tại `/search`.
4. Đăng nhập CMS tại `/admin`; mở `/admin/curation` để tạo collection, exhibition, tour, scene và hotspot trong phạm vi museum membership.
5. Transcript có thể đọc ngay; TTS chưa được cấu hình. Panorama/GLB chỉ hiển thị khi tải lên asset thật có quyền sử dụng.
