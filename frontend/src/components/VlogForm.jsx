import { useState } from 'react';
import { ClipIcon } from './Icons.jsx';
import VideoPlayer from './VideoPlayer.jsx';

const withHttps = (u) => {
  const v = u.trim();
  return v && !/^https?:\/\//i.test(v) ? `https://${v}` : v;
};

export default function VlogForm({ initial, submitLabel, onSubmit }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [tags, setTags] = useState(initial?.tags?.join(', ') || '');
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl || '');
  const [videoUrl, setVideoUrl] = useState(initial?.videoUrl || '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!title.trim() || !description.trim()) return setError('Titlul si descrierea sunt obligatorii.');

    setLoading(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        tags: tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean),
        imageUrl: withHttps(imageUrl) || undefined,
        videoUrl: withHttps(videoUrl) || undefined,
      });
      setSuccess('Salvat cu succes!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="vlog-form" onSubmit={handleSubmit}>
      <div className="upload">
        {videoUrl.trim() ? (
          <VideoPlayer url={withHttps(videoUrl)} poster={withHttps(imageUrl) || undefined} />
        ) : imageUrl.trim() ? (
          <img className="upload__preview" src={withHttps(imageUrl)} alt="" />
        ) : (
          <span className="upload__btn"><ClipIcon width={16} height={16} /> Upload video</span>
        )}
        <input
          className="upload__url"
          type="text"
          placeholder="Link video (YouTube sau .mp4)"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
        <input
          className="upload__url"
          type="text"
          placeholder="Link imagine (optional)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </div>

      <div className="vlog-form__fields">
        <label className="field">
          <span className="field__label">Video name:</span>
          <input value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="field">
          <span className="field__label">Description:</span>
          <textarea rows={2} maxLength={2000} value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label className="field">
          <span className="field__label">Tags:</span>
          <input placeholder="travel, gaming" value={tags} onChange={(e) => setTags(e.target.value)} />
        </label>

        {error && <p className="msg msg--error">{error}</p>}
        {success && <p className="msg msg--success">{success}</p>}
        <button className="btn btn--dark" disabled={loading}>{loading ? 'Se salveaza...' : submitLabel}</button>
      </div>
    </form>
  );
}
