/** NestJS API client. Authentication is handled exclusively by HttpOnly cookies. */
const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1').replace(/\/$/, '');

export class ApiError extends Error {
    constructor(
        message: string,
        public readonly status: number,
        public readonly payload?: unknown
    ) {
        super(message);
        this.name = 'ApiError';
    }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
    const url = `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;
    const request = () => {
        const headers = new Headers(init.headers);
        if (init.body && !(typeof FormData !== 'undefined' && init.body instanceof FormData) && !headers.has('Content-Type'))
            headers.set('Content-Type', 'application/json');
        headers.delete('Authorization');
        return fetch(url, { ...init, credentials: 'include', headers, cache: init.cache ?? 'no-store' });
    };
    let response = await request();
    // Transparently rotate the HttpOnly session once when the short-lived access cookie expires.
    if (response.status === 401 && !['/auth/login', '/auth/refresh', '/auth/logout'].includes(path)) {
        const refreshed = await fetch(`${API_BASE}/auth/refresh`, { method: 'POST', credentials: 'include', cache: 'no-store' });
        if (refreshed.ok) response = await request();
    }
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
        const message = Array.isArray(payload?.message) ? payload.message.join(', ') : payload?.message || `API request failed (${response.status})`;
        throw new ApiError(message, response.status, payload);
    }
    return payload as T;
}

export const backendApi = {
    auth: {
        login: (email: string, password: string) =>
            apiRequest<{ user: { id: string; email: string; displayName: string } }>('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            }),
        me: () => apiRequest<{ data: { id: string; email: string; displayName: string; platformRole?: string | null } }>('/auth/me'),
        museums: () =>
            apiRequest<{ data: Array<{ id: string; name: string; slug: string; address?: string | null; role: string }> }>('/users/me/museums'),
        logout: () => apiRequest('/auth/logout', { method: 'POST' }),
    },
    museums: {
        manage: () =>
            apiRequest<{
                data: Array<{ id: string; name: string; slug: string; description?: string | null; address?: string | null; status: string }>;
            }>('/admin/museums'),
        create: (body: Record<string, unknown>) => apiRequest('/admin/museums', { method: 'POST', body: JSON.stringify(body) }),
        update: (id: string, body: Record<string, unknown>) => apiRequest(`/admin/museums/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
        activate: (id: string) => apiRequest(`/admin/museums/${id}/activate`, { method: 'POST' }),
        suspend: (id: string) => apiRequest(`/admin/museums/${id}/suspend`, { method: 'POST' }),
        list: (page = 1, limit = 100) =>
            apiRequest<{ data: Array<{ id: string; name: string; slug: string; address?: string | null }>; meta?: unknown }>(
                `/museums?page=${page}&limit=${limit}`
            ),
    },
    public: {
        artifacts: (page = 1, limit = 20) => apiRequest<{ data: PublicArtifactRecord[] }>(`/artifacts?page=${page}&limit=${limit}`),
        artifact: (slug: string) => apiRequest<{ data: PublicArtifactRecord }>(`/artifacts/slug/${encodeURIComponent(slug)}`),
        artifactById: (id: string) => apiRequest<{ data: PublicArtifactRecord }>(`/artifacts/${encodeURIComponent(id)}`),
        tours: (page = 1, limit = 50) => apiRequest<{ data: PublicTourRecord[] }>(`/tours?page=${page}&limit=${limit}`),
        tour: (slug: string) => apiRequest<{ data: PublicTourRecord }>(`/tours/slug/${encodeURIComponent(slug)}`),
        collections: (page = 1, limit = 50) => apiRequest<{ data: PublicCollectionRecord[] }>(`/collections?page=${page}&limit=${limit}`),
        collection: (slug: string) => apiRequest<{ data: PublicCollectionRecord }>(`/collections/slug/${encodeURIComponent(slug)}`),
        exhibitions: (page = 1, limit = 50) => apiRequest<{ data: PublicExhibitionRecord[] }>(`/exhibitions?page=${page}&limit=${limit}`),
        exhibition: (slug: string) => apiRequest<{ data: PublicExhibitionRecord }>(`/exhibitions/slug/${encodeURIComponent(slug)}`),
        search: (q: string, page = 1, limit = 30) =>
            apiRequest<{
                data: Array<{
                    id: string;
                    type: 'artifact' | 'collection' | 'exhibition';
                    title: string;
                    summary?: string | null;
                    slug: string;
                    museumId: string;
                }>;
                meta: { total: number; page: number; limit: number; totalPages: number };
            }>(`/search?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`),
    },
    media: {
        upload: (museumId: string, file: File, mediaType: string) => {
            const body = new FormData();
            body.append('file', file);
            body.append('mediaType', mediaType);
            return apiRequest<{ data: { id: string; publicUrl: string; mediaType: string } }>(`/museums/${museumId}/media/upload`, {
                method: 'POST',
                body,
            });
        },
    },
    favorites: {
        list: () => apiRequest<{ data: Array<{ artifactId: string; artifact?: PublicArtifactRecord }> }>('/users/me/favorites'),
        add: (artifactId: string) => apiRequest(`/users/me/favorites/${encodeURIComponent(artifactId)}`, { method: 'POST' }),
        remove: (artifactId: string) => apiRequest(`/users/me/favorites/${encodeURIComponent(artifactId)}`, { method: 'DELETE' }),
    },
    collections: {
        manage: (museumId: string) =>
            apiRequest<{ data: Array<{ id: string; title: string; slug: string; description?: string | null; status: string }> }>(
                `/museums/${museumId}/manage/collections`
            ),
        remove: (museumId: string, id: string) => apiRequest(`/museums/${museumId}/collections/${id}`, { method: 'DELETE' }),
        create: (museumId: string, body: { title: string; slug: string; description?: string | null }) =>
            apiRequest(`/museums/${museumId}/collections`, { method: 'POST', body: JSON.stringify(body) }),
        update: (museumId: string, id: string, body: Record<string, unknown>) =>
            apiRequest(`/museums/${museumId}/collections/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
        linkArtifacts: (museumId: string, id: string, artifacts: Array<{ artifactId: string; displayOrder: number }>) =>
            apiRequest(`/museums/${museumId}/collections/${id}/artifacts`, { method: 'PUT', body: JSON.stringify({ artifacts }) }),
    },
    exhibitions: {
        manage: (museumId: string) =>
            apiRequest<{ data: Array<{ id: string; title: string; slug: string; description?: string | null; status: string }> }>(
                `/museums/${museumId}/manage/exhibitions`
            ),
        remove: (museumId: string, id: string) => apiRequest(`/museums/${museumId}/exhibitions/${id}`, { method: 'DELETE' }),
        create: (museumId: string, body: { title: string; slug: string; description?: string | null }) =>
            apiRequest(`/museums/${museumId}/exhibitions`, { method: 'POST', body: JSON.stringify(body) }),
        update: (museumId: string, id: string, body: Record<string, unknown>) =>
            apiRequest(`/museums/${museumId}/exhibitions/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
        linkArtifacts: (
            museumId: string,
            id: string,
            artifacts: Array<{ artifactId: string; displayOrder: number; sectionTitle?: string; curatorNote?: string }>
        ) => apiRequest(`/museums/${museumId}/exhibitions/${id}/artifacts`, { method: 'PUT', body: JSON.stringify({ artifacts }) }),
    },
    tours: {
        update: (museumId: string, id: string, body: Record<string, unknown>) =>
            apiRequest(`/museums/${museumId}/tours/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
        remove: (museumId: string, id: string) => apiRequest(`/museums/${museumId}/tours/${id}`, { method: 'DELETE' }),
        manage: (museumId: string) =>
            apiRequest<{ data: Array<PublicTourRecord & { status: string; scenes?: Array<ManagedTourScene> }> }>(`/museums/${museumId}/manage/tours`),
        scenes: (museumId: string, tourId: string) => apiRequest<{ data: ManagedTourScene[] }>(`/museums/${museumId}/tours/${tourId}/scenes`),
        submit: (museumId: string, tourId: string) => apiRequest(`/museums/${museumId}/tours/${tourId}/submit`, { method: 'POST' }),
        publish: (museumId: string, tourId: string) => apiRequest(`/museums/${museumId}/tours/${tourId}/publish`, { method: 'POST' }),
        create: (museumId: string, body: { title: string; slug: string; description?: string | null }) =>
            apiRequest(`/museums/${museumId}/tours`, { method: 'POST', body: JSON.stringify(body) }),
        createScene: (museumId: string, tourId: string, body: Record<string, unknown>) =>
            apiRequest(`/museums/${museumId}/tours/${tourId}/scenes`, { method: 'POST', body: JSON.stringify(body) }),
        createHotspot: (museumId: string, tourId: string, sceneId: string, body: Record<string, unknown>) =>
            apiRequest(`/museums/${museumId}/tours/${tourId}/scenes/${sceneId}/hotspots`, { method: 'POST', body: JSON.stringify(body) }),
        updateScene: (museumId: string, tourId: string, sceneId: string, body: Record<string, unknown>) =>
            apiRequest(`/museums/${museumId}/tours/${tourId}/scenes/${sceneId}`, { method: 'PATCH', body: JSON.stringify(body) }),
        removeScene: (museumId: string, tourId: string, sceneId: string) =>
            apiRequest(`/museums/${museumId}/tours/${tourId}/scenes/${sceneId}`, { method: 'DELETE' }),
        updateHotspot: (museumId: string, tourId: string, sceneId: string, hotspotId: string, body: Record<string, unknown>) =>
            apiRequest(`/museums/${museumId}/tours/${tourId}/scenes/${sceneId}/hotspots/${hotspotId}`, {
                method: 'PATCH',
                body: JSON.stringify(body),
            }),
        removeHotspot: (museumId: string, tourId: string, sceneId: string, hotspotId: string) =>
            apiRequest(`/museums/${museumId}/tours/${tourId}/scenes/${sceneId}/hotspots/${hotspotId}`, { method: 'DELETE' }),
    },
    narrations: {
        list: (museumId: string, artifactId?: string) =>
            apiRequest<{ data: NarrationRecord[] }>(
                `/museums/${museumId}/narrations${artifactId ? `?artifactId=${encodeURIComponent(artifactId)}` : ''}`
            ),
        create: (museumId: string, body: { artifactId: string; title?: string; textContent: string; language?: string }) =>
            apiRequest<{ data: NarrationRecord }>(`/museums/${museumId}/narrations`, { method: 'POST', body: JSON.stringify(body) }),
        update: (
            museumId: string,
            id: string,
            body: { title?: string; textContent?: string; language?: string; voiceId?: string; speakingRate?: number }
        ) => apiRequest<{ data: NarrationRecord }>(`/museums/${museumId}/narrations/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
        remove: (museumId: string, id: string) => apiRequest(`/museums/${museumId}/narrations/${id}`, { method: 'DELETE' }),
        attachAudio: (museumId: string, id: string, audioMediaId: string) =>
            apiRequest(`/museums/${museumId}/narrations/${id}/audio`, { method: 'POST', body: JSON.stringify({ audioMediaId }) }),
        detachAudio: (museumId: string, id: string) => apiRequest(`/museums/${museumId}/narrations/${id}/audio`, { method: 'DELETE' }),
        generateAudio: (museumId: string, id: string) =>
            apiRequest<{ data: { id: string; status: string; audioMediaId?: string; cached?: boolean; error?: string } }>(
                `/museums/${museumId}/narrations/${id}/generate-audio`,
                { method: 'POST' }
            ),
    },
    artifacts: {
        manage: (museumId: string, keyword = '') =>
            apiRequest<{ data: ArtifactRecord[]; meta: { total: number; page: number; limit: number } }>(
                `/museums/${museumId}/manage/artifacts?limit=100${keyword ? `&keyword=${encodeURIComponent(keyword)}` : ''}`
            ),
        create: (museumId: string, body: ArtifactPayload) =>
            apiRequest<{ data: ArtifactRecord }>(`/museums/${museumId}/artifacts`, { method: 'POST', body: JSON.stringify(body) }),
        update: (museumId: string, id: string, body: ArtifactPayload) =>
            apiRequest<{ data: ArtifactRecord }>(`/museums/${museumId}/artifacts/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
        remove: (museumId: string, id: string) => apiRequest(`/museums/${museumId}/artifacts/${id}`, { method: 'DELETE' }),
        linkMedia: (museumId: string, id: string, mediaAssetId: string, role: 'gallery' | 'model3d') =>
            apiRequest(`/museums/${museumId}/artifacts/${id}/media`, { method: 'POST', body: JSON.stringify({ mediaAssetId, role }) }),
    },
};

export type ArtifactRecord = {
    id: string;
    museumId: string;
    accessionNumber: string | null;
    title: string;
    slug: string;
    summary: string | null;
    description: string;
    historicalPeriod: string | null;
    dateDisplay: string | null;
    material: string | null;
    dimensions: string | null;
    originLocation: string | null;
    provenance: string | null;
    category: string | null;
    status: string;
    publishedAt?: string | null;
};
export type ArtifactPayload = Omit<ArtifactRecord, 'id' | 'museumId' | 'status' | 'publishedAt'>;

export type NarrationRecord = {
    id: string;
    museumId: string;
    artifactId?: string | null;
    sceneId?: string | null;
    title?: string | null;
    textContent: string;
    language: string;
    status: string;
    errorMessage?: string | null;
    ttsProvider?: string | null;
    audioMedia?: { id: string; publicUrl?: string | null; mimeType?: string } | null;
};

export type PublicArtifactRecord = ArtifactRecord & {
    museum?: { id: string; name: string; slug: string };
    media?: Array<{ role: string; altText?: string | null; asset?: { id: string; publicUrl?: string | null; mediaType: string; mimeType: string } }>;
    narrations?: Array<{
        id: string;
        title?: string | null;
        textContent: string;
        language: string;
        status: string;
        audioMedia?: { id: string; publicUrl?: string | null } | null;
    }>;
    sources?: Array<{
        id: string;
        title: string;
        creator?: string | null;
        publisher?: string | null;
        sourceUrl?: string | null;
        referenceNote?: string | null;
    }>;
};
export type PublicTourRecord = {
    id: string;
    museumId: string;
    title: string;
    slug: string;
    description?: string | null;
    scenes?: Array<{
        id: string;
        title: string;
        description?: string | null;
        panoramaMedia?: { id: string; publicUrl?: string | null } | null;
        thumbnailMedia?: { publicUrl?: string | null } | null;
        initialYaw?: string | number;
        initialPitch?: string | number;
        isStartScene: boolean;
        displayOrder: number;
        hotspots?: Array<{
            id: string;
            type: string;
            label: string;
            pitch: string | number;
            yaw: string | number;
            targetSceneId?: string | null;
            targetArtifactId?: string | null;
            infoText?: string | null;
        }>;
        narrations?: Array<{
            id: string;
            title?: string | null;
            textContent: string;
            language: string;
            audioMedia?: { id: string; publicUrl?: string | null } | null;
        }>;
    }>;
};

export type PublicCollectionRecord = {
    id: string;
    museumId: string;
    title: string;
    slug: string;
    description?: string | null;
    artifacts?: Array<{ artifactId: string; artifact?: ArtifactRecord }>;
};
export type PublicExhibitionRecord = {
    id: string;
    museumId: string;
    title: string;
    slug: string;
    description?: string | null;
    artifacts?: Array<{ artifactId: string; artifact?: ArtifactRecord; sectionTitle?: string | null; curatorNote?: string | null }>;
};

export type ManagedTourScene = {
    id: string;
    tourId: string;
    title: string;
    description?: string | null;
    displayOrder: number;
    isStartScene: boolean;
    panoramaMediaId?: string | null;
    hotspots?: Array<{
        id: string;
        label: string;
        type: string;
        pitch: string | number;
        yaw: string | number;
        targetSceneId?: string | null;
        targetArtifactId?: string | null;
        infoText?: string | null;
    }>;
};
