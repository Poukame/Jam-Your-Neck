import { readFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { loadEnv, type Plugin } from 'vite';
import { handleSearch, handleSong } from './lib/getsongbpm';

/**
 * Makes `npm run dev` and `npm run preview` behave like Netlify, without installing the Netlify CLI:
 * - serves the functions at /.netlify/functions/* (the API key is read from a local .env file);
 * - in preview, sends the headers of public/_headers (CSP…) like in production.
 */
export function netlifyLocal(): Plugin {
	let apiKey: string | undefined;

	const handlers: Record<string, (req: Request, key: string | undefined) => Promise<Response>> = {
		'/.netlify/functions/song-search': handleSearch,
		'/.netlify/functions/song-detail': handleSong,
	};

	async function functions(req: IncomingMessage, res: ServerResponse, next: () => void) {
		const url = new URL(req.url ?? '/', 'http://localhost');
		const handler = handlers[url.pathname];
		if (!handler) return next();

		const response = await handler(new Request(url), apiKey);
		res.statusCode = response.status;
		response.headers.forEach((value, name) => res.setHeader(name, value));
		res.end(await response.text());
	}

	return {
		name: 'netlify-local',
		configResolved(config) {
			apiKey = loadEnv(config.mode, config.root, '').VITE_SONG_KEY_URI;
		},
		configureServer(server) {
			server.middlewares.use(functions);
		},
		configurePreviewServer(server) {
			const headers = parseHeadersFile(new URL('../public/_headers', import.meta.url));
			server.middlewares.use((_req, res, next) => {
				for (const [name, value] of headers) res.setHeader(name, value);
				next();
			});
			server.middlewares.use(functions);
		},
	};
}

/** Reads the headers listed under "/*" in a Netlify _headers file. */
function parseHeadersFile(file: URL): [string, string][] {
	return readFileSync(file, 'utf8')
		.split('\n')
		.filter((line) => /^\s+\S/.test(line) && line.includes(':'))
		.map((line) => {
			const index = line.indexOf(':');
			return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
		});
}
