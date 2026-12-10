import { describe, expect, it, vi } from 'vitest';
import { handleSearch, handleSong } from './getsongbpm';

const KEY = 'test-key';

function fakeFetch(body: unknown, status = 200) {
	return vi.fn(async (_url: string | URL | Request) => new Response(JSON.stringify(body), { status }));
}

function calledUrl(fetchFn: ReturnType<typeof fakeFetch>) {
	return new URL(String(fetchFn.mock.calls[0][0]));
}

describe('handleSearch', () => {
	it('calls the API with the key and the encoded query, and returns trimmed results', async () => {
		const fetchFn = fakeFetch({
			search: [
				{
					id: 'abc1',
					title: 'Hotel California',
					artist: { name: 'Eagles', img: 'https://img/eagles.jpg' },
					album: {},
				},
				{ id: 'abc2', title: 'No image', artist: { name: 'Someone', img: null } },
			],
		});
		const res = await handleSearch(new Request('http://x/?q=hotel%20%26%20california'), KEY, fetchFn);

		expect(res.status).toBe(200);
		expect(await res.json()).toEqual({
			results: [
				{ id: 'abc1', title: 'Hotel California', artist: 'Eagles', artistImage: 'https://img/eagles.jpg' },
				{ id: 'abc2', title: 'No image', artist: 'Someone', artistImage: null },
			],
		});
		const url = calledUrl(fetchFn);
		expect(url.origin + url.pathname).toBe('https://api.getsongbpm.com/search/');
		expect(url.searchParams.get('api_key')).toBe(KEY);
		expect(url.searchParams.get('lookup')).toBe('hotel & california');
		expect(url.searchParams.get('type')).toBe('song');
	});

	it('returns an empty list when nothing matches', async () => {
		const res = await handleSearch(
			new Request('http://x/?q=zzzz'),
			KEY,
			fakeFetch({ search: { error: 'no result' } }),
		);
		expect(await res.json()).toEqual({ results: [] });
	});

	it('rejects empty or too long queries without calling the API', async () => {
		const fetchFn = fakeFetch({});
		expect((await handleSearch(new Request('http://x/?q=%20%20'), KEY, fetchFn)).status).toBe(400);
		expect((await handleSearch(new Request(`http://x/?q=${'a'.repeat(101)}`), KEY, fetchFn)).status).toBe(400);
		expect(fetchFn).not.toHaveBeenCalled();
	});

	it('fails cleanly when the key is missing or the API is down', async () => {
		expect((await handleSearch(new Request('http://x/?q=a'), undefined, fakeFetch({}))).status).toBe(500);
		expect((await handleSearch(new Request('http://x/?q=a'), KEY, fakeFetch({}, 503))).status).toBe(502);
	});

	it('never puts the key in its response', async () => {
		const res = await handleSearch(new Request('http://x/?q=a'), KEY, fakeFetch({}, 503));
		expect(await res.text()).not.toContain(KEY);
	});
});

describe('handleSong', () => {
	it('returns the key and tempo of a song', async () => {
		const fetchFn = fakeFetch({
			song: { id: 'abc1', title: 'Hotel California', tempo: '147', key_of: 'Bm', artist: { name: 'Eagles' } },
		});
		const res = await handleSong(new Request('http://x/?id=abc1'), KEY, fetchFn);

		expect(await res.json()).toEqual({
			song: { id: 'abc1', title: 'Hotel California', artist: 'Eagles', tempo: 147, key: 'Bm' },
		});
		expect(calledUrl(fetchFn).searchParams.get('id')).toBe('abc1');
	});

	it('handles unknown tempo and key', async () => {
		const res = await handleSong(
			new Request('http://x/?id=abc1'),
			KEY,
			fakeFetch({ song: { id: 'abc1', title: 'T', tempo: '', key_of: '', artist: { name: 'A' } } }),
		);
		expect(await res.json()).toEqual({ song: { id: 'abc1', title: 'T', artist: 'A', tempo: null, key: null } });
	});

	it('rejects malformed ids without calling the API', async () => {
		const fetchFn = fakeFetch({});
		expect((await handleSong(new Request('http://x/?id=abc%26api_key%3Dx'), KEY, fetchFn)).status).toBe(400);
		expect((await handleSong(new Request('http://x/'), KEY, fetchFn)).status).toBe(400);
		expect(fetchFn).not.toHaveBeenCalled();
	});

	it('returns 404 when the song does not exist', async () => {
		const res = await handleSong(new Request('http://x/?id=abc1'), KEY, fakeFetch({ error: 'not found' }));
		expect(res.status).toBe(404);
	});
});
