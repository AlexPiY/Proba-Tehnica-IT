import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { toggleLike } from '../api/client.js';
import { BulbIcon } from './Icons.jsx';

export default function LikeButton({ vlog, onChange }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(() => !!user && vlog.likes?.includes(user.id));
  const [count, setCount] = useState(vlog.likeCount ?? 0);
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    if (!user) return navigate('/login');
    if (busy) return;

    const prev = { liked, count };
    setLiked(!liked);
    setCount(count + (liked ? -1 : 1));
    setBusy(true);
    try {
      const res = await toggleLike(vlog._id);
      setLiked(res.liked);
      setCount(res.likeCount);
      onChange?.(vlog._id, res);
    } catch {
      setLiked(prev.liked);
      setCount(prev.count);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      className={`like ${liked ? 'like--on' : ''}`}
      onClick={handleClick}
      aria-pressed={liked}
      aria-label={liked ? 'Unlike' : 'Like'}
    >
      <span className="like__icon"><BulbIcon /></span>
      {count}
    </button>
  );
}
