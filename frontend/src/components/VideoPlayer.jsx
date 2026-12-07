export function youtubeId(url) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export default function VideoPlayer({ url, poster }) {
  const id = youtubeId(url);
  if (id) {
    return (
      <iframe
        className="video"
        src={`https://www.youtube.com/embed/${id}`}
        title="Vlog"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return <video className="video" src={url} poster={poster} controls preload="metadata" />;
}

export function thumbnailFor(vlog) {
  if (vlog.imageUrl) return vlog.imageUrl;
  const id = vlog.videoUrl && youtubeId(vlog.videoUrl);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}
