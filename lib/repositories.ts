/** Read-only in-memory repositories. Swap these implementations for API calls later. */
import * as db from './data';
export const museumRepository = {
    list: () => db.museums.filter((x) => x.status === 'active'),
    findBySlug: db.getMuseum,
    collections: (museumId: string) => db.getCollectionsForMuseum(museumId),
    exhibitions: (museumId: string) => db.getExhibitionsForMuseum(museumId),
};
export const artifactRepository = {
    list: () => db.artifacts.filter((x) => x.status === 'published'),
    findBySlug: db.getArtifact,
    byCollection: (id: string) => db.getArtifactsForCollection(id),
    byExhibition: (id: string) => db.getArtifactsForExhibition(id),
    related: (artifactId: string) => {
        const a = db.artifacts.find((x) => x.id === artifactId);
        return db.artifacts.filter((x) => x.museumId === a?.museumId && x.id !== artifactId && x.status === 'published').slice(0, 3);
    },
};
export const collectionRepository = { list: () => db.collections.filter((x) => x.status === 'published'), findBySlug: db.getCollection };
export const exhibitionRepository = { list: () => db.exhibitions.filter((x) => x.status === 'published'), findBySlug: db.getExhibition };
export const tourRepository = {
    list: () => db.virtualTours.filter((x) => x.status === 'published'),
    findBySlug: (slug: string) => db.virtualTours.find((x) => x.slug === slug && x.status === 'published'),
    scenes: (tourId: string) => db.tourScenes.filter((x) => x.tourId === tourId).sort((a, b) => a.displayOrder - b.displayOrder),
    hotspots: (sceneId: string) => db.tourHotspots.filter((x) => x.sceneId === sceneId),
};
