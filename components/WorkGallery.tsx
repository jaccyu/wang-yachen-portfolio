import type { DesignWork } from "@/data/portfolio";
import PreviewableImage from "./PreviewableImage";

const statusClass: Record<DesignWork["status"], string> = {
  已更新: "bg-sage-700 text-white",
  待替换: "bg-apricot-100 text-apricot-500",
  旧作品: "bg-bluegray-100 text-bluegray-600"
};

export default function WorkGallery({ works }: { works: DesignWork[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {works.map(work => (
        <article key={work.id} className="soft-card overflow-hidden p-3 transition hover:-translate-y-1 hover:shadow-soft">
          <PreviewableImage
            src={work.image}
            alt={work.title}
            label={work.projectType}
            displayMode={work.displayMode}
            previewSrc={work.url}
            objectPosition={work.objectPosition}
            caption={work.caption}
          />
          <div className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-sage-700">{work.projectType}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass[work.status]}`}>{work.status}</span>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-bluegray-800">{work.title}</h3>
            <p className="mt-2 text-sm font-bold text-bluegray-600">{work.useCase}</p>
            <p className="mt-3 text-sm leading-7 text-bluegray-600">{work.description}</p>
            <a className="mt-5 inline-flex text-sm font-bold text-sage-700 hover:text-sage-500" href={work.url} target={work.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              查看作品 →
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
