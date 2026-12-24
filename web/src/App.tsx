import { useSongId } from './route';
import Home from './Home';
import SongPage from './SongPage';
import { SONGS } from './songs';

export default function App() {
  const id = useSongId();
  const song = SONGS.find((s) => s.id === id);
  return song ? <SongPage key={song.id} song={song} /> : <Home />;
}
