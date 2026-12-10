import { handleSearch } from '../lib/getsongbpm';

// Served at /.netlify/functions/song-search?q=<song name>
// The key is read at runtime on the server: it is the same Netlify variable as before, but the browser code no
// longer references it, so Vite no longer copies it into the bundle.
export default (req: Request) => handleSearch(req, process.env.VITE_SONG_KEY_URI);
