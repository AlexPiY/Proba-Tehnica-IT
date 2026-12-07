import { useEffect, useState } from 'react';
import { getMe, createVlog, updateVlog, deleteVlog } from '../api/client.js';
import VlogCard from '../components/VlogCard.jsx';
import Modal from '../components/Modal.jsx';
import VlogForm from '../components/VlogForm.jsx';
import KebabMenu from '../components/KebabMenu.jsx';
import TagFilter from '../components/TagFilter.jsx';
import { CameraIcon } from '../components/Icons.jsx';

export default function Profile() {
  'use no memo';
  const [me, setMe] = useState(null);
  const [vlogs, setVlogs] = useState([]);
  const [tags, setTags] = useState([]);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    getMe()
      .then(({ user, vlogs }) => { setMe(user); setVlogs(vlogs); })
      .catch((err) => setError(err.message));
  }, []);

  async function handleCreate(data) {
    const vlog = await createVlog(data);
    setVlogs([vlog, ...vlogs]);
    setTimeout(() => setShowCreate(false), 800);
  }

  async function handleUpdate(id, data) {
    const updated = await updateVlog(id, data);
    setVlogs(vlogs.map((v) => (v._id === updated._id ? updated : v)));
    setTimeout(() => setEditing(null), 800);
  }

  async function handleDelete(id) {
    if (!window.confirm('Sigur stergi vlogul?')) return;
    try {
      await deleteVlog(id);
      setVlogs(vlogs.filter((v) => v._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <p className="msg msg--error">{error}</p>;
  if (!me) return <p>Se incarca...</p>;

  const shown = tags.length ? vlogs.filter((v) => v.tags?.some((t) => tags.includes(t))) : vlogs;

  return (
    <div className="profile">
      <header className="profile__head">
        <div className="avatar"><CameraIcon width={30} height={30} /></div>
        <div className="profile__info">
          <h1 className="profile__name">{me.name}</h1>
          <div className="profile__meta">
            <span>Subscribers : {me.subscribers ?? 0}</span>
            {me.role === 'admin' && <span className="badge">admin</span>}
            <button type="button" className="btn btn--small">Edit Profile</button>
          </div>
        </div>
      </header>

      <section className="profile__body">
        <div className="profile__toolbar">
          <button type="button" className="btn btn--small" onClick={() => setShowCreate(true)}>Create Post</button>
          <h2>My Vlogs</h2>
          <TagFilter selected={tags} onChange={setTags} />
        </div>

        {shown.length === 0 ? (
          <p className="muted">Nu ai postat inca niciun vlog.</p>
        ) : (
          <div className="grid grid--3">
            {shown.map((v) => (
              <VlogCard
                key={v._id}
                vlog={v}
                compact
                actions={<KebabMenu onEdit={() => setEditing(v)} onDelete={() => handleDelete(v._id)} />}
              />
            ))}
          </div>
        )}
      </section>

      {showCreate && (
        <Modal title="Post a vlog" onClose={() => setShowCreate(false)}>
          <VlogForm submitLabel="Post vlog" onSubmit={handleCreate} />
        </Modal>
      )}

      {editing && (
        <Modal title="Editeaza vlogul" onClose={() => setEditing(null)}>
          <VlogForm initial={editing} submitLabel="Salveaza" onSubmit={(data) => handleUpdate(editing?._id, data)} />
        </Modal>
      )}
    </div>
  );
}
