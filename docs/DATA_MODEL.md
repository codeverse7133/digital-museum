# Frontend demo data model

The mock dataset mirrors the SRS entity names and keeps relations normalized. IDs are deterministic UUID-shaped strings so routes, join records and future API fixtures remain stable.

```mermaid
erDiagram
  USERS ||--o{ MUSEUM_MEMBERSHIPS : joins
  MUSEUMS ||--o{ MUSEUM_MEMBERSHIPS : has
  MUSEUMS ||--o{ COLLECTIONS : owns
  MUSEUMS ||--o{ ARTIFACTS : owns
  COLLECTIONS ||--o{ COLLECTION_ARTIFACTS : includes
  ARTIFACTS ||--o{ COLLECTION_ARTIFACTS : belongs_to
  MUSEUMS ||--o{ EXHIBITIONS : owns
  EXHIBITIONS ||--o{ EXHIBITION_ARTIFACTS : presents
  ARTIFACTS ||--o{ EXHIBITION_ARTIFACTS : featured_in
  ARTIFACTS ||--o{ ARTIFACT_MEDIA : has
  MEDIA_ASSETS ||--o{ ARTIFACT_MEDIA : attached_as
  MUSEUMS ||--o{ VIRTUAL_TOURS : owns
  VIRTUAL_TOURS ||--o{ TOUR_SCENES : contains
  TOUR_SCENES ||--o{ TOUR_HOTSPOTS : contains
  ARTIFACTS ||--o{ CONTENT_SOURCES : cites
  ARTIFACTS ||--o{ NARRATIONS : narrated_by
  USERS ||--o{ FAVORITES : saves
  ARTIFACTS ||--o{ FAVORITES : saved_as
```

## Relationship tables represented in `lib/data.ts`

| SRS relation | Frontend mock table | Key fields |
|---|---|---|
| `museum_memberships` | `memberships` | `museumId`, `userId`, `role`, `status` |
| `collection_artifacts` | `collectionArtifacts` | `collectionId`, `artifactId`, `displayOrder` |
| `exhibition_artifacts` | `exhibitionArtifacts` | `exhibitionId`, `artifactId`, `displayOrder`, `sectionTitle`, `curatorNote` |
| `artifact_media` | `artifactMedia` | `artifactId`, `mediaAssetId`, `role`, `displayOrder`, `altText` |
| `favorites` | `favorites` | `userId`, `artifactId` |

The `tourScenes` and `tourHotspots` arrays model the one-to-many scene graph. A hotspot has a typed target: `targetSceneId`, `targetArtifactId`, or `infoText`, matching the SRS business rule.

## Data integrity rules to preserve in the API

1. Every museum-owned collection, artifact, exhibition and tour must reference an existing museum.
2. A collection-artifact or exhibition-artifact link must not cross museum boundaries.
3. Every tour scene must reference an existing tour; every hotspot must reference an existing scene.
4. `scene` hotspots require `targetSceneId`; `artifact` hotspots require `targetArtifactId`; `info` hotspots require `infoText`.
5. Narration belongs to an artifact or scene and must have transcript text even if audio generation is unavailable.
6. Public repositories must return only `published` records; draft/pending content belongs in the CMS/review workflow.
