import { useState } from 'react';
import LikeButton from './LikeButton.jsx';
import Modal from './Modal.jsx';
import VideoPlayer, { thumbnailFor } from './VideoPlayer.jsx';
import { PlayIcon } from './Icons.jsx';
import { getVlog } from '../api/client.js';

export default function VlogCard({ vlog, onLike, actions, compact = false }) {
  const author = vlog.creator?.name;
  const thumb = thumbnailFor(vlog);
  const [views, setViews] = useState(vlog.views ?? 0);
  const [detail, setDetail] = useState(null);

  function openVlog() {
    setDetail(vlog);
    getVlog(vlog._id)
      .then((fresh) => { setDetail(fresh); setViews(fresh.views ?? 0); })
      .catch(() => {});
  }

  return (
    <article className={`card ${compact ? 'card--compact' : ''}`}>
      <button type="button" className="card__media" onClick={openVlog} aria-label={`Deschide ${vlog.title}`}>
        {thumb && <img src={thumb} alt="" />}
        <PlayIcon className="card__play-icon" />
      </button>

      <div className="card__head">
        <h3 className="card__title">{vlog.title}</h3>
        <div className="card__actions">
          {!compact && <LikeButton key={`${vlog._id}-${vlog.likeCount}`} vlog={vlog} onChange={onLike} />}
          {actions}
        </div>
      </div>

      {compact ? (
        <p className="card__meta card__meta--views">
          <PlayIcon width={10} height={10} fill="currentColor" /> {views}
        </p>
      ) : (
        <>
          <p className="card__meta">
            {views} views{author ? ` - de ${author}` : ''}
          </p>
          {vlog.description && <p className="card__desc">{vlog.description}</p>}
          {vlog.tags?.length > 0 && (
            <div className="card__tags">
              Tags:
              {vlog.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          )}
        </>
      )}

      {detail && (
        <Modal title={detail.title} onClose={() => setDetail(null)}>
          <div className="vlog-detail">
            <div className="vlog-detail__media">
              {detail.videoUrl ? (
                <VideoPlayer url={detail.videoUrl} poster={detail.imageUrl} />
              ) : thumb ? (
                <img src={thumb} alt="" />
              ) : (
                <PlayIcon className="card__play-icon" />
              )}
            </div>
            <div className="card__head">
              <h2 className="vlog-detail__title">{detail.title}</h2>
              <LikeButton vlog={detail} onChange={onLike} />
            </div>
            <p className="card__meta">
              {views} views{detail.creator?.name ? ` - de ${detail.creator.name}` : ''}
            </p>
            {detail.tags?.length > 0 && (
              <div className="card__tags">
                Tags:
                {detail.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            )}
            <p className="vlog-detail__desc">{detail.description}</p>
          </div>
        </Modal>
      )}
    </article>
  );
}
