# TTS implementation and E2E verification

## TTS implementation in this revision

- Provider adapter: `GoogleCloudTtsProvider` calls the Google Cloud Text-to-Speech REST API and expects MP3 base64 output.
- Configuration: `TTS_PROVIDER`, `GOOGLE_CLOUD_TTS_API_KEY`, `GOOGLE_CLOUD_TTS_ENDPOINT`, `TTS_MAX_ATTEMPTS`, `TTS_REQUEST_TIMEOUT_MS`.
- Narration generation persists `queued` then `processing`, and finishes as `ready` or `failed`.
- Generated MP3 files are stored under `MEDIA_STORAGE_DIR/<museum-id>/` and represented by a `media_assets` row. The existing public media endpoint serves ready media only when the narration is publicly visible.
- Cache key includes transcript text, language, voice, speaking rate and provider. A ready narration with the same key in the same museum reuses its audio media.
- Public artifact narration listing now returns transcript rows even if audio is queued or failed; `audioMedia` is null until ready. This keeps text fallback available. Artifact detail also returns transcript-only narrations instead of hiding them.
- Retries are bounded to 1–5 attempts (default 3), with short exponential backoff.

## Audio guide lifecycle in the CMS

- `POST /museums/:museumId/narrations` stores a transcript without requiring an audio file, so an artifact can be documented before audio exists.
- `GET /museums/:museumId/narrations?artifactId=...` lists the narrations shown in the admin artifact modal.
- `PATCH /museums/:museumId/narrations/:id` updates title/transcript/language/voice. Changing the spoken content detaches the previous audio so a stale recording is never served.
- `DELETE /museums/:museumId/narrations/:id/audio` detaches audio while keeping the transcript; `DELETE /museums/:museumId/narrations/:id` removes the narration.
- `POST /museums/:museumId/narrations/:id/audio` attaches an uploaded MP3/WAV/OGG file; `POST .../generate-audio` queues TTS.
- When no audio media exists, the public artifact page offers browser SpeechSynthesis playback as a fallback, so the transcript can still be listened to without a configured TTS key.

No database migration is required: the existing schema already contains narration status, provider, voice, text hash, audio media and error fields. No API key is included in this repository. Without `GOOGLE_CLOUD_TTS_API_KEY`, the job ends as `failed` with `TTS_PROVIDER_NOT_CONFIGURED`, while transcript remains accessible.

## Configure and run

1. Copy `backend/.env.example` to `backend/.env` and set the existing database/JWT/media settings.
2. Set `TTS_PROVIDER=google-cloud` and provide `GOOGLE_CLOUD_TTS_API_KEY` from a Google Cloud project with Text-to-Speech API enabled and billing configured.
3. Run the existing TypeORM migration (do not enable `synchronize`): `npm run migration:run` from `backend`.
4. Start the API and create a narration using `POST /api/v1/museums/:museumId/narrations`.
5. Request audio using `POST /api/v1/museums/:museumId/narrations/:id/generate-audio` with the museum editor/admin cookie.
6. Poll the public artifact narration endpoint or the authenticated narration record flow until status is `ready` or `failed`. The transcript remains available in either case.

## Tests and limits

Unit tests cover provider credential absence and MP3 decoding. Existing tests cover workflow invariants and the HttpOnly cookie controller contract. This source package does not yet include a runnable full HTTP E2E harness for all business flows; the database-backed E2E suite still needs test database credentials, isolated test fixtures, and a browser/API test runner. Required E2E scenarios are listed in `PROJECT_AUDIT.md` and the SRS: auth + refresh rotation, artifact publish/public detail/search/favorites, museum A/B isolation, media validation, narration audio, collection/exhibition and tour/scene/hotspot lifecycle.

Do not treat a successful unit test as proof of cross-museum isolation. Run the full suite against a disposable PostgreSQL test database before deployment.
