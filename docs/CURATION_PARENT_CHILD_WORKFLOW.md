# CMS Curation: parent-child workflow

## Data hierarchy

```text
Museum (museum scope from membership)
  └── VirtualTour (virtual_tours)
        └── TourScene (tour_scenes; tour_id FK)
              └── TourHotspot (tour_hotspots; scene_id FK)
```

The CMS must not ask editors to paste a Tour ID or Scene ID. It loads the current museum's tours, lets the editor select a parent tour, loads only that tour's scenes, and then creates a hotspot under the selected scene.

## Admin endpoints

- `GET /api/v1/museums/:museumId/manage/tours` — authorized museum members; returns this museum's tours with their scenes.
- `GET /api/v1/museums/:museumId/tours/:tourId/scenes` — authorized museum members; verifies the tour belongs to the requested museum.
- `POST /api/v1/museums/:museumId/tours` — create parent tour.
- `POST /api/v1/museums/:museumId/tours/:tourId/scenes` — create child scene.
- `POST /api/v1/museums/:museumId/tours/:tourId/scenes/:sceneId/hotspots` — create hotspot under child scene.
- `POST /api/v1/museums/:museumId/tours/:tourId/submit` — submit tour.
- `POST /api/v1/museums/:museumId/tours/:tourId/publish` — Museum Admin only.

## Start scene unique constraint fix

PostgreSQL migration `1700000000000-InitialSchema` creates the partial unique index `uq_tour_scenes_one_start` on `tour_scenes(tour_id)` where `is_start_scene=true`. The former service inserted a new start scene before clearing the old one, so the INSERT violated the index immediately.

`createScene` now:
1. Opens a QueryRunner transaction.
2. Locks the parent `virtual_tours` row (`FOR UPDATE`) to serialize start-scene changes for that tour.
3. Validates parent and media ownership.
4. Clears the existing start-scene flag before inserting the new scene when requested.
5. Inserts the new scene and commits. Any error rolls back, preserving the previous start scene.
6. Writes the audit event after commit.

No schema migration is needed; the existing unique index is retained.

## CMS behavior

- Select museum.
- Create a tour or select an existing tour from `virtual_tours`.
- Create scenes under the selected tour; display order is assigned as max + 1.
- The first scene becomes the start scene automatically. A later scene can replace it using the checkbox.
- Select a scene from the selected tour, then create artifact/scene/info hotspots. Artifact targets are restricted in the UI to published artifacts; backend still validates museum ownership.
- Submit and publish actions follow existing backend workflow and role checks.

## Known remaining gaps

Scene and hotspot update/delete endpoints are not implemented; the CMS intentionally does not show fake edit/delete controls. Panorama uploads must be real equirectangular source media with usage rights. E2E verification requires a running PostgreSQL test database and authenticated test memberships.
