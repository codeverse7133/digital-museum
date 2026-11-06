/** NestJS API client. Authentication is handled exclusively by HttpOnly cookies. */
const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1').replace(/\/$/, '');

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
        // headers.delete('Authorization');
        return fetch(url, { ...init, credentials: 'include', headers, cache: init.cache ?? 'no-store' });
    };
    let response = await request();
    console.log(`API request: ${init.method || 'GET'} ${url} => ${response.status}`);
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
                credentials: 'include',
                body: JSON.stringify({ email, password }),
            }),
        me: () => apiRequest<{ data: { id: string; email: string; displayName: string; platformRole?: string | null } }>('/auth/me'),
        museums: () =>
            apiRequest<{ data: Array<{ id: string; name: string; slug: string; address?: string | null; role: string }> }>('/users/me/museums'),
        logout: () => apiRequest('/auth/logout', { method: 'POST' }),
    },
    museums: {
        list: (page = 1, limit = 100) =>
            apiRequest<{ data: Array<{ id: string; name: string; slug: string; address?: string | null }>; meta?: unknown }>(
                `/museums?page=${page}&limit=${limit}`
            ),
    },
    public: {
        artifact: (slug: string) => apiRequest<{ data: PublicArtifactRecord }>(`/artifacts/slug/${encodeURIComponent(slug)}`),
        artifactById: (id: string) => apiRequest<{ data: PublicArtifactRecord }>(`/artifacts/${encodeURIComponent(id)}`),
        tours: (page = 1, limit = 50) => apiRequest<{ data: PublicTourRecord[] }>(`/tours?page=${page}&limit=${limit}`),
        tour: (slug: string) => apiRequest<{ data: PublicTourRecord }>(`/tours/slug/${encodeURIComponent(slug)}`),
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
    narrations: {
        create: (museumId: string, body: { artifactId: string; title: string; textContent: string; language: string }) =>
            apiRequest<{ data: { id: string } }>(`/museums/${museumId}/narrations`, { method: 'POST', body: JSON.stringify(body) }),
        attachAudio: (museumId: string, id: string, audioMediaId: string) =>
            apiRequest(`/museums/${museumId}/narrations/${id}/audio`, { method: 'POST', body: JSON.stringify({ audioMediaId }) }),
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
