/**
 * Server-side access to the GetSongBPM API (https://getsongbpm.com/api).
 * Runs only in Netlify Functions (and in the local Vite server): the API key never reaches the browser.
 */

// Moved from api.getsongbpm.com in API v1.2 (2024-09-25), see https://getsongbpm.com/api
const API_URL = 'https://api.getsong.co';
const MAX_QUERY_LENGTH = 100;
const SONG_ID_PATTERN = /^[A-Za-z0-9]{1,32}$/;

export interface SongSearchResult {
	id: string;
	title: string;
	artist: string;
	artistImage: string | null;
}

export interface SongDetail {
	id: string;
	title: string;
	artist: string;
	tempo: number | null;
	key: string | null;
}

type FetchFn = typeof fetch;

interface ApiArtist {
	name?: string;
	img?: string | null;
}

interface ApiSong {
	id?: string;
	title?: string;
	tempo?: string | number | null;
	key_of?: string | null;
	artist?: ApiArtist;
}

function json(body: unknown, status = 200, cacheSeconds = 0): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': cacheSeconds > 0 ? `public, max-age=${cacheSeconds}` : 'no-store',
		},
	});
}

async function callApi(path: string, params: Record<string, string>, apiKey: string, fetchFn: FetchFn) {
	const url = new URL(path, API_URL);
	url.search = new URLSearchParams({ api_key: apiKey, ...params }).toString();
	const res = await fetchFn(url);
	if (!res.ok) throw new Error(`GetSongBPM responded ${res.status}`);
	return (await res.json()) as unknown;
}

function toSearchResult(song: ApiSong): SongSearchResult | null {
	if (!song.id || !song.title) return null;
	return {
		id: song.id,
		title: song.title,
		artist: song.artist?.name ?? '',
		artistImage: song.artist?.img || null,
	};
}

function toSongDetail(song: ApiSong): SongDetail | null {
	if (!song.id || !song.title) return null;
	const tempo = Number(song.tempo);
	return {
		id: song.id,
		title: song.title,
		artist: song.artist?.name ?? '',
		tempo: Number.isFinite(tempo) && tempo > 0 ? tempo : null,
		key: song.key_of || null,
	};
}

/** GET ?q=<song name> → { results: SongSearchResult[] } */
export async function handleSearch(req: Request, apiKey: string | undefined, fetchFn: FetchFn = fetch) {
	if (!apiKey) return json({ error: 'Search is not configured' }, 500);

	const query = new URL(req.url).searchParams.get('q')?.trim() ?? '';
	if (query === '' || query.length > MAX_QUERY_LENGTH) return json({ error: 'Invalid search' }, 400);

	try {
		const data = (await callApi('/search/', { type: 'song', limit: '12', lookup: query }, apiKey, fetchFn)) as {
			search?: unknown;
		};
		// When nothing matches, the API returns { search: { error: "no result" } } instead of an array.
		const songs = Array.isArray(data.search) ? (data.search as ApiSong[]) : [];
		const results = songs.map(toSearchResult).filter((s): s is SongSearchResult => s !== null);
		return json({ results }, 200, 3600);
	} catch {
		return json({ error: 'Song database unavailable' }, 502);
	}
}

/** GET ?id=<song id> → { song: SongDetail } */
export async function handleSong(req: Request, apiKey: string | undefined, fetchFn: FetchFn = fetch) {
	if (!apiKey) return json({ error: 'Search is not configured' }, 500);

	const id = new URL(req.url).searchParams.get('id') ?? '';
	if (!SONG_ID_PATTERN.test(id)) return json({ error: 'Invalid song id' }, 400);

	try {
		const data = (await callApi('/song/', { id }, apiKey, fetchFn)) as { song?: ApiSong };
		const song = data.song ? toSongDetail(data.song) : null;
		if (!song) return json({ error: 'Song not found' }, 404);
		return json({ song }, 200, 86400);
	} catch {
		return json({ error: 'Song database unavailable' }, 502);
	}
}
