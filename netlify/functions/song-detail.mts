import { handleSong } from '../lib/getsongbpm';

// Served at /.netlify/functions/song-detail?id=<song id>
export default (req: Request) => handleSong(req, process.env.VITE_SONG_KEY_URI);
