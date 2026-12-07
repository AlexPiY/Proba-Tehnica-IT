import { useEffect, useState } from 'react';
import { getVlogs, getTopVlogs, deleteVlog } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import VlogCard from '../components/VlogCard.jsx';
import TagFilter from '../components/TagFilter.jsx';
import { SearchIcon } from '../components/Icons.jsx';

export default function Vlogs() {
  const { isAdmin, user } = useAuth();
  const [vlogs, setVlogs] = useState([]);
  const [top, setTop] = useState([]);
  const [tags, setTags] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTop = () => getTopVlogs(3).then(setTop).catch(() => {});

  useEffect(() => { loadTop(); }, []);

  useEffect(() => {
    setLoading(true);
    getVlogs(tags)
      .then(setVlogs)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tags]);

  function handleLike(id, res) {
    const me = user?.id;
    const patch = (v) => {
      if (v._id !== id) return v;
      const others = (v.likes || []).filter((x) => x !== me);
      return { ...v, likeCount: res.likeCount, likes: res.liked ? [...others, me] : others };
    };
    setVlogs((list) => list.map(patch));
    setTop((list) => list.map(patch));
    loadTop();
  }

  async function handleDelete(id) {
    if (!window.confirm('Stergi vlogul ca admin?')) return;
    await deleteVlog(id);
    setVlogs(vlogs.filter((v) => v._id !== id));
    loadTop();
  }

  const adminActions = (v) =>
    isAdmin && (
      <button type="button" className="btn btn--small btn--danger" onClick={() => handleDelete(v._id)}>Delete</button>
    );

  const q = query.trim().toLowerCase();
  const shown = q ? vlogs.filter((v) => v.title.toLowerCase().includes(q)) : vlogs;

  return (
    <>
      <label className="searchbar">
        <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <SearchIcon />
      </label>

      <div className="vlogs-layout">
        <section className="panel panel--blue">
          <h1 className="panel__title">VLOGURI IT</h1>
          <div className="panel__toolbar">
            <TagFilter selected={tags} onChange={setTags} />
          </div>

          {loading && <p>Se incarca...</p>}
          {error && <p className="msg msg--error">{error}</p>}
          {!loading && shown.length === 0 && <p>Niciun vlog gasit.</p>}

          <div className="grid">
            {shown.map((v) => (
              <VlogCard key={v._id} vlog={v} onLike={handleLike} actions={adminActions(v)} />
            ))}
          </div>
        </section>

        <aside className="panel panel--navy">
          <h2 className="panel__title">MOST LIKED</h2>
          <div className="list">
            {top.map((v) => <VlogCard key={v._id} vlog={v} onLike={handleLike} />)}
          </div>
        </aside>
      </div>
    </>
  );
}
