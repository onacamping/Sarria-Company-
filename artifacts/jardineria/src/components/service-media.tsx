export function getMedia(url?: string) {
  const u = (url ?? "").trim();
  if (!/^(https?:\/\/|\/)/i.test(u)) return null;
  const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
  if (yt) return { type: "embed", src: `https://www.youtube.com/embed/${yt[1]}` };
  const vm = u.match(/vimeo\.com\/(\d+)/);
  if (vm) return { type: "embed", src: `https://player.vimeo.com/video/${vm[1]}` };
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(u)) return { type: "video", src: u };
  if (/\.(jpe?g|png|webp|gif)(\?.*)?$/i.test(u)) return { type: "image", src: u };
  return { type: "link", src: u };
}

export const hasMedia = (url?: string) => getMedia(url) !== null;

export default function ServiceMedia({ url, title }: { url?: string; title: string }) {
  const m = getMedia(url);
  if (!m) return null;
  if (m.type === "image") return <img src={m.src} alt={title} loading="lazy" className="w-full aspect-video object-cover" />;
  if (m.type === "video") return <video src={m.src} controls playsInline preload="metadata" className="w-full aspect-video bg-black" />;
  if (m.type === "embed") return <iframe src={m.src} title={title} loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="w-full aspect-video border-0" />;
  return <a href={m.src} target="_blank" rel="noopener noreferrer" className="flex w-full aspect-video items-center justify-center bg-primary/5 text-primary font-semibold underline">Ver video</a>;
}
