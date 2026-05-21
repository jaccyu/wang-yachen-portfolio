import type { VideoWork } from "@/data/portfolio";
import PreviewableImage from "./PreviewableImage";

export default function VideoCard({ video }: { video: VideoWork }) {
  return (
    <article className="soft-card overflow-hidden p-3 transition hover:-translate-y-1 hover:shadow-soft">
      <PreviewableImage
        src={video.cover}
        alt={video.title}
        label={video.platform}
        displayMode={video.displayMode}
        objectPosition={video.objectPosition}
        caption={video.caption}
      />
      <div className="p-4">
        <span className="tag-pill">{video.platform}</span>
        <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight text-bluegray-800">{video.title}</h3>
        <div className="mt-4">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-sage-700">我的工作</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {video.responsibilities.map(item => <span key={item} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-bluegray-600">{item}</span>)}
          </div>
        </div>
        <p className="mt-4 rounded-2xl bg-apricot-50 p-3 text-sm font-bold leading-6 text-bluegray-700">{video.result}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="link-button-primary" href={video.videoUrl} target="_blank" rel="noopener noreferrer">观看视频</a>
        </div>
      </div>
    </article>
  );
}
